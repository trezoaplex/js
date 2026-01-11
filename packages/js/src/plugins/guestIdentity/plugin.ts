import { PublicKey } from '@trezoa/web3.js';
import { GuestIdentityDriver } from './GuestIdentityDriver';
import { Trezoaplex } from '@/Trezoaplex';
import { TrezoaplexPlugin } from '@/types';

/** @group Plugins */
export const guestIdentity = (publicKey?: PublicKey): TrezoaplexPlugin => ({
  install(metaplex: Trezoaplex) {
    metaplex.identity().setDriver(new GuestIdentityDriver(publicKey));
  },
});
