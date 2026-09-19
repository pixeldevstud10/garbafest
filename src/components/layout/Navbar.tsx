import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sparkles, ShieldCheck } from 'lucide-react';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import { NAV_LINKS } from '../../lib/constants';
import { cn } from '../../lib/utils';

export const Navbar: React.FC = () => {
  const { isAtTop } = useScrollPosition();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAdminClick = () => {
    setMobileOpen(false);
    window.location.href = '/admin';
  };

  return (
    <>
      <motion.header
      className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          isAtTop ? 'py-4' : 'py-2'
        )}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.2 }}
      >
        {/* Toran / hanging banner decoration */}
        {isAtTop && (
          <div className="absolute top-0 left-0 right-0 flex justify-center pointer-events-none overflow-hidden h-2">
            <div className="w-full h-full toran-stripe" />
          </div>
        )}

        <div
          className={cn(
            'mx-auto w-[calc(100%-2rem)] sm:w-[calc(100%-3rem)] md:w-[calc(100%-4rem)] lg:w-[calc(100%-5rem)] max-w-7xl rounded-2xl transition-all duration-500 backdrop-blur-xl border',
            !isAtTop
              ? 'shadow-[0_8px_30px_rgba(180,100,20,0.14)]'
              : 'shadow-[0_2px_15px_rgba(180,100,20,0.06)]'
          )}
          style={{
            background: !isAtTop ? 'rgba(253,246,236,0.96)' : 'rgba(255,252,247,0.88)',
            borderColor: 'rgba(240,222,200,0.85)',
          }}
        >
          <div className="flex items-center justify-between h-16 px-5 md:px-7">
            {/* Logo */}
            <button
              onClick={() => handleNavClick('#home')}
              className="flex items-center gap-2.5 group"
              aria-label="GarbaVerse — Go to top"
            >
              {/* Dandiya sticks icon */}
              <div className="relative w-8 h-8 flex-shrink-0">
                <div
                  className="absolute inset-0 rounded-lg flex items-center justify-center shadow-sm"
                  style={{ background: 'linear-gradient(135deg, #FF7A00, #E11D48)' }}
                >
                  <span className="text-white text-sm font-bold leading-none">🥢</span>
                </div>
              </div>
              <span
                className="font-display text-xl font-bold tracking-widest text-[#B33D00] group-hover:text-[#FF7A00] transition-colors"
                style={{ fontSize: '1.25rem' }}
              >
                GarbaVerse
              </span>
            </button>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {NAV_LINKS.slice(0, 5).map((link) => (
                <button
                  key={link.id}
                  id={link.id}
                  onClick={() => handleNavClick(link.href)}
                  className={cn(
                    'relative px-3.5 py-2 font-body text-sm font-bold',
                    'transition-colors duration-200 group'
                  )}
                  style={{ color: '#5C3418' }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = '#CC5500'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = '#5C3418'; }}
                >
                  {link.label}
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-garba-saffron to-garba-rani group-hover:w-3/4 transition-all duration-300 rounded-full" />
                </button>
              ))}

              {/* Get Pass CTA */}
              <motion.button
                onClick={() => handleNavClick('#register')}
                className="ml-2 px-5 py-2 rounded-xl text-sm font-semibold font-body text-white relative overflow-hidden group"
                style={{
                  background: 'linear-gradient(135deg, #FF7A00 0%, #E11D48 100%)',
                  boxShadow: '0 4px 16px rgba(255,122,0,0.25)',
                }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                id="nav-register-cta"
              >
                <span className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'linear-gradient(135deg, #FFA040, #FF2E93)' }}
                />
                <span className="relative flex items-center gap-2">
                  <Sparkles size={14} />
                  Get Pass
                </span>
              </motion.button>

              {/* Admin Portal */}
              <button
                onClick={handleAdminClick}
                className="ml-1 p-2 rounded-xl transition-all"
                style={{ color: 'rgba(107,66,38,0.40)' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#CC5500';
                  e.currentTarget.style.background = 'rgba(255,122,0,0.08)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'rgba(107,66,38,0.40)';
                  e.currentTarget.style.background = 'transparent';
                }}
                title="Admin Portal"
                aria-label="Admin Portal"
                id="nav-admin"
              >
                <ShieldCheck size={18} />
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden transition-colors p-2"
              style={{ color: 'rgba(107,66,38,0.70)' }}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileOpen}
            >
              <AnimatePresence mode="wait">
                {mobileOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X size={22} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu size={22} />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-40 lg:hidden"
              style={{ background: 'rgba(100, 60, 20, 0.35)', backdropFilter: 'blur(4px)' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />

            {/* Drawer */}
            <motion.div
              className="fixed top-0 right-0 bottom-0 z-50 w-72 lg:hidden"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            >
              <div
                className="h-full flex flex-col"
                style={{
                  background: '#FFF8F0',
                  borderLeft: '1px solid rgba(240,222,200,0.90)',
                  boxShadow: '-8px 0 40px rgba(180,100,20,0.12)',
                }}
              >
                {/* Toran accent strip */}
                <div className="h-1.5 w-full toran-stripe flex-shrink-0" />

                {/* Drawer Header */}
                <div
                  className="flex items-center justify-between p-5"
                  style={{ borderBottom: '1px solid rgba(240,222,200,0.80)' }}
                >
                  <span className="font-display text-lg text-saffron-gradient tracking-widest">
                    GarbaVerse
                  </span>
                  <button
                    onClick={() => setMobileOpen(false)}
                    className="transition-colors"
                    style={{ color: 'rgba(107,66,38,0.50)' }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#CC5500'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(107,66,38,0.50)'; }}
                    aria-label="Close menu"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Drawer Links */}
                <nav className="flex flex-col p-5 gap-1 flex-1" aria-label="Mobile navigation">
                  {NAV_LINKS.map((link, i) => (
                    <motion.button
                      key={link.id}
                      onClick={() => handleNavClick(link.href)}
                      className="flex items-center gap-3 py-3 px-4 rounded-xl text-left font-body transition-all"
                      style={{ color: 'rgba(107,66,38,0.75)' }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = '#CC5500';
                        e.currentTarget.style.background = 'rgba(255,122,0,0.07)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = 'rgba(107,66,38,0.75)';
                        e.currentTarget.style.background = 'transparent';
                      }}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06 }}
                    >
                      <span className="font-mono text-xs" style={{ color: 'rgba(255,122,0,0.50)' }}>0{i + 1}</span>
                      {link.label}
                    </motion.button>
                  ))}

                  <div className="mt-4 space-y-2">
                    <motion.button
                      onClick={() => handleNavClick('#register')}
                      className="w-full py-3 px-4 rounded-xl text-white font-semibold font-body text-center"
                      style={{
                        background: 'linear-gradient(135deg, #FF7A00, #E11D48)',
                        boxShadow: '0 4px 16px rgba(255,122,0,0.25)',
                      }}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                    >
                      🎟️ Get Your Garba Pass
                    </motion.button>

                    <motion.button
                      onClick={handleAdminClick}
                      className="w-full py-2.5 px-4 rounded-xl font-body text-sm text-center flex items-center justify-center gap-2 transition-all"
                      style={{
                        color: 'rgba(107,66,38,0.60)',
                        border: '1px solid rgba(240,222,200,0.90)',
                        background: 'transparent',
                      }}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                    >
                      <ShieldCheck size={14} />
                      Admin Portal
                    </motion.button>
                  </div>
                </nav>

                {/* Drawer Footer */}
                <div className="p-5" style={{ borderTop: '1px solid rgba(240,222,200,0.80)' }}>
                  <p className="font-mono text-xs" style={{ color: 'rgba(107,66,38,0.40)' }}>
                    GarbaFest 2026<br />
                    October 2, 2026
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
