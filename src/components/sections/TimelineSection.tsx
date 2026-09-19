import React from 'react';
import { motion } from 'motion/react';
import { ScrollReveal } from '../animations/ScrollReveal';
import { TIMELINE_EVENTS } from '../../lib/constants';

export const TimelineSection: React.FC = () => {
  return (
    <section id="schedule" className="relative py-24 overflow-hidden" style={{ background: '#FDF6EC' }}>
      {/* Background radial */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, rgba(14,116,144,0.06) 0%, transparent 60%)' }}
      />
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{ backgroundImage: 'radial-gradient(circle, rgba(180,100,20,0.15) 1px, transparent 1px)', backgroundSize: '32px 32px' }}
      />

      <div className="container-garba relative z-10 max-w-4xl mx-auto">
        <ScrollReveal variant="fadeUp" className="text-center mb-16">
          <span className="font-mono text-xs tracking-[0.4em] uppercase block mb-4" style={{ color: '#0E7490' }}>
            The Evening Plan
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-wider mb-4" style={{ color: '#1A0A00' }}>
            Event <span style={{ color: '#0E7490' }}>Schedule</span>
          </h2>
          <p className="font-body max-w-lg mx-auto text-base" style={{ color: 'rgba(107,66,38,0.65)' }}>
            From the opening gates to the midnight grand finale, here is what we have planned for you.
          </p>
        </ScrollReveal>

        <div className="relative">
          {/* Center Line */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-px md:-translate-x-1/2" style={{ background: 'linear-gradient(to bottom, transparent, rgba(14,116,144,0.40), transparent)' }} />

          <div className="space-y-12">
            {TIMELINE_EVENTS.map((event, index) => {
              const isEven = index % 2 === 0;

              return (
                <ScrollReveal
                  key={index}
                  variant="fadeUp"
                  className={`relative flex flex-col md:flex-row items-start md:items-center ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full z-10 md:-translate-x-1/2 mt-1.5 md:mt-0" style={{ background: '#FDF6EC', border: '2px solid #0E7490' }} />
                  
                  {/* Glowing dot effect */}
                  <div className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full blur-md z-0 md:-translate-x-1/2 mt-1.5 md:mt-0" style={{ background: 'rgba(14,116,144,0.15)' }} />

                  {/* Time / Content container */}
                  <div className={`ml-12 md:ml-0 md:w-1/2 ${isEven ? 'md:pl-12 text-left' : 'md:pr-12 md:text-right'}`}>
                    <motion.div
                      className="p-6 rounded-2xl relative overflow-hidden group"
                      style={{ background: '#FFFFFF', border: '1px solid rgba(240,222,200,0.90)', boxShadow: '0 3px 14px rgba(180,100,20,0.08)' }}
                      whileHover={{ y: -3, boxShadow: '0 10px 30px rgba(14,116,144,0.12)' }}
                      transition={{ duration: 0.25 }}
                    >
                      <div className={`flex items-center gap-3 mb-3 ${!isEven ? 'md:flex-row-reverse' : ''}`}>
                        <div className="w-10 h-10 rounded-full text-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(14,116,144,0.10)', border: '1px solid rgba(14,116,144,0.25)' }}>
                          {event.icon}
                        </div>
                        <div className={`flex flex-col ${!isEven ? 'md:items-end' : ''}`}>
                          <span className="font-mono text-sm tracking-widest font-bold" style={{ color: '#0E7490' }}>
                            {event.time}
                          </span>
                          <h3 className="font-display text-xl mt-1" style={{ color: '#1A0A00' }}>
                            {event.title}
                          </h3>
                        </div>
                      </div>
                      
                      <p className="font-body text-sm leading-relaxed" style={{ color: 'rgba(107,66,38,0.65)' }}>
                        {event.description}
                      </p>
                    </motion.div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
