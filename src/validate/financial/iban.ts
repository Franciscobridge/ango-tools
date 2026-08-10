import type { TypeValidationResponse } from "../../types/global";
import type { IbanInfo } from "../../types/iban";
import { isValid } from "../../utils/iban/isValid";

const RESPONSE_CODE = {
  INVALID_IBAN: 'INVALID_IBAN',
  VALID_IBAN: 'VALID_IBAN'
}

type TypeValidationResponseIban = TypeValidationResponse & {
  details?: IbanInfo;
}

export function validateIban(iban: string): TypeValidationResponseIban | null {
  if (!iban) {
    return null;
  }

  const check = isValid(iban);

  if (!check || check.checksum !== 1 || !check.details) {
    return {
      isValid: false,
      code: RESPONSE_CODE.INVALID_IBAN
    };
  }

  return {
    isValid: true,
    code: RESPONSE_CODE.VALID_IBAN,
    details: {
      code: check.details.code,
      swift: check.details.swift,
      name: check.details.sname,
      fullname: check.details.fname,
    }
  }
}