import { RequestInit } from 'node-fetch';
import { TrezoaplexFile } from './TrezoaplexFile';
import { Amount } from '@/types';

export type StorageDriver = {
  getUploadPrice: (bytes: number) => Promise<Amount>;
  upload: (file: TrezoaplexFile) => Promise<string>;
  uploadAll?: (files: TrezoaplexFile[]) => Promise<string[]>;
  download?: (
    uri: string,
    options?: StorageDownloadOptions
  ) => Promise<TrezoaplexFile>;
  getUploadPriceForFiles?: (files: TrezoaplexFile[]) => Promise<Amount>;
};

export type StorageDownloadOptions = Omit<RequestInit, 'signal'> & {
  signal?: AbortSignal | null;
};
