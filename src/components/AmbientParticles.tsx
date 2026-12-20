import React from 'react';
import { PixelStar } from './PixelSprites';

export type ThemeMood = 'pastel' | 'dusk' | 'twilight' | 'mist';

interface AmbientParticlesProps {
  mood: ThemeMood;
}

const PETALS = [
  { left: '8%', delay: '0s', dur: '15s', size: 'h-2.5 w-2.5', color: '#F7B7CC' },
  { left: '24%', delay: '3.2s', dur: '17s', size: 'h-2 w-2', color: '#FFE6A7' },
  { left: '42%', delay: '6.5s', dur: '14s', size: 'h-2.5 w-2.5', color: '#FFD6E0' },
  { left: '61%', delay: '1.8s', dur: '18s', size: 'h-2 w-2', color: '#E4DCFF' },
  { left: '78%', delay: '5.1s', dur: '16s', size: 'h-2.5 w-2.5', color: '#F7B7CC' },
  { left: '91%', delay: '8.4s', dur: '19s', size: 'h-2 w-2', color: '#FFE6A7' },
];

const FIREFLIES = [
  { left: '12%', top: '16%', delay: '0s', color: '#FFE6A7' },
  { left: '84%', top: '18%', delay: '1.4s', color: '#E4DCFF' },
  { left: '20%', top: '44%', delay: '2.6s', color: '#FFE6A7' },
  { left: '76%', top: '52%', delay: '0.9s', color: '#FFE6A7' },
  { left: '14%', top: '76%', delay: '3.1s', color: '#E4DCFF' },
  { left: '86%', top: '80%', delay: '1.9s', color: '#FFE6A7' },
  { left: '48%', top: '26%', delay: '4.0s', color: '#FFF6DC' },
];

const MOTES = [
  { left: '16%', top: '22%', delay: '0s', color: '#C5B3FF' },
  { left: '80%', top: '28%', delay: '1.5s', color: '#B8E0D2' },
  { left: '26%', top: '62%', delay: '2.7s', color: '#F4C2D7' },
  { left: '74%', top: '70%', delay: '0.8s', color: '#C5B3FF' },
  { left: '54%', top: '18%', delay: '3.5s', color: '#FFF0B8' },
];

export const AmbientParticles: React.FC<AmbientParticlesProps> = ({ mood }) => {
  const isNight = mood === 'twilight' || mood === 'dusk';

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {mood === 'pastel' &&
        PETALS.map((p, idx) => (
          <span
            key={`petal-${idx}`}
            className={`animate-drift-petal absolute top-0 ${p.size} rounded-[2px] opacity-0 transition-opacity duration-[1600ms]`}
            style={{
              left: p.left,
              backgroundColor: p.color,
              animationDelay: p.delay,
              animationDuration: p.dur,
              boxShadow: '0 0 0 1px rgba(74, 52, 64, 0.12)',
            }}
          />
        ))}

      {isNight &&
        FIREFLIES.map((f, idx) => (
          <span
            key={`firefly-${idx}`}
            className="animate-firefly absolute transition-opacity duration-[1600ms]"
            style={{
              left: f.left,
              top: f.top,
              animationDelay: f.delay,
            }}
          >
            <PixelStar className="h-3.5 w-3.5" color={f.color} />
          </span>
        ))}

      {mood === 'mist' &&
        MOTES.map((m, idx) => (
          <span
            key={`mote-${idx}`}
            className="animate-firefly absolute h-2.5 w-2.5 rounded-[2px] transition-opacity duration-[1600ms]"
            style={{
              left: m.left,
              top: m.top,
              backgroundColor: m.color,
              animationDelay: m.delay,
            }}
          />
        ))}
    </div>
  );
};
