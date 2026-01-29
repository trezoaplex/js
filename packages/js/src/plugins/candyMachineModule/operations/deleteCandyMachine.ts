import { createWithdrawInstruction } from '@trezoaplex-foundation/tpl-candy-machine-core';
import { SendAndConfirmTransactionResponse } from '../../rpcModule';
import { Trezoaplex } from '@/Trezoaplex';
import {
  Operation,
  OperationHandler,
  OperationScope,
  PublicKey,
  Signer,
  useOperation,
} from '@/types';
import { TransactionBuilder, TransactionBuilderOptions } from '@/utils';

// -----------------
// Operation
// -----------------

const Key = 'DeleteCandyMachineOperation' as const;

/**
 * Deletes a Candy Machine account by withdrawing its rent-exempt balance.
 *
 * ```ts
 * await trezoaplex
 *   .candyMachines()
 *   .delete({
 *     candyMachine: candyMachine.address,
 *     candyGuard: candyMachine.candyGuard.address,
 *     authority,
 *   };
 * ```
 *
 * @group Operations
 * @category Constructors
 */
export const deleteCandyMachineOperation =
  useOperation<DeleteCandyMachineOperation>(Key);

/**
 * @group Operations
 * @category Types
 */
export type DeleteCandyMachineOperation = Operation<
  typeof Key,
  DeleteCandyMachineInput,
  DeleteCandyMachineOutput
>;

/**
 * @group Operations
 * @category Inputs
 */
export type DeleteCandyMachineInput = {
  /** The address of the Candy Machine account to delete. */
  candyMachine: PublicKey;

  /**
   * The address of the Candy Guard associated with the Candy Machine account.
   * When provided the Candy Guard will be deleted as well.
   *
   * @defaultValue Defaults to not being deleted.
   */
  candyGuard?: PublicKey;

  /**
   * The authority of the Candy Machine account.
   *
   * This is the account that will received the rent-exemption
   * lamports from the Candy Machine account.
   *
   * @defaultValue `trezoaplex.identity()`
   */
  authority?: Signer;

  /**
   * The authority of the Candy Guard account to delete.
   *
   * This is only required if `candyGuard` is provided and the Candy
   * Guard authority is not the same as the Candy Machine authority.
   *
   * @defaultValue `authority`
   */
  candyGuardAuthority?: Signer;
};

/**
 * @group Operations
 * @category Outputs
 */
export type DeleteCandyMachineOutput = {
  /** The blockchain response from sending and confirming the transaction. */
  response: SendAndConfirmTransactionResponse;
};

/**
 * @group Operations
 * @category Handlers
 */
export const deleteCandyMachineOperationHandler: OperationHandler<DeleteCandyMachineOperation> =
  {
    async handle(
      operation: DeleteCandyMachineOperation,
      trezoaplex: Trezoaplex,
      scope: OperationScope
    ): Promise<DeleteCandyMachineOutput> {
      return deleteCandyMachineBuilder(
        trezoaplex,
        operation.input,
        scope
      ).sendAndConfirm(trezoaplex, scope.confirmOptions);
    },
  };

// -----------------
// Builder
// -----------------

/**
 * @group Transaction Builders
 * @category Inputs
 */
export type DeleteCandyMachineBuilderParams = Omit<
  DeleteCandyMachineInput,
  'confirmOptions'
> & {
  /** A key to distinguish the instruction that deletes the Candy Machine account. */
  deleteCandyMachineInstructionKey?: string;
};

/**
 * Deletes a Candy Machine account by withdrawing its rent-exempt balance.
 *
 * ```ts
 * const transactionBuilder = await trezoaplex
 *   .candyMachines()
 *   .builders()
 *   .delete({
 *     candyMachine: candyMachine.address,
 *     candyGuard: candyMachine.candyGuard.address,
 *     authority,
 *   });
 * ```
 *
 * @group Transaction Builders
 * @category Constructors
 */
export const deleteCandyMachineBuilder = (
  trezoaplex: Trezoaplex,
  params: DeleteCandyMachineBuilderParams,
  options: TransactionBuilderOptions = {}
): TransactionBuilder => {
  const { programs, payer = trezoaplex.rpc().getDefaultFeePayer() } = options;
  const {
    candyMachine,
    candyGuard,
    authority = trezoaplex.identity(),
    candyGuardAuthority = authority,
  } = params;

  const candyMachineProgram = trezoaplex.programs().getCandyMachine(programs);

  const builder = TransactionBuilder.make()
    .setFeePayer(payer)
    .add({
      instruction: createWithdrawInstruction(
        {
          candyMachine,
          authority: authority.publicKey,
        },
        candyMachineProgram.address
      ),
      signers: [authority],
      key: params.deleteCandyMachineInstructionKey ?? 'deleteCandyMachine',
    });

  if (candyGuard) {
    builder.add(
      trezoaplex
        .candyMachines()
        .builders()
        .deleteCandyGuard(
          { candyGuard, authority: candyGuardAuthority },
          { payer, programs }
        )
    );
  }

  return builder;
};
