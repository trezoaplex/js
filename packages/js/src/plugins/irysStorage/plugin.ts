import { IrysOptions, IrysStorageDriver } from './IrysStorageDriver';
import { Trezoaplex } from '@/Trezoaplex';
import { TrezoaplexPlugin } from '@/types';

export const irysStorage = (options: IrysOptions = {}): TrezoaplexPlugin => ({
  install(trezoaplex: Trezoaplex) {
    trezoaplex.storage().setDriver(new IrysStorageDriver(trezoaplex, options));
  },
});
