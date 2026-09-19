import React from 'react';

interface RangoliBannerProps {
  className?: string;
  label?: string;
}

// Festive separator replacing the cinema film strip
// Uses a rangoli/toran inspired pattern with scrolling motifs
export const FilmStripSeparator: React.FC<RangoliBannerProps> = ({ className, label }) => {
  const motifs = ['🌸', '✨', '🪔', '🌺', '💫', '🌼', '✦', '🌸', '✨', '🪔', '🌺', '💫'];

  return (
    <div className={`relative overflow-hidden ${className ?? ''}`} aria-hidden="true">
      {/* Top border line */}
      <div
        className="h-px w-full"
        style={{ background: 'linear-gradient(90deg, transparent, #FF7A00, #E11D48, #F59E0B, #0E7490, #FF7A00, transparent)' }}
      />

      {/* Scrolling motif row */}
      <div
        className="relative overflow-hidden"
        style={{ background: 'linear-gradient(180deg, rgba(255,122,0,0.04) 0%, rgba(14,116,144,0.03) 100%)' }}
      >
        <div
          className="flex items-center py-2"
          style={{
            animation: 'filmScroll 18s linear infinite',
            width: 'max-content',
          }}
        >
          {Array.from({ length: 4 }).flatMap((_, copyIndex) =>
            motifs.map((motif, i) => (
              <React.Fragment key={`${motif}-${i}-copy${copyIndex}`}>
                <span className="text-xs px-3 opacity-40">{motif}</span>
                <div
                  className="w-px h-3 opacity-20"
                  style={{ background: 'linear-gradient(to bottom, transparent, #F59E0B, transparent)' }}
                />
              </React.Fragment>
            ))
          )}
        </div>

        {/* Label overlay */}
        {label && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <span
              className="font-mono text-xs tracking-[0.35em] uppercase px-4 py-0.5 rounded-full"
              style={{
                background: 'rgba(6, 11, 24, 0.85)',
                color: '#F59E0B',
                backdropFilter: 'blur(4px)',
                border: '1px solid rgba(245,158,11,0.2)',
              }}
            >
              {label}
            </span>
          </div>
        )}
      </div>

      {/* Bottom border line */}
      <div
        className="h-px w-full"
        style={{ background: 'linear-gradient(90deg, transparent, #0E7490, #F59E0B, #E11D48, #FF7A00, transparent)' }}
      />
    </div>
  );
};

// Also export RangoliBanner as alias for new usage
export const RangoliBanner = FilmStripSeparator;
