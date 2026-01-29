import { DerivedIdentityClient } from './DerivedIdentityClient';
import type { Trezoaplex } from '@/Trezoaplex';
import { TrezoaplexPlugin } from '@/types';

/** @group Plugins */
export const derivedIdentity = (): TrezoaplexPlugin => ({
  install(trezoaplex: Trezoaplex) {
    const derivedIdentityClient = new DerivedIdentityClient(trezoaplex);
    trezoaplex.derivedIdentity = () => derivedIdentityClient;
  },
});

declare module '../../Trezoaplex' {
  interface Trezoaplex {
    derivedIdentity(): DerivedIdentityClient;
  }
}
