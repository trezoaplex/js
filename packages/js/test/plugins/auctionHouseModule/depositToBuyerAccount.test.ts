import test, { Test } from 'tape';
import { Keypair } from '@trezoa/web3.js';
import { trezoaplex, killStuckProcess, assertThrows } from '../../helpers';
import { createAuctionHouse } from './helpers';
import { addAmounts, trz } from '@/types';

killStuckProcess();

test('[auctionHouseModule] deposit to buyer account on an Auction House', async (t: Test) => {
  // Given we have an Auction House.
  const mx = await trezoaplex();

  const auctionHouse = await createAuctionHouse(mx);

  // And we deposit 1 TRZ.
  await mx.auctionHouse().depositToBuyerAccount({
    auctionHouse,
    amount: trz(1),
  });

  // Then buyer's escrow account has 1 TRZ and rent exempt amount in it.
  const buyerEscrowBalance = await mx.auctionHouse().getBuyerBalance({
    auctionHouse: auctionHouse.address,
    buyerAddress: mx.identity().publicKey,
  });

  const minimumRentExempt = await mx.rpc().getRent(0);

  t.same(
    buyerEscrowBalance.basisPoints.toNumber(),
    addAmounts(trz(1), minimumRentExempt).basisPoints.toNumber()
  );
});

test('[auctionHouseModule] deposit to buyer account on an Auctioneer Auction House', async (t: Test) => {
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
  const buyerEscrowBalance = await mx.auctionHouse().getBuyerBalance({
    auctionHouse: auctionHouse.address,
    buyerAddress: mx.identity().publicKey,
  });

  const minimumRentExempt = await mx.rpc().getRent(0);

  t.same(
    buyerEscrowBalance.basisPoints.toNumber(),
    addAmounts(trz(1), minimumRentExempt).basisPoints.toNumber()
  );
});

test('[auctionHouseModule] it throws an error if Auctioneer Authority is not provided in Auctioneer Deposit', async (t: Test) => {
  // Given we have an Auction House.
  const mx = await trezoaplex();
  const auctioneerAuthority = Keypair.generate();

  const auctionHouse = await createAuctionHouse(mx, auctioneerAuthority);

  // When we deposit without providing auctioneer authority.
  const promise = mx.auctionHouse().depositToBuyerAccount({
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
