import { useCallback, useRef, useState } from 'react';

interface Tilt {
  rotateX: number;
  rotateY: number;
  glareX: number;
  glareY: number;
  scale: number;
}

const DEFAULT_TILT: Tilt = { rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, scale: 1 };

export function useTicket3D(maxTilt = 15) {
  const [tilt, setTilt] = useState<Tilt>(DEFAULT_TILT);
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!cardRef.current) return;
      const rect = cardRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateY = ((x - centerX) / centerX) * maxTilt;
      const rotateX = -((y - centerY) / centerY) * maxTilt;
      const glareX = (x / rect.width) * 100;
      const glareY = (y / rect.height) * 100;

      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        setTilt({ rotateX, rotateY, glareX, glareY, scale: 1.02 });
      });
    },
    [maxTilt]
  );

  const handleMouseLeave = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      setTilt(DEFAULT_TILT);
    });
  }, []);

  const getCardStyle = (): React.CSSProperties => ({
    transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg) scale(${tilt.scale})`,
    transition: tilt.scale === 1 ? 'transform 0.5s ease' : 'transform 0.1s ease',
    transformStyle: 'preserve-3d',
  });

  const getGlareStyle = (): React.CSSProperties => ({
    position: 'absolute',
    inset: 0,
    borderRadius: 'inherit',
    background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.2) 0%, transparent 60%)`,
    pointerEvents: 'none',
    opacity: tilt.scale > 1 ? 1 : 0,
    transition: 'opacity 0.3s ease',
    zIndex: 10,
  });

  return { cardRef, tilt, handleMouseMove, handleMouseLeave, getCardStyle, getGlareStyle };
}
