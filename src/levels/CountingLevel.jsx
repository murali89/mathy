import { useState, useCallback, useMemo } from 'react';
import Dot from '../components/Dot';
import TensFrame from '../components/TensFrame';
import NumberChoices from '../components/NumberChoices';
import Celebration from '../components/Celebration';
import { generateCountingProblems } from '../data/problems';

export default function CountingLevel({ onBack }) {
  const [problems] = useState(() => generateCountingProblems(8));
  const [current, setCurrent] = useState(0);
  const [filledCells, setFilledCells] = useState({});
  const [celebrating, setCelebrating] = useState(false);
  const [done, setDone] = useState(false);

  const problem = problems[current];

  const placedDotIds = useMemo(
    () => new Set(Object.values(filledCells).map((d) => d.id)),
    [filledCells],
  );

  const handleDrop = useCallback((dotId, color, cellIndex) => {
    setFilledCells((prev) => {
      if (prev[cellIndex]) return prev; // cell already filled
      return { ...prev, [cellIndex]: { id: dotId, color } };
    });
  }, []);

  const handleCorrect = useCallback(() => {
    setCelebrating(true);
  }, []);

  const handleCelebrationDone = useCallback(() => {
    setCelebrating(false);
    setFilledCells({});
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

      <div className="prompt">How many dots?</div>

      <div className="dot-source">
        {problem.dots.map((dot) =>
          placedDotIds.has(dot.id) ? null : (
            <Dot key={dot.id} id={dot.id} color={dot.color} onDrop={handleDrop} />
          ),
        )}
      </div>

      <TensFrame filledCells={filledCells} />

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
