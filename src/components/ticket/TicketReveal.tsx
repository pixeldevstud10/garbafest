import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, RotateCcw, AlertTriangle, DownloadCloud } from 'lucide-react';
import { DigitalTicket, TicketFront } from './DigitalTicket';
import { TicketActions } from './TicketActions';
import confetti from 'canvas-confetti';
import type { TicketData } from '../../types';

interface TicketRevealProps {
  ticket: TicketData;
  onRegisterAnother: () => void;
}

type RevealPhase = 'particles' | 'projector' | 'ticket' | 'shown';

export const TicketReveal: React.FC<TicketRevealProps> = ({ ticket, onRegisterAnother }) => {
  const [phase, setPhase] = useState<RevealPhase>('particles');
  const [isFlipped, setIsFlipped] = useState(false);
  const ticketRef = useRef<HTMLDivElement>(null!);
  const downloadRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sequence = async () => {
      await delay(300);
      setPhase('projector');
      await delay(800);
      setPhase('ticket');
      await delay(600);
      setPhase('shown');

      // Festive confetti burst
      const fire = (angle: number, origin: number) =>
        confetti({
          particleCount: 80,
          spread: 60,
          angle,
          origin: { x: origin, y: 0.65 },
          colors: ['#FF7A00', '#E11D48', '#F59E0B', '#0E7490', '#FFA500'],
          gravity: 0.8,
          scalar: 0.9,
        });

      await delay(200);
      fire(60, 0.25);
      fire(120, 0.75);
      await delay(300);
      fire(70, 0.35);
      fire(110, 0.65);
    };

    sequence();
  }, []);

  return (
    <section
      id="register"
      className="relative min-h-screen py-16 overflow-hidden flex flex-col items-center justify-center"
      style={{ background: 'linear-gradient(160deg, #FFF8EE 0%, #FDF3E3 40%, #FFF5F8 70%, #F0FAFB 100%)' }}
    >
      {/* Background accents */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,122,0,0.12)_0%,_transparent_60%)] pointer-events-none" />

      {/* Particles phase */}
      <AnimatePresence>
        {(phase === 'particles' || phase === 'projector') && (
          <motion.div
            className="absolute inset-0 pointer-events-none z-20"
            exit={{ opacity: 0 }}
          >
            {Array.from({ length: 40 }).map((_, i) => {
               const colors = ['#FF7A00', '#E11D48', '#F59E0B'];
               const color = colors[i % colors.length];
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
                    opacity: [0, 1, 0],
                    y: [0, -(Math.random() * 200 + 100)],
                    x: [(Math.random() - 0.5) * 100],
                    scale: [0, 1, 0],
                  }}
                  transition={{
                    duration: Math.random() * 1.5 + 1,
                    delay: Math.random() * 0.5,
                  }}
                />
              )
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="relative z-10 container-garba flex flex-col items-center pt-10">
        {/* Success header */}
        <AnimatePresence>
          {(phase === 'ticket' || phase === 'shown') && (
            <motion.div
              className="text-center mb-10 w-full max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div className="flex items-center justify-center gap-2 mb-3">
                <Sparkles size={20} className="text-garba-saffron" />
                <span className="font-mono text-garba-saffron text-xs tracking-[0.3em] uppercase font-bold">
                  Registration Confirmed
                </span>
                <Sparkles size={20} className="text-garba-saffron" />
              </div>

              <h2
                className="font-display tracking-wider leading-none mb-3"
                style={{
                  fontSize: 'clamp(2.2rem, 7vw, 4rem)',
                  background: 'linear-gradient(135deg, #CC5500 0%, #FF7A00 50%, #E11D48 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                HERE IS YOUR PASS
              </h2>
              <p className="text-[#6B4226] font-body text-base mb-6 font-medium">
                Welcome to GarbaVerse 2026, <span className="text-[#FF7A00] font-bold">{ticket.name}</span>!
              </p>

              {/* Cash payment alert block */}
              {ticket.paymentStatus === 'PENDING_CASH' && (
                 <motion.div 
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="bg-[#FFF0F4] border border-[#FFB3C8] rounded-2xl p-6 text-center max-w-md mx-auto mb-6 shadow-sm"
                 >
                    <div className="w-10 h-10 rounded-full bg-rose-100 border border-rose-300 flex items-center justify-center mx-auto mb-2 text-[#E11D48]">
                       <AlertTriangle size={20} />
                    </div>
                    <p className="font-display text-lg text-[#1A0A00] font-bold mb-1">Cash Payment Required at Desk</p>
                    <p className="font-body text-sm text-[#6B4226] mb-3 leading-relaxed">
                       Present this Cash Token at the festival registration desk on the event day to complete payment and claim your physical badge:
                    </p>
                    <div className="inline-block bg-white border-2 border-[#FF7A00] px-6 py-2.5 rounded-xl shadow-sm">
                       <span className="font-mono text-xl font-bold text-[#FF7A00] tracking-widest">{ticket.cashToken}</span>
                    </div>
                 </motion.div>
              )}

              <p className="text-[#6B4226]/60 font-mono text-xs mt-2">
                💡 Tip: Click or tap the pass to flip it and view event guidelines
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Ticket */}
        <AnimatePresence>
          {(phase === 'ticket' || phase === 'shown') && (
            <motion.div
              initial={{ opacity: 0, y: 80, scale: 0.7, rotateX: 20 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
              transition={{ duration: 1, ease: [0.34, 1.56, 0.64, 1] }}
              className="w-full flex justify-center"
            >
              <DigitalTicket
                ticket={ticket}
                isFlipped={isFlipped}
                onFlip={() => setIsFlipped((p) => !p)}
                ticketRef={ticketRef}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Actions */}
        <AnimatePresence>
          {phase === 'shown' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="w-full max-w-md mt-10"
            >
              <TicketActions ticket={ticket} ticketRef={downloadRef} />

              {/* Hidden flat ticket container for clean captures without 3D tilt, glare, or flip effects */}
              <div className="absolute left-[-9999px] top-[-9999px] pointer-events-none" aria-hidden="true">
                <div ref={downloadRef} className="w-[380px] h-[620px]">
                  <TicketFront ticket={ticket} />
                </div>
              </div>

              {/* Register another button */}
              <div className="text-center mt-8 space-y-3">
                <button
                  onClick={onRegisterAnother}
                  className="flex items-center gap-2 mx-auto text-[#6B4226] hover:text-[#FF7A00] transition-colors text-sm font-body font-semibold"
                >
                  <RotateCcw size={15} />
                  Register another attendee
                </button>

                {/* Retrieve ticket later */}
                <div className="pt-2 border-t border-[#E8C9A0]/50">
                  <a
                    href="/retrieve"
                    className="inline-flex items-center gap-2 text-[#6B4226]/60 hover:text-[#FF7A00] transition-colors text-xs font-body"
                  >
                    <DownloadCloud size={13} />
                    Lost your pass? Retrieve it anytime at <span className="font-mono font-bold text-[#FF7A00] ml-1">/retrieve</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));
