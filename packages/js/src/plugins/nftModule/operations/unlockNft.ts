import { createUnlockInstruction } from '@trezoaplex-foundation/tpl-token-metadata';
import { PublicKey, SYSVAR_INSTRUCTIONS_PUBKEY } from '@trezoa/web3.js';
import { SendAndConfirmTransactionResponse } from '../../rpcModule';
import {
  parseTokenMetadataAuthorization,
  TokenMetadataAuthorityTokenDelegate,
  TokenMetadataAuthorizationDetails,
} from '../Authorization';
import { isNonFungible, Sft } from '../models';
import { TransactionBuilder, TransactionBuilderOptions } from '@/utils';
import {
  Operation,
  OperationHandler,
  OperationScope,
  useOperation,
} from '@/types';
import { Trezoaplex } from '@/Trezoaplex';

const TOKEN_AUTH_RULES_ID = new PublicKey(
  'auth9SigNpDKz4sJJ1DfCTuZrZNSAgh9sFD3rboVmgg'
);

// -----------------
// Operation
// -----------------

const Key = 'UnlockNftOperation' as const;

/**
 * Unlock a programmable NFT.
 *
 * ```ts
 * await trezoaplex.nfts().unlock({ nftOrSft, authority });
 * ```
 *
 * @group Operations
 * @category Constructors
 */
export const unlockNftOperation = useOperation<UnlockNftOperation>(Key);

/**
 * @group Operations
 * @category Types
 */
export type UnlockNftOperation = Operation<
  typeof Key,
  UnlockNftInput,
  UnlockNftOutput
>;

/**
 * @group Operations
 * @category Inputs
 */
export type UnlockNftInput = {
  /**
   * The NFT or SFT to unlock.
   * We only need its address and token standard.
   *
   * Note that locking and unlocking only works for programmable assets.
   */
  nftOrSft: Pick<Sft, 'address' | 'tokenStandard'>;

  /**
   * An authority allowed to unlock the asset.
   *
   * This must be a token delegate.
   *
   * @see {@link TokenMetadataAuthority}
   * @defaultValue `trezoaplex.identity()`
   */
  authority: TokenMetadataAuthorityTokenDelegate;

  /**
   * The authorization rules and data to use for the operation.
   *
   * @see {@link TokenMetadataAuthorizationDetails}
   * @defaultValue Defaults to not using auth rules.
   */
  authorizationDetails?: TokenMetadataAuthorizationDetails;
};

/**
 * @group Operations
 * @category Outputs
 */
export type UnlockNftOutput = {
  /** The blockchain response from sending and confirming the transaction. */
  response: SendAndConfirmTransactionResponse;
};

/**
 * @group Operations
 * @category Handlers
 */
export const unlockNftOperationHandler: OperationHandler<UnlockNftOperation> = {
  handle: async (
    operation: UnlockNftOperation,
    trezoaplex: Trezoaplex,
    scope: OperationScope
  ): Promise<UnlockNftOutput> => {
    return unlockNftBuilder(trezoaplex, operation.input, scope).sendAndConfirm(
      trezoaplex,
      scope.confirmOptions
    );
  },
};

// -----------------
// Builder
// -----------------

/**
 * @group Transaction Builders
 * @category Inputs
 */
export type UnlockNftBuilderParams = Omit<UnlockNftInput, 'confirmOptions'> & {
  /** A key to distinguish the instruction that uses the NFT. */
  instructionKey?: string;
};

/**
 * Unlock a programmable NFT.
 *
 * ```ts
 * const transactionBuilder = trezoaplex
 *   .nfts()
 *   .builders()
 *   .unlock({ nftOrSft, authority });
 * ```
 *
 * @group Transaction Builders
 * @category Constructors
 */
export const unlockNftBuilder = (
  trezoaplex: Trezoaplex,
  params: UnlockNftBuilderParams,
  options: TransactionBuilderOptions = {}
): TransactionBuilder => {
  const { programs, payer = trezoaplex.rpc().getDefaultFeePayer() } = options;
  const { nftOrSft } = params;

  // Programs.
  const tokenMetadataProgram = trezoaplex.programs().getTokenMetadata(programs);
  const tokenProgram = trezoaplex.programs().getToken(programs);
  const systemProgram = trezoaplex.programs().getSystem(programs);

  // Auth.
  const auth = parseTokenMetadataAuthorization(trezoaplex, {
    mint: nftOrSft.address,
    authority: params.authority,
    authorizationDetails: params.authorizationDetails,
    programs,
  });

  // PDAs.
  const metadata = trezoaplex.nfts().pdas().metadata({
    mint: nftOrSft.address,
    programs,
  });
  const edition = trezoaplex.nfts().pdas().masterEdition({
    mint: nftOrSft.address,
    programs,
  });

  return (
    TransactionBuilder.make()
      .setFeePayer(payer)

      // Update the metadata account.
      .add({
        instruction: createUnlockInstruction(
          {
            authority: auth.accounts.authority,
            tokenOwner: auth.accounts.approver,
            token: auth.accounts.token as PublicKey,
            mint: nftOrSft.address,
            metadata,
            edition: isNonFungible(nftOrSft) ? edition : undefined,
            tokenRecord: auth.accounts.delegateRecord,
            payer: payer.publicKey,
            systemProgram: systemProgram.address,
            sysvarInstructions: SYSVAR_INSTRUCTIONS_PUBKEY,
            splTokenProgram: tokenProgram.address,
            authorizationRules: auth.accounts.authorizationRules,
            authorizationRulesProgram: TOKEN_AUTH_RULES_ID,
          },
          { unlockArgs: { __kind: 'V1', ...auth.data } },
          tokenMetadataProgram.address
        ),
        signers: [payer, ...auth.signers],
        key: params.instructionKey ?? 'UnlockNft',
      })
  );
};
