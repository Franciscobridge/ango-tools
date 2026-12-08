import type { PhoneOperator } from "../types/phone";

/**
 * Maps the second digit of an Angolan mobile number (9X...) to its operator.
 * - Movicel: 91, 99
 * - Unitel: 92, 93, 94, 97
 * - Africell: 95, 96
 */
export const PHONE_OPERATOR_BY_DIGIT: Record<string, PhoneOperator> = {
  "1": "movicel",
  "2": "unitel",
  "3": "unitel",
  "4": "unitel",
  "5": "africell",
  "6": "africell",
  "7": "unitel",
  "9": "movicel",
};

export const ANGOLA_CALLING_CODE = "244";
