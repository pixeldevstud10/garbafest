import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Download, FileText, Share2, Check, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { downloadTicketAsPNG, downloadTicketAsPDF } from '../../services/ticketExport';
import { shareOnWhatsApp, copyLink, nativeShare } from '../../services/share';
import type { TicketData } from '../../types';

interface TicketActionsProps {
  ticket: TicketData;
  ticketRef: React.RefObject<HTMLDivElement | null>;
}

export const TicketActions: React.FC<TicketActionsProps> = ({ ticket, ticketRef }) => {
  const [downloading, setDownloading] = useState<'png' | 'pdf' | null>(null);
  const [copied, setCopied] = useState(false);

  const handleDownloadPNG = async () => {
    if (!ticketRef.current) return;
    setDownloading('png');
    try {
      await downloadTicketAsPNG(ticketRef.current, `GarbaVerse-${ticket.passId}`);
      toast.success('Pass downloaded as PNG!', { description: 'Saved to your downloads folder.' });
    } catch {
      toast.error('Download failed', { description: 'Please try again.' });
    } finally {
      setDownloading(null);
    }
  };

  const handleDownloadPDF = async () => {
    if (!ticketRef.current) return;
    setDownloading('pdf');
    try {
      await downloadTicketAsPDF(ticketRef.current, ticket);
      toast.success('Pass downloaded as PDF!', { description: 'Saved to your downloads folder.' });
    } catch {
      toast.error('Download failed', { description: 'Please try again.' });
    } finally {
      setDownloading(null);
    }
  };

  const handleShare = async () => {
    const shared = await nativeShare(ticket.passId);
    if (!shared) {
      shareOnWhatsApp(ticket.passId, ticket.name, ticket.passCategory);
    }
  };

  const handleCopyLink = async () => {
    const success = await copyLink();
    if (success) {
      setCopied(true);
      toast.success('Pass Link Copied!', { description: 'Ready to share with friends.' });
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleWhatsApp = () => {
    shareOnWhatsApp(ticket.passId, ticket.name, ticket.passCategory);
  };

  return (
    <div className="space-y-3">
      {/* Download buttons */}
      <div className="grid grid-cols-2 gap-3">
        <motion.button
          onClick={handleDownloadPNG}
          disabled={downloading !== null}
          className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-[#FF7A00] to-[#FFA500] text-white shadow-md shadow-orange-500/20 hover:brightness-105 transition-all text-sm font-body font-bold disabled:opacity-50 disabled:cursor-wait"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {downloading === 'png' ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Download size={16} />
          )}
          Download PNG
        </motion.button>

        <motion.button
          onClick={handleDownloadPDF}
          disabled={downloading !== null}
          className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-[#E11D48] to-[#FF2E93] text-white shadow-md shadow-rose-500/20 hover:brightness-105 transition-all text-sm font-body font-bold disabled:opacity-50 disabled:cursor-wait"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {downloading === 'pdf' ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <FileText size={16} />
          )}
          Download PDF
        </motion.button>
      </div>

      {/* Share buttons */}
      <div className="grid grid-cols-3 gap-2">
        <motion.button
          onClick={handleWhatsApp}
          className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 hover:bg-emerald-100 transition-all text-xs font-body font-bold shadow-sm"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-emerald-600" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          WhatsApp
        </motion.button>

        <motion.button
          onClick={handleShare}
          className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-sky-50 border border-sky-300 text-sky-800 hover:bg-sky-100 transition-all text-xs font-body font-bold shadow-sm"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Share2 size={14} className="text-sky-600" />
          Share
        </motion.button>

        <motion.button
          onClick={handleCopyLink}
          className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#FFF8F0] border border-[#F0DEC8] text-[#6B4226] hover:bg-white transition-all text-xs font-body font-bold shadow-sm"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {copied ? (
            <>
              <Check size={14} className="text-emerald-600" />
              <span className="text-emerald-700">Copied!</span>
            </>
          ) : (
            <>
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-amber-600" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
                <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
              </svg>
              Copy Link
            </>
          )}
        </motion.button>
      </div>
    </div>
  );
};
