import { useState, useCallback } from 'react';
import Splodge from '../components/Splodge';
import NumberChoices from '../components/NumberChoices';
import Celebration from '../components/Celebration';
import { generateSplodgeProblems } from '../data/problems';

const SPLODGE_COLORS = ['#c44dff', '#4dabff', '#ff6b9d', '#4dff88'];

export default function SplodgeLevel({ onBack }) {
  const [problems] = useState(() => generateSplodgeProblems(8));
  const [current, setCurrent] = useState(0);
  const [celebrating, setCelebrating] = useState(false);
  const [done, setDone] = useState(false);

  const problem = problems[current];

  const handleCorrect = useCallback(() => {
    setCelebrating(true);
  }, []);

  const handleCelebrationDone = useCallback(() => {
    setCelebrating(false);
    if (current + 1 >= problems.length) {
      setDone(true);
    } else {
      setCurrent((c) => c + 1);
    }
  }, [current, problems.length]);

  if (done) {
    return (
      <div className="round-complete">
        <div className="stars">⭐⭐⭐</div>
        <h2>All done!</h2>
        <button onClick={onBack}>Home</button>
      </div>
    );
  }

  return (
    <div className="level">
      <div className="level-header">
        <button className="back-btn" onClick={onBack}>←</button>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${(current / problems.length) * 100}%` }}
          />
        </div>
      </div>

      <div className="prompt">How many dots altogether?</div>

      <div className="splodge-area">
        {Array.from({ length: problem.splodges }, (_, i) => (
          <Splodge key={i} color={SPLODGE_COLORS[i % SPLODGE_COLORS.length]} />
        ))}
      </div>

      {problem.looseDots > 0 && (
        <div className="loose-dots">
          {Array.from({ length: problem.looseDots }, (_, i) => (
            <div
              key={i}
              className="loose-dot"
              style={{ background: SPLODGE_COLORS[(problem.splodges + i) % SPLODGE_COLORS.length] }}
            />
          ))}
        </div>
      )}

      <NumberChoices
        key={problem.id}
        choices={problem.choices}
        answer={problem.answer}
        onCorrect={handleCorrect}
      />

      {celebrating && <Celebration onDone={handleCelebrationDone} />}
    </div>
  );
}
