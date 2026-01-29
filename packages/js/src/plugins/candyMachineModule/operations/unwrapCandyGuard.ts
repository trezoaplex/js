import { createUnwrapInstruction } from '@trezoaplex-foundation/tpl-candy-guard';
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

const Key = 'UnwrapCandyGuardOperation' as const;

/**
 * Unwraps the given Candy Machine from its Candy Guard.
 *
 * This makes the Candy Machine authority its own mint authority again
 *
 * ```ts
 * await trezoaplex
 *   .candyMachines()
 *   .unwrapCandyGuard({
 *     candyMachine,
 *     candyGuard,
 *   };
 * ```
 *
 * @group Operations
 * @category Constructors
 */
export const unwrapCandyGuardOperation =
  useOperation<UnwrapCandyGuardOperation>(Key);

/**
 * @group Operations
 * @category Types
 */
export type UnwrapCandyGuardOperation = Operation<
  typeof Key,
  UnwrapCandyGuardInput,
  UnwrapCandyGuardOutput
>;

/**
 * @group Operations
 * @category Inputs
 */
export type UnwrapCandyGuardInput = {
  /** The address of the Candy Machine to unwrap. */
  candyMachine: PublicKey;

  /** The address of the Candy Guard to unwrap the Candy Machine from. */
  candyGuard: PublicKey;

  /**
   * The authority of the Candy Machine as a Signer.
   *
   * @defaultValue `trezoaplex.identity()`
   */
  candyMachineAuthority?: Signer;

  /**
   * The authority of the Candy Guard as a Signer.
   *
   * @defaultValue `trezoaplex.identity()`
   */
  candyGuardAuthority?: Signer;
};

/**
 * @group Operations
 * @category Outputs
 */
export type UnwrapCandyGuardOutput = {
  /** The blockchain response from sending and confirming the transaction. */
  response: SendAndConfirmTransactionResponse;
};

/**
 * @group Operations
 * @category Handlers
 */
export const unwrapCandyGuardOperationHandler: OperationHandler<UnwrapCandyGuardOperation> =
  {
    async handle(
      operation: UnwrapCandyGuardOperation,
      trezoaplex: Trezoaplex,
      scope: OperationScope
    ): Promise<UnwrapCandyGuardOutput> {
      return unwrapCandyGuardBuilder(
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
export type UnwrapCandyGuardBuilderParams = Omit<
  UnwrapCandyGuardInput,
  'confirmOptions'
> & {
  /** A key to distinguish the instruction that unwraps the Candy Machine from its Candy Guard. */
  unwrapCandyGuardInstructionKey?: string;
};

/**
 * Unwraps the given Candy Machine from its Candy Guard.
 *
 * This makes the Candy Machine authority its own mint authority again
 *
 * ```ts
 * const transactionBuilder = await trezoaplex
 *   .candyMachines()
 *   .builders()
 *   .unwrapCandyGuard({
 *     candyMachine,
 *     candyGuard,
 *   });
 * ```
 *
 * @group Transaction Builders
 * @category Constructors
 */
export const unwrapCandyGuardBuilder = (
  trezoaplex: Trezoaplex,
  params: UnwrapCandyGuardBuilderParams,
  options: TransactionBuilderOptions = {}
): TransactionBuilder => {
  const { programs, payer = trezoaplex.rpc().getDefaultFeePayer() } = options;
  const {
    candyGuard,
    candyGuardAuthority = trezoaplex.identity(),
    candyMachine,
    candyMachineAuthority = trezoaplex.identity(),
  } = params;

  // Programs.
  const candyMachineProgram = trezoaplex.programs().getCandyMachine(programs);
  const candyGuardProgram = trezoaplex.programs().getCandyGuard(programs);

  return TransactionBuilder.make()
    .setFeePayer(payer)
    .add({
      instruction: createUnwrapInstruction(
        {
          candyGuard,
          authority: candyGuardAuthority.publicKey,
          candyMachine,
          candyMachineProgram: candyMachineProgram.address,
          candyMachineAuthority: candyMachineAuthority.publicKey,
        },
        candyGuardProgram.address
      ),
      signers: [candyGuardAuthority, candyMachineAuthority],
      key: params.unwrapCandyGuardInstructionKey ?? 'unwrapCandyGuard',
    });
};
