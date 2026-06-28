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

describe("startCalculator", () => {
  beforeEach(() => {
    document.body.innerHTML = `
      <button id="startButton">Start</button>
      <div id="calculatorSection" class="hidden">
        <p id="resultMessage"></p>
      </div>
    `;
    global.prompt = jest.fn();
    global.alert = jest.fn();
  });

  test("start button disappears when clicked", async () => {
  global.prompt.mockReturnValueOnce(null);
  await startCalculator();
  const button = document.getElementById("startButton");
  expect(button.style.display).toBe("none");
});

test("shows error alert for invalid input", async () => {
  global.prompt.mockReturnValueOnce("abc").mockReturnValueOnce(null);
  await startCalculator();
  expect(global.alert).toHaveBeenCalledWith("El dato introducido es incorrecto");
});

test("stops when user cancels", async () => {
  global.prompt.mockReturnValueOnce(null);
  await startCalculator();
  expect(global.prompt).toHaveBeenCalledTimes(1);
});

test("repeats process for multiple valid inputs", async () => {
  global.prompt
    .mockReturnValueOnce("12345678")
    .mockReturnValueOnce("11111111")
    .mockReturnValueOnce(null);
  await startCalculator();
  expect(global.prompt).toHaveBeenCalledTimes(3);
});
});