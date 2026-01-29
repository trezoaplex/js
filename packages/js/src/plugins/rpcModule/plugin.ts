import { RpcClient } from './RpcClient';
import type { Trezoaplex } from '@/Trezoaplex';
import { TrezoaplexPlugin } from '@/types';

/** @group Plugins */
export const rpcModule = (): TrezoaplexPlugin => ({
  install(trezoaplex: Trezoaplex) {
    const rpcClient = new RpcClient(trezoaplex);
    trezoaplex.rpc = () => rpcClient;
  },
});

declare module '../../Trezoaplex' {
  interface Trezoaplex {
    rpc(): RpcClient;
  }
}
