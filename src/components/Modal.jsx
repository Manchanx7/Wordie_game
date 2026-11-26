export function Modal({ type, solution, onClose, onNewGame }) {
  const help = type === 'help';
  return <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <button className="modal-close" onClick={onClose} aria-label="Close dialog">×</button>
      <div className="modal-eyebrow">{help ? 'A QUICK GUIDE' : type === 'win' ? 'EXCELLENT WORK' : 'PUZZLE COMPLETE'}</div>
      <h2 id="modal-title">{help ? 'How to play' : type === 'win' ? 'Brilliant!' : 'Good game'}</h2>
      {help ? <>
        <p>Guess the hidden five-letter word in six tries. After each guess, the tiles change color to show how close you are.</p>
        <div className="example-row"><span className="example-tile correct">C</span><span>is in the word and in the right spot.</span></div>
        <div className="example-row"><span className="example-tile present">R</span><span>is in the word, but in a different spot.</span></div>
        <div className="example-row"><span className="example-tile absent">T</span><span>is not in the word.</span></div>
        <p className="modal-small">Type with your keyboard or tap the letters below the board.</p>
        <button className="primary-button" onClick={onClose}>GOT IT</button>
      </> : <>
        <div className="answer-label">THE WORD WAS</div><div className="answer-word">{solution}</div>
        {type === 'win' && <p>You solved it in {solution ? 'the fewest guesses you needed' : 'time'}.</p>}
        <button className="primary-button" onClick={onNewGame}>PLAY AGAIN <span aria-hidden="true">↗</span></button>
      </>}
    </section>
  </div>;
}

