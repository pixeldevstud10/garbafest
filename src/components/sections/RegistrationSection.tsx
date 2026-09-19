import React from 'react';
import { motion } from 'motion/react';
import { RegistrationForm } from '../forms/RegistrationForm';
import { ScrollReveal } from '../animations/ScrollReveal';
import { useRegistration } from '../../hooks/useRegistration';
import { useRegistrationCount } from '../../hooks/useRegistrationCount';
import { TicketReveal } from '../ticket/TicketReveal';
import type { RegistrationFormData } from '../../types';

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
      {/* Warm dot pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-25"
        style={{ backgroundImage: 'radial-gradient(circle, rgba(255,122,0,0.20) 1px, transparent 1px)', backgroundSize: '28px 28px' }}
      />

      <div className="container-garba relative z-10">
        {/* Header */}
        <ScrollReveal variant="fadeUp" className="text-center mb-14">
          <span className="font-mono text-xs tracking-[0.4em] uppercase block mb-4" style={{ color: '#FF7A00' }}>
            Join The Celebration
          </span>
          <h2 className="font-display text-4xl md:text-6xl tracking-wider mb-4" style={{ color: '#1A0A00' }}>
            RESERVE YOUR{' '}
            <span className="text-saffron-gradient">
              PASS
            </span>
          </h2>
          <p className="font-body max-w-md mx-auto text-sm" style={{ color: 'rgba(107,66,38,0.65)' }}>
            Fill out the form below to secure your spot. You'll receive a Garba ID Pass and instructions for cash payment at the desk.
          </p>

          {/* Live count */}
          {count > 0 && (
            <motion.div
              className="inline-flex items-center gap-2 mt-6 px-4 py-2 rounded-full"
              style={{
                background: 'rgba(14,116,144,0.08)',
                border: '1px solid rgba(14,116,144,0.22)',
              }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              <span className="font-mono text-xs tracking-wider" style={{ color: '#0E7490' }}>
                {count} attendees registered
              </span>
            </motion.div>
          )}
        </ScrollReveal>

        {/* Registration card */}
        <ScrollReveal variant="scaleUp">
          <div className="max-w-xl mx-auto">
            {/* Gradient border wrapper */}
            <div
              className="rounded-3xl p-px"
              style={{
                background: 'linear-gradient(135deg, rgba(255,122,0,0.50) 0%, rgba(225,29,72,0.55) 50%, rgba(14,116,144,0.30) 100%)',
              }}
            >
              <div
                className="rounded-[23px] p-8 md:p-10 relative overflow-hidden"
                style={{ background: '#FFFFFF' }}
              >
                {/* Inner warm radial accent */}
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

                {/* Error message */}
                {status === 'error' && (
                  <motion.div
                    className="mb-6 p-4 rounded-xl"
                    style={{
                      background: 'rgba(225,29,72,0.06)',
                      border: '1px solid rgba(225,29,72,0.25)',
                    }}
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
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
