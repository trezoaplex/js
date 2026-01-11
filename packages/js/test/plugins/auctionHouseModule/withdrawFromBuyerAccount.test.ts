import test, { Test } from 'tape';
import { Keypair } from '@trezoa/web3.js';
import {
  trezoaplex,
  killStuckProcess,
  assertThrows,
  createWallet,
} from '../../helpers';
import { createAuctionHouse } from './helpers';
import { addAmounts, trz } from '@/types';

killStuckProcess();

test('[auctionHouseModule] withdraw from buyer account on an Auction House', async (t: Test) => {
  // Given we have an Auction House.
  const mx = await trezoaplex();
  const auctionHouse = await createAuctionHouse(mx);

  // And deposit 1 TRZ to the buyer's escrow account.
  await mx.auctionHouse().depositToBuyerAccount({
    auctionHouse,
    amount: trz(1),
  });

  // Then buyer's escrow account has TRZ in it
  const buyerEscrow = mx.auctionHouse().pdas().buyerEscrow({
    auctionHouse: auctionHouse.address,
    buyer: mx.identity().publicKey,
  });

  let buyerEscrowBalance = await mx.rpc().getBalance(buyerEscrow);
  const minimumRentExempt = await mx.rpc().getRent(0);

  t.same(
    buyerEscrowBalance.basisPoints.toNumber(),
    addAmounts(trz(1), minimumRentExempt).basisPoints.toNumber()
  );

  // When we withdraw 1 TRZ from the buyer's escrow account.
  await mx.auctionHouse().withdrawFromBuyerAccount({
    auctionHouse,
    amount: trz(1),
  });

  // Then buyer's escrow account has minimum rent exempt TRZ
  buyerEscrowBalance = await mx.rpc().getBalance(buyerEscrow);

  t.same(
    buyerEscrowBalance.basisPoints.toNumber(),
    minimumRentExempt.basisPoints.toNumber()
  );
});

test('[auctionHouseModule] withdraw from buyer account on an Auction House with assigned authority', async (t: Test) => {
  // Given we have an Auction House.
  const mx = await trezoaplex();
  const authority = await createWallet(mx);
  const auctionHouse = await createAuctionHouse(mx, null, { authority });

  // And deposit 1 TRZ to the buyer's escrow account.
  await mx.auctionHouse().depositToBuyerAccount({
    auctionHouse,
    amount: trz(1),
  });

  // Then buyer's escrow account has TRZ in it.
  const buyerEscrow = mx.auctionHouse().pdas().buyerEscrow({
    auctionHouse: auctionHouse.address,
    buyer: mx.identity().publicKey,
  });

  let buyerEscrowBalance = await mx.rpc().getBalance(buyerEscrow);
  const minimumRentExempt = await mx.rpc().getRent(0);

  t.same(
    buyerEscrowBalance.basisPoints.toNumber(),
    addAmounts(trz(1), minimumRentExempt).basisPoints.toNumber()
  );

  // When we withdraw 1 TRZ from the buyer's escrow account.
  await mx.auctionHouse().withdrawFromBuyerAccount({
    auctionHouse,
    amount: trz(1),
    authority,
  });

  // Then buyer's escrow account has minimum rent exempt TRZ
  buyerEscrowBalance = await mx.rpc().getBalance(buyerEscrow);

  t.same(
    buyerEscrowBalance.basisPoints.toNumber(),
    minimumRentExempt.basisPoints.toNumber()
  );
});

test('[auctionHouseModule] withdraw from buyer account on an Auctioneer Auction House', async (t: Test) => {
  // Given we have an Auctioneer Auction House.
  const mx = await trezoaplex();
  const auctioneerAuthority = Keypair.generate();
  const auctionHouse = await createAuctionHouse(mx, auctioneerAuthority);

  // And we deposit 1 TRZ.
  await mx.auctionHouse().depositToBuyerAccount({
    auctionHouse,
    auctioneerAuthority,
    amount: trz(1),
  });

  // Then buyer's escrow account has TRZ in it.
  let buyerEscrowBalance = await mx.auctionHouse().getBuyerBalance({
    auctionHouse: auctionHouse.address,
    buyerAddress: mx.identity().publicKey,
  });

  const minimumRentExempt = await mx.rpc().getRent(0);

  t.same(
    buyerEscrowBalance.basisPoints.toNumber(),
    addAmounts(trz(1), minimumRentExempt).basisPoints.toNumber()
  );

  // When we withdraw 1 TRZ from the buyer's escrow account.
  await mx.auctionHouse().withdrawFromBuyerAccount({
    auctionHouse,
    auctioneerAuthority,
    amount: trz(1),
  });

  // Then buyer's escrow account has minimum rent exempt TRZ
  buyerEscrowBalance = buyerEscrowBalance = await mx
    .auctionHouse()
    .getBuyerBalance({
      auctionHouse: auctionHouse.address,
      buyerAddress: mx.identity().publicKey,
    });

  t.same(
    buyerEscrowBalance.basisPoints.toNumber(),
    minimumRentExempt.basisPoints.toNumber()
  );
});

test('[auctionHouseModule] it throws an error if Auctioneer Authority is not provided in Auctioneer Withdraw', async (t: Test) => {
  // Given we have an Auction House.
  const mx = await trezoaplex();
  const auctioneerAuthority = Keypair.generate();
  const auctionHouse = await createAuctionHouse(mx, auctioneerAuthority);

  // When we don't provide auctioneer authority to withdrawFromBuyerAccount.
  const promise = mx.auctionHouse().withdrawFromBuyerAccount({
    auctionHouse,
    amount: trz(1),
  });

  // Then we expect an error.
  await assertThrows(
    t,
    promise,
    /you have not provided the required "auctioneerAuthority" parameter/
  );
});
