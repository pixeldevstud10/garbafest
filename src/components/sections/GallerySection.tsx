import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ZoomIn } from 'lucide-react';
import { ScrollReveal } from '../animations/ScrollReveal';
import { GALLERY_ITEMS } from '../../lib/constants';

const FILTERS = [
  { id: 'all', label: 'All Moments' },
  { id: 'garba-2025', label: 'Garba Raas 2025' },
  { id: 'best-dressed', label: 'Best Dressed' },
  { id: 'dj-night', label: 'DJ Fusion' },
  { id: 'aarti', label: 'Maha Aarti' },
] as const;

export const GallerySection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const filteredItems = GALLERY_ITEMS.filter(
    (item) => activeFilter === 'all' || item.category === activeFilter
  );

  const selectedItemData = GALLERY_ITEMS.find((item) => item.id === selectedImage);

  return (
    <section id="gallery" className="relative py-24 px-12 overflow-hidden" style={{ background: '#FFFFFF' }}>
      {/* Subtle warm decorative background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(225,29,72,0.05) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 80% 20%, rgba(255,122,0,0.04) 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, rgba(225,29,72,0.04) 0%, transparent 60%)',
        }}
      />

      <div className="container-garba relative z-10">
        <ScrollReveal variant="fadeUp" className="text-center mb-12">
          <span className="font-mono text-xs tracking-[0.4em] uppercase block mb-4 text-garba-rani font-bold">
            ✨ Memories of GarbaVerse
          </span>
          <h2 className="font-display tracking-wider leading-none mb-4 text-4xl md:text-5xl lg:text-6xl text-[#1A0A00]">
            The <span className="text-rani-gradient">Gallery</span>
          </h2>
          <p className="text-[#6B4226]/80 font-body max-w-2xl mx-auto text-base">
            Glimpses of devotion, vibrant dance, and colorful celebration from our previous Navratri nights.
          </p>
        </ScrollReveal>

        {/* Filters */}
        <ScrollReveal variant="fadeUp" className="flex flex-wrap justify-center gap-2 mb-12">
          {FILTERS.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-5 py-2.5 rounded-full font-body text-sm font-semibold transition-all duration-200 ${activeFilter === filter.id
                  ? 'bg-garba-rani text-white shadow-md shadow-rose-500/25 scale-105'
                  : 'bg-[#FFF8F0] text-[#6B4226] border border-[#F0DEC8] hover:border-garba-rani/50 hover:bg-[#FFF2F5]'
                }`}
            >
              {filter.label}
            </button>
          ))}
        </ScrollReveal>

        {/* Masonry Columns */}
        <motion.div
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
          layout
        >
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="relative rounded-2xl overflow-hidden group cursor-pointer break-inside-avoid border border-[#F0DEC8] shadow-sm hover:shadow-xl transition-all duration-300 bg-[#FFFDF9]"
                onClick={() => setSelectedImage(item.id)}
              >
                <div className="overflow-hidden aspect-[4/3] sm:aspect-auto">
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Overlay details */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 flex flex-col justify-end p-5">
                  <div className="transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="inline-block px-2.5 py-1 rounded-full bg-white/90 text-garba-rani text-[11px] font-mono font-bold tracking-wider uppercase mb-2 shadow-sm">
                      {item.year}
                    </span>
                    <p className="text-white font-body text-sm font-semibold leading-snug">
                      {item.caption}
                    </p>
                  </div>

                  <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center text-[#1A0A00] opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all duration-300 shadow-md">
                    <ZoomIn size={18} />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && selectedItemData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
            style={{ background: 'rgba(26, 10, 0, 0.85)', backdropFilter: 'blur(8px)' }}
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-6 right-6 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 rounded-full p-2.5 transition-colors z-50"
              onClick={(e) => { e.stopPropagation(); setSelectedImage(null); }}
              aria-label="Close image preview"
            >
              <X size={24} />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-4xl w-full max-h-[85vh] flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedItemData.src}
                alt={selectedItemData.alt}
                className="max-w-full max-h-[70vh] object-contain rounded-2xl shadow-2xl border border-white/20"
              />
              <div className="mt-5 text-center px-4">
                <span className="px-3 py-1 rounded-full bg-garba-rani text-white font-mono text-xs tracking-wider uppercase font-bold">
                  {selectedItemData.year}
                </span>
                <p className="text-white font-display text-xl sm:text-2xl mt-3 drop-shadow">
                  {selectedItemData.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
