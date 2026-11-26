# 3–5 Minute Operational Walkthrough Script

**Target length:** about 4 minutes  
**Recording setup:** Start the React app with `npm run dev`, open the local Vite URL, and record the browser window and microphone. The first answer is CRANE.

## 0:00–0:25 — Introduction
Show the fresh board. Say: “This is a React Wordle-style game. It provides six attempts to solve a five-letter word. The board has six rows and five tiles in each row. I’ll demonstrate both keyboard input methods, the feedback colors, validation, and the win and loss states.”

## 0:25–1:10 — Physical keyboard and deletion
Type `ARIS`, press Backspace once, type `E`, then press Enter. Say: “Letters are limited to five per guess. Backspace removes the latest character. Enter submits a complete guess.” Point out that against CRANE, R and E are green, A is yellow, and I and S are gray.

## 1:10–1:40 — Keyboard synchronization and virtual input
Point to the virtual keyboard: A is yellow, R and E green, I and S gray. Click `T`, then click Backspace to remove it. Type `CRANE` using the on-screen keys and click Enter. Say: “The physical keyboard and virtual keys share the same input handler. The virtual keyboard remembers the strongest feedback seen for each letter.”

## 1:40–2:20 — Win and game over
Show the success modal and the completed green row. Say: “A correct guess ends the round, disables further input, and opens the success dialog. I can start another round from here.” Start a new game.

## 2:20–3:25 — Validation and loss condition
On the new puzzle, press Enter with fewer than five letters to show the short-length message. Enter an invalid five-letter word such as `ZZZZZ` and submit it to show dictionary validation. Then enter six valid five-letter words that are not the displayed answer. Say: “Invalid entries do not use a row. Six valid incorrect guesses end the game and reveal the answer.” Show the loss dialog with the revealed solution.

## 3:25–4:00 — Restart and close
Click Play Again, point out that the board is cleared and a different solution is selected, then finish: “This demonstrates the six-by-five grid, reusable components, centralized state, physical and on-screen input, duplicate-aware feedback, synchronized keys, validation, and both game-over conditions.”

**Capture checklist:** Keep the browser visible throughout, show the board after each submitted guess, make sure the success and loss dialogs are visible, and save the recording as MP4.
