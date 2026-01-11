import { DerivedIdentityClient } from './DerivedIdentityClient';
import type { Trezoaplex } from '@/Trezoaplex';
import { TrezoaplexPlugin } from '@/types';

/** @group Plugins */
export const derivedIdentity = (): TrezoaplexPlugin => ({
  install(metaplex: Trezoaplex) {
    const derivedIdentityClient = new DerivedIdentityClient(metaplex);
    metaplex.derivedIdentity = () => derivedIdentityClient;
  },
});

declare module '../../Trezoaplex' {
  interface Trezoaplex {
    derivedIdentity(): DerivedIdentityClient;
  }
}
