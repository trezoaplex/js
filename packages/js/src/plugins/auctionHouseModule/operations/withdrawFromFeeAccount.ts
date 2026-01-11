import {
  createWithdrawFromFeeInstruction,
  WithdrawFromFeeInstructionAccounts,
} from '@trezoaplex-foundation/tpl-auction-house';
import { SendAndConfirmTransactionResponse } from '../../rpcModule';
import { AuctionHouse } from '../models';
import type { Trezoaplex } from '@/Trezoaplex';
import {
  Operation,
  OperationHandler,
  OperationScope,
  Signer,
  SolAmount,
  SplTokenAmount,
  useOperation,
} from '@/types';
import { TransactionBuilder, TransactionBuilderOptions } from '@/utils';

// -----------------
// Operation
// -----------------

const Key = 'WithdrawFromFeeAccountOperation' as const;

/**
 * Transfers funds from Auction House Fee Wallet to the Fee Withdrawal Destination Wallet.
 * By default Fee Withdrawal Destination Wallet is set to `trezoaplex.identity()`.
 *
 * ```ts
 * await trezoaplex
 *   .auctionHouse()
 *   .withdrawFromFeeAccount({ auctionHouse, amount };
 * ```
 *
 * @group Operations
 * @category Constructors
 */
export const withdrawFromFeeAccountOperation =
  useOperation<WithdrawFromFeeAccountOperation>(Key);

/**
 * @group Operations
 * @category Types
 */
export type WithdrawFromFeeAccountOperation = Operation<
  typeof Key,
  WithdrawFromFeeAccountInput,
  WithdrawFromFeeAccountOutput
>;

/**
 * @group Operations
 * @category Inputs
 */
export type WithdrawFromFeeAccountInput = {
  /**
   * The Auction House from which to transfer funds from the fee wallet to the fee withdrawal destination wallet.
   * `feeWithdrawalDestinationAddress` is set on Auction House creation, but you can also change it via the `update` operation.
   * */
  auctionHouse: Pick<
    AuctionHouse,
    | 'address'
    | 'authorityAddress'
    | 'feeWithdrawalDestinationAddress'
    | 'feeAccountAddress'
  >;

  /**
   * The Auction House authority.
   *
   * @defaultValue `trezoaplex.identity()`
   */
  authority?: Signer;

  /**
   * Amount of funds to withdraw.
   * This can either be in TRZ or in the TPL token used by the Auction House as a currency.
   */
  amount: SolAmount | SplTokenAmount;
};

/**
 * @group Operations
 * @category Outputs
 */
export type WithdrawFromFeeAccountOutput = {
  /** The blockchain response from sending and confirming the transaction. */
  response: SendAndConfirmTransactionResponse;
};

/**
 * @group Operations
 * @category Handlers
 */
export const withdrawFromFeeAccountOperationHandler: OperationHandler<WithdrawFromFeeAccountOperation> =
  {
    handle: async (
      operation: WithdrawFromFeeAccountOperation,
      trezoaplex: Trezoaplex,
      scope: OperationScope
    ) =>
      withdrawFromFeeAccountBuilder(
        trezoaplex,
        operation.input,
        scope
      ).sendAndConfirm(trezoaplex, scope.confirmOptions),
  };

// -----------------
// Builder
// -----------------

/**
 * @group Transaction Builders
 * @category Inputs
 */
export type WithdrawFromFeeAccountBuilderParams = Omit<
  WithdrawFromFeeAccountInput,
  'confirmOptions'
> & {
  instructionKey?: string;
};

/**
 * @group Transaction Builders
 * @category Contexts
 */
export type WithdrawFromFeeAccountBuilderContext = Omit<
  WithdrawFromFeeAccountOutput,
  'response'
>;

/**
 * Transfers funds from Auction House Fee Wallet to the Fee Withdrawal Destination Wallet.
 * By default Fee Withdrawal Destination Wallet is set to `trezoaplex.identity()`.
 *
 * ```ts
 * const transactionBuilder = trezoaplex
 *   .auctionHouse()
 *   .builders()
 *   .withdrawFromFeeAccount({ auctionHouse, amount });
 * ```
 *
 * @group Transaction Builders
 * @category Constructors
 */
export const withdrawFromFeeAccountBuilder = (
  trezoaplex: Trezoaplex,
  params: WithdrawFromFeeAccountBuilderParams,
  options: TransactionBuilderOptions = {}
): TransactionBuilder<WithdrawFromFeeAccountBuilderContext> => {
  // Data.
  const { payer = trezoaplex.rpc().getDefaultFeePayer() } = options;
  const {
    auctionHouse,
    amount,
    instructionKey,
    authority = trezoaplex.identity(),
  } = params;

  // Accounts.
  const accounts: WithdrawFromFeeInstructionAccounts = {
    authority: auctionHouse.authorityAddress,
    feeWithdrawalDestination: auctionHouse.feeWithdrawalDestinationAddress,
    auctionHouse: auctionHouse.address,
    auctionHouseFeeAccount: auctionHouse.feeAccountAddress,
  };

  // Withdraw From Fee Instruction.
  const withdrawFromFeeInstruction = createWithdrawFromFeeInstruction(
    accounts,
    { amount: amount.basisPoints }
  );

  // Signers.
  return (
    TransactionBuilder.make()
      .setFeePayer(payer)

      // Withdraw From Fee.
      .add({
        instruction: withdrawFromFeeInstruction,
        signers: [authority],
        key: instructionKey ?? 'withdrawFromFeeAccount',
      })
  );
};
