'use client';

import { useEffect, useState } from 'react';

// A slow, quiet ring rather than a bright gradient orb — the intent is a
// diagram you could glance at during a session, not a decoration.
export default function BreathingCircle({ size = 220 }) {
  const [label, setLabel] = useState('Inhale');

  useEffect(() => {
    const cycle = [
      { label: 'Inhale', duration: 4000 },
      { label: 'Hold', duration: 1500 },
      { label: 'Exhale', duration: 4500 },
    ];
    let i = 0;
    let timer;
    const step = () => {
      setLabel(cycle[i].label);
      timer = setTimeout(() => {
        i = (i + 1) % cycle.length;
        step();
      }, cycle[i].duration);
    };
    step();
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
        <div className="absolute inset-0 rounded-full border border-ink/15" />
        <div
          className="absolute rounded-full border border-moss animate-breathe"
          style={{ inset: size * 0.12 }}
        />
        <div className="absolute inset-0 rounded-full border border-ink/8" style={{ transform: 'scale(1.18)' }} />
      </div>
      <p className="font-display italic text-base text-ink/60">{label}</p>
    </div>
  );
}
