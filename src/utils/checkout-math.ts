/**
 * Integer-cent monetary utilities so float drift never breaks cart/tax totals.
 */

export function parseDollarCents(label: string): number {
  const match = label.match(/-?\d+(?:\.\d{1,2})?/);
  if (!match) {
    throw new Error(`Could not parse currency amount from "${label}"`);
  }
  return Math.round(Number(match[0]) * 100);
}

export function formatCents(cents: number): string {
  return (cents / 100).toFixed(2);
}

export interface OrderBreakdown {
  subtotalCents: number;
  taxCents: number;
  totalCents: number;
}

/**
 * Computes item subtotal, 8% Swag Labs sales tax rounded to nearest cent, and order total.
 */
export function calculateOrderTotals(itemPricesInCents: number[], taxRate = 0.08): OrderBreakdown {
  for (const price of itemPricesInCents) {
    if (!Number.isInteger(price) || price < 0) {
      throw new Error(`Invalid item price in cents: ${price}`);
    }
  }

  const subtotalCents = itemPricesInCents.reduce((sum, item) => sum + item, 0);
  const taxCents = Math.round(subtotalCents * taxRate);
  return {
    subtotalCents,
    taxCents,
    totalCents: subtotalCents + taxCents,
  };
}
