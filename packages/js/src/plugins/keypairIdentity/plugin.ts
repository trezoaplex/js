import { Keypair } from '@trezoa/web3.js';
import { KeypairIdentityDriver } from './KeypairIdentityDriver';
import { Trezoaplex } from '@/Trezoaplex';
import { TrezoaplexPlugin } from '@/types';

export const keypairIdentity = (keypair: Keypair): TrezoaplexPlugin => ({
  install(trezoaplex: Trezoaplex) {
    trezoaplex.identity().setDriver(new KeypairIdentityDriver(keypair));
  },
});
