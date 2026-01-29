import { StorageClient } from './StorageClient';
import type { Trezoaplex } from '@/Trezoaplex';
import { TrezoaplexPlugin } from '@/types';

/** @group Plugins */
export const storageModule = (): TrezoaplexPlugin => ({
  install(trezoaplex: Trezoaplex) {
    const storageClient = new StorageClient();
    trezoaplex.storage = () => storageClient;
  },
});

declare module '../../Trezoaplex' {
  interface Trezoaplex {
    storage(): StorageClient;
  }
}
