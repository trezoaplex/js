import {
  VerificationArgs,
  createUnverifyCollectionInstruction,
  createUnverifyInstruction,
  createUnverifySizedCollectionItemInstruction,
} from '@trezoaplex-foundation/tpl-token-metadata';
import { PublicKey, SYSVAR_INSTRUCTIONS_PUBKEY } from '@trezoa/web3.js';
import { SendAndConfirmTransactionResponse } from '../../rpcModule';
import { Trezoaplex } from '@/Trezoaplex';
import {
  Operation,
  OperationHandler,
  OperationScope,
  Signer,
  useOperation,
} from '@/types';
import { TransactionBuilder, TransactionBuilderOptions } from '@/utils';

// -----------------
// Operation
// -----------------

const Key = 'UnverifyNftCollectionOperation' as const;

/**
 * Unverifies the collection of an NFT or SFT.
 *
 * ```ts
 * await trezoaplex
 *   .nfts()
 *   .unverifyCollection({ mintAddress, collectionMintAddress };
 * ```
 *
 * @group Operations
 * @category Constructors
 */
export const unverifyNftCollectionOperation =
  useOperation<UnverifyNftCollectionOperation>(Key);

/**
 * @group Operations
 * @category Types
 */
export type UnverifyNftCollectionOperation = Operation<
  typeof Key,
  UnverifyNftCollectionInput,
  UnverifyNftCollectionOutput
>;

/**
 * @group Operations
 * @category Inputs
 */
export type UnverifyNftCollectionInput = {
  /** The address of the mint account. */
  mintAddress: PublicKey;

  /** The mint address of the collection NFT. */
  collectionMintAddress: PublicKey;

  /**
   * An authority that can verify and unverify collection items
   * from the provided `collectionMintAddress`.
   *
   * @defaultValue `trezoaplex.identity()`
   */
  collectionAuthority?: Signer;

  /**
   * Whether or not the provided `collectionMintAddress` is a
   * sized collection (as opposed to a legacy collection).
   *
   * @defaultValue `true`
   */
  isSizedCollection?: boolean;

  /**
   * Whether or not the provided `collectionAuthority` is a delegated
   * collection authority, i.e. it was approved by the update authority.
   *
   * - `false` means the collection authority is the update authority of the collection.
   * - `legacyDelegate` means the collection authority is a delegate that was approved
   *  using the legacy `trezoaplex.nfts().approveCollectionAuthority()` operation.
   * - `metadataDelegate` means the collection authority is a delegate that was approved
   *  using the new `trezoaplex.nfts().delegate()` operation.
   * - `true` is equivalent to `legacyDelegate` for backwards compatibility.
   *
   * @defaultValue `false`
   */
  isDelegated?: boolean | 'legacyDelegate' | 'metadataDelegate';

  /**
   * The update authority of the Collection NFT.
   *
   * This is used to compute the metadata delegate record when
   * `isDelegated` is equal to `"metadataDelegate"`.
   *
   * @defaultValue `trezoaplex.identity().publicKey`
   */
  collectionUpdateAuthority?: PublicKey;
};

/**
 * @group Operations
 * @category Outputs
 */
export type UnverifyNftCollectionOutput = {
  /** The blockchain response from sending and confirming the transaction. */
  response: SendAndConfirmTransactionResponse;
};

/**
 * @group Operations
 * @category Handlers
 */
export const unverifyNftCollectionOperationHandler: OperationHandler<UnverifyNftCollectionOperation> =
  {
    handle: async (
      operation: UnverifyNftCollectionOperation,
      trezoaplex: Trezoaplex,
      scope: OperationScope
    ): Promise<UnverifyNftCollectionOutput> => {
      return unverifyNftCollectionBuilder(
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
export type UnverifyNftCollectionBuilderParams = Omit<
  UnverifyNftCollectionInput,
  'confirmOptions'
> & {
  /** A key to distinguish the instruction that unverifies the collection. */
  instructionKey?: string;
};

/**
 * Unverifies the collection of an NFT or SFT.
 *
 * ```ts
 * const transactionBuilder = trezoaplex
 *   .nfts()
 *   .builders()
 *   .unverifyCollection({ mintAddress, collectionMintAddress });
 * ```
 *
 * @group Transaction Builders
 * @category Constructors
 */
export const unverifyNftCollectionBuilder = (
  trezoaplex: Trezoaplex,
  params: UnverifyNftCollectionBuilderParams,
  options: TransactionBuilderOptions = {}
): TransactionBuilder => {
  const { programs, payer = trezoaplex.rpc().getDefaultFeePayer() } = options;
  const {
    mintAddress,
    collectionMintAddress,
    isSizedCollection = true,
    isDelegated = false,
    collectionAuthority = trezoaplex.identity(),
    collectionUpdateAuthority = trezoaplex.identity().publicKey,
  } = params;

  // Programs.
  const systemProgram = trezoaplex.programs().getSystem(programs);
  const tokenMetadataProgram = trezoaplex.programs().getTokenMetadata(programs);

  // Accounts.
  const metadata = trezoaplex.nfts().pdas().metadata({
    mint: mintAddress,
    programs,
  });
  const collectionMetadata = trezoaplex.nfts().pdas().metadata({
    mint: collectionMintAddress,
    programs,
  });
  const collectionEdition = trezoaplex.nfts().pdas().masterEdition({
    mint: collectionMintAddress,
    programs,
  });

  if (isDelegated === 'legacyDelegate' || isDelegated === true) {
    const accounts = {
      metadata,
      collectionAuthority: collectionAuthority.publicKey,
      payer: payer.publicKey,
      collectionMint: collectionMintAddress,
      collection: collectionMetadata,
      collectionMasterEditionAccount: collectionEdition,
      collectionAuthorityRecord: trezoaplex
        .nfts()
        .pdas()
        .collectionAuthorityRecord({
          mint: collectionMintAddress,
          collectionAuthority: collectionAuthority.publicKey,
          programs,
        }),
    };

    const instruction = isSizedCollection
      ? createUnverifySizedCollectionItemInstruction(
          accounts,
          tokenMetadataProgram.address
        )
      : createUnverifyCollectionInstruction(
          accounts,
          tokenMetadataProgram.address
        );

    return TransactionBuilder.make()
      .setFeePayer(payer)
      .add({
        instruction,
        signers: [payer, collectionAuthority],
        key: params.instructionKey ?? 'unverifyCollection',
      });
  }

  const delegateRecord =
    isDelegated === 'metadataDelegate'
      ? trezoaplex.nfts().pdas().metadataDelegateRecord({
          mint: collectionMintAddress,
          type: 'CollectionV1',
          updateAuthority: collectionUpdateAuthority,
          delegate: collectionAuthority.publicKey,
          programs,
        })
      : undefined;

  return TransactionBuilder.make()
    .setFeePayer(payer)
    .add({
      instruction: createUnverifyInstruction(
        {
          authority: collectionAuthority.publicKey,
          delegateRecord,
          metadata,
          collectionMint: collectionMintAddress,
          collectionMetadata,
          systemProgram: systemProgram.address,
          sysvarInstructions: SYSVAR_INSTRUCTIONS_PUBKEY,
        },
        { verificationArgs: VerificationArgs.CollectionV1 },
        tokenMetadataProgram.address
      ),
      signers: [collectionAuthority],
      key: params.instructionKey ?? 'unverifyCollection',
    });
};
