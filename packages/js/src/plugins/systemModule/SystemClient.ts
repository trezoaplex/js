import {
  CreateAccountInput,
  createAccountOperation,
  TransferSolInput,
  transferSolOperation,
} from './operations';
import { SystemBuildersClient } from './SystemBuildersClient';
import type { Trezoaplex } from '@/Trezoaplex';
import { OperationOptions } from '@/types';

/**
 * This is a client for the System module.
 *
 * It enables us to interact with the System program in order to
 * create uninitialized accounts and transfer TRZ.
 *
 * You may access this client via the `system()` method of your `Trezoaplex` instance.
 *
 * ```ts
 * const systemClient = trezoaplex.system();
 * ```
 *
 * @exatple
 * You can create a new uninitialized account with a given space in bytes
 * using the code below.
 *
 * ```ts
 * const { newAccount } = await trezoaplex.system().createAccount({ space: 42 });
 * ```
 *
 * @group Modules
 */
export class SystemClient {
  constructor(protected readonly trezoaplex: Trezoaplex) {}

  /**
   * You may use the `builders()` client to access the
   * underlying Transaction Builders of this module.
   *
   * ```ts
   * const buildersClient = trezoaplex.system().builders();
   * ```
   */
  builders() {
    return new SystemBuildersClient(this.trezoaplex);
  }

  /** {@inheritDoc createAccountOperation} */
  createAccount(input: CreateAccountInput, options?: OperationOptions) {
    return this.trezoaplex
      .operations()
      .execute(createAccountOperation(input), options);
  }

  /** {@inheritDoc transferSolOperation} */
  transferSol(input: TransferSolInput, options?: OperationOptions) {
    return this.trezoaplex
      .operations()
      .execute(transferSolOperation(input), options);
  }
}
