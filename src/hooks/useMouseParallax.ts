import { useEffect, useRef, useState } from 'react';

interface MousePosition {
  x: number;
  y: number;
  normalizedX: number; // -1 to 1
  normalizedY: number; // -1 to 1
}

interface UseMouseParallaxOptions {
  sensitivity?: number;
  smoothing?: number;
}

export function useMouseParallax(options: UseMouseParallaxOptions = {}) {
  const { sensitivity = 0.02, smoothing = 0.1 } = options;
  const [mouse, setMouse] = useState<MousePosition>({
    x: 0,
    y: 0,
    normalizedX: 0,
    normalizedY: 0,
  });
  const rafRef = useRef<number>(0);
  const targetRef = useRef<MousePosition>({ x: 0, y: 0, normalizedX: 0, normalizedY: 0 });
  const currentRef = useRef<MousePosition>({ x: 0, y: 0, normalizedX: 0, normalizedY: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      targetRef.current = {
        x: clientX,
        y: clientY,
        normalizedX: (clientX / innerWidth - 0.5) * 2,
        normalizedY: (clientY / innerHeight - 0.5) * 2,
      };

      // Update CSS variables for spotlight effect
      document.documentElement.style.setProperty('--mouse-x', `${(clientX / innerWidth) * 100}%`);
      document.documentElement.style.setProperty('--mouse-y', `${(clientY / innerHeight) * 100}%`);
    };

    const animate = () => {
      const current = currentRef.current;
      const target = targetRef.current;

      const newX = current.x + (target.x - current.x) * smoothing;
      const newY = current.y + (target.y - current.y) * smoothing;
      const newNX = current.normalizedX + (target.normalizedX - current.normalizedX) * smoothing;
      const newNY = current.normalizedY + (target.normalizedY - current.normalizedY) * smoothing;

      currentRef.current = { x: newX, y: newY, normalizedX: newNX, normalizedY: newNY };
      setMouse({ ...currentRef.current });

      rafRef.current = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, [smoothing]);

  const getParallaxStyle = (depth: number = 1) => ({
    transform: `translate(${mouse.normalizedX * sensitivity * depth * 100}px, ${mouse.normalizedY * sensitivity * depth * 100}px)`,
  });

  return { mouse, getParallaxStyle };
}
