import test, { Test } from 'tape';
import { trezoaplex, killStuckProcess, createWallet } from '../../helpers';
import { createAuctionHouse } from './helpers';
import { trz, toPublicKey } from '@/types';

killStuckProcess();

test('[auctionHouseModule] withdraw from treasury account on an Auction House', async (t: Test) => {
  // Given we have an Auction House with fee that equals 10% and an NFT.
  const mx = await trezoaplex();
  const payer = await createWallet(mx);
  const auctionHouse = await createAuctionHouse(
    mx,
    null,
    { sellerFeeBasisPoints: 1000 },
    { payer }
  );

  // And withdrawal destination has 100 TRZ.
  const originalTreasuryWithdrawalDestinationBalance = await mx
    .rpc()
    .getBalance(toPublicKey(auctionHouse.treasuryWithdrawalDestinationAddress));

  t.same(
    originalTreasuryWithdrawalDestinationBalance.basisPoints.toNumber(),
    trz(100).basisPoints.toNumber()
  );

  // And we airdropped 2 TRZ to the treasury account.
  await mx.rpc().airdrop(auctionHouse.treasuryAccountAddress, trz(2));

  // When we withdraw 1 TRZ from treasury account.
  await mx
    .auctionHouse()
    .withdrawFromTreasuryAccount({ auctionHouse, amount: trz(1) }, { payer });

  // Then treasury account has 1 TRZ in it.
  const treasuryBalance = await mx
    .rpc()
    .getBalance(auctionHouse.treasuryAccountAddress);

  t.same(treasuryBalance.basisPoints.toNumber(), trz(1).basisPoints.toNumber());

  // And withdrawal destination account has 101 TRZ after withdrawal.
  const treasuryWithdrawalDestinationBalance = await mx
    .rpc()
    .getBalance(toPublicKey(auctionHouse.treasuryWithdrawalDestinationAddress));

  t.same(
    treasuryWithdrawalDestinationBalance.basisPoints.toNumber(),
    trz(101).basisPoints.toNumber()
  );
});
