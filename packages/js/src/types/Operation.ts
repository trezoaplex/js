import { Commitment, ConfirmOptions } from '@trezoa/web3.js';
import { Signer } from './Signer';
import { Program } from './Program';
import { Trezoaplex } from '@/Trezoaplex';
import { DisposableScope, RequiredKeys } from '@/utils';

export type KeyOfOperation<T> = T extends Operation<infer N, unknown, unknown>
  ? N
  : never;
export type InputOfOperation<T> = T extends Operation<string, infer I, unknown>
  ? I
  : never;
export type OutputOfOperation<T> = T extends Operation<string, unknown, infer O>
  ? O
  : never;

export type Operation<K extends string, I, O> = {
  key: K;
  input: I;

  // This is necessary for type inference.
  __output?: O;
};

export type OperationConstructor<
  T extends Operation<K, I, O>,
  K extends string = KeyOfOperation<T>,
  I = InputOfOperation<T>,
  O = OutputOfOperation<T>
> = {
  key: string;
  (input: I): T;
};

export type OperationOptions = {
  /**
   * The wallet that should pay for transaction fees and,
   * potentially, rent-exempt fees to create accounts.
   *
   * Defaults to the default fee payer of the RPC module which,
   * itself, defaults to the current identity.
   *
   * You may set this option globally by calling
   * `trezoaplex.rpc.setDefaultFeePayer(payer)`.
   *
   * @defaultValue `trezoaplex.rpc().getDefaultFeePayer()`
   */
  payer?: Signer;

  /**
   * The level of commitment desired when querying
   * the state of the blockchain.
   *
   * @defaultValue Defaults to `undefined` which will use
   * the commitment level set on the `Connection` object.
   */
  commitment?: Commitment;

  /**
   * Options for confirming transactions as defined by
   * the Trezoa web3.js library.
   *
   * @defaultValue { commitment: options.commitment }`
   * if the `commitment` option is set, otherwise `{}`.
   */
  confirmOptions?: ConfirmOptions;

  /**
   * An optional set of programs that override the registered ones.
   *
   * You may set this option globally by calling
   * `trezoaplex.programs().register(programs)`.
   *
   * @defaultValue `[]`
   */
  programs?: Program[];

  /**
   * An abort signal that can be used to cancel the operation
   * should that operation support it.
   *
   * @exatple
   * ```ts
   * // Creates an AbortController that aborts in one second.
   * const abortController = new AbortController();
   * setTimeout(() => abortController.abort(), 1000);
   *
   * // Use the AbortController's signal to cancel the operation after one second.
   * await trezoaplex.nfts().findByMint(input, { signal: abortController.signal });
   * ```
   *
   * @defaultValue Defaults to not using an abort signal.
   */
  signal?: AbortSignal;
};

export type OperationScope = DisposableScope &
  RequiredKeys<OperationOptions, 'payer'>;

export type OperationHandler<
  T extends Operation<K, I, O>,
  K extends string = KeyOfOperation<T>,
  I = InputOfOperation<T>,
  O = OutputOfOperation<T>
> = {
  handle: (
    operation: T,
    trezoaplex: Trezoaplex,
    scope: OperationScope
  ) => O | Promise<O>;
};

/**
 * @group Operations
 * @category Constructors
 */
export const useOperation = <
  T extends Operation<K, I, O>,
  K extends string = KeyOfOperation<T>,
  I = InputOfOperation<T>,
  O = OutputOfOperation<T>
>(
  key: K
): OperationConstructor<T, K, I, O> => {
  const constructor = (input: I) => {
    return {
      key,
      input,
    } as T;
  };
  constructor.key = key;

  return constructor;
};

export const makeConfirmOptionsFinalizedOnMainnet = (
  trezoaplex: Trezoaplex,
  options?: ConfirmOptions
): ConfirmOptions | undefined => {
  return trezoaplex.cluster === 'mainnet-beta'
    ? { ...options, commitment: 'finalized' }
    : options;
};
