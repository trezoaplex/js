import {
  approveNftCollectionAuthorityBuilder,
  ApproveNftCollectionAuthorityBuilderParams,
  approveNftDelegateBuilder,
  ApproveNftDelegateBuilderParams,
  approveNftUseAuthorityBuilder,
  ApproveNftUseAuthorityBuilderParams,
  createNftBuilder,
  CreateNftBuilderParams,
  createSftBuilder,
  CreateSftBuilderParams,
  deleteNftBuilder,
  DeleteNftBuilderParams,
  freezeDelegatedNftBuilder,
  FreezeDelegatedNftBuilderParams,
  lockNftBuilder,
  LockNftBuilderParams,
  migrateToSizedCollectionNftBuilder,
  MigrateToSizedCollectionNftBuilderParams,
  mintNftBuilder,
  MintNftBuilderParams,
  printNewEditionBuilder,
  PrintNewEditionBuilderParams,
  revokeNftCollectionAuthorityBuilder,
  RevokeNftCollectionAuthorityBuilderParams,
  revokeNftDelegateBuilder,
  RevokeNftDelegateBuilderParams,
  revokeNftUseAuthorityBuilder,
  RevokeNftUseAuthorityBuilderParams,
  thawDelegatedNftBuilder,
  ThawDelegatedNftBuilderParams,
  transferNftBuilder,
  TransferNftBuilderParams,
  unlockNftBuilder,
  UnlockNftBuilderParams,
  unverifyNftCollectionBuilder,
  UnverifyNftCollectionBuilderParams,
  unverifyNftCreatorBuilder,
  UnverifyNftCreatorBuilderParams,
  updateNftBuilder,
  UpdateNftBuilderParams,
  useNftBuilder,
  UseNftBuilderParams,
  verifyNftCollectionBuilder,
  VerifyNftCollectionBuilderParams,
  verifyNftCreatorBuilder,
  VerifyNftCreatorBuilderParams,
} from './operations';
import type { Trezoaplex } from '@/Trezoaplex';
import { TransactionBuilderOptions } from '@/utils';

/**
 * This client allows you to access the underlying Transaction Builders
 * for the write operations of the NFT module.
 *
 * @see {@link NftClient}
 * @group Module Builders
 * */
export class NftBuildersClient {
  constructor(protected readonly trezoaplex: Trezoaplex) {}

  // -----------------
  // Create, Update and Delete
  // -----------------

  /** {@inheritDoc createNftBuilder} */
  create(input: CreateNftBuilderParams, options?: TransactionBuilderOptions) {
    return createNftBuilder(this.trezoaplex, input, options);
  }

  /** {@inheritDoc createSftBuilder} */
  createSft(
    input: CreateSftBuilderParams,
    options?: TransactionBuilderOptions
  ) {
    return createSftBuilder(this.trezoaplex, input, options);
  }

  /** {@inheritDoc printNewEditionBuilder} */
  printNewEdition(
    input: PrintNewEditionBuilderParams,
    options?: TransactionBuilderOptions
  ) {
    return printNewEditionBuilder(this.trezoaplex, input, options);
  }

  /** {@inheritDoc updateNftBuilder} */
  update(input: UpdateNftBuilderParams, options?: TransactionBuilderOptions) {
    return updateNftBuilder(this.trezoaplex, input, options);
  }

  /** {@inheritDoc deleteNftBuilder} */
  delete(input: DeleteNftBuilderParams, options?: TransactionBuilderOptions) {
    return deleteNftBuilder(this.trezoaplex, input, options);
  }

  // -----------------
  // Delegates
  // -----------------

  /** {@inheritDoc approveNftDelegateBuilder} */
  delegate(
    input: ApproveNftDelegateBuilderParams,
    options?: TransactionBuilderOptions
  ) {
    return approveNftDelegateBuilder(this.trezoaplex, input, options);
  }

  /** {@inheritDoc revokeNftDelegateBuilder} */
  revoke(
    input: RevokeNftDelegateBuilderParams,
    options?: TransactionBuilderOptions
  ) {
    return revokeNftDelegateBuilder(this.trezoaplex, input, options);
  }

  // -----------------
  // Use
  // -----------------

  /** {@inheritDoc useNftBuilder} */
  use(input: UseNftBuilderParams, options?: TransactionBuilderOptions) {
    return useNftBuilder(this.trezoaplex, input, options);
  }

  /** {@inheritDoc approveNftUseAuthorityBuilder} */
  approveUseAuthority(
    input: ApproveNftUseAuthorityBuilderParams,
    options?: TransactionBuilderOptions
  ) {
    return approveNftUseAuthorityBuilder(this.trezoaplex, input, options);
  }

  /** {@inheritDoc revokeNftUseAuthorityBuilder} */
  revokeUseAuthority(
    input: RevokeNftUseAuthorityBuilderParams,
    options?: TransactionBuilderOptions
  ) {
    return revokeNftUseAuthorityBuilder(this.trezoaplex, input, options);
  }

  // -----------------
  // Creators
  // -----------------

  /** {@inheritDoc verifyNftCreatorBuilder} */
  verifyCreator(
    input: VerifyNftCreatorBuilderParams,
    options?: TransactionBuilderOptions
  ) {
    return verifyNftCreatorBuilder(this.trezoaplex, input, options);
  }

  /** {@inheritDoc unverifyNftCreatorBuilder} */
  unverifyCreator(
    input: UnverifyNftCreatorBuilderParams,
    options?: TransactionBuilderOptions
  ) {
    return unverifyNftCreatorBuilder(this.trezoaplex, input, options);
  }

  // -----------------
  // Collections
  // -----------------

  /** {@inheritDoc verifyNftCollectionBuilder} */
  verifyCollection(
    input: VerifyNftCollectionBuilderParams,
    options?: TransactionBuilderOptions
  ) {
    return verifyNftCollectionBuilder(this.trezoaplex, input, options);
  }

  /** {@inheritDoc unverifyNftCollectionBuilder} */
  unverifyCollection(
    input: UnverifyNftCollectionBuilderParams,
    options?: TransactionBuilderOptions
  ) {
    return unverifyNftCollectionBuilder(this.trezoaplex, input, options);
  }

  /** {@inheritDoc approveNftCollectionAuthorityBuilder} */
  approveCollectionAuthority(
    input: ApproveNftCollectionAuthorityBuilderParams,
    options?: TransactionBuilderOptions
  ) {
    return approveNftCollectionAuthorityBuilder(this.trezoaplex, input, options);
  }

  /** {@inheritDoc revokeNftCollectionAuthorityBuilder} */
  revokeCollectionAuthority(
    input: RevokeNftCollectionAuthorityBuilderParams,
    options?: TransactionBuilderOptions
  ) {
    return revokeNftCollectionAuthorityBuilder(this.trezoaplex, input, options);
  }

  /** {@inheritDoc migrateToSizedCollectionNftBuilder} */
  migrateToSizedCollection(
    input: MigrateToSizedCollectionNftBuilderParams,
    options?: TransactionBuilderOptions
  ) {
    return migrateToSizedCollectionNftBuilder(this.trezoaplex, input, options);
  }

  // -----------------
  // Programmables
  // -----------------

  /** {@inheritDoc lockNftBuilder} */
  lock(input: LockNftBuilderParams, options?: TransactionBuilderOptions) {
    return lockNftBuilder(this.trezoaplex, input, options);
  }

  /** {@inheritDoc unlockNftBuilder} */
  unlock(input: UnlockNftBuilderParams, options?: TransactionBuilderOptions) {
    return unlockNftBuilder(this.trezoaplex, input, options);
  }

  // -----------------
  // Token
  // -----------------

  /** {@inheritDoc mintNftBuilder} */
  mint(input: MintNftBuilderParams, options?: TransactionBuilderOptions) {
    return mintNftBuilder(this.trezoaplex, input, options);
  }

  /** {@inheritDoc transferNftBuilder} */
  transfer(
    input: TransferNftBuilderParams,
    options?: TransactionBuilderOptions
  ) {
    return transferNftBuilder(this.trezoaplex, input, options);
  }

  /** {@inheritDoc freezeDelegatedNftBuilder} */
  freezeDelegatedNft(
    input: FreezeDelegatedNftBuilderParams,
    options?: TransactionBuilderOptions
  ) {
    return freezeDelegatedNftBuilder(this.trezoaplex, input, options);
  }

  /** {@inheritDoc thawDelegatedNftBuilder} */
  thawDelegatedNft(
    input: ThawDelegatedNftBuilderParams,
    options?: TransactionBuilderOptions
  ) {
    return thawDelegatedNftBuilder(this.trezoaplex, input, options);
  }
}
