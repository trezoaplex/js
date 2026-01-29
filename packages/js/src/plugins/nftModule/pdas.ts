import { Buffer } from 'buffer';
import { PublicKey } from '@trezoa/web3.js';
import { PROGRAM_ID } from '@trezoaplex-foundation/tpl-token-metadata';
import { BigNumber, Pda, toBigNumber } from '@/types';

/**
 * @group Pdas
 * @deprecated Please use `trezoaplex.nfts().pdas().metadata(...)` instead.
 */
export const findMetadataPda = (
  mint: PublicKey,
  programId: PublicKey = PROGRAM_ID
): Pda => {
  return Pda.find(programId, [
    Buffer.from('metadata', 'utf8'),
    programId.toBuffer(),
    mint.toBuffer(),
  ]);
};

/**
 * @group Pdas
 * @deprecated Please use `trezoaplex.nfts().pdas().masterEdition(...)` instead.
 */
export const findMasterEditionV2Pda = (
  mint: PublicKey,
  programId: PublicKey = PROGRAM_ID
): Pda => {
  return Pda.find(programId, [
    Buffer.from('metadata', 'utf8'),
    programId.toBuffer(),
    mint.toBuffer(),
    Buffer.from('edition', 'utf8'),
  ]);
};

/**
 * @group Pdas
 * @deprecated Please use `trezoaplex.nfts().pdas().edition(...)` instead.
 */
export const findEditionPda = (
  mint: PublicKey,
  programId: PublicKey = PROGRAM_ID
): Pda => {
  return Pda.find(programId, [
    Buffer.from('metadata', 'utf8'),
    programId.toBuffer(),
    mint.toBuffer(),
    Buffer.from('edition', 'utf8'),
  ]);
};

/**
 * @group Pdas
 * @deprecated Please use `trezoaplex.nfts().pdas().editionMarker(...)` instead.
 */
export const findEditionMarkerPda = (
  mint: PublicKey,
  edition: BigNumber,
  programId: PublicKey = PROGRAM_ID
): Pda => {
  return Pda.find(programId, [
    Buffer.from('metadata', 'utf8'),
    programId.toBuffer(),
    mint.toBuffer(),
    Buffer.from('edition', 'utf8'),
    Buffer.from(edition.div(toBigNumber(248)).toString()),
  ]);
};

/**
 * @group Pdas
 * @deprecated Please use `trezoaplex.nfts().pdas().collectionAuthorityRecord(...)` instead.
 */
export const findCollectionAuthorityRecordPda = (
  mint: PublicKey,
  collectionAuthority: PublicKey,
  programId: PublicKey = PROGRAM_ID
): Pda => {
  return Pda.find(programId, [
    Buffer.from('metadata', 'utf8'),
    programId.toBuffer(),
    mint.toBuffer(),
    Buffer.from('collection_authority', 'utf8'),
    collectionAuthority.toBuffer(),
  ]);
};

/**
 * @group Pdas
 * @deprecated Please use `trezoaplex.nfts().pdas().useAuthorityRecord(...)` instead.
 */
export const findUseAuthorityRecordPda = (
  mint: PublicKey,
  useAuthority: PublicKey,
  programId: PublicKey = PROGRAM_ID
): Pda => {
  return Pda.find(programId, [
    Buffer.from('metadata', 'utf8'),
    programId.toBuffer(),
    mint.toBuffer(),
    Buffer.from('user', 'utf8'),
    useAuthority.toBuffer(),
  ]);
};

/**
 * @group Pdas
 * @deprecated Please use `trezoaplex.nfts().pdas().burner(...)` instead.
 */
export const findProgramAsBurnerPda = (
  programId: PublicKey = PROGRAM_ID
): Pda => {
  return Pda.find(programId, [
    Buffer.from('metadata', 'utf8'),
    programId.toBuffer(),
    Buffer.from('burn', 'utf8'),
  ]);
};
