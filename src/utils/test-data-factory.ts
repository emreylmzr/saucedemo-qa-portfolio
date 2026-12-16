export interface SyntheticCheckoutCustomer {
  firstName: string;
  lastName: string;
  postalCode: string;
}

export function buildSyntheticCustomer(seed = Date.now()): SyntheticCheckoutCustomer {
  const suffix = String(seed).slice(-5);
  return {
    firstName: `Alex-${suffix}`,
    lastName: 'Tester',
    postalCode: '10001',
  };
}

export const BOUNDARY_STRINGS = {
  empty: '',
  whitespaceOnly: '   ',
  singleChar: 'A',
  longText: 'Q'.repeat(256),
  unicodeName: 'Özgür Çağlar-Şahin',
} as const;

export const XSS_AND_INJECTION_VECTORS = [
  '<script>alert(1)</script>',
  '"><img src=x onerror=alert(1)>',
  "' OR '1'='1",
  'javascript:alert(1)',
] as const;
