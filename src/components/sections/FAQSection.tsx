import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { ScrollReveal } from '../animations/ScrollReveal';
import { FAQ_ITEMS } from '../../lib/constants';

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="relative py-24 overflow-hidden" style={{ background: '#FFFFFF' }}>
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(240,222,200,0.80), transparent)' }} />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at top left, rgba(225,29,72,0.03) 0%, transparent 50%)' }}
      />

      <div className="container-garba relative z-10 max-w-4xl mx-auto">
        <ScrollReveal variant="fadeUp" className="text-center mb-16">
          <div
            className="inline-flex items-center justify-center w-12 h-12 rounded-xl mb-6"
            style={{ background: '#FFE8F0', border: '1px solid #FFB3C8', color: '#E11D48' }}
          >
            <HelpCircle size={24} />
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-wider mb-4" style={{ color: '#1A0A00' }}>
            Common <span className="text-rani-gradient">Questions</span>
          </h2>
          <p className="font-body max-w-lg mx-auto text-base" style={{ color: 'rgba(107,66,38,0.65)' }}>
            Everything you need to know about GarbaVerse 2026.
          </p>
        </ScrollReveal>

        <div className="space-y-4">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            
            return (
              <ScrollReveal key={index} variant="fadeUp" delay={index * 0.05}>
                <div
                  className="rounded-2xl transition-all duration-300"
                  style={{
                    background: isOpen ? '#FFF0F4' : '#FDF6EC',
                    border: isOpen ? '1.5px solid #FFB3C8' : '1px solid rgba(240,222,200,0.90)',
                    boxShadow: isOpen ? '0 6px 24px rgba(225,29,72,0.08)' : '0 2px 8px rgba(180,100,20,0.05)',
                  }}
                >
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full flex items-center justify-between p-6 md:p-8 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-garba-rani"
                  >
                    <span
                      className="font-display text-lg md:text-xl pr-8 transition-colors"
                      style={{ color: isOpen ? '#1A0A00' : 'rgba(26,10,0,0.80)' }}
                    >
                      {item.question}
                    </span>
                    <div
                      className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300"
                      style={{
                        background: isOpen ? '#E11D48' : 'rgba(240,222,200,0.70)',
                        color: isOpen ? '#FFFFFF' : 'rgba(107,66,38,0.60)',
                      }}
                    >
                      {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                    </div>
                  </button>
                  
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div
                          className="px-6 md:px-8 pb-8 pt-0 font-body leading-relaxed"
                          style={{ color: 'rgba(107,66,38,0.75)', borderTop: '1px solid rgba(255,179,200,0.40)', marginTop: '0.5rem' }}
                        >
                          <div className="pt-6">
                            {item.answer}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </ScrollReveal>
            );
          })}
        </div>

        <ScrollReveal variant="fadeUp" delay={0.4} className="mt-16 text-center">
          <p className="font-body text-sm" style={{ color: 'rgba(107,66,38,0.55)' }}>
            Still have questions? Reach out to us on Instagram{' '}
            <a href="https://instagram.com/garbaverse2026" className="font-medium transition-colors underline underline-offset-4" style={{ color: '#E11D48' }}>
              @garbaverse2026
            </a>
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
};
