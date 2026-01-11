import { ProgramClient } from './ProgramClient';
import type { Trezoaplex } from '@/Trezoaplex';
import { TrezoaplexPlugin } from '@/types';

/** @group Plugins */
export const programModule = (): TrezoaplexPlugin => ({
  install(metaplex: Trezoaplex) {
    const programClient = new ProgramClient(metaplex);
    metaplex.programs = () => programClient;
  },
});

declare module '../../Trezoaplex' {
  interface Trezoaplex {
    programs(): ProgramClient;
  }
}
