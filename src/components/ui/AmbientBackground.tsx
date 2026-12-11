import React from 'react';

/** Butun sahifa ortida sekin suzuvchi aurora dog'lari va yulduzchalar (faqat CSS) */
const STARS = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 37.7) % 100,
  top: (i * 61.3) % 100,
  size: 1 + (i % 3),
  delay: (i % 7) * -1.3,
  duration: 4 + (i % 5),
}));

const AmbientBackground: React.FC = () => (
  <div className="ambient" aria-hidden="true">
    <span className="ambient-blob ambient-blob--1" />
    <span className="ambient-blob ambient-blob--2" />
    <span className="ambient-blob ambient-blob--3" />
    {STARS.map((s, i) => (
      <span
        key={i}
        className="ambient-star"
        style={{
          left: `${s.left}%`,
          top: `${s.top}%`,
          width: s.size,
          height: s.size,
          animationDelay: `${s.delay}s`,
          animationDuration: `${s.duration}s`,
        }}
      />
    ))}
    <span className="ambient-noise" />
  </div>
);

export default AmbientBackground;
