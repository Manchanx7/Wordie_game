import { scoreGuess } from '../gameLogic';

export function Tile({ letter = '', status = '', index }) {
  const label = status ? `${letter}, ${status}` : letter || 'empty';
  return <div className={`tile ${letter ? 'filled' : ''} ${status}`} aria-label={label} data-position={index + 1}>{letter}</div>;
}

export function Row({ guess = '', solution, active = false }) {
  const letters = guess.split('');
  const statuses = solution && !active ? scoreGuess(guess, solution) : [];
  return <div className={`row ${active ? 'active-row' : ''}`}>
    {Array.from({ length: 5 }, (_, index) => <Tile key={index} index={index} letter={letters[index] || ''} status={statuses[index] || ''} />)}
  </div>;
}

export function GameBoard({ guesses, currentGuess, solution }) {
  return <div className="board" role="grid" aria-label="Six rows of five letter tiles">
    {Array.from({ length: 6 }, (_, index) => {
      const isCurrent = index === guesses.length;
      const guess = guesses[index] || (isCurrent ? currentGuess : '');
      return <div role="row" key={index} aria-label={`Guess ${index + 1}`}><Row guess={guess} solution={solution} active={isCurrent && guesses.length < 6} /></div>;
    })}
  </div>;
}


