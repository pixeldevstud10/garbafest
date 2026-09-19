import React from 'react';
import { motion } from 'motion/react';
import { ScrollReveal } from '../animations/ScrollReveal';

const highlights = [
  {
    icon: '🥁',
    title: 'Live Dhol & DJ',
    description: 'Feel the heartbeat of Navratri with professional Dhol players and a high-energy DJ fusion set running all night long.',
    color: '#FF7A00',
    bg: '#FFF5E6',
    border: '#FFD4A0',
  },
  {
    icon: '👑',
    title: 'Best Dressed Contest',
    description: 'Showcase your stunning traditional outfit! Compete for Garba King, Garba Queen, and Best Chaniya Choli awards.',
    color: '#E11D48',
    bg: '#FFF0F4',
    border: '#FFB3C8',
  },
  {
    icon: '🥢',
    title: 'Dandiya Stick Rentals',
    description: 'Complimentary traditional Dandiya sticks available at Counter B. LED light-up sticks also available for purchase.',
    color: '#B45309',
    bg: '#FFFBEB',
    border: '#FDE68A',
  },
  {
    icon: '🍛',
    title: 'Traditional Food Court',
    description: 'Authentic Gujarati delights — Dhokla, Fafda, Thepla, Undhiyu, and more. A full festive food experience awaits.',
    color: '#0E7490',
    bg: '#F0FAFB',
    border: '#A0DCF0',
  },
  {
    icon: '💃',
    title: 'Garba & Dandiya Raas',
    description: 'Join guided Garba circles for beginners and expert Dandiya Raas competition rounds for seasoned dancers.',
    color: '#C0143A',
    bg: '#FFF0F3',
    border: '#FFB3C8',
  },
  {
    icon: '🎊',
    title: 'Grand Celebrations',
    description: 'From the Maha Aarti at 6 PM to the grand finale at midnight — every moment is a memory to cherish forever.',
    color: '#B45309',
    bg: '#FFFBEB',
    border: '#FDE68A',
  },
];

const stats = [
  { value: '500+', label: 'Attendees Expected', color: '#FF7A00' },
  { value: '6+', label: 'Hours of Entertainment', color: '#E11D48' },
  { value: '3', label: 'Pass Categories', color: '#0E7490' },
  { value: '∞', label: 'Memories to Make', color: '#B45309' },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="relative py-24 px-12 overflow-hidden" style={{ background: '#FFFFFF' }}>
      {/* Subtle warm pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,122,0,0.08) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      {/* Warm accent radials */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at top right, rgba(225,29,72,0.04) 0%, transparent 50%), radial-gradient(ellipse at bottom left, rgba(255,122,0,0.04) 0%, transparent 50%)',
        }}
      />

      <div className="container-garba relative z-10">
        {/* Header */}
        <ScrollReveal variant="fadeUp" className="text-center mb-16">
          <span className="font-mono text-xs tracking-[0.4em] uppercase block mb-4" style={{ color: '#FF7A00' }}>
            🌸 About The Festival
          </span>
          <h2
            className="font-display tracking-wider leading-none mb-4"
            style={{ fontSize: 'clamp(2rem, 6vw, 5rem)', color: '#1A0A00' }}
          >
            The{' '}
            <span className="text-saffron-gradient">Grandest</span>
            <br />
            <span style={{ color: '#1A0A00' }}>Garba Night</span>
          </h2>
          <p className="font-body max-w-2xl mx-auto text-base leading-relaxed" style={{ color: 'rgba(107,66,38,0.70)' }}>
            GarbaVerse 2026 brings the spirit of Navratri alive like never before. An electrifying evening of
            traditional Garba, high-energy Dandiya Raas, live music, and heartfelt celebration — all under one sky.
          </p>
        </ScrollReveal>

        {/* Stats row */}
        <ScrollReveal variant="fadeUp" className="mb-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map(({ value, label, color }) => (
              <motion.div
                key={label}
                className="text-center p-6 rounded-2xl"
                style={{
                  background: '#FFFFFF',
                  border: '1px solid rgba(240,222,200,0.90)',
                  boxShadow: '0 4px 20px rgba(180,100,20,0.08)',
                }}
                whileHover={{ y: -3, boxShadow: '0 10px 32px rgba(180,100,20,0.12)' }}
                transition={{ duration: 0.2 }}
              >
                <p
                  className="font-display text-4xl md:text-5xl mb-2"
                  style={{ color }}
                >
                  {value}
                </p>
                <p className="font-body text-sm" style={{ color: 'rgba(107,66,38,0.60)' }}>{label}</p>
              </motion.div>
            ))}
          </div>
        </ScrollReveal>

        {/* Highlights grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {highlights.map((item, i) => (
            <ScrollReveal key={item.title} variant="fadeUp" delay={i * 0.08}>
              <motion.div
                className="group p-6 rounded-2xl h-full cursor-default relative overflow-hidden"
                style={{
                  background: item.bg,
                  border: `1px solid ${item.border}`,
                  boxShadow: '0 2px 12px rgba(180,100,20,0.06)',
                }}
                whileHover={{
                  y: -4,
                  boxShadow: `0 12px 32px rgba(180,100,20,0.12)`,
                }}
                transition={{ duration: 0.25 }}
              >
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
                  style={{
                    background: '#FFFFFF',
                    border: `1px solid ${item.border}`,
                    boxShadow: `0 2px 8px ${item.color}18`,
                  }}
                >
                  {item.icon}
                </div>

                <h3 className="font-display text-xl tracking-wide mb-3" style={{ color: '#1A0A00' }}>
                  {item.title}
                </h3>
                <p className="font-body text-sm leading-relaxed" style={{ color: 'rgba(107,66,38,0.68)' }}>
                  {item.description}
                </p>

                {/* Bottom accent line */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-400"
                  style={{ background: `linear-gradient(90deg, transparent, ${item.color}, transparent)` }}
                />
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};
