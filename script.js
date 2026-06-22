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
