import React from 'react';
import { MapPin, ExternalLink } from 'lucide-react';
import { ScrollReveal } from '../animations/ScrollReveal';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="relative py-24 overflow-hidden" style={{ background: '#FDF6EC' }}>
      {/* Decorative radial gradients */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,122,0,0.06)_0%,_transparent_60%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(225,29,72,0.05)_0%,_transparent_60%)] pointer-events-none" />

      <div className="container-garba relative z-10 max-w-4xl mx-auto">
        <ScrollReveal variant="fadeUp" className="text-center mb-14">
          <span className="font-mono text-garba-saffron text-xs tracking-[0.4em] uppercase block mb-4 font-bold">
            💬 Get In Touch
          </span>
          <h2 className="font-display text-4xl md:text-6xl text-[#1A0A00] tracking-wider mb-4">
            Contact & <span className="text-saffron-gradient">Support</span>
          </h2>
          <p className="text-[#6B4226]/80 font-body max-w-md mx-auto text-base">
            Have questions about registrations, passes, or event guidelines? Reach out to our organizing team!
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: ExternalLink,
              title: 'IBS Dehradun',
              value: '@ibsdehradun_official',
              href: 'https://instagram.com/ibsdehradun_official',
              description: 'Official University Handle',
              accent: '#FF7A00',
              bgAccent: 'bg-orange-50 text-orange-600 border-orange-200',
            },
            {
              icon: ExternalLink,
              title: 'The Talent Titans',
              value: '@the_talent_titans26',
              href: 'https://instagram.com/the_talent_titans26',
              description: 'Event Updates & Reels',
              accent: '#E11D48',
              bgAccent: 'bg-pink-50 text-pink-600 border-pink-200',
            },
            {
              icon: MapPin,
              title: 'Event Venue',
              value: 'IBS Dehradun Campus',
              href: '#venue',
              description: 'ICFAI University Grounds',
              accent: '#0E7490',
              bgAccent: 'bg-cyan-50 text-cyan-700 border-cyan-200',
            },
          ].map(({ icon: Icon, title, value, href, description, accent, bgAccent }) => (
            <ScrollReveal key={title} variant="scaleUp">
              <div className="h-full p-6 text-center rounded-2xl bg-white border border-[#F0DEC8] shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col items-center justify-between group">
                <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110 ${bgAccent}`}>
                  <Icon size={20} />
                </div>
                <div>
                  <h3 className="font-display text-lg text-[#1A0A00] font-bold tracking-wide mb-1">
                    {title}
                  </h3>
                  <a
                    href={href}
                    className="font-mono text-sm font-semibold block mb-2 transition-colors hover:underline"
                    style={{ color: accent }}
                    target={href.startsWith('http') ? '_blank' : undefined}
                    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    {value}
                  </a>
                  <p className="text-[#6B4226]/60 text-xs font-body">{description}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Organized By Banner */}
        <ScrollReveal variant="fadeUp" delay={0.2} className="mt-10">
          <div className="text-center p-8 bg-white/90 border border-[#F0DEC8] rounded-2xl shadow-sm relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-garba-saffron via-garba-rani to-garba-teal" />
            <p className="font-display text-2xl text-[#1A0A00] tracking-wider font-bold mb-2">
              GarbaFest 2026 Team
            </p>
            <p className="text-[#6B4226]/75 text-sm font-body max-w-lg mx-auto leading-relaxed">
              Organized with devotion and cultural passion by IBS Dehradun & The Talent Titans. Celebrating togetherness, rhythm, and festive bliss.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
