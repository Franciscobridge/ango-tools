import { validateBI } from "./num-bi";
import { describe, test, expect } from "vitest";

describe("Testing number bi document validation", () => {
  test.each([
    ["123456789AB123", true, "VALID_NUM_BI"],
    ["123456789Ab123", true, "VALID_NUM_BI"],
    ["123456789AB12", false, "INVALID_NUM_BI"],
  ])("validateBI(%s) -> isValid: %s", (input, expectedValid, expectedCode) => {
    const result = validateBI(input);
    expect(result.isValid).toBe(expectedValid);
    expect(result.code).toBe(expectedCode);
  });
});