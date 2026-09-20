import React from 'react';
import { motion } from 'motion/react';
import { RegistrationForm } from '../forms/RegistrationForm';
import { ScrollReveal } from '../animations/ScrollReveal';
import { useRegistration } from '../../hooks/useRegistration';
import { useRegistrationCount } from '../../hooks/useRegistrationCount';
import { TicketReveal } from '../ticket/TicketReveal';
import type { RegistrationFormData } from '../../types';
import { DownloadCloud } from 'lucide-react';

export const RegistrationSection: React.FC = () => {
  const { status, ticket, errorMessage, register, reset } = useRegistration();
  const { count } = useRegistrationCount();

  const handleSubmit = async (data: RegistrationFormData) => {
    await register(data);
  };

  if (status === 'success' && ticket) {
    return <TicketReveal ticket={ticket} onRegisterAnother={reset} />;
  }

  return (
    <section id="register" className="relative py-24 overflow-hidden" style={{ background: '#FFF5E6' }}>
      {/* Background effects */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, rgba(255,122,0,0.07) 0%, transparent 60%)' }}
      />
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{ backgroundImage: 'radial-gradient(circle, rgba(255,122,0,0.20) 1px, transparent 1px)', backgroundSize: '28px 28px' }}
      />

      <div className="container-garba relative z-10">
        {/* Header */}
        <ScrollReveal variant="fadeUp" className="text-center mb-10">
          <span className="font-mono text-xs tracking-[0.4em] uppercase block mb-4" style={{ color: '#FF7A00' }}>
            Join The Celebration
          </span>
          <h2 className="font-display text-4xl md:text-6xl tracking-wider mb-4" style={{ color: '#1A0A00' }}>
            RESERVE YOUR{' '}
            <span className="text-saffron-gradient">PASS</span>
          </h2>
          <p className="font-body max-w-md mx-auto text-sm" style={{ color: 'rgba(107,66,38,0.65)' }}>
            Fill out the form below to secure your spot. You'll receive a Garba ID Pass and instructions for cash payment at the desk.
          </p>

          {/* Live count */}
          {count > 0 && (
            <motion.div
              className="inline-flex items-center gap-2 mt-5 px-4 py-2 rounded-full"
              style={{ background: 'rgba(14,116,144,0.08)', border: '1px solid rgba(14,116,144,0.22)' }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="font-mono text-xs tracking-wider" style={{ color: '#0E7490' }}>
                {count} attendees registered
              </span>
            </motion.div>
          )}

          {/* ── Already registered? Retrieve pass ── */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-4"
          >
            <a
              href="/retrieve"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-body text-sm font-semibold transition-all hover:-translate-y-0.5 hover:shadow-md active:scale-95"
              style={{
                background: 'rgba(255,122,0,0.09)',
                border: '1.5px dashed rgba(255,122,0,0.40)',
                color: '#CC5500',
              }}
            >
              <DownloadCloud size={15} />
              Already registered? Retrieve your pass
            </a>
          </motion.div>
        </ScrollReveal>

        {/* Registration card */}
        <ScrollReveal variant="scaleUp">
          <div className="max-w-xl mx-auto">
            {/* Gradient border wrapper */}
            <div
              className="rounded-3xl p-px"
              style={{ background: 'linear-gradient(135deg, rgba(255,122,0,0.50) 0%, rgba(225,29,72,0.55) 50%, rgba(14,116,144,0.30) 100%)' }}
            >
              <div className="rounded-[23px] p-8 md:p-10 relative overflow-hidden" style={{ background: '#FFFFFF' }}>
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: 'radial-gradient(ellipse at top right, rgba(255,122,0,0.06) 0%, transparent 60%)' }}
                />

                {/* Form header */}
                <div className="flex items-center gap-4 mb-8">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, #FF7A00, #E11D48)' }}
                  >
                    <span className="text-xl">🎟️</span>
                  </div>
                  <div>
                    <h3 className="font-display text-2xl tracking-wider" style={{ color: '#1A0A00' }}>
                      Attendee Details
                    </h3>
                    <p className="font-mono text-xs mt-1" style={{ color: 'rgba(107,66,38,0.50)' }}>
                      GarbaVerse · October 2, 2026
                    </p>
                  </div>
                </div>

                {/* Error state */}
                {status === 'error' && (
                  <motion.div
                    className="mb-6 p-4 rounded-xl"
                    style={{ background: 'rgba(225,29,72,0.06)', border: '1px solid rgba(225,29,72,0.25)' }}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <p className="text-sm font-body" style={{ color: '#C0143A' }}>{errorMessage}</p>
                  </motion.div>
                )}

                <RegistrationForm
                  onSuccess={handleSubmit}
                  isLoading={status === 'loading'}
                  isDuplicate={status === 'duplicate'}
                />
              </div>
            </div>

            {/* Below-card subtle retrieve link */}
            <p className="text-center mt-4 text-xs font-body" style={{ color: 'rgba(107,66,38,0.45)' }}>
              Registered before?{' '}
              <a href="/retrieve" className="font-semibold underline underline-offset-2 hover:text-[#FF7A00] transition-colors" style={{ color: 'rgba(107,66,38,0.70)' }}>
                Retrieve your digital pass here
              </a>
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
