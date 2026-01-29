import type { PublicKey } from '@trezoa/web3.js';
import { AuctionHouse, Listing } from '../models';
import type { Trezoaplex } from '@/Trezoaplex';
import {
  Operation,
  OperationHandler,
  OperationScope,
  useOperation,
} from '@/types';

// -----------------
// Operation
// -----------------

const Key = 'FindListingByTradeStateOperation' as const;

/**
 * Finds a Listing by its trade state address.
 *
 * ```ts
 * const nft = await trezoaplex
 *   .auctionHouse()
 *   .findListingByTradeState({ tradeStateAddress, auctionHouse };
 * ```
 *
 * @group Operations
 * @category Constructors
 */
export const findListingByTradeStateOperation =
  useOperation<FindListingByTradeStateOperation>(Key);

/**
 * @group Operations
 * @category Types
 */
export type FindListingByTradeStateOperation = Operation<
  typeof Key,
  FindListingByTradeStateInput,
  Listing
>;

/**
 * @group Operations
 * @category Inputs
 */
export type FindListingByTradeStateInput = {
  /** Seller trade state PDA account encoding the listing order. */
  tradeStateAddress: PublicKey;

  /** A model of the Auction House related to this listing. */
  auctionHouse: AuctionHouse;

  /**
   * Whether or not we should fetch the JSON Metadata for the NFT or SFT.
   *
   * @defaultValue `true`
   */
  loadJsonMetadata?: boolean;
};

/**
 * @group Operations
 * @category Handlers
 */
export const findListingByTradeStateOperationHandler: OperationHandler<FindListingByTradeStateOperation> =
  {
    handle: async (
      operation: FindListingByTradeStateOperation,
      trezoaplex: Trezoaplex,
      scope: OperationScope
    ) => {
      const { tradeStateAddress } = operation.input;

      const receiptAddress = trezoaplex.auctionHouse().pdas().listingReceipt({
        tradeState: tradeStateAddress,
        programs: scope.programs,
      });

      return trezoaplex
        .auctionHouse()
        .findListingByReceipt({ receiptAddress, ...operation.input }, scope);
    },
  };
