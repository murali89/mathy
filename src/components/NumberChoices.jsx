import { useState } from 'react';

export default function NumberChoices({ choices, answer, onCorrect }) {
  const [wrongId, setWrongId] = useState(null);
  const [correctId, setCorrectId] = useState(null);

  function handleTap(num) {
    if (correctId !== null) return;

    if (num === answer) {
      setCorrectId(num);
      setTimeout(() => {
        setCorrectId(null);
        setWrongId(null);
        onCorrect();
      }, 400);
    } else {
      setWrongId(num);
      setTimeout(() => setWrongId(null), 500);
    }
  }

  return (
    <div className="number-choices">
      {choices.map((num) => (
        <button
          key={num}
          className={`number-btn${correctId === num ? ' correct' : ''}${wrongId === num ? ' wrong' : ''}`}
          onClick={() => handleTap(num)}
        >
          {num}
        </button>
      ))}
    </div>
  );
}
