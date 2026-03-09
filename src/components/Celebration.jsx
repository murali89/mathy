import { useState, useEffect } from 'react';

const PRAISE = ["Amazing!", "Great job!", "You're a star!", "Wonderful!", "Super!"];
const EMOJIS = ['💖', '💜', '🩷', '💗', '🌟', '✨', '🦄', '🌈'];

function randomPraise() {
  return PRAISE[Math.floor(Math.random() * PRAISE.length)];
}

export default function Celebration({ onDone }) {
  const [hearts] = useState(() =>
    Array.from({ length: 12 }, (_, i) => ({
      id: i,
      emoji: EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
      left: Math.random() * 100,
      delay: Math.random() * 0.6,
      size: 1.5 + Math.random() * 1.5,
    }))
  );

  useEffect(() => {
    const t = setTimeout(onDone, 2200);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div className="celebration-overlay">
      {/* Floating hearts/stars */}
      {hearts.map((h) => (
        <span
          key={h.id}
          className="celebration-heart"
          style={{
            left: `${h.left}%`,
            bottom: '-40px',
            animationDelay: `${h.delay}s`,
            fontSize: `${h.size}rem`,
          }}
        >
          {h.emoji}
        </span>
      ))}

      {/* Rainbow */}
      <svg className="celebration-rainbow" width="300" height="160" viewBox="0 0 300 160">
        <defs>
          <linearGradient id="rainbow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff6b6b" />
            <stop offset="20%" stopColor="#ffa94d" />
            <stop offset="40%" stopColor="#ffd43b" />
            <stop offset="60%" stopColor="#69db7c" />
            <stop offset="80%" stopColor="#4dabf7" />
            <stop offset="100%" stopColor="#cc5de8" />
          </linearGradient>
        </defs>
        <path d="M20,150 Q150,-20 280,150" fill="none" stroke="url(#rainbow)" strokeWidth="14" strokeLinecap="round" opacity="0.7" />
        <path d="M35,150 Q150,0 265,150" fill="none" stroke="url(#rainbow)" strokeWidth="10" strokeLinecap="round" opacity="0.5" />
        <path d="M50,150 Q150,20 250,150" fill="none" stroke="url(#rainbow)" strokeWidth="6" strokeLinecap="round" opacity="0.3" />
      </svg>

      {/* Unicorn */}
      <span className="celebration-unicorn" style={{ bottom: '20%', right: '10%' }}>
        🦄
      </span>

      {/* Praise text */}
      <div className="celebration-text">{randomPraise()}</div>
    </div>
  );
}
