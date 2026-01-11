import { OperationClient } from './OperationClient';
import type { Trezoaplex } from '@/Trezoaplex';
import { TrezoaplexPlugin } from '@/types';

/** @group Plugins */
export const operationModule = (): TrezoaplexPlugin => ({
  install(metaplex: Trezoaplex) {
    const operationClient = new OperationClient(metaplex);
    metaplex.operations = () => operationClient;
  },
});

declare module '../../Trezoaplex' {
  interface Trezoaplex {
    operations(): OperationClient;
  }
}
