const DOT_COLORS = ['#ff6b9d', '#4dabff', '#4dff88', '#ffaa4d', '#c44dff', '#ff4d6a'];

function pickColor() {
  return DOT_COLORS[Math.floor(Math.random() * DOT_COLORS.length)];
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function generateDistractors(correct, min, max, count) {
  const options = new Set([correct]);
  while (options.size < count + 1) {
    let d = correct + (Math.random() < 0.5 ? 1 : -1) * (Math.floor(Math.random() * 3) + 1);
    if (d >= min && d <= max && d !== correct) {
      options.add(d);
    }
  }
  return shuffle([...options]);
}

export function generateCountingProblems(count = 8) {
  const problems = [];
  for (let i = 0; i < count; i++) {
    const numDots = Math.floor(Math.random() * 9) + 1; // 1-9
    const dots = Array.from({ length: numDots }, (_, idx) => ({
      id: `dot-${i}-${idx}`,
      color: pickColor(),
    }));
    problems.push({
      id: `counting-${i}`,
      dots,
      answer: numDots,
      choices: generateDistractors(numDots, 1, 10, 3),
    });
  }
  return problems;
}

const SHAPES = [
  { name: 'Circle' },
  { name: 'Square' },
  { name: 'Triangle' },
  { name: 'Rectangle' },
  { name: 'Pentagon' },
  { name: 'Hexagon' },
  { name: 'Oval' },
  { name: 'Star' },
];

export function generateShapesProblems(count = 8) {
  const problems = [];
  const used = new Set();
  for (let i = 0; i < count; i++) {
    let shape;
    if (used.size < SHAPES.length) {
      do {
        shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
      } while (used.has(shape.name));
      used.add(shape.name);
    } else {
      shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
    }
    const distractors = shuffle(
      SHAPES.filter((s) => s.name !== shape.name)
    )
      .slice(0, 3)
      .map((s) => s.name);
    problems.push({
      id: `shapes-${i}`,
      shapeName: shape.name,
      color: pickColor(),
      answer: shape.name,
      choices: shuffle([shape.name, ...distractors]),
    });
  }
  return problems;
}

export function generateSplodgeProblems(count = 8) {
  const problems = [];
  // First half: just splodges (multiples of 10)
  const halfCount = Math.ceil(count / 2);
  for (let i = 0; i < halfCount; i++) {
    const numSplodges = Math.floor(Math.random() * 3) + 1; // 1-3
    const total = numSplodges * 10;
    problems.push({
      id: `splodge-${i}`,
      splodges: numSplodges,
      looseDots: 0,
      answer: total,
      choices: generateDistractors(total, 10, 40, 3),
    });
  }
  // Second half: splodges + loose dots
  for (let i = halfCount; i < count; i++) {
    const numSplodges = Math.floor(Math.random() * 3) + 1; // 1-3
    const looseDots = Math.floor(Math.random() * 9) + 1; // 1-9
    const total = numSplodges * 10 + looseDots;
    problems.push({
      id: `splodge-${i}`,
      splodges: numSplodges,
      looseDots,
      answer: total,
      choices: generateDistractors(total, 10, 40, 3),
    });
  }
  return shuffle(problems);
}
