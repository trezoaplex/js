import { IdentityClient } from './IdentityClient';
import type { Trezoaplex } from '@/Trezoaplex';
import { TrezoaplexPlugin } from '@/types';

/** @group Plugins */
export const identityModule = (): TrezoaplexPlugin => ({
  install(trezoaplex: Trezoaplex) {
    const identityClient = new IdentityClient();
    trezoaplex.identity = () => identityClient;
  },
});

declare module '../../Trezoaplex' {
  interface Trezoaplex {
    identity(): IdentityClient;
  }
}
