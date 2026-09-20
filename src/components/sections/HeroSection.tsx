import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown, Sparkles, Music2, Star, Users } from 'lucide-react';
import { ParticleField } from '../ui/ParticleField';
import { CountdownTimer } from '../ui/CountdownTimer';
import { useMouseParallax } from '../../hooks/useMouseParallax';
import { EVENT } from '../../lib/constants';

// Spinning mandala SVG for decoration
const MandalaDecor: React.FC<{ size: number; color: string; opacity: number; speed: number; reverse?: boolean }> = ({
  size, color, opacity, speed, reverse
}) => (
  <svg width={size} height={size} viewBox="0 0 120 120" fill="none" style={{ opacity }}>
    <motion.g
      animate={{ rotate: reverse ? -360 : 360 }}
      transition={{ duration: speed, repeat: Infinity, ease: 'linear' }}
      style={{ transformOrigin: '60px 60px' }}
    >
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const cx = 60 + 42 * Math.cos(rad);
        const cy = 60 + 42 * Math.sin(rad);
        return (
          <ellipse
            key={angle}
            cx={cx}
            cy={cy}
            rx="7"
            ry="13"
            transform={`rotate(${angle + 90}, ${cx}, ${cy})`}
            fill={color}
            fillOpacity="0.35"
            stroke={color}
            strokeOpacity="0.7"
            strokeWidth="0.8"
          />
        );
      })}
      <circle cx="60" cy="60" r="26" stroke={color} strokeOpacity="0.4" strokeWidth="1" fill="none" />
      {[0, 60, 120, 180, 240, 300].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        return (
          <circle key={angle} cx={60 + 18 * Math.cos(rad)} cy={60 + 18 * Math.sin(rad)} r="2" fill={color} fillOpacity="0.8" />
        );
      })}
      <circle cx="60" cy="60" r="8" fill={color} fillOpacity="0.20" stroke={color} strokeOpacity="0.5" strokeWidth="1" />
    </motion.g>
  </svg>
);

export const HeroSection: React.FC = () => {
  const { getParallaxStyle } = useMouseParallax({ sensitivity: 0.03 });

  const handleRegisterClick = () => {
    document.querySelector('#register')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleGalleryClick = () => {
    document.querySelector('#gallery')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden pt-24 sm:pt-20"
      style={{ background: 'linear-gradient(160deg, #FFF8EE 0%, #FDF3E3 40%, #FFF5F8 70%, #F0FAFB 100%)' }}
    >
      {/* Warm radial background accents */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_65%_0%,_rgba(255,122,0,0.10)_0%,_transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_0%_100%,_rgba(225,29,72,0.07)_0%,_transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_40%_at_100%_80%,_rgba(14,116,144,0.05)_0%,_transparent_60%)]" />

      {/* Subtle dot pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(180,100,20,0.18) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />

      {/* Light particles */}
      <ParticleField count={30} />

      {/* Floating Mandala decorations */}
      <motion.div
        className="absolute top-20 right-10 md:right-24"
        style={getParallaxStyle(2)}
      >
        <MandalaDecor size={120} color="#FF7A00" opacity={0.22} speed={18} />
      </motion.div>

      <motion.div
        className="absolute bottom-28 left-6 md:left-20"
        style={getParallaxStyle(3)}
      >
        <MandalaDecor size={100} color="#E11D48" opacity={0.18} speed={14} reverse />
      </motion.div>

      <motion.div
        className="absolute top-36 left-10 md:left-28"
        style={getParallaxStyle(1.5)}
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <MandalaDecor size={68} color="#F59E0B" opacity={0.22} speed={22} />
      </motion.div>

      {/* Floating icons */}
      <motion.div
        className="absolute bottom-32 right-10 md:right-28"
        style={getParallaxStyle(2.5)}
        animate={{ y: [0, -12, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      >
        <Music2 size={64} strokeWidth={0.5} style={{ color: 'rgba(245,158,11,0.18)' }} />
      </motion.div>

      <motion.div
        className="absolute top-24 left-6 md:left-16"
        style={getParallaxStyle(1)}
        animate={{ y: [0, -10, 0], rotate: [0, 4, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
      >
        <Star size={52} strokeWidth={0.6} style={{ color: 'rgba(255,122,0,0.16)' }} />
      </motion.div>

      {/* Warm saffron light beam from top */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 pointer-events-none"
        style={{
          width: '900px',
          height: '700px',
          background: 'conic-gradient(from -10deg at 50% 0%, transparent 0deg, rgba(255,122,0,0.06) 10deg, rgba(245,158,11,0.09) 20deg, transparent 35deg)',
          filter: 'blur(8px)',
        }}
      />

      {/* Main content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* Pre-title badge */}
        <motion.div
          className="flex items-center justify-center gap-3 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="h-px w-12" style={{ background: 'linear-gradient(to right, transparent, #FF7A00)' }} />
          <span
            className="font-mono text-xs tracking-[0.35em] uppercase px-4 py-1.5 rounded-full"
            style={{
              color: '#CC5500',
              background: 'rgba(255,122,0,0.10)',
              border: '1px solid rgba(255,122,0,0.25)',
            }}
          >
            🪔 Navratri Special 2026
          </span>
          <div className="h-px w-12" style={{ background: 'linear-gradient(to left, transparent, #FF7A00)' }} />
        </motion.div>

        {/* Main Title */}
        <div className="relative inline-block">
          <motion.h1
            className="font-display tracking-wider leading-none"
            style={{ fontSize: 'clamp(2.2rem, 10vw, 9rem)' }}
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <span
              style={{
                background: 'linear-gradient(135deg, #CC5500 0%, #FF7A00 25%, #E8A000 50%, #FF7A00 75%, #CC5500 100%)',
                backgroundSize: '200% auto',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                animation: 'shimmer 3s linear infinite',
                display: 'block',
                filter: 'drop-shadow(0 2px 16px rgba(255,122,0,0.20))',
              }}
            >
              GarbaVerse
            </span>
          </motion.h1>
        </div>

        {/* Subtitle */}
        <motion.p
          className="font-body text-sm md:text-base tracking-[0.3em] uppercase mt-2 mb-4"
          style={{ color: 'rgba(107, 66, 38, 0.65)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
        >
          {EVENT.tagline}
        </motion.p>

        {/* Sub-tagline */}
        <motion.div
          className="flex flex-col md:flex-row items-center justify-center gap-2 md:gap-4 mb-8"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1 }}
        >
          {['Live Dhol & DJ', 'Best Dressed Contest', 'Dandiya Competition'].map((text, i) => (
            <React.Fragment key={text}>
              <span style={{ color: 'rgba(107, 66, 38, 0.75)' }} className="font-body text-sm">{text}</span>
              {i < 2 && <span className="hidden md:block" style={{ color: 'rgba(255,122,0,0.4)' }}>•</span>}
            </React.Fragment>
          ))}
        </motion.div>

        {/* Event meta pills */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-3 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.3 }}
        >
          {[
            { icon: '📅', text: 'October 2, 2026' },
            { icon: '🕕', text: '6:00 PM — Midnight' },
            { icon: '📍', text: 'City Centre Grounds' },
          ].map(({ icon, text }) => (
            <div
              key={text}
              className="flex items-center gap-2 rounded-full px-4 py-2"
              style={{
                background: 'rgba(255,255,255,0.75)',
                border: '1px solid rgba(240, 222, 200, 0.90)',
                boxShadow: '0 2px 8px rgba(180,100,20,0.08)',
                backdropFilter: 'blur(8px)',
              }}
            >
              <span>{icon}</span>
              <span className="font-mono text-xs tracking-wider" style={{ color: 'rgba(107, 66, 38, 0.80)' }}>{text}</span>
            </div>
          ))}
        </motion.div>

        {/* Pass availability badge */}
        <motion.div
          className="flex justify-center mb-8"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1.4 }}
        >
          <div
            className="flex items-center gap-2 px-4 py-2 rounded-full"
            style={{
              background: 'rgba(14,116,144,0.08)',
              border: '1px solid rgba(14,116,144,0.20)',
            }}
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span className="font-mono text-xs tracking-wider" style={{ color: '#0E7490' }}>
              <span className="font-bold">72%</span> Passes Claimed — Limited Availability!
            </span>
            <Users size={13} style={{ color: '#0E7490' }} />
          </div>
        </motion.div>

        {/* Dual CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.55 }}
        >
          {/* Primary CTA */}
          <motion.button
            onClick={handleRegisterClick}
            className="relative group px-8 py-4 rounded-xl font-body font-bold text-base text-white overflow-hidden"
            style={{
              background: 'linear-gradient(135deg, #FF7A00 0%, #E11D48 100%)',
              minWidth: '220px',
              boxShadow: '0 6px 24px rgba(255,122,0,0.30), 0 2px 8px rgba(225,29,72,0.20)',
            }}
            whileHover={{ scale: 1.05, boxShadow: '0 10px 32px rgba(255,122,0,0.40), 0 4px 12px rgba(225,29,72,0.28)' }}
            whileTap={{ scale: 0.97 }}
            id="hero-get-pass-btn"
          >
            <span
              className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: 'linear-gradient(135deg, #FFA040, #FF2E93)' }}
            />
            <span className="relative flex items-center justify-center gap-2">
              <Sparkles size={18} />
              Get Your Garba Pass
            </span>
          </motion.button>

          {/* Secondary CTA */}
          <motion.button
            onClick={handleGalleryClick}
            className="relative group px-8 py-4 rounded-xl font-body font-semibold text-base overflow-hidden"
            style={{
              background: 'rgba(255,255,255,0.85)',
              border: '1.5px solid rgba(255,122,0,0.25)',
              color: '#CC5500',
              minWidth: '180px',
              boxShadow: '0 2px 10px rgba(180,100,20,0.10)',
            }}
            whileHover={{ scale: 1.04, background: '#FFF0E0', borderColor: 'rgba(255,122,0,0.45)' }}
            whileTap={{ scale: 0.97 }}
            id="hero-gallery-btn"
          >
            <span className="flex items-center justify-center gap-2">
              📸 View Gallery
            </span>
          </motion.button>
        </motion.div>

        {/* Countdown */}
        <motion.div
          className="mt-14"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.8 }}
        >
          <p className="font-mono text-xs tracking-widest uppercase mb-6" style={{ color: 'rgba(107,66,38,0.45)' }}>
            Garba Night Begins In
          </p>
          <div className="flex justify-center">
            <CountdownTimer />
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ color: 'rgba(107,66,38,0.40)' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
      >
        <span className="font-mono text-xs tracking-widest">SCROLL</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  );
};
