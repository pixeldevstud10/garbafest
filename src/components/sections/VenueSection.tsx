import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Navigation, Compass, AlertCircle } from 'lucide-react';
import { ScrollReveal } from '../animations/ScrollReveal';
import { EVENT } from '../../lib/constants';

export const VenueSection: React.FC = () => {
  return (
    <section id="venue" className="relative py-24 overflow-hidden" style={{ background: '#FDF6EC' }}>
      {/* Background elements */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at bottom right, rgba(255,122,0,0.06) 0%, transparent 60%)' }}
      />
      <div className="absolute -left-32 top-1/2 w-64 h-64 rounded-full blur-[100px] pointer-events-none" style={{ background: 'rgba(225,29,72,0.06)' }} />

      <div className="container-garba relative z-10">
        <ScrollReveal variant="fadeUp" className="text-center mb-16">
          <span className="font-mono text-xs tracking-[0.4em] uppercase block mb-4" style={{ color: '#FF7A00' }}>
            Getting There
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-wider mb-4" style={{ color: '#1A0A00' }}>
            The <span className="text-saffron-gradient">Venue</span>
          </h2>
          <p className="font-body max-w-lg mx-auto text-base" style={{ color: 'rgba(107,66,38,0.65)' }}>
            The grand celebration awaits at the Main Festival Grounds. Plenty of space to dance, dine, and celebrate.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Venue Info Card */}
          <ScrollReveal variant="fadeUp">
            <div
              className="h-full rounded-3xl"
              style={{
                background: 'linear-gradient(135deg, #FFF8F0 0%, #FFFFFF 100%)',
                border: '1.5px solid rgba(255,122,0,0.22)',
                boxShadow: '0 8px 40px rgba(255,122,0,0.10), 0 2px 8px rgba(180,100,20,0.06)',
              }}
            >
              <div className="h-full rounded-3xl p-8 md:p-10 flex flex-col justify-between relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-[60px] pointer-events-none" style={{ background: 'rgba(255,122,0,0.08)' }} />
                
                <div>
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center mb-8"
                    style={{ background: '#FFF0D8', border: '1px solid rgba(255,122,0,0.30)', color: '#FF7A00' }}
                  >
                    <MapPin size={24} />
                  </div>
                  
                  <h3 className="font-display text-3xl mb-2" style={{ color: '#1A0A00' }}>{EVENT.venue}</h3>
                  <p className="font-body text-lg mb-8" style={{ color: 'rgba(107,66,38,0.60)' }}>{EVENT.address}</p>

                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="mt-1" style={{ color: '#FF7A00' }}><Compass size={20} /></div>
                      <div>
                        <h4 className="font-medium mb-1" style={{ color: '#1A0A00' }}>Landmark</h4>
                        <p className="text-sm" style={{ color: 'rgba(107,66,38,0.55)' }}>Opposite the Central Mall, enter through Gate 2 for attendees.</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-4">
                      <div className="mt-1" style={{ color: '#FF7A00' }}><AlertCircle size={20} /></div>
                      <div>
                        <h4 className="font-medium mb-1" style={{ color: '#1A0A00' }}>Parking &amp; Access</h4>
                        <p className="text-sm" style={{ color: 'rgba(107,66,38,0.55)' }}>Dedicated parking available at Ground B. Free shuttle service from main road every 15 minutes.</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-10 pt-8" style={{ borderTop: '1px solid rgba(240,222,200,0.90)' }}>
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="inline-flex items-center justify-center w-full gap-2 py-4 rounded-xl font-body font-semibold transition-all duration-300"
                    style={{
                      background: '#FFF0D8',
                      border: '1px solid rgba(255,122,0,0.25)',
                      color: '#CC5500',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = '#FFE4C0'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = '#FFF0D8'; }}
                  >
                    <Navigation size={18} style={{ color: '#FF7A00' }} />
                    Open in Maps (Demo)
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Map Image */}
          <ScrollReveal variant="fadeUp" delay={0.2}>
            <div
              className="h-full min-h-[400px] rounded-3xl relative overflow-hidden group"
              style={{ border: '1px solid rgba(240,222,200,0.90)', boxShadow: '0 4px 24px rgba(180,100,20,0.10)' }}
            >
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80"
                alt="Venue Location Map"
                className="w-full h-full object-cover rounded-3xl group-hover:scale-105 transition-transform duration-700"
              />
              <div
                className="absolute inset-0 rounded-3xl pointer-events-none"
                style={{ background: 'linear-gradient(to top, rgba(253,246,236,0.50) 0%, transparent 60%)' }}
              />
              
              {/* Location Pin Overlay */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <motion.div 
                  className="w-12 h-12 rounded-full flex items-center justify-center text-white z-10"
                  style={{ background: '#FF7A00', boxShadow: '0 0 30px rgba(255,122,0,0.50)' }}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <MapPin size={24} fill="currentColor" className="text-white" />
                </motion.div>
                <div className="w-8 h-2 rounded-[100%] blur-[2px] mt-2" style={{ background: 'rgba(0,0,0,0.20)' }} />
                <span
                  className="mt-4 px-4 py-1.5 rounded-full font-mono text-xs font-semibold tracking-wider"
                  style={{
                    background: 'rgba(255,255,255,0.85)',
                    border: '1px solid rgba(255,122,0,0.25)',
                    color: '#CC5500',
                    backdropFilter: 'blur(8px)',
                  }}
                >
                  FESTIVAL GROUNDS
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
