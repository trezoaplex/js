import { RpcClient } from './RpcClient';
import type { Trezoaplex } from '@/Trezoaplex';
import { TrezoaplexPlugin } from '@/types';

/** @group Plugins */
export const rpcModule = (): TrezoaplexPlugin => ({
  install(metaplex: Trezoaplex) {
    const rpcClient = new RpcClient(metaplex);
    metaplex.rpc = () => rpcClient;
  },
});

declare module '../../Trezoaplex' {
  interface Trezoaplex {
    rpc(): RpcClient;
  }
}
