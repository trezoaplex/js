import { OperationClient } from './OperationClient';
import type { Trezoaplex } from '@/Trezoaplex';
import { TrezoaplexPlugin } from '@/types';

/** @group Plugins */
export const operationModule = (): TrezoaplexPlugin => ({
  install(trezoaplex: Trezoaplex) {
    const operationClient = new OperationClient(trezoaplex);
    trezoaplex.operations = () => operationClient;
  },
});

declare module '../../Trezoaplex' {
  interface Trezoaplex {
    operations(): OperationClient;
  }
}
