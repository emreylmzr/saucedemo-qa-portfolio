import { expect, test } from '@playwright/test';
import {
  BOUNDARY_STRINGS,
  XSS_AND_INJECTION_VECTORS,
  buildSyntheticCustomer,
} from '../../src/utils/test-data-factory.js';

test.describe('Test data factory unit tests', () => {
  test('generates unique isolated customer payloads', () => {
    const first = buildSyntheticCustomer(100001);
    const second = buildSyntheticCustomer(100002);

    expect(first.firstName).toContain('Alex-');
    expect(first.firstName).not.toBe(second.firstName);
    expect(first.postalCode.length).toBeGreaterThan(0);
  });

  test('exposes boundary and security fuzz vectors', () => {
    expect(BOUNDARY_STRINGS.longText).toHaveLength(256);
    expect(XSS_AND_INJECTION_VECTORS.length).toBeGreaterThanOrEqual(4);
  });
});
