import { SystemProgram } from '@trezoa/web3.js';
import { ProgramClient } from '../programModule';
import {
  createAccountOperation,
  createAccountOperationHandler,
  transferSolOperation,
  transferSolOperationHandler,
} from './operations';
import { SystemClient } from './SystemClient';
import type { TrezoaplexPlugin, Program } from '@/types';
import type { Trezoaplex } from '@/Trezoaplex';

/**
 * @group Plugins
 */
/** @group Plugins */
export const systemModule = (): TrezoaplexPlugin => ({
  install(trezoaplex: Trezoaplex) {
    // Program.
    const systemProgram = {
      name: 'SystemProgram',
      address: SystemProgram.programId,
    };
    trezoaplex.programs().register(systemProgram);
    trezoaplex.programs().getSystem = function (
      this: ProgramClient,
      programs?: Program[]
    ) {
      return this.get(systemProgram.name, programs);
    };

    // Operations.
    const op = trezoaplex.operations();
    op.register(createAccountOperation, createAccountOperationHandler);
    op.register(transferSolOperation, transferSolOperationHandler);

    trezoaplex.system = function () {
      return new SystemClient(this);
    };
  },
});

declare module '../../Trezoaplex' {
  interface Trezoaplex {
    system(): SystemClient;
  }
}

declare module '../programModule/ProgramClient' {
  interface ProgramClient {
    getSystem(programs?: Program[]): Program;
  }
}
