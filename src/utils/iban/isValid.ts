import { CODE_LIST } from "../../constants/financial";
import type { TypeValidationResult } from "../../types/iban";
import { mod97 } from "./checksum";
import { letterToDigits } from "./letterToDigits";

export function isValid(input: string): TypeValidationResult | false {
  const iban = input.toUpperCase().replace(/[^A-Z0-9]/g, '');

  const match = iban.match(/^([A-Z]{2})(\d{2})([A-Z\d]+)$/);
  if (!match) {
    return false;
  }

  const [, countryCode = "", checkDigits = "", bban = ""] = match;
  const country = CODE_LIST[countryCode];

  if (!country || iban.length < country.size) {
    return false;
  }

  const rearranged = bban + countryCode + checkDigits;
  const digits = rearranged.replace(/[A-Z]/g, letterToDigits);

  const bankCode = digits.substring(0, 4);

  return {
    checksum: mod97(digits),
    details: country.agency[bankCode],
  };
}