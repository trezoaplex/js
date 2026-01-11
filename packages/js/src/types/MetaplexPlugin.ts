import type { Trezoaplex } from '@/Trezoaplex';

export type TrezoaplexPlugin = {
  install(metaplex: Trezoaplex): void;
};
