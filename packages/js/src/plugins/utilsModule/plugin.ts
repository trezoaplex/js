import { UtilsClient } from './UtilsClient';
import type { Trezoaplex } from '@/Trezoaplex';
import { TrezoaplexPlugin } from '@/types';

/** @group Plugins */
export const utilsModule = (): TrezoaplexPlugin => ({
  install(trezoaplex: Trezoaplex) {
    const utilsClient = new UtilsClient(trezoaplex);
    trezoaplex.utils = () => utilsClient;
  },
});

declare module '../../Trezoaplex' {
  interface Trezoaplex {
    utils(): UtilsClient;
  }
}
