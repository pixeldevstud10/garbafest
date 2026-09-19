import React, { useEffect, useRef, useState } from 'react';

interface ParticleFieldProps {
  count?: number;
  className?: string;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  speed: number;
  drift: number;
  delay: number;
  color: string;
}

const COLORS = [
  'rgba(212, 175, 55, 0.8)',   // gold
  'rgba(184, 134, 11, 0.6)',   // dark gold
  'rgba(248, 232, 120, 0.5)',  // light gold
  'rgba(212, 175, 55, 0.3)',   // faint gold
];

export const ParticleField: React.FC<ParticleFieldProps> = ({ count = 40, className }) => {
  const [particles, setParticles] = useState<Particle[]>([]);
  const initialized = useRef(false);

  useEffect(() => {
    if (initialized.current) return;
    initialized.current = true;

    setParticles(
      Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.7 + 0.1,
        speed: Math.random() * 15 + 8,
        drift: (Math.random() - 0.5) * 40,
        delay: Math.random() * 10,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      }))
    );
  }, [count]);

  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className ?? ''}`}
      aria-hidden="true"
    >
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            opacity: p.opacity,
            animation: `particleDrift ${p.speed}s ease-in-out ${p.delay}s infinite alternate`,
            filter: 'blur(0.5px)',
            boxShadow: `0 0 ${p.size * 2}px ${p.color}`,
          }}
        />
      ))}

      <style>{`
        @keyframes particleDrift {
          0% { transform: translateY(0px) translateX(0px) scale(1); opacity: var(--op); }
          50% { transform: translateY(-30px) translateX(10px) scale(1.2); }
          100% { transform: translateY(-60px) translateX(-10px) scale(0.8); opacity: 0; }
        }
      `}</style>
    </div>
  );
};
