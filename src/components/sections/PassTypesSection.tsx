import React from 'react';
import { motion } from 'motion/react';
import { Check, Info } from 'lucide-react';
import { ScrollReveal } from '../animations/ScrollReveal';
import { PASS_TIERS } from '../../lib/constants';

export const PassTypesSection: React.FC = () => {
  const handleSelectPass = (_passId: string) => {
    const regSection = document.querySelector('#register');
    if (regSection) {
      regSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const getTierStyle = (color: string) => {
    switch (color) {
      case 'saffron': return {
        gradient: 'linear-gradient(135deg, #FF7A00 0%, #FFA500 100%)',
        bg: '#FFF5E6',
        border: '#FFD4A0',
        accent: '#FF7A00',
        accentLight: '#FFF0D8',
        glow: 'rgba(255,122,0,0.20)',
        checkBg: '#FFF0D8',
      };
      case 'rani': return {
        gradient: 'linear-gradient(135deg, #E11D48 0%, #FF2E93 100%)',
        bg: '#FFF0F4',
        border: '#FFB3C8',
        accent: '#E11D48',
        accentLight: '#FFE8F0',
        glow: 'rgba(225,29,72,0.18)',
        checkBg: '#FFE8F0',
      };
      case 'teal': return {
        gradient: 'linear-gradient(135deg, #0E7490 0%, #06B6D4 100%)',
        bg: '#F0FAFB',
        border: '#A0DCF0',
        accent: '#0E7490',
        accentLight: '#E0F5FA',
        glow: 'rgba(14,116,144,0.15)',
        checkBg: '#E0F5FA',
      };
      default: return {
        gradient: 'linear-gradient(135deg, #FF7A00 0%, #E11D48 100%)',
        bg: '#FFF5E6',
        border: '#FFD4A0',
        accent: '#FF7A00',
        accentLight: '#FFF0D8',
        glow: 'rgba(255,122,0,0.20)',
        checkBg: '#FFF0D8',
      };
    }
  };

  return (
    <section id="passes" className="relative py-24 overflow-hidden" style={{ background: '#FDF6EC' }}>
      {/* Radial accents */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, rgba(14,116,144,0.04) 0%, transparent 60%)' }}
      />

      <div className="container-garba relative z-10">
        <ScrollReveal variant="fadeUp" className="text-center mb-16">
          <span className="font-mono text-xs tracking-[0.4em] uppercase block mb-4" style={{ color: '#0E7490' }}>
            Choose Your Experience
          </span>
          <h2 className="font-display tracking-wider leading-none mb-4 text-4xl md:text-5xl lg:text-6xl" style={{ color: '#1A0A00' }}>
            Get Your <span style={{ color: '#0E7490' }}>Garba Pass</span>
          </h2>
          <p className="font-body max-w-2xl mx-auto text-base" style={{ color: 'rgba(107,66,38,0.65)' }}>
            Select the pass that fits you best. Cash payment will be collected at the festival desk upon arrival.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {PASS_TIERS.map((tier, i) => {
            const style = getTierStyle(tier.color);
            return (
              <ScrollReveal key={tier.id} variant="fadeUp" delay={i * 0.1}>
                <motion.div
                  className="relative h-full rounded-3xl group"
                  style={{
                    background: style.bg,
                    border: `1.5px solid ${style.border}`,
                    boxShadow: `0 4px 24px ${style.glow}, 0 1px 4px rgba(180,100,20,0.06)`,
                  }}
                  whileHover={{
                    y: -6,
                    boxShadow: `0 16px 48px ${style.glow.replace('0.20', '0.35').replace('0.18', '0.30').replace('0.15', '0.25')}, 0 4px 12px rgba(180,100,20,0.10)`,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Badge */}
                  {tier.badge && (
                    <div
                      className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full font-mono text-xs font-bold text-white z-20 shadow-md"
                      style={{ background: style.gradient }}
                    >
                      {tier.badge}
                    </div>
                  )}

                  {/* Top gradient accent strip */}
                  <div
                    className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl"
                    style={{ background: style.gradient }}
                  />

                  <div className="relative h-full rounded-3xl p-8 flex flex-col overflow-hidden pt-9">
                    {/* Header */}
                    <div className="text-center mb-8 relative z-10">
                      <h3 className="font-display text-2xl tracking-wide mb-2" style={{ color: '#1A0A00' }}>{tier.name}</h3>
                      <div className="flex items-end justify-center gap-1">
                        <span className="font-display text-5xl font-bold" style={{ color: style.accent }}>
                          {tier.priceLabel}
                        </span>
                      </div>
                      <p className="text-sm mt-4 min-h-[40px]" style={{ color: 'rgba(107,66,38,0.60)' }}>{tier.description}</p>
                    </div>

                    <div className="w-full h-px mb-8" style={{ background: style.border }} />

                    {/* Features */}
                    <ul className="space-y-4 mb-10 flex-1 relative z-10">
                      {tier.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-sm" style={{ color: 'rgba(107,66,38,0.80)' }}>
                          <div
                            className="mt-0.5 rounded-full p-0.5 flex-shrink-0"
                            style={{ background: style.checkBg }}
                          >
                            <Check size={14} style={{ color: style.accent }} />
                          </div>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Button */}
                    <div className="mt-auto relative z-10">
                      <motion.button
                        onClick={() => handleSelectPass(tier.id)}
                        className="w-full py-4 rounded-xl font-body font-bold text-white transition-all duration-300"
                        style={{ background: style.gradient, boxShadow: `0 4px 16px ${style.glow}` }}
                        whileHover={{ scale: 1.02, boxShadow: `0 8px 24px ${style.glow.replace('0.20', '0.40').replace('0.18', '0.36').replace('0.15', '0.30')}` }}
                        whileTap={{ scale: 0.97 }}
                      >
                        Select This Pass
                      </motion.button>
                    </div>
                  </div>
                </motion.div>
              </ScrollReveal>
            );
          })}
        </div>

        <div className="mt-12 text-center text-xs flex items-center justify-center gap-2" style={{ color: 'rgba(107,66,38,0.50)' }}>
          <Info size={14} />
          Student discounts may apply at the physical registration desk upon presenting valid ID.
        </div>
      </div>
    </section>
  );
};
