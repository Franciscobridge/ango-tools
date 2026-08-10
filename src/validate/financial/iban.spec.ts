import { describe, it, expect, vi, beforeEach, test } from 'vitest';
import { validateIban } from './iban';
import { isValid } from '../../utils/iban/isValid';

vi.mock('../../utils/iban/isValid', () => ({
  isValid: vi.fn(),
}));

const mockedIsValid = vi.mocked(isValid);

describe('validateIban', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  test('Should return null when the IBAN is not provided', () => {
    expect(validateIban('')).toBeNull();
    expect(mockedIsValid).not.toHaveBeenCalled();
  });

  test('Should return isValid: false when isValid returns false', () => {
    mockedIsValid.mockReturnValue(false);

    const result = validateIban('AO00000000000000000000000');

    expect(result).toEqual({
      isValid: false,
      code: 'INVALID_IBAN',
    });
  });

  test('Should return isValid: false when the checksum is different from 1', () => {
    mockedIsValid.mockReturnValue({
      checksum: 5,
      details: {
        code: '0040',
        swift: 'BAIPAOLU',
        sname: 'BAI',
        fname: 'Banco Angolano de Investimento',
      },
    });

    const result = validateIban('AO06004000001234567891057');

    expect(result).toEqual({
      isValid: false,
      code: 'INVALID_IBAN',
    });
  });

  test('Should return isValid: false when there are no corresponding details for the bank', () => {
    mockedIsValid.mockReturnValue({
      checksum: 1,
      details: undefined,
    });

    const result = validateIban('AO06999900001234567891057');

    expect(result).toEqual({
      isValid: false,
      code: 'INVALID_IBAN',
    });
  });

  test('Should return isValid: true with the bank details when the IBAN is valid', () => {
    mockedIsValid.mockReturnValue({
      checksum: 1,
      details: {
        code: '0040',
        swift: 'BAIPAOLU',
        sname: 'BAI',
        fname: 'Banco Angolano de Investimento',
      },
    });

    const result = validateIban('AO06004000001234567891057');

    expect(result).toEqual({
      isValid: true,
      code: 'VALID_IBAN',
      details: {
        code: '0040',
        swift: 'BAIPAOLU',
        name: 'BAI',
        fullname: 'Banco Angolano de Investimento',
      },
    });
  });

  test('Should call isValid exactly once with the provided IBAN', () => {
    mockedIsValid.mockReturnValue(false);

    validateIban('AO06004000001234567891057');

    expect(mockedIsValid).toHaveBeenCalledTimes(1);
    expect(mockedIsValid).toHaveBeenCalledWith('AO06004000001234567891057');
  });
});