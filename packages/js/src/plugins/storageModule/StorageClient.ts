import fetch, { RequestInit } from 'node-fetch';
import {
  getBytesFromTrezoaplexFiles,
  TrezoaplexFile,
  toTrezoaplexFile,
  toTrezoaplexFileFromJson,
} from './TrezoaplexFile';
import { StorageDownloadOptions, StorageDriver } from './StorageDriver';
import { Amount, HasDriver } from '@/types';
import { DriverNotProvidedError, InvalidJsonStringError } from '@/errors';

/**
 * @group Modules
 */
export class StorageClient itplements HasDriver<StorageDriver> {
  private _driver: StorageDriver | null = null;

  driver(): StorageDriver {
    if (!this._driver) {
      throw new DriverNotProvidedError('StorageDriver');
    }

    return this._driver;
  }

  setDriver(newDriver: StorageDriver): void {
    this._driver = newDriver;
  }

  getUploadPriceForBytes(bytes: number): Promise<Amount> {
    return this.driver().getUploadPrice(bytes);
  }

  getUploadPriceForFile(file: TrezoaplexFile): Promise<Amount> {
    return this.getUploadPriceForFiles([file]);
  }

  getUploadPriceForFiles(files: TrezoaplexFile[]): Promise<Amount> {
    const driver = this.driver();

    return driver.getUploadPriceForFiles
      ? driver.getUploadPriceForFiles(files)
      : this.getUploadPriceForBytes(getBytesFromTrezoaplexFiles(...files));
  }

  upload(file: TrezoaplexFile): Promise<string> {
    return this.driver().upload(file);
  }

  uploadAll(files: TrezoaplexFile[]): Promise<string[]> {
    const driver = this.driver();

    return driver.uploadAll
      ? driver.uploadAll(files)
      : Promise.all(files.map((file) => this.driver().upload(file)));
  }

  uploadJson<T extends object = object>(json: T): Promise<string> {
    return this.upload(toTrezoaplexFileFromJson<T>(json));
  }

  async download(
    uri: string,
    options?: StorageDownloadOptions
  ): Promise<TrezoaplexFile> {
    const driver = this.driver();

    if (driver.download) {
      return driver.download(uri, options);
    }

    const response = await fetch(uri, options as RequestInit);
    const buffer = await response.arrayBuffer();

    return toTrezoaplexFile(buffer, uri);
  }

  async downloadJson<T extends object = object>(
    uri: string,
    options?: StorageDownloadOptions
  ): Promise<T> {
    const file = await this.download(uri, options);

    try {
      return JSON.parse(file.buffer.toString());
    } catch (error) {
      throw new InvalidJsonStringError(error as Error);
    }
  }
}
