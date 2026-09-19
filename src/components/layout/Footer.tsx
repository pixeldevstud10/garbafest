import React from 'react';
import { MapPin, Clock, Calendar, Camera, ExternalLink, Heart } from 'lucide-react';
import { EVENT, NAV_LINKS } from '../../lib/constants';

export const Footer: React.FC = () => {
  const handleNavClick = (href: string) => {
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="relative  border-t border-[#F0DEC8] overflow-hidden" style={{ background: '#FFF8F0' }} role="contentinfo">
      {/* Background accents */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 100%, rgba(255,122,0,0.06) 0%, transparent 60%)',
        }}
      />

      {/* Festive top border — colorful rangoli stripe */}
      <div className="flex overflow-hidden h-1.5">
        {Array.from({ length: 60 }).map((_, i) => {
          const colors = ['#FF7A00', '#E11D48', '#F59E0B', '#0E7490', '#FF2E93', '#FBBF24'];
          return (
            <div
              key={i}
              className="flex-1 h-full"
              style={{ backgroundColor: colors[i % colors.length] }}
            />
          );
        })}
      </div>

      <div className="container-garba py-16 md:py-20 px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md shadow-orange-500/20"
                style={{ background: 'linear-gradient(135deg, #FF7A00, #E11D48)' }}
              >
                <span className="text-xl">🥢</span>
              </div>
              <span className="font-display text-2xl font-bold tracking-widest" style={{ color: '#B33D00' }}>
                GarbaVerse
              </span>
            </div>
            <p className="text-[#6B4226]/80 text-sm font-body leading-relaxed max-w-sm mb-6">
              {EVENT.tagline}. Experience the grandest Garba & Dandiya Night of 2026 with authentic live Dhol, high-energy DJ fusion, Best Dressed awards, and traditional food delicacies.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span
                className="px-3 py-1 rounded-full text-xs font-mono font-semibold text-white shadow-sm"
                style={{ background: 'linear-gradient(135deg, #FF7A00, #E11D48)' }}
              >
                🪔 Navratri Special
              </span>
              <span
                className="px-3 py-1 rounded-full text-xs font-mono font-semibold border border-amber-300 bg-amber-50 text-amber-800"
              >
                October 2, 2026
              </span>
            </div>
            {/* Social links */}
            <div className="flex flex-col gap-2 mt-4">
              <a
                href="https://instagram.com/garbaverse2026"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#6B4226] hover:text-[#FF7A00] transition-colors font-mono font-medium"
              >
                <Camera size={15} className="text-[#FF7A00]" />
                @garbaverse2026
              </a>
              <a
                href="https://instagram.com/ibsdehradun_official"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#6B4226] hover:text-[#FF7A00] transition-colors font-mono font-medium"
              >
                <ExternalLink size={15} className="text-[#E11D48]" />
                @ibsdehradun_official
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-sm font-bold text-[#1A0A00] tracking-widest mb-5 uppercase">
              Quick Navigation
            </h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => handleNavClick(link.href)}
                    className="text-[#6B4226]/80 hover:text-[#CC5500] transition-colors text-sm font-body text-left flex items-center gap-2 group font-medium"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF7A00]/40 group-hover:bg-[#FF7A00] transition-colors" />
                    {link.label}
                  </button>
                </li>
              ))}
              <li>
                <a
                  href="/admin"
                  className="text-[#6B4226]/60 hover:text-[#CC5500] transition-colors text-sm font-body flex items-center gap-2 group font-medium"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400/40 group-hover:bg-amber-500 transition-colors" />
                  Admin Desk Portal
                </a>
              </li>
            </ul>
          </div>

          {/* Event Info */}
          <div>
            <h3 className="font-display text-sm font-bold text-[#1A0A00] tracking-widest mb-5 uppercase">
              Event Details
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-[#6B4226]">
                <div className="w-7 h-7 rounded-lg bg-orange-50 border border-orange-200 flex items-center justify-center flex-shrink-0 text-orange-600">
                  <Calendar size={14} />
                </div>
                <div>
                  <p className="text-[#1A0A00] font-bold text-xs">Date</p>
                  <p className="text-xs text-[#6B4226]/90">{EVENT.date}</p>
                </div>
              </li>
              <li className="flex items-start gap-3 text-sm text-[#6B4226]">
                <div className="w-7 h-7 rounded-lg bg-amber-50 border border-amber-200 flex items-center justify-center flex-shrink-0 text-amber-700">
                  <Clock size={14} />
                </div>
                <div>
                  <p className="text-[#1A0A00] font-bold text-xs">Timings</p>
                  <p className="text-xs text-[#6B4226]/90">{EVENT.time} — {EVENT.endTime}</p>
                </div>
              </li>
              <li className="flex items-start gap-3 text-sm text-[#6B4226]">
                <div className="w-7 h-7 rounded-lg bg-pink-50 border border-pink-200 flex items-center justify-center flex-shrink-0 text-pink-600">
                  <MapPin size={14} />
                </div>
                <div>
                  <p className="text-[#1A0A00] font-bold text-xs">Venue Location</p>
                  <p className="text-xs text-[#6B4226]/90">{EVENT.venueFull}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-[#F0DEC8] flex flex-col md:flex-row items-center justify-between gap-4 pb-2">
          <p className="text-[#6B4226]/60 text-xs font-mono">
            © 2026 GarbaVerse • All rights reserved
          </p>
          <p className="text-[#6B4226]/70 text-xs font-mono text-center">
            Organized with pride by{' '}
            <span className="text-[#FF7A00] font-bold">Garba Fest 2026</span>
          </p>
          <p className="text-[#6B4226]/60 text-xs font-mono flex items-center gap-1">
            Made with <Heart size={12} className="text-garba-rani fill-garba-rani" /> for Navratri
          </p>
        </div>
      </div>
    </footer>
  );
};
