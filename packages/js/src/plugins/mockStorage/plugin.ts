import { MockStorageDriver, MockStorageOptions } from './MockStorageDriver';
import { Trezoaplex } from '@/Trezoaplex';
import { TrezoaplexPlugin } from '@/types';

export const mockStorage = (options?: MockStorageOptions): TrezoaplexPlugin => ({
  install(metaplex: Trezoaplex) {
    metaplex.storage().setDriver(new MockStorageDriver(options));
  },
});
