# Wordle React Clone

A polished, responsive Wordle-style puzzle built with React and Vite.

## Run locally

1. Install Node.js 18 or newer.
2. Run `npm install`.
3. Run `npm run dev` and open the local URL shown by Vite.

## Play

Use A–Z, Backspace, and Enter on a physical keyboard or use the on-screen keyboard. Guesses must be in the included five-letter word list. Green marks a correct letter in the correct position; yellow marks a letter in another position; gray marks a letter that is not needed. The game ends after a win or six valid guesses. Use the question-mark button for instructions and the circular-arrows button to start a new round.

The first puzzle is `CRANE` for a consistent first run. New rounds select a different word from the included solution list.

## Project layout

- `src/App.jsx` owns the game state, keyboard event listener, submission flow, and game-over conditions.
- `src/gameLogic.js` evaluates duplicate letters and prioritizes keyboard feedback.
- `src/components/GameBoard.jsx`, `Keyboard.jsx`, and `Modal.jsx` provide reusable UI pieces.
- `src/words.js` contains the solution set and accepted-guess list.

