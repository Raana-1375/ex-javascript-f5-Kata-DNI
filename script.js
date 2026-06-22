const dniLetters = "TRWAGMYFPDXBNJZSQVHLCKE";
function calculateDniLetter(number) {
  if (!Number.isInteger(number) || number < 0 || number > 99999999) {
    return null;
  }
  const remainder = number % 23;
  return dniLetters[remainder];
}