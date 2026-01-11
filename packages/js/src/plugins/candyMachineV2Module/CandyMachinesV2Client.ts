import type { PublicKey } from '@trezoa/web3.js';
import { CandyMachinesV2BuildersClient } from './CandyMachinesV2BuildersClient';
import { CandyMachineV2 } from './models';
import {
  CreateCandyMachineV2Input,
  createCandyMachineV2Operation,
  DeleteCandyMachineV2Input,
  deleteCandyMachineV2Operation,
  FindCandyMachineV2ByAddressInput,
  findCandyMachineV2ByAddressOperation,
  FindCandyMachinesV2ByPublicKeyFieldInput,
  findCandyMachinesV2ByPublicKeyFieldOperation,
  FindMintedNftsByCandyMachineV2Input,
  findMintedNftsByCandyMachineV2Operation,
  InsertItemsToCandyMachineV2Input,
  insertItemsToCandyMachineV2Operation,
  MintCandyMachineV2Input,
  mintCandyMachineV2Operation,
  UpdateCandyMachineV2Input,
  updateCandyMachineV2Operation,
} from './operations';
import { OperationOptions, toPublicKey } from '@/types';
import type { Trezoaplex } from '@/Trezoaplex';

/**
 * This is a client for the Candy Machine module.
 *
 * It enables us to interact with the Candy Machine program in order to
 * create, update and delete Candy Machines as well as mint from them.
 *
 * You may access this client via the `candyMachinesV2()` method of your `Trezoaplex` instance.
 *
 * ```ts
 * const candyMachineV2Client = trezoaplex.candyMachinesV2();
 * ```
 *
 * @exatple
 * You can create a new Candy Machine with minimum input like so.
 * By default, the current identity of the Trezoaplex instance will be
 * the authority of the Candy Machine.
 *
 * ```ts
 * const { candyMachine } = await trezoaplex
 *   .candyMachinesV2()
 *   .create({
 *     sellerFeeBasisPoints: 500, // 5% royalties
 *     price: trz(1.3), // 1.3 TRZ
 *     itemsAvailable: toBigNumber(1000), // 1000 items available
 *   };
 * ```
 *
 * @see {@link CandyMachine} The `CandyMachine` model
 * @group Modules
 */
export class CandyMachinesV2Client {
  constructor(readonly trezoaplex: Trezoaplex) {}

  /**
   * You may use the `builders()` client to access the
   * underlying Transaction Builders of this module.
   *
   * ```ts
   * const buildersClient = trezoaplex.candyMachinesV2().builders();
   * ```
   */
  builders() {
    return new CandyMachinesV2BuildersClient(this.trezoaplex);
  }

  /** {@inheritDoc createCandyMachineV2Operation} */
  create(input: CreateCandyMachineV2Input, options?: OperationOptions) {
    return this.trezoaplex
      .operations()
      .execute(createCandyMachineV2Operation(input), options);
  }

  /** {@inheritDoc deleteCandyMachineV2Operation} */
  delete(input: DeleteCandyMachineV2Input, options?: OperationOptions) {
    return this.trezoaplex
      .operations()
      .execute(deleteCandyMachineV2Operation(input), options);
  }

  /** {@inheritDoc findCandyMachinesV2ByPublicKeyFieldOperation} */
  findAllBy(
    input: FindCandyMachinesV2ByPublicKeyFieldInput,
    options?: OperationOptions
  ) {
    return this.trezoaplex
      .operations()
      .execute(findCandyMachinesV2ByPublicKeyFieldOperation(input), options);
  }

  /** {@inheritDoc findCandyMachineV2ByAddressOperation} */
  findByAddress(
    input: FindCandyMachineV2ByAddressInput,
    options?: OperationOptions
  ) {
    return this.trezoaplex
      .operations()
      .execute(findCandyMachineV2ByAddressOperation(input), options);
  }

  /** {@inheritDoc findMintedNftsByCandyMachineV2Operation} */
  findMintedNfts(
    input: FindMintedNftsByCandyMachineV2Input,
    options?: OperationOptions
  ) {
    return this.trezoaplex
      .operations()
      .execute(findMintedNftsByCandyMachineV2Operation(input), options);
  }

  /** {@inheritDoc insertItemsToCandyMachineV2Operation} */
  insertItems(
    input: InsertItemsToCandyMachineV2Input,
    options?: OperationOptions
  ) {
    return this.trezoaplex
      .operations()
      .execute(insertItemsToCandyMachineV2Operation(input), options);
  }

  /** {@inheritDoc mintCandyMachineV2Operation} */
  mint(input: MintCandyMachineV2Input, options?: OperationOptions) {
    return this.trezoaplex
      .operations()
      .execute(mintCandyMachineV2Operation(input), options);
  }

  /**
   * Helper method that refetches a given Candy Machine.
   *
   * ```ts
   * const candyMachine = await trezoaplex.candyMachinesV2().refresh(candyMachine);
   * ```
   */
  refresh(
    candyMachine: CandyMachineV2 | PublicKey,
    options?: OperationOptions
  ) {
    return this.findByAddress({ address: toPublicKey(candyMachine) }, options);
  }

  /** {@inheritDoc updateCandyMachineV2Operation} */
  update(input: UpdateCandyMachineV2Input, options?: OperationOptions) {
    return this.trezoaplex
      .operations()
      .execute(updateCandyMachineV2Operation(input), options);
  }
}
