import type { Trezoaplex, TrezoaplexPlugin } from '@trezoaplex-foundation/js';
import { NftStorageDriver, NftStorageDriverOptions } from './NftStorageDriver';

export const nftStorage = (
  options: NftStorageDriverOptions = {}
): TrezoaplexPlugin => ({
  install(metaplex: Trezoaplex) {
    metaplex.storage().setDriver(new NftStorageDriver(metaplex, options));
  },
});
