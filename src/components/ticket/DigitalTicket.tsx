import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import Barcode from 'react-barcode';
import { motion } from 'motion/react';
import { useTicket3D } from '../../hooks/useTicket3D';
import { EVENT } from '../../lib/constants';
import type { TicketData } from '../../types';

interface DigitalTicketProps {
  ticket: TicketData;
  isFlipped: boolean;
  onFlip: () => void;
  ticketRef: React.RefObject<HTMLDivElement>;
}

export const TicketFront: React.FC<{ ticket: TicketData }> = ({ ticket }) => {
  const qrData = JSON.stringify({
    passId: ticket.passId,
    name: ticket.name,
    category: ticket.passCategory,
    status: ticket.paymentStatus,
    event: 'GarbaVerse2026'
  });

  const getThemeColor = () => {
    switch(ticket.passCategory) {
      case 'Solo Dancer Pass': return '#FF7A00'; // saffron
      case 'Dandiya Couple Pass': return '#E11D48'; // rani
      case 'Group Raas Pass': return '#0E7490'; // teal
      default: return '#F59E0B'; // gold
    }
  };

  const themeColor = getThemeColor();

  return (
    <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl" style={{ backfaceVisibility: 'hidden', backgroundColor: '#0A0F1D' }}>
      
      {/* Background Radial Highlight */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 30%, ${themeColor} 0%, transparent 70%)`
        }}
      />
      
      {/* Top Lanyard Hole */}
      <div className="absolute top-3.5 left-1/2 -translate-x-1/2 w-16 h-3.5 bg-[#03060C] border border-white/20 rounded-full z-20 shadow-inner" />

      {/* Main Content Card - Vertical VIP Lanyard Badge Style */}
      <div className="relative z-10 pt-10 pb-5 px-6 h-full flex flex-col justify-between border-2 border-white/10 rounded-2xl">
        
        {/* Header */}
        <div className="text-center pt-2">
          <p className="font-mono text-[11px] tracking-[0.3em] uppercase font-bold mb-1" style={{ color: themeColor }}>
            Garba Fest 2026 • Official ID
          </p>
          <h2
            className="font-display tracking-widest leading-none text-3xl font-bold text-white drop-shadow-md"
            style={{ textShadow: `0 0 20px ${themeColor}80` }}
          >
            GarbaVerse
          </h2>
          <div className="mt-2 inline-block px-3 py-1 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm">
            <p className="font-mono text-[10px] tracking-wider text-white uppercase font-bold">
              {ticket.passCategory}
            </p>
          </div>
        </div>

        {/* QR Code Section */}
        <div className="flex flex-col items-center justify-center py-2 relative">
          <div className="bg-white p-3 rounded-2xl shadow-2xl relative z-10 border border-white/30" style={{ boxShadow: `0 0 30px ${themeColor}40` }}>
            <QRCodeSVG
              value={qrData}
              size={135}
              bgColor="#FFFFFF"
              fgColor="#0A0F1D"
              level="H"
              includeMargin={false}
            />
          </div>
          
          <p className="font-mono text-base font-bold tracking-widest mt-3 text-white">
            {ticket.passId}
          </p>
          <div className="mt-1.5">
            <span
              className={`inline-block px-3 py-0.5 rounded-full text-[10px] font-mono font-bold tracking-wider uppercase border ${
                ticket.paymentStatus === 'VERIFIED'
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40'
                  : 'bg-amber-500/20 text-amber-300 border-amber-400/40'
              }`}
            >
              {ticket.paymentStatus === 'VERIFIED' ? 'PAID & VERIFIED' : 'PENDING CASH PAYMENT'}
            </span>
          </div>
        </div>

        {/* Attendee Info Details */}
        <div className="bg-white/10 rounded-xl p-3.5 border border-white/15 text-left backdrop-blur-sm">
          <div className="mb-2">
            <p className="font-mono text-[9px] tracking-widest uppercase text-white/60 mb-0.5 font-semibold">Attendee Name</p>
            <p className="font-body font-bold text-white text-base truncate">{ticket.name}</p>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2">
             <div>
                <p className="font-mono text-[9px] tracking-widest uppercase text-white/60 mb-0.5 font-semibold">College / Org</p>
                <p className="font-body font-medium text-white/95 text-xs truncate">{ticket.college}</p>
             </div>
             <div>
                <p className="font-mono text-[9px] tracking-widest uppercase text-white/60 mb-0.5 font-semibold">WhatsApp</p>
                <p className="font-body font-medium text-white/95 text-xs">{ticket.contact}</p>
             </div>
          </div>
        </div>

        {/* Footer info */}
        <div className="text-center pt-1">
           <p className="font-display text-white/90 text-xs font-semibold">{EVENT.date}</p>
           <p className="font-mono text-[9px] tracking-widest text-white/50 mt-0.5 uppercase">TAP BADGE TO FLIP</p>
        </div>
      </div>
    </div>
  );
};

const TicketBackContent: React.FC<{ ticket: TicketData }> = ({ ticket }) => (
  <div
    className="relative w-full h-full rounded-2xl overflow-hidden flex flex-col border-2 border-white/10 shadow-2xl"
    style={{
      backfaceVisibility: 'hidden',
      backgroundColor: '#0A0F1D',
    }}
  >
    {/* Holographic overlay */}
    <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay holographic-shimmer" />
    
    {/* Top Lanyard Hole */}
    <div className="absolute top-3.5 left-1/2 -translate-x-1/2 w-16 h-3.5 bg-[#03060C] border border-white/20 rounded-full z-20 shadow-inner" />

    <div className="relative z-10 p-6 pt-10 flex flex-col justify-between h-full">
      <div>
        <h3 className="font-display text-xl text-[#FF7A00] font-bold tracking-widest mb-4 text-center">
          ENTRY GUIDELINES
        </h3>

        {ticket.paymentStatus === 'PENDING_CASH' && (
           <div className="mb-4 bg-rose-500/15 border border-rose-500/30 rounded-xl p-3 text-center">
              <p className="text-rose-300 font-mono text-[10px] tracking-widest uppercase mb-1 font-bold">Your Cash Token</p>
              <p className="text-white font-mono font-bold text-lg tracking-widest">{ticket.cashToken}</p>
              <p className="text-white/70 text-[11px] mt-1">Show at Counter A on arrival to complete verification.</p>
           </div>
        )}

        <div className="space-y-3">
          {[
            { icon: '🕒', title: 'Timing', desc: 'Gates open at 5:30 PM. Grand Aarti at 6:00 PM.' },
            { icon: '👗', title: 'Dress Code', desc: 'Traditional Navratri attire is encouraged. Best Dressed prizes!' },
            { icon: '🥢', title: 'Dandiya Sticks', desc: 'Available at Counter B with refundable deposit.' },
            { icon: '🚫', title: 'Pass Transfer', desc: 'Passes are non-transferable & tied to your registered ID.' },
            { icon: '📸', title: 'Celebration', desc: 'Event will be photographed. Dance your heart out!' },
          ].map(({ icon, title, desc }) => (
            <div key={title} className="flex items-start gap-2.5">
              <span className="text-base flex-shrink-0 mt-0.5">{icon}</span>
              <div>
                <p className="font-body font-bold text-white text-xs mb-0.5">{title}</p>
                <p className="font-body text-white/70 text-[11px] leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Barcode at bottom of back */}
      <div className="pt-3 border-t border-white/10 flex flex-col items-center">
         <div className="bg-white p-1.5 rounded-lg mb-1 shadow">
            <Barcode
              value={ticket.passId}
              width={1.4}
              height={28}
              fontSize={10}
              background="#FFFFFF"
              lineColor="#000000"
              displayValue={false}
            />
         </div>
        <p className="font-mono text-white/40 text-[9px] tracking-wider uppercase">
          GarbaFest 2026 • Official Attendee Pass
        </p>
      </div>
    </div>
  </div>
);

export const DigitalTicket: React.FC<DigitalTicketProps> = ({
  ticket,
  isFlipped,
  onFlip,
  ticketRef,
}) => {
  const { cardRef, handleMouseMove, handleMouseLeave, getCardStyle, getGlareStyle } = useTicket3D(12);

  return (
    <div
      className="perspective-container cursor-pointer"
      onClick={onFlip}
      style={{ width: '100%', maxWidth: '370px', margin: '0 auto' }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onFlip()}
      aria-label={isFlipped ? 'Click to see ticket front' : 'Click to see event guidelines'}
    >
      <div
        ref={(el) => {
          (cardRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
          if (ticketRef && el) {
            (ticketRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
          }
        }}
        className="relative"
        style={{
          ...getCardStyle(),
          transformStyle: 'preserve-3d',
          height: '620px',
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Glare effect */}
        <div style={getGlareStyle()} />

        {/* Outer glow */}
        <motion.div
          className="absolute -inset-2 rounded-3xl pointer-events-none"
          animate={{
            boxShadow: [
              '0 0 25px rgba(255,122,0,0.18), 0 20px 40px rgba(180,100,20,0.15)',
              '0 0 35px rgba(225,29,72,0.22), 0 20px 40px rgba(180,100,20,0.15)',
              '0 0 25px rgba(255,122,0,0.18), 0 20px 40px rgba(180,100,20,0.15)',
            ],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Flip container */}
        <motion.div
          className="relative w-full h-full"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* Front */}
          <div className="absolute inset-0" style={{ backfaceVisibility: 'hidden' }}>
            <TicketFront ticket={ticket} />
          </div>

          {/* Back */}
          <div
            className="absolute inset-0"
            style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          >
            <TicketBackContent ticket={ticket} />
          </div>
        </motion.div>
      </div>
    </div>
  );
};
