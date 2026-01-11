import { IrysOptions, IrysStorageDriver } from './IrysStorageDriver';
import { Trezoaplex } from '@/Trezoaplex';
import { TrezoaplexPlugin } from '@/types';

export const irysStorage = (options: IrysOptions = {}): TrezoaplexPlugin => ({
  install(metaplex: Trezoaplex) {
    metaplex.storage().setDriver(new IrysStorageDriver(metaplex, options));
  },
});
