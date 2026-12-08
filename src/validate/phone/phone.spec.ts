import { describe, expect, test } from "vitest";
import { validatePhone } from "./phone";

describe("validatePhone", () => {
  test.each([
    ["923456789", "unitel", "92", "923456789"],
    ["933456789", "unitel", "93", "933456789"],
    ["943456789", "unitel", "94", "943456789"],
    ["973456789", "unitel", "97", "973456789"],
    ["912345678", "movicel", "91", "912345678"],
    ["991234567", "movicel", "99", "991234567"],
    ["951234567", "africell", "95", "951234567"],
    ["961234567", "africell", "96", "961234567"],
  ])(
    "should validate national number %s as %s",
    (input, operator, prefix, national) => {
      expect(validatePhone(input)).toEqual({
        isValid: true,
        code: "VALID_PHONE",
        details: {
          operator,
          prefix,
          number: national,
          international: `+244${national}`,
        },
      });
    },
  );

  test.each([
    ["+244923456789", "unitel", "92", "923456789"],
    ["+244 923 456 789", "unitel", "92", "923456789"],
    ["(+244) 951-234-567", "africell", "95", "951234567"],
    ["+244 961 234 567", "africell", "96", "961234567"],
    ["00244912345678", "movicel", "91", "912345678"],
    ["00244 991 234 567", "movicel", "99", "991234567"],
    ["244971234567", "unitel", "97", "971234567"],
    ["244 934 567 890", "unitel", "93", "934567890"],
    ["  923 456 789  ", "unitel", "92", "923456789"],
  ])(
    "should validate formatted/international number %s as %s",
    (input, operator, prefix, national) => {
      expect(validatePhone(input)).toEqual({
        isValid: true,
        code: "VALID_PHONE",
        details: {
          operator,
          prefix,
          number: national,
          international: `+244${national}`,
        },
      });
    },
  );

  test.each([
    [""],
    ["   "],
    ["222123456"], // landline (does not start with 9)
    ["+244222123456"], // international landline
    ["901234567"], // unassigned second digit 0
    ["981234567"], // unassigned second digit 8
    ["92345678"], // too short (8 digits)
    ["9234567890"], // too long (10 digits)
    ["+24492345678"], // international too short
    ["+2449234567890"], // international too long
    ["+351912345678"], // non-Angola country code
    ["00351912345678"], // non-Angola 00 country code
    ["923abc789"], // non-digit characters
    ["923456789+"], // trailing plus
  ])("should reject invalid number %s", (input) => {
    expect(validatePhone(input)).toEqual({
      isValid: false,
      code: "INVALID_PHONE",
    });
  });
});
