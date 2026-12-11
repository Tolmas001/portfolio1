import React from 'react';

interface Props {
  items: string[];
  /** sekundlarda bir aylanish */
  duration?: number;
  reverse?: boolean;
  className?: string;
  separator?: React.ReactNode;
}

/** Cheksiz aylanuvchi lenta (CSS animatsiya, ikki nusxa bilan uzluksiz) */
const Marquee: React.FC<Props> = ({ items, duration = 30, reverse = false, className = '', separator = '✦' }) => {
  const group = (hidden: boolean) => (
    <ul className="marquee-group" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <li key={`${item}-${i}`} className="marquee-item">
          <span>{item}</span>
          <span className="marquee-sep" aria-hidden="true">{separator}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={`marquee${reverse ? ' marquee--reverse' : ''} ${className}`}
      style={{ '--marquee-duration': `${duration}s` } as React.CSSProperties}
    >
      <div className="marquee-track">
        {group(false)}
        {group(true)}
      </div>
    </div>
  );
};

export default Marquee;
