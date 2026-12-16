import { expect, test } from '@playwright/test';
import {
  calculateOrderTotals,
  formatCents,
  parseDollarCents,
} from '../../src/utils/checkout-math.js';

test.describe('Checkout monetary math unit tests', () => {
  test('parses dollar labels into exact integer cents', () => {
    expect(parseDollarCents('$29.99')).toBe(2999);
    expect(parseDollarCents('Item total: $39.98')).toBe(3998);
    expect(parseDollarCents('Tax: $3.20')).toBe(320);
  });

  test('computes subtotal, 8% sales tax, and total without float drift', () => {
    // Backpack ($29.99) + Bike Light ($9.99) = $39.98; 8% tax rounds to $3.20
    const summary = calculateOrderTotals([2999, 999]);
    expect(summary.subtotalCents).toBe(3998);
    expect(summary.taxCents).toBe(320);
    expect(summary.totalCents).toBe(4318);
    expect(formatCents(summary.totalCents)).toBe('43.18');
  });

  test('rejects negative or non-integer cent inputs', () => {
    expect(() => calculateOrderTotals([-100])).toThrow();
    expect(() => calculateOrderTotals([19.5])).toThrow();
  });
});
