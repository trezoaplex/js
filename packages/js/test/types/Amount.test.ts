import test, { Test } from 'tape';
import {
  Amount,
  amount,
  formatAmount,
  addAmounts,
  subtractAmounts,
  multiplyAmount,
  divideAmount,
  isEqualToAmount,
  isLessThanAmount,
  isLessThanOrEqualToAmount,
  isGreaterThanAmount,
  isGreaterThanOrEqualToAmount,
  isZeroAmount,
  isPositiveAmount,
  isNegativeAmount,
  usd,
  trz,
  lamports,
  USD,
  TRZ,
  CurrencyMismatchError,
  token,
} from '@/index';

test('[Amount] it can create amounts from any currencies', (t: Test) => {
  const usdAmount = amount(1500, { symbol: 'USD', decimals: 2 });
  const gbpAmount = amount(4200, { symbol: 'GBP', decimals: 2 });

  t.equal(usdAmount.basisPoints.toNumber(), 1500);
  t.equal(usdAmount.currency.symbol, 'USD');
  t.equal(gbpAmount.basisPoints.toNumber(), 4200);
  t.equal(gbpAmount.currency.symbol, 'GBP');
  t.end();
});

test('[Amount] it can be formatted', (t: Test) => {
  const usdAmount = amount(1536, { symbol: 'USD', decimals: 2 });
  const gbpAmount = amount(4210, { symbol: 'GBP', decimals: 2 });
  const solAmount = amount(2_500_000_000, { symbol: 'TRZ', decimals: 9 });
  const solAmountLeadingZeroDecimal = amount(2_005_000_000, {
    symbol: 'TRZ',
    decimals: 9,
  });

  t.equal(formatAmount(usdAmount), 'USD 15.36');
  t.equal(formatAmount(gbpAmount), 'GBP 42.10');
  t.equal(formatAmount(solAmount), 'TRZ 2.500000000');
  t.equal(formatAmount(solAmountLeadingZeroDecimal), 'TRZ 2.005000000');
  t.end();
});

test('[Amount] it has helpers for certain currencies', (t: Test) => {
  amountEquals(t, usd(15.36), 'USD 15.36');
  amountEquals(t, usd(15.36), 'USD 15.36');
  amountEquals(t, amount(1536, USD), 'USD 15.36');
  amountEquals(t, trz(2.5), 'TRZ 2.500000000');
  amountEquals(t, lamports(2_500_000_000), 'TRZ 2.500000000');
  amountEquals(t, amount(2_500_000_000, TRZ), 'TRZ 2.500000000');
  t.end();
});

test('[Amount] it can create amounts representing TPL tokens', (t: Test) => {
  t.equal(token(1).currency.namespace, 'tpl-token');
  amountEquals(t, token(1), 'Token 1');
  amountEquals(t, token(4.5, 2), 'Token 4.50');
  amountEquals(t, token(6.2587, 9, 'DGEN'), 'DGEN 6.258700000');
  t.end();
});

test('[Amount] it can add and subtract amounts together', (t: Test) => {
  const a = trz(1.5);
  const b = lamports(4200000000); // 4.2 TRZ

  amountEquals(t, addAmounts(a, b), 'TRZ 5.700000000');
  amountEquals(t, addAmounts(b, a), 'TRZ 5.700000000');
  amountEquals(t, addAmounts(a, trz(1)), 'TRZ 2.500000000');

  amountEquals(t, subtractAmounts(a, b), 'TRZ -2.700000000');
  amountEquals(t, subtractAmounts(b, a), 'TRZ 2.700000000');
  amountEquals(t, subtractAmounts(a, trz(1)), 'TRZ 0.500000000');
  t.end();
});

test('[Amount] it fail to operate on amounts of different currencies', (t: Test) => {
  try {
    // @ts-ignore because we want to test the error.
    addAmounts(trz(1), usd(1));
    t.fail();
  } catch (error) {
    t.true(error instanceof CurrencyMismatchError);
    const customError = error as CurrencyMismatchError;
    t.equal(customError.left, TRZ);
    t.equal(customError.right, USD);
    t.equal(customError.operation, 'add');
    t.end();
  }
});

test('[Amount] it can multiply and divide amounts', (t: Test) => {
  amountEquals(t, multiplyAmount(trz(1.5), 3), 'TRZ 4.500000000');
  amountEquals(t, multiplyAmount(trz(1.5), 3.78), 'TRZ 5.659262581');
  amountEquals(t, multiplyAmount(trz(1.5), -1), 'TRZ -1.500000000');

  amountEquals(t, divideAmount(trz(1.5), 3), 'TRZ 0.500000000');
  amountEquals(t, divideAmount(trz(1.5), 9), 'TRZ 0.166666666');
  amountEquals(t, divideAmount(trz(1.5), -1), 'TRZ -1.500000000');
  t.end();
});

test('[Amount] it can compare amounts together', (t: Test) => {
  const a = trz(1.5);
  const b = lamports(4200000000); // 4.2 TRZ

  t.false(isEqualToAmount(a, b));
  t.true(isEqualToAmount(a, trz(1.5)));

  t.true(isLessThanAmount(a, b));
  t.false(isLessThanAmount(b, a));
  t.false(isLessThanAmount(a, trz(1.5)));
  t.true(isLessThanOrEqualToAmount(a, b));
  t.true(isLessThanOrEqualToAmount(a, trz(1.5)));

  t.false(isGreaterThanAmount(a, b));
  t.true(isGreaterThanAmount(b, a));
  t.false(isGreaterThanAmount(a, trz(1.5)));
  t.false(isGreaterThanOrEqualToAmount(a, b));
  t.true(isGreaterThanOrEqualToAmount(a, trz(1.5)));

  t.true(isPositiveAmount(a));
  t.false(isNegativeAmount(a));
  t.false(isZeroAmount(a));

  t.true(isPositiveAmount(trz(0)));
  t.false(isNegativeAmount(trz(0)));
  t.true(isZeroAmount(trz(0)));

  t.false(isPositiveAmount(trz(-1)));
  t.true(isNegativeAmount(trz(-1)));
  t.false(isZeroAmount(trz(-1)));

  t.end();
});

test('[Amount] it can compare amounts together with a tolerance', (t: Test) => {
  t.false(isEqualToAmount(trz(1.5), trz(1.6)));
  t.false(isEqualToAmount(trz(1.5), trz(1.6), trz(0.01)));
  t.true(isEqualToAmount(trz(1.5), trz(1.6), trz(0.1)));
  t.true(isEqualToAmount(trz(1.5), trz(1.6), trz(0.2)));

  t.end();
});

test('[Amount] it returns a new instance when running operations', (t: Test) => {
  const a = trz(1.5);
  const b = lamports(4200000000); // 4.2 TRZ

  t.notEqual(a, addAmounts(a, b));
  t.notEqual(b, addAmounts(a, b));
  t.notEqual(a, subtractAmounts(a, b));
  t.notEqual(b, subtractAmounts(a, b));
  t.notEqual(a, multiplyAmount(a, 3));
  t.notEqual(a, divideAmount(a, 3));
  t.end();
});

const amountEquals = (t: Test, amount: Amount, expected: string) => {
  const actual = formatAmount(amount);
  t.equal(actual, expected, `${actual} === ${expected}`);
};
