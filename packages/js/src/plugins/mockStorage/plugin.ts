import { MockStorageDriver, MockStorageOptions } from './MockStorageDriver';
import { Trezoaplex } from '@/Trezoaplex';
import { TrezoaplexPlugin } from '@/types';

export const mockStorage = (options?: MockStorageOptions): TrezoaplexPlugin => ({
  install(trezoaplex: Trezoaplex) {
    trezoaplex.storage().setDriver(new MockStorageDriver(options));
  },
});
