const dniLetters = "TRWAGMYFPDXBNJZSQVHLCKE";
function calculateDniLetter(number) {
  if (!Number.isInteger(number) || number < 0 || number > 99999999) {
    return null;
  }
  const remainder = number % 23;
  return dniLetters[remainder];
}
function isValidInput(input) {
  const number = Number(input);
  return !isNaN(number) && Number.isInteger(number) && number >= 0 && number <= 99999999;
}
async function startCalculator() {
  const startButton = document.getElementById("startButton");
  startButton.style.display = "none";

  while (true) {
    try {
      await new Promise(resolve => setTimeout(resolve, 100));

      const input = prompt("Enter your DNI number (0 to 99999999):");

      if (input === null) {
        break;
      }

      if (!isValidInput(input)) {
        alert("El dato introducido es incorrecto");
        continue;
      }

      const number = Number(input);
      const letter = calculateDniLetter(number);
      const resultMessage = document.getElementById("resultMessage");
      resultMessage.textContent = "Your DNI letter is: " + letter;
      document.getElementById("calculatorSection").classList.remove("hidden");

    } catch (error) {
      console.error("An error occurred:", error);
      break;
    }
  }
}

if (typeof document !== "undefined") {
  const startButton = document.getElementById("startButton");
  if (startButton) {
    startButton.addEventListener("click", startCalculator);
  }
}
if (typeof module !== "undefined") {
  module.exports = { calculateDniLetter, isValidInput, startCalculator };
}