# Kata DNI Calculator

A clean, modular, and test-driven solution to calculate the DNI (Documento Nacional de Identidad) letter based on the Spanish modulo 23 algorithm.

## Features

- **Modulo 23 Algorithm:** Calculates the correct DNI letter from a number between 0 and 99999999.
- **Input Validation:** Robust validation to ensure only integers within the valid range are processed.
- **Continuous Process:** The application continuously prompts the user until they choose to cancel.
- **Modular CSS:** Styling is organized with global and component styles for better maintainability.
- **Unit Testing:** Comprehensive test suite using Jest covering all scenarios (11 tests).

## Technologies Used

- **HTML5 & CSS3:** Structured with modular CSS, using Google Fonts via `@import` in CSS.
- **JavaScript (ES6+):** Clean, modular logic with robust error handling.
- **Jest:** Unit testing framework with jsdom environment for DOM testing.

## Installation & Setup

1. Clone the repository:
```bash
git clone <your-repo-url>
```

2. Open the project in VS Code.

3. Install dependencies:
```bash
npm install
```

4. Run tests:
```bash
npm test
```

## Scenario Coverage

| Scenario | Description |
|---|---|
| Start the system | Clicking the start button hides it and prompts for a DNI number |
| Valid DNI | Returns the corresponding letter based on modulo 23 |
| Out of range | Displays "El dato introducido es incorrecto" |
| Non-numeric input | Displays "El dato introducido es incorrecto" |
| Repeat process | Continuously prompts until the user cancels |
| Cancellation | Gracefully terminates when the user clicks cancel |

## Testing Screenshot

![Testing Screenshot](assets/Testing.png)

## Deliverables

- [Repository Link](<https://github.com/Raana-1375/ex-javascript-f5-Kata-DNI>)
- [GitHub Pages Link](<https://raana-1375.github.io/ex-javascript-f5-Kata-DNI/>)
