import { PROGRAM_ID } from '@trezoaplex-foundation/tpl-candy-machine';
import { CandyMachineV2GpaBuilder } from './gpaBuilders';
import { Trezoaplex } from '@/Trezoaplex';

/** @group Programs */
export const CandyMachineV2Program = {
  publicKey: PROGRAM_ID,

  accounts(metaplex: Trezoaplex) {
    return new CandyMachineV2GpaBuilder(metaplex, this.publicKey);
  },
};
