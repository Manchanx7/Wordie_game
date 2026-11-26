import { SOLUTIONS } from './words';

export function scoreGuess(guess, solution) {
  const result = Array(5).fill('absent');
  const remaining = solution.split('');
  for (let i = 0; i < 5; i += 1) {
    if (guess[i] === solution[i]) {
      result[i] = 'correct';
      remaining[i] = null;
    }
  }
  for (let i = 0; i < 5; i += 1) {
    if (result[i] === 'correct') continue;
    const matchIndex = remaining.indexOf(guess[i]);
    if (matchIndex !== -1) {
      result[i] = 'present';
      remaining[matchIndex] = null;
    }
  }
  return result;
}

export function makeKeyStatuses(guesses, solution) {
  const priority = { absent: 1, present: 2, correct: 3 };
  const statuses = {};
  guesses.forEach((guess) => {
    scoreGuess(guess, solution).forEach((status, index) => {
      const letter = guess[index];
      if (!statuses[letter] || priority[status] > priority[statuses[letter]]) statuses[letter] = status;
    });
  });
  return statuses;
}

export function chooseNextSolution(current) {
  const choices = SOLUTIONS.filter((word) => word !== current);
  return choices[Math.floor(Math.random() * choices.length)];
}

