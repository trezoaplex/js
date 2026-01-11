import { UtilsClient } from './UtilsClient';
import type { Trezoaplex } from '@/Trezoaplex';
import { TrezoaplexPlugin } from '@/types';

/** @group Plugins */
export const utilsModule = (): TrezoaplexPlugin => ({
  install(metaplex: Trezoaplex) {
    const utilsClient = new UtilsClient(metaplex);
    metaplex.utils = () => utilsClient;
  },
});

declare module '../../Trezoaplex' {
  interface Trezoaplex {
    utils(): UtilsClient;
  }
}
