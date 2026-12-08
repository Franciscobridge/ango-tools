import {
  ANGOLA_CALLING_CODE,
  PHONE_OPERATOR_BY_DIGIT,
} from "../../constants/phone";
import type { TypeValidationResponse } from "../../types/global";
import type { PhoneInfo } from "../../types/phone";

const NATIONAL_NUMBER_LENGTH = 9;

const RESPONSE_CODE = {
  INVALID_PHONE: "INVALID_PHONE",
  VALID_PHONE: "VALID_PHONE",
} as const;

export type TypeValidationResponsePhone = TypeValidationResponse & {
  details?: PhoneInfo;
};

function invalidResponse(): TypeValidationResponsePhone {
  return {
    isValid: false,
    code: RESPONSE_CODE.INVALID_PHONE,
  };
}

function extractNationalNumber(value: string): string | null {
  if (typeof value !== "string") {
    return null;
  }

  const cleaned = value.trim().replace(/[\s().-]/g, "");
  if (!/^\+?\d+$/.test(cleaned)) {
    return null;
  }

  if (cleaned.startsWith(`+${ANGOLA_CALLING_CODE}`)) {
    return cleaned.slice(ANGOLA_CALLING_CODE.length + 1);
  }

  if (cleaned.startsWith("+")) {
    return null;
  }

  if (cleaned.startsWith(`00${ANGOLA_CALLING_CODE}`)) {
    return cleaned.slice(ANGOLA_CALLING_CODE.length + 2);
  }

  if (
    cleaned.startsWith(ANGOLA_CALLING_CODE) &&
    cleaned.length === ANGOLA_CALLING_CODE.length + NATIONAL_NUMBER_LENGTH
  ) {
    return cleaned.slice(ANGOLA_CALLING_CODE.length);
  }

  return cleaned;
}

/**
 * Validates an Angolan mobile phone number (national or international format)
 * and identifies its carrier (africell, movicel, or unitel).
 */
export function validatePhone(value: string): TypeValidationResponsePhone {
  const national = extractNationalNumber(value);

  if (!national || national.length !== NATIONAL_NUMBER_LENGTH) {
    return invalidResponse();
  }

  // Step 1: verify the number starts with 9.
  if (national[0] !== "9") {
    return invalidResponse();
  }

  // Step 2: check the second digit to identify the operator.
  const secondDigit = national[1] ?? "";
  const operator = PHONE_OPERATOR_BY_DIGIT[secondDigit];

  if (!operator) {
    return invalidResponse();
  }

  return {
    isValid: true,
    code: RESPONSE_CODE.VALID_PHONE,
    details: {
      operator,
      prefix: national.slice(0, 2),
      number: national,
      international: `+${ANGOLA_CALLING_CODE}${national}`,
    },
  };
}
