import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Smartphone, Hash, DownloadCloud, Sparkles, AlertTriangle, ArrowLeft } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { DigitalTicket, TicketFront } from '../components/ticket/DigitalTicket';
import { TicketActions } from '../components/ticket/TicketActions';
import type { TicketData } from '../types';
import { useRef } from 'react';

type LookupStatus = 'idle' | 'loading' | 'found' | 'not_found' | 'error';

export const RetrieveTicketPage: React.FC = () => {
  const [query, setQuery] = useState('DV-GARBA-');
  const [status, setStatus] = useState<LookupStatus>('idle');
  const [ticket, setTicket] = useState<TicketData | null>(null);
  const [isFlipped, setIsFlipped] = useState(false);
  const downloadRef = useRef<HTMLDivElement>(null);

  const handleLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setStatus('loading');
    setTicket(null);

    try {
      if (!isSupabaseConfigured) {
        // Demo fallback
        await new Promise((r) => setTimeout(r, 1000));
        setStatus('not_found');
        return;
      }

      const value = query.trim().toUpperCase();

      const { data, error } = await supabase
        .from('registrations')
        .select('*')
        .ilike('pass_id', value)
        .single();

      if (error || !data) {
        setStatus('not_found');
        return;
      }

      const ticketData: TicketData = {
        passId: data.pass_id,
        cashToken: data.cash_token,
        ticketNumber: data.pass_id,
        name: data.name,
        contact: data.contact,
        college: data.college,
        passCategory: data.pass_category,
        paymentStatus: data.payment_status,
        createdAt: data.created_at,
      };

      setTicket(ticketData);
      setStatus('found');
    } catch {
      setStatus('error');
    }
  };

  const handleReset = () => {
    setStatus('idle');
    setTicket(null);
    setQuery('DV-GARBA-');
    setIsFlipped(false);
  };

  return (
    <div
      className="min-h-screen py-12 px-4 relative"
      style={{ background: 'linear-gradient(160deg, #FFF8EE 0%, #FDF3E3 40%, #FFF5F8 70%, #F0FAFB 100%)' }}
    >
      {/* Background accents */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,122,0,0.1)_0%,_transparent_60%)] pointer-events-none" />

      <div className="relative z-10 max-w-xl mx-auto">
        {/* Back link */}
        <a
          href="/"
          className="inline-flex items-center gap-2 text-[#6B4226]/70 hover:text-[#FF7A00] transition-colors text-sm font-body font-semibold mb-8"
        >
          <ArrowLeft size={16} /> Back to Event Page
        </a>

        {/* Page header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-white/70 border border-orange-200 rounded-full px-4 py-1.5 mb-4 shadow-sm">
            <DownloadCloud size={14} className="text-[#FF7A00]" />
            <span className="font-mono text-xs text-[#FF7A00] font-bold tracking-widest uppercase">Ticket Retrieval</span>
          </div>
          <h1
            className="font-display tracking-wider leading-none mb-3"
            style={{
              fontSize: 'clamp(2rem, 7vw, 3.5rem)',
              background: 'linear-gradient(135deg, #CC5500 0%, #FF7A00 50%, #E11D48 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Find Your Pass
          </h1>
          <p className="text-[#6B4226] font-body text-base">
            Enter your Pass ID to retrieve your digital ID card.
          </p>
        </div>

        <AnimatePresence mode="wait">
          {/* ── Lookup Form ─────────────────────────────────────── */}
          {(status === 'idle' || status === 'loading') && (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white/80 backdrop-blur-sm border border-orange-100 rounded-3xl p-8 shadow-xl shadow-orange-100/40"
            >
              <form onSubmit={handleLookup} className="space-y-5">
                {/* Query input */}
                <div>
                  <label className="block font-body text-sm font-semibold text-[#3D1F00] mb-2">
                    Pass ID
                  </label>
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#FF7A00]">
                      <Hash size={18} />
                    </div>
                    <input
                      type="text"
                      placeholder="DV-GARBA-XXXX"
                      value={query}
                      onChange={(e) => {
                        const val = e.target.value.toUpperCase();
                        if (val.startsWith('DV-GARBA-')) {
                          setQuery(val);
                        } else if (val.length >= 9) { // Prevent deleting prefix
                           setQuery('DV-GARBA-');
                        }
                      }}
                      required
                      disabled={status === 'loading'}
                      className="w-full pl-12 pr-4 py-3.5 bg-white border-2 border-orange-200 rounded-2xl text-[#1A0A00] font-body placeholder-[#C49A6C]/60 focus:outline-none focus:border-[#FF7A00] focus:ring-2 focus:ring-[#FF7A00]/20 transition-all disabled:opacity-60 uppercase"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={!query.trim() || status === 'loading'}
                  className="w-full py-3.5 rounded-2xl font-bold text-white text-base flex items-center justify-center gap-2 transition-all disabled:opacity-50 shadow-lg shadow-orange-300/30"
                  style={{ background: 'linear-gradient(135deg, #FF7A00 0%, #E11D48 100%)' }}
                >
                  {status === 'loading' ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                        className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                      />
                      Searching...
                    </>
                  ) : (
                    <>
                      <Search size={18} />
                      Retrieve My Pass
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          )}

          {/* ── Not Found ─────────────────────────────────────── */}
          {status === 'not_found' && (
            <motion.div
              key="notfound"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white/80 border border-red-200 rounded-3xl p-8 text-center shadow-xl"
            >
              <div className="w-14 h-14 rounded-full bg-red-100 border border-red-200 flex items-center justify-center mx-auto mb-4 text-[#E11D48]">
                <AlertTriangle size={26} />
              </div>
              <h2 className="font-display text-xl font-bold text-[#1A0A00] mb-2">Pass Not Found</h2>
              <p className="text-[#6B4226] text-sm mb-1">
                No registration found for <span className="font-mono font-bold text-[#FF7A00]">{query}</span>.
              </p>
              <p className="text-[#6B4226]/70 text-xs mb-6">
                Double-check your mobile number or Pass ID. If you think this is an error, contact the event desk.
              </p>
              <button onClick={handleReset} className="btn-secondary mx-auto">
                Try Again
              </button>
            </motion.div>
          )}

          {/* ── Error ─────────────────────────────────────────── */}
          {status === 'error' && (
            <motion.div
              key="error"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="bg-white/80 border border-orange-200 rounded-3xl p-8 text-center shadow-xl"
            >
              <h2 className="font-display text-xl font-bold text-[#1A0A00] mb-2">Something Went Wrong</h2>
              <p className="text-[#6B4226] text-sm mb-6">Please check your internet connection and try again.</p>
              <button onClick={handleReset} className="btn-secondary mx-auto">Try Again</button>
            </motion.div>
          )}

          {/* ── Found — Show Ticket ────────────────────────────── */}
          {status === 'found' && ticket && (
            <motion.div
              key="found"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Success badge */}
              <div className="text-center">
                <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-300 rounded-full px-4 py-1.5 shadow-sm">
                  <Sparkles size={14} className="text-emerald-600" />
                  <span className="font-mono text-xs text-emerald-700 font-bold tracking-widest uppercase">Pass Found!</span>
                </div>
                <h2
                  className="font-display tracking-wider mt-3 mb-1"
                  style={{
                    fontSize: 'clamp(1.5rem, 5vw, 2.5rem)',
                    background: 'linear-gradient(135deg, #CC5500 0%, #FF7A00 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  Welcome back, {ticket.name.split(' ')[0]}!
                </h2>
                <p className="text-[#6B4226]/70 text-sm font-mono text-xs">
                  💡 Tap the pass to flip it and view event guidelines
                </p>
              </div>

              {/* Digital Ticket */}
              <DigitalTicket
                ticket={ticket}
                isFlipped={isFlipped}
                onFlip={() => setIsFlipped((f) => !f)}
                ticketRef={downloadRef}
              />

              {/* Download/Share Actions */}
              <div className="max-w-md mx-auto">
                <TicketActions ticket={ticket} ticketRef={downloadRef} />
              </div>

              {/* Hidden flat card for clean download */}
              <div className="absolute left-[-9999px] top-[-9999px] pointer-events-none" aria-hidden>
                <div ref={downloadRef} className="w-[380px] h-[620px]">
                  <TicketFront ticket={ticket} />
                </div>
              </div>

              <div className="text-center">
                <button
                  onClick={handleReset}
                  className="text-[#6B4226]/60 hover:text-[#FF7A00] transition-colors text-sm font-body font-semibold"
                >
                  ← Search for another pass
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
