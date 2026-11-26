import { useEffect, useState } from 'react';
import { SOLUTIONS, VALID_GUESSES } from './words';
import { chooseNextSolution, makeKeyStatuses } from './gameLogic';
import { GameBoard } from './components/GameBoard';
import { Keyboard } from './components/Keyboard';
import { Modal } from './components/Modal';

const MAX_GUESSES = 6;
const LETTERS = /^[A-Z]$/;

export default function App() {
  const [solutionWord, setSolutionWord] = useState(SOLUTIONS[0]);
  const [currentGuess, setCurrentGuess] = useState('');
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState('IN_PROGRESS');
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState('');

  const showToast = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 1700);
  };

  const submitGuess = () => {
    if (gameStatus !== 'IN_PROGRESS') return;
    if (currentGuess.length < 5) { showToast('Not enough letters'); return; }
    if (!VALID_GUESSES.has(currentGuess)) { showToast('Word not in list'); return; }
    const updated = [...pastGuesses, currentGuess];
    setPastGuesses(updated);
    setCurrentGuess('');
    if (currentGuess === solutionWord) {
      setGameStatus('WON');
      window.setTimeout(() => setModal('win'), 650);
    } else if (updated.length === MAX_GUESSES) {
      setGameStatus('LOST');
      window.setTimeout(() => setModal('loss'), 650);
    }
  };

  const handleKey = (key) => {
    if (gameStatus !== 'IN_PROGRESS') return;
    if (key === 'ENTER') submitGuess();
    else if (key === 'BACKSPACE' || key === '⌫') setCurrentGuess((guess) => guess.slice(0, -1));
    else if (LETTERS.test(key)) setCurrentGuess((guess) => guess.length < 5 ? guess + key : guess);
  };

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key === 'Enter') handleKey('ENTER');
      else if (event.key === 'Backspace') handleKey('BACKSPACE');
      else if (event.key.length === 1) handleKey(event.key.toUpperCase());
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [gameStatus, currentGuess, pastGuesses]);

  const startNewGame = () => {
    setSolutionWord((current) => chooseNextSolution(current));
    setCurrentGuess('');
    setPastGuesses([]);
    setGameStatus('IN_PROGRESS');
    setModal(null);
    setToast('');
  };

  const keyStatuses = makeKeyStatuses(pastGuesses, solutionWord);
  return (
    <main className="app-shell">
      <header className="topbar">
        <button className="icon-button" aria-label="How to play" onClick={() => setModal('help')}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.7 9a2.4 2.4 0 1 1 4.3 1.5c-1.1 1.1-2 1.4-2 3"/><path d="M12 17.2h.01"/></svg>
        </button>
        <div className="brand"><span className="brand-mark">W</span><h1>WORDLE</h1></div>
        <button className="icon-button" aria-label="Start a new game" onClick={startNewGame}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 7v5h-5"/><path d="M4.8 9A7.5 7.5 0 0 1 18 6.3L20 12M4 17v-5h5"/><path d="M19.2 15A7.5 7.5 0 0 1 6 17.7L4 12"/></svg>
        </button>
      </header>

      <section className="game" aria-label="Wordle game">
        <div className="game-heading"><p>THE DAILY WORD PUZZLE</p><span>6 tries · 5 letters</span></div>
        <GameBoard guesses={pastGuesses} currentGuess={currentGuess} solution={solutionWord} />
        <div className="status-line" aria-live="polite">{gameStatus === 'IN_PROGRESS' ? 'A fresh puzzle is waiting.' : gameStatus === 'WON' ? 'You got it!' : 'Round complete'}</div>
        <Keyboard onKey={handleKey} keyStatuses={keyStatuses} disabled={gameStatus !== 'IN_PROGRESS'} />
        <footer className="footer-note">A little wordplay, every day <span>✦</span></footer>
      </section>
      {toast && <div className="toast" role="status">{toast}</div>}
      {modal && <Modal type={modal} solution={solutionWord} onClose={() => setModal(null)} onNewGame={startNewGame} />}
    </main>
  );
}

