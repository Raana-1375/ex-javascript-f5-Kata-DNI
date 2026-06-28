const { calculateDniLetter, isValidInput, startCalculator } = require("./script");
describe("calculateDniLetter", () => {
  test("returns correct letter for a valid number", () => {
    expect(calculateDniLetter(12345678)).toBe("Z");
  });

  test("returns null for a negative number", () => {
    expect(calculateDniLetter(-1)).toBeNull();
  });

  test("returns null for a number greater than 99999999", () => {
    expect(calculateDniLetter(100000000)).toBeNull();
  });
});
describe("isValidInput", () => {
  test("returns true for a valid number", () => {
    expect(isValidInput("12345678")).toBe(true);
  });

  test("returns false for a non-numeric value", () => {
    expect(isValidInput("abc")).toBe(false);
  });

  test("returns false for a number out of range", () => {
    expect(isValidInput("100000000")).toBe(false);
  });

  test("returns false for a decimal number", () => {
    expect(isValidInput("1.5")).toBe(false);
  });
});