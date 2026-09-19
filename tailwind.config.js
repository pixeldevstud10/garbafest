/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        garba: {
          // Saffron / Marigold
          saffron: '#FF7A00',
          'saffron-light': '#FFA040',
          'saffron-dark': '#CC5500',
          orange: '#FFA500',
          // Rani / Peacock Pink
          rani: '#E11D48',
          'rani-light': '#FF2E93',
          'rani-dark': '#9E0031',
          // Royal Teal / Peacock Blue
          teal: '#0E7490',
          'teal-light': '#06B6D4',
          'teal-dark': '#164E63',
          // Light theme surfaces
          dark: '#FDF6EC',           // repurposed as surface-bg
          'dark-light': '#FFFFFF',
          'dark-card': '#FFF8F0',
          // Temple Gold
          gold: '#F59E0B',
          'gold-light': '#FBBF24',
          'gold-dark': '#B45309',
          // Text / neutral warm
          cream: '#1A0A00',          // primary text (warm near-black)
          'cream-muted': '#6B4226',  // secondary text
          pearl: '#FDF6EC',          // surface bg
          // Light surface shades
          ivory: '#FDF6EC',
          parchment: '#FFF8F0',
          'warm-white': '#FFFFFF',
          border: '#F0DEC8',
          'border-strong': '#E8C89A',
        },
      },
      fontFamily: {
        display: ['Cinzel', 'serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"Space Grotesk"', 'sans-serif'],
        festive: ['Cinzel Decorative', 'serif'],
      },
      backgroundImage: {
        'garba-gradient': 'linear-gradient(135deg, #FFF8F0 0%, #FDF6EC 50%, #FFF5E6 100%)',
        'saffron-gradient': 'linear-gradient(135deg, #FF7A00 0%, #FFA500 50%, #FF7A00 100%)',
        'rani-gradient': 'linear-gradient(135deg, #E11D48 0%, #FF2E93 50%, #E11D48 100%)',
        'gold-gradient': 'linear-gradient(135deg, #F59E0B 0%, #FBBF24 50%, #F59E0B 100%)',
        'festive-gradient': 'linear-gradient(135deg, #FF7A00 0%, #E11D48 40%, #0E7490 100%)',
        'hero-warm': 'radial-gradient(ellipse at 60% 0%, rgba(255,122,0,0.10) 0%, transparent 60%)',
        'hero-rani': 'radial-gradient(ellipse at 0% 100%, rgba(225,29,72,0.07) 0%, transparent 50%)',
        'hero-teal': 'radial-gradient(ellipse at 100% 100%, rgba(14,116,144,0.06) 0%, transparent 50%)',
        'card-warm': 'linear-gradient(135deg, rgba(255,255,255,1) 0%, rgba(255,248,240,1) 100%)',
        'section-alt': 'linear-gradient(135deg, #FFF5E6 0%, #FFF0F3 50%, #F0FAFB 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delay': 'float 6s ease-in-out infinite 2s',
        'float-slow': 'float 8s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'spin-slow': 'spin 8s linear infinite',
        'spin-reverse': 'spinReverse 6s linear infinite',
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'scale-in': 'scaleIn 0.5s ease-out forwards',
        'ticket-emerge': 'ticketEmerge 1.2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
        'mandala-spin': 'spin 20s linear infinite',
        'mandala-spin-reverse': 'spinReverse 15s linear infinite',
        'lantern-sway': 'lanternSway 3s ease-in-out infinite',
        'dandiya-clash': 'dandiyaClash 0.5s ease-in-out',
        'rangoli-pulse': 'rangoliPulse 2s ease-in-out infinite',
        'particle-rise': 'particleRise 3s ease-out forwards',
        'pulse-gold': 'pulseGold 2s ease-in-out infinite',
        'pulse-saffron': 'pulseSaffron 2s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'text-reveal': 'textReveal 1s ease-out forwards',
        'film-scroll': 'filmScroll 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(2deg)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        spinReverse: {
          from: { transform: 'rotate(360deg)' },
          to: { transform: 'rotate(0deg)' },
        },
        filmScroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        particleRise: {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '1' },
          '100%': { transform: 'translateY(-100px) scale(0)', opacity: '0' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(40px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.8)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        ticketEmerge: {
          '0%': { transform: 'translateY(100px) scale(0.5) rotateX(30deg)', opacity: '0' },
          '100%': { transform: 'translateY(0) scale(1) rotateX(0deg)', opacity: '1' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(245,158,11,0.2)' },
          '50%': { boxShadow: '0 0 40px rgba(245,158,11,0.5)' },
        },
        pulseSaffron: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(255,122,0,0.20)' },
          '50%': { boxShadow: '0 0 50px rgba(255,122,0,0.50)' },
        },
        glowPulse: {
          '0%, 100%': { filter: 'brightness(1) drop-shadow(0 0 6px rgba(245,158,11,0.3))' },
          '50%': { filter: 'brightness(1.1) drop-shadow(0 0 16px rgba(245,158,11,0.6))' },
        },
        textReveal: {
          '0%': { clipPath: 'inset(0 100% 0 0)', opacity: '0' },
          '100%': { clipPath: 'inset(0 0% 0 0)', opacity: '1' },
        },
        lanternSway: {
          '0%, 100%': { transform: 'rotate(-8deg)' },
          '50%': { transform: 'rotate(8deg)' },
        },
        dandiyaClash: {
          '0%': { transform: 'rotate(0deg)' },
          '25%': { transform: 'rotate(-15deg)' },
          '75%': { transform: 'rotate(15deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        rangoliPulse: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.5' },
          '50%': { transform: 'scale(1.05)', opacity: '0.9' },
        },
      },
      boxShadow: {
        'garba': '0 25px 60px rgba(255,122,0,0.15)',
        'gold': '0 4px 20px rgba(245,158,11,0.25)',
        'gold-strong': '0 8px 40px rgba(245,158,11,0.45)',
        'saffron': '0 4px 20px rgba(255,122,0,0.30)',
        'rani': '0 4px 20px rgba(225,29,72,0.25)',
        'ticket': '0 30px 60px rgba(180,100,20,0.18), 0 10px 24px rgba(255,122,0,0.10)',
        'glass': '0 8px 32px rgba(180,100,20,0.10)',
        'card': '0 4px 24px rgba(180,100,20,0.10), 0 1px 3px rgba(180,100,20,0.06)',
        'card-hover': '0 12px 40px rgba(180,100,20,0.14), 0 4px 12px rgba(180,100,20,0.08)',
        'inner-gold': 'inset 0 1px 0 rgba(245,158,11,0.20)',
      },
      backdropBlur: {
        'xs': '2px',
      },
    },
  },
  plugins: [],
}
