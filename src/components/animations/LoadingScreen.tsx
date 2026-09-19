import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface LoadingScreenProps {
  onComplete: () => void;
}

// Spinning Mandala SVG component
const MandalaSVG: React.FC<{ size: number; color: string; speed: number; reverse?: boolean }> = ({
  size, color, speed, reverse,
}) => (
  <svg width={size} height={size} viewBox="0 0 120 120" fill="none">
    <motion.g
      animate={{ rotate: reverse ? -360 : 360 }}
      transition={{ duration: speed, repeat: Infinity, ease: 'linear' }}
      style={{ transformOrigin: '60px 60px' }}
    >
      {/* Outer petals */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const cx = 60 + 42 * Math.cos(rad);
        const cy = 60 + 42 * Math.sin(rad);
        return (
          <ellipse
            key={angle}
            cx={cx}
            cy={cy}
            rx="8"
            ry="14"
            transform={`rotate(${angle + 90}, ${cx}, ${cy})`}
            fill={color}
            fillOpacity="0.18"
            stroke={color}
            strokeOpacity="0.45"
            strokeWidth="0.8"
          />
        );
      })}
      {/* Middle ring */}
      <circle cx="60" cy="60" r="25" stroke={color} strokeOpacity="0.35" strokeWidth="1" fill="none" />
      {/* Inner dots */}
      {[0, 60, 120, 180, 240, 300].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        return (
          <circle
            key={angle}
            cx={60 + 18 * Math.cos(rad)}
            cy={60 + 18 * Math.sin(rad)}
            r="2.5"
            fill={color}
            fillOpacity="0.55"
          />
        );
      })}
      {/* Center */}
      <circle cx="60" cy="60" r="8" fill={color} fillOpacity="0.25" stroke={color} strokeOpacity="0.6" strokeWidth="1" />
      <circle cx="60" cy="60" r="3" fill={color} fillOpacity="0.85" />
    </motion.g>
  </svg>
);

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<
    'black' | 'particles' | 'diya' | 'mandala' | 'text' | 'subtitle' | 'flash' | 'done'
  >('black');

  useEffect(() => {
    const sequence = async () => {
      await delay(200);
      setPhase('particles');
      await delay(400);
      setPhase('diya');
      await delay(400);
      setPhase('mandala');
      await delay(500);
      setPhase('text');
      await delay(700);
      setPhase('subtitle');
      await delay(600);
      setPhase('flash');
      await delay(400);
      setPhase('done');
      await delay(300);
      onComplete();
    };
    sequence();
  }, [onComplete]);

  const festiveColors = ['#FF7A00', '#E11D48', '#F59E0B', '#FFA500', '#FF2E93', '#0E7490'];

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.div
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center overflow-hidden"
          style={{ background: 'linear-gradient(160deg, #FFF9F0 0%, #FDF4E7 40%, #FFF5F8 70%, #F0FAFB 100%)' }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          {/* Festive particles */}
          {phase !== 'black' && (
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {Array.from({ length: 35 }).map((_, i) => {
                const color = festiveColors[i % festiveColors.length];
                return (
                  <motion.div
                    key={i}
                    className="absolute rounded-full"
                    style={{
                      left: `${Math.random() * 100}%`,
                      top: `${Math.random() * 100}%`,
                      width: `${Math.random() * 5 + 2}px`,
                      height: `${Math.random() * 5 + 2}px`,
                      backgroundColor: color,
                      boxShadow: `0 0 10px ${color}`,
                    }}
                    initial={{ opacity: 0, y: 0, scale: 0 }}
                    animate={{
                      opacity: [0, 0.8, 0.4, 0],
                      y: [0, -(Math.random() * 200 + 80)],
                      x: [(Math.random() - 0.5) * 80],
                      scale: [0, 1, 0],
                    }}
                    transition={{
                      duration: Math.random() * 3 + 2,
                      delay: Math.random() * 1.5,
                      repeat: Infinity,
                      repeatDelay: Math.random() * 2,
                    }}
                  />
                );
              })}
            </div>
          )}

          {/* Diya warm radial light */}
          <AnimatePresence>
            {(phase === 'diya' || phase === 'mandala' || phase === 'text' || phase === 'subtitle' || phase === 'flash') && (
              <motion.div
                className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none"
                initial={{ opacity: 0, scaleY: 0 }}
                animate={{ opacity: 1, scaleY: 1 }}
                style={{ transformOrigin: 'top' }}
                transition={{ duration: 1, ease: 'easeOut' }}
              >
                <div
                  style={{
                    width: '600px',
                    height: '500px',
                    background: 'conic-gradient(from -15deg at 50% 0%, transparent 0deg, rgba(255,122,0,0.08) 15deg, rgba(245,158,11,0.15) 30deg, transparent 50deg)',
                    filter: 'blur(16px)',
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Side radial glows */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse at 20% 80%, rgba(225,29,72,0.08) 0%, transparent 40%), radial-gradient(ellipse at 80% 20%, rgba(255,122,0,0.08) 0%, transparent 40%)',
            }}
          />

          {/* Mandala decorations */}
          <AnimatePresence>
            {(phase === 'mandala' || phase === 'text' || phase === 'subtitle' || phase === 'flash') && (
              <>
                <motion.div
                  className="absolute"
                  style={{ top: '10%', right: '10%' }}
                  initial={{ opacity: 0, scale: 0.3 }}
                  animate={{ opacity: 0.3, scale: 1 }}
                  transition={{ duration: 0.8, ease: [0.34, 1.56, 0.64, 1] }}
                >
                  <MandalaSVG size={120} color="#FF7A00" speed={12} />
                </motion.div>

                <motion.div
                  className="absolute"
                  style={{ bottom: '12%', left: '8%' }}
                  initial={{ opacity: 0, scale: 0.3 }}
                  animate={{ opacity: 0.25, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.15, ease: [0.34, 1.56, 0.64, 1] }}
                >
                  <MandalaSVG size={90} color="#E11D48" speed={10} reverse />
                </motion.div>

                <motion.div
                  className="absolute"
                  style={{ top: '20%', left: '5%' }}
                  initial={{ opacity: 0, scale: 0.3 }}
                  animate={{ opacity: 0.2, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.25 }}
                >
                  <MandalaSVG size={70} color="#F59E0B" speed={15} />
                </motion.div>
              </>
            )}
          </AnimatePresence>

          {/* Main text */}
          <div className="relative z-10 text-center px-4">
            {/* Diya emoji on top */}
            <AnimatePresence>
              {(phase === 'text' || phase === 'subtitle' || phase === 'flash') && (
                <motion.div
                  className="text-5xl mb-4 flex justify-center drop-shadow-md"
                  initial={{ opacity: 0, y: 20, scale: 0.5 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
                >
                  🪔
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {(phase === 'text' || phase === 'subtitle' || phase === 'flash') && (
                <motion.h1
                  className="font-display text-center font-black"
                  style={{
                    fontSize: 'clamp(3rem, 11vw, 7.5rem)',
                    background: 'linear-gradient(135deg, #CC5500 0%, #FF7A00 35%, #E11D48 70%, #CC5500 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    backgroundSize: '200% auto',
                    letterSpacing: '0.04em',
                    lineHeight: 1,
                    filter: 'drop-shadow(0 4px 20px rgba(255,122,0,0.25))',
                  }}
                  initial={{ opacity: 0, letterSpacing: '0.3em', scale: 0.85 }}
                  animate={{ opacity: 1, letterSpacing: '0.04em', scale: 1 }}
                  transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  GarbaVerse
                </motion.h1>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {(phase === 'subtitle' || phase === 'flash') && (
                <motion.p
                  className="font-mono tracking-[0.4em] uppercase text-xs sm:text-sm mt-4 font-bold"
                  style={{ color: '#92400E' }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 0.9, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  Dance • Celebrate • Shine
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          {/* Flash */}
          <AnimatePresence>
            {phase === 'flash' && (
              <motion.div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'radial-gradient(ellipse at center, rgba(255,122,0,0.3) 0%, transparent 70%)',
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 0.8, 0] }}
                transition={{ duration: 0.4 }}
              />
            )}
          </AnimatePresence>

          {/* Progress bar */}
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-36 h-1 bg-[#F0DEC8] rounded-full overflow-hidden shadow-inner">
            <motion.div
              className="h-full rounded-full"
              style={{ background: 'linear-gradient(90deg, #FF7A00, #E11D48, #F59E0B)' }}
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 2.8, ease: 'easeInOut' }}
            />
          </div>

          {/* Dots decoration bottom */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2.5 opacity-60">
            {['#FF7A00', '#E11D48', '#F59E0B'].map((color, i) => (
              <motion.div
                key={i}
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: color }}
                animate={{ scale: [1, 1.5, 1], opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1, repeat: Infinity, delay: i * 0.3 }}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));
