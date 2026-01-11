import test, { Test } from 'tape';
import { trezoaplex, killStuckProcess, createWallet } from '../../helpers';
import { trz, toPublicKey } from '@/types';

killStuckProcess();

test('[auctionHouseModule] withdraw from fee account on an Auction House', async (t: Test) => {
  // Given we have an Auction House and airdropped 100 TRZ to fee account.
  const mx = await trezoaplex();
  const payer = await createWallet(mx);

  const { auctionHouse } = await mx
    .auctionHouse()
    .create(
      { sellerFeeBasisPoints: 200 },
      { payer, confirmOptions: { skipPreflight: true } }
    );

  // And withdrawal destination has 100 TRZ.
  const originalFeeWithdrawalDestinationBalance = await mx
    .rpc()
    .getBalance(toPublicKey(auctionHouse.feeWithdrawalDestinationAddress));

  t.same(
    originalFeeWithdrawalDestinationBalance.basisPoints.toNumber(),
    trz(100).basisPoints.toNumber()
  );

  await mx.rpc().airdrop(auctionHouse.feeAccountAddress, trz(100));

  // When we withdraw 1 TRZ from fee account.
  await mx
    .auctionHouse()
    .withdrawFromFeeAccount({ auctionHouse, amount: trz(1) }, { payer });

  // Then fee account has 99 TRZ in it.
  const feeAccountBalance = await mx
    .rpc()
    .getBalance(auctionHouse.feeAccountAddress);

  t.same(
    feeAccountBalance.basisPoints.toNumber(),
    trz(99).basisPoints.toNumber()
  );

  // And withdrawal destination account got 1 TRZ more after withdrawal.
  const feeWithdrawalDestinationBalance = await mx
    .rpc()
    .getBalance(toPublicKey(auctionHouse.feeWithdrawalDestinationAddress));

  t.same(
    feeWithdrawalDestinationBalance.basisPoints.toNumber(),
    trz(101).basisPoints.toNumber()
  );
});

test('[auctionHouseModule] withdraw from fee account to a different wallet on an Auction House', async (t: Test) => {
  // Given we have an Auction House and airdropped 100 TRZ to fee destination account.
  const mx = await trezoaplex();
  const feeWithdrawalDestination = await createWallet(mx);

  const { auctionHouse } = await mx.auctionHouse().create({
    sellerFeeBasisPoints: 200,
    feeWithdrawalDestination: toPublicKey(feeWithdrawalDestination),
  });

  await mx.rpc().airdrop(auctionHouse.feeAccountAddress, trz(100));

  // When we withdraw 1 TRZ from fee account.
  await mx.auctionHouse().withdrawFromFeeAccount({
    auctionHouse,
    amount: trz(1),
  });

  // Then withdrawal destination account has 101 TRZ in it.
  const feeWithdrawalDestinationBalance = await mx
    .rpc()
    .getBalance(toPublicKey(feeWithdrawalDestination));

  t.same(
    feeWithdrawalDestinationBalance.basisPoints.toNumber(),
    trz(101).basisPoints.toNumber()
  );
});
