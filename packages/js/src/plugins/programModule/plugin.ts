import { ProgramClient } from './ProgramClient';
import type { Trezoaplex } from '@/Trezoaplex';
import { TrezoaplexPlugin } from '@/types';

/** @group Plugins */
export const programModule = (): TrezoaplexPlugin => ({
  install(trezoaplex: Trezoaplex) {
    const programClient = new ProgramClient(trezoaplex);
    trezoaplex.programs = () => programClient;
  },
});

declare module '../../Trezoaplex' {
  interface Trezoaplex {
    programs(): ProgramClient;
  }
}
