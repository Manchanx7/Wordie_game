const LAYOUT = ['QWERTYUIOP', 'ASDFGHJKL'];

export function Keyboard({ onKey, keyStatuses, disabled }) {
  return <div className="keyboard" aria-label="On-screen keyboard">
    {LAYOUT.map((row, rowIndex) => <div className="key-row" key={row}>
      {row.split('').map((letter) => <button type="button" key={letter} className={`key ${keyStatuses[letter] || ''}`} onClick={() => onKey(letter)} disabled={disabled} aria-label={`Letter ${letter}`}>{letter}</button>)}
    </div>)}
    <div className="key-row bottom-row">
      <button type="button" className="key wide-key" onClick={() => onKey('ENTER')} disabled={disabled}>ENTER</button>
      {'ZXCVBNM'.split('').map((letter) => <button type="button" key={letter} className={`key ${keyStatuses[letter] || ''}`} onClick={() => onKey(letter)} disabled={disabled} aria-label={`Letter ${letter}`}>{letter}</button>)}
      <button type="button" className="key wide-key backspace-key" onClick={() => onKey('BACKSPACE')} disabled={disabled} aria-label="Backspace">⌫</button>
    </div>
  </div>;
}

