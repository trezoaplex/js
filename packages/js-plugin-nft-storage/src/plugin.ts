import type { Trezoaplex, TrezoaplexPlugin } from '@trezoaplex-foundation/js';
import { NftStorageDriver, NftStorageDriverOptions } from './NftStorageDriver';

export const nftStorage = (
  options: NftStorageDriverOptions = {}
): TrezoaplexPlugin => ({
  install(trezoaplex: Trezoaplex) {
    trezoaplex.storage().setDriver(new NftStorageDriver(trezoaplex, options));
  },
});
