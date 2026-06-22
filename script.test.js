const { calculateDniLetter, isValidInput } = require("./script");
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