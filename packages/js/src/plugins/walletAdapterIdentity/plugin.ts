import {
  WalletAdapterIdentityDriver,
  WalletAdapter,
} from './WalletAdapterIdentityDriver';
import { Trezoaplex } from '@/Trezoaplex';
import { TrezoaplexPlugin } from '@/types';

export const walletAdapterIdentity = (
  walletAdapter: WalletAdapter
): TrezoaplexPlugin => ({
  install(trezoaplex: Trezoaplex) {
    trezoaplex
      .identity()
      .setDriver(new WalletAdapterIdentityDriver(walletAdapter));
  },
});
