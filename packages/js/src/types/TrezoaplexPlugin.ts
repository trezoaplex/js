import type { Trezoaplex } from '@/Trezoaplex';

export type TrezoaplexPlugin = {
  install(trezoaplex: Trezoaplex): void;
};
