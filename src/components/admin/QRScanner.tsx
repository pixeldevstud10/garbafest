import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ScanLine, CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';
import { useAdminStore } from '../../hooks/useAdminStore';

export const QRScanner: React.FC = () => {
  const [passId, setPassId] = useState('');
  const [scanResult, setScanResult] = useState<{
    status: 'idle' | 'approved' | 'already_in' | 'unverified' | 'not_found';
    message: string;
  }>({ status: 'idle', message: '' });
  const [isProcessing, setIsProcessing] = useState(false);

  const { scanAndVerify } = useAdminStore();

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passId.trim()) return;

    setIsProcessing(true);
    setScanResult({ status: 'idle', message: '' });

    await new Promise((resolve) => setTimeout(resolve, 500));

    const result = scanAndVerify(passId.trim());
    setScanResult(result);
    setIsProcessing(false);
    setPassId('');

    if (result.status === 'approved') {
      setTimeout(() => setScanResult({ status: 'idle', message: '' }), 4000);
    }
  };

  const getStatusColor = () => {
    switch (scanResult.status) {
      case 'approved': return 'bg-teal-950/40 border-teal-500/50 text-teal-300';
      case 'already_in': return 'bg-amber-950/40 border-amber-500/50 text-amber-300';
      case 'unverified': return 'bg-orange-950/40 border-orange-500/50 text-orange-300';
      case 'not_found': return 'bg-red-950/40 border-red-500/50 text-red-300';
      default: return 'bg-slate-800/40 border-slate-700 text-slate-400';
    }
  };

  const getStatusIcon = () => {
    switch (scanResult.status) {
      case 'approved': return <CheckCircle2 size={28} className="text-teal-400" />;
      case 'already_in': return <AlertTriangle size={28} className="text-amber-400" />;
      case 'unverified': return <AlertTriangle size={28} className="text-orange-400" />;
      case 'not_found': return <XCircle size={28} className="text-red-400" />;
      default: return null;
    }
  };

  return (
    <div className="bg-[#12192B] border border-slate-800 rounded-2xl p-6 md:p-8 shadow-md">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-slate-800 text-slate-200 flex items-center justify-center">
          <ScanLine size={20} />
        </div>
        <div>
           <h2 className="font-display text-xl font-bold text-white">Pass Verification Desk</h2>
           <p className="text-slate-400 text-xs font-body">Type Pass ID or scan barcode for instant verification</p>
        </div>
      </div>

      <form onSubmit={handleScan} className="mb-6">
        <div className="flex gap-3">
          <input
            type="text"
            placeholder="e.g. GV-2026-8492"
            value={passId}
            onChange={(e) => setPassId(e.target.value)}
            disabled={isProcessing}
            className="flex-1 bg-[#080D18] border border-slate-700 rounded-xl px-4 py-3 text-white font-mono placeholder-slate-500 focus:outline-none focus:border-teal-500 focus:ring-1 focus:ring-teal-500 uppercase disabled:opacity-50 text-sm"
            autoComplete="off"
          />
          <button
            type="submit"
            disabled={isProcessing || !passId.trim()}
            className="bg-teal-600 hover:bg-teal-500 text-white font-bold py-3 px-6 rounded-xl transition-colors disabled:opacity-50 flex items-center gap-2 text-sm shadow-sm"
          >
            {isProcessing ? 'Verifying...' : 'Verify Entry'}
          </button>
        </div>
      </form>

      {/* Result Area */}
      <div className="h-28">
        <AnimatePresence mode="wait">
          {scanResult.status !== 'idle' && (
            <motion.div
              key={scanResult.status}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`h-full flex flex-col items-center justify-center p-4 rounded-xl border ${getStatusColor()} text-center`}
            >
              <div className="mb-1.5">{getStatusIcon()}</div>
              <p className="font-body font-semibold text-sm">{scanResult.message}</p>
            </motion.div>
          )}
          {scanResult.status === 'idle' && (
            <motion.div
              key="idle"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full flex items-center justify-center border border-dashed border-slate-800 rounded-xl bg-[#080D18]/50"
            >
              <p className="text-slate-500 font-mono text-xs tracking-widest uppercase">
                Awaiting Pass ID / Barcode Input
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
