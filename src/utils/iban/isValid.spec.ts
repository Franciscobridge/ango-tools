import { describe, expect, test } from 'vitest';
import { mod97 } from './checksum';
import { isValid } from './isValid';

describe('mod97', () => {
  test('Should match the BigInt reference implementation', () => {
    const digits = '004000001234567891057102406';
    let reference = 0n;
    for (const char of digits) {
      reference = (reference * 10n + BigInt(char)) % 97n;
    }
    expect(mod97(digits)).toBe(Number(reference));
  });

  test('Should handle sequences with more than 15 digits', () => {
    const digits = '131400000000000000000123';
    expect(mod97(digits)).toBe(Number(131400000000000000000123n % 97n));
  });
});

describe('isValid (real algorithm)', () => {
  test('Should validate a known valid Angolan IBAN', () => {
    const result = isValid('AO32004000001234567891057');
    expect(result).not.toBe(false);
    if (result) {
      expect(result.checksum).toBe(1);
      expect(result.details?.code).toBe('0040');
      expect(result.details?.swift).toBe('BAIPAOLU');
    }
  });

  test('Should compute a checksum different from 1 for wrong check digits', () => {
    const result = isValid('AO06004000001234567891057');
    expect(result && result.checksum).not.toBe(1);
  });

  test('Should reject an IBAN from an unknown country', () => {
    expect(isValid('PT50000201231234567890154')).toBe(false);
  });

  test('Should normalize spaces and lowercase input', () => {
    const result = isValid(' ao32 0040 0000 1234 5678 9105 7 ');
    expect(result).not.toBe(false);
    if (result) {
      expect(result.checksum).toBe(1);
    }
  });
});
