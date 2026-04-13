import { useState, useCallback } from 'react';
import Shape from '../components/Shape';
import NumberChoices from '../components/NumberChoices';
import Celebration from '../components/Celebration';
import { generateShapesProblems } from '../data/problems';

export default function ShapesLevel({ onBack }) {
  const [problems] = useState(() => generateShapesProblems(8));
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

      <div className="prompt">What shape is this?</div>

      <div className="shape-display">
        <Shape shapeName={problem.shapeName} color={problem.color} />
      </div>

      <div className="text-choices">
        <NumberChoices
          key={problem.id}
          choices={problem.choices}
          answer={problem.answer}
          onCorrect={handleCorrect}
        />
      </div>

      {celebrating && <Celebration onDone={handleCelebrationDone} />}
    </div>
  );
}
