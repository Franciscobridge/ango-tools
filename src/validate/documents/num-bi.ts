import type { TypeValidationResponse } from "../../types/global";

const RESPONSE_CODE = {
  INVALID_NUM_BI: 'INVALID_NUM_BI',
  VALID_NUM_BI: 'VALID_NUM_BI'
}

export function validateBI(value: string): TypeValidationResponse {

  const numBI = value.trim()
  const regex = /^\d{9}[A-Za-z]{2}\d{3}$/;

  if (!regex.test(numBI)) {
    return {
      isValid: false,
      code: RESPONSE_CODE.INVALID_NUM_BI
    }
  }
  return {
    isValid: true,
    code: RESPONSE_CODE.VALID_NUM_BI
  }
}