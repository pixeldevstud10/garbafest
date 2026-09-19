import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Home, LockKeyhole } from 'lucide-react';
import { AdminDashboard } from '../components/admin/AdminDashboard';
import { ParticipantsTable } from '../components/admin/ParticipantsTable';
import { QRScanner } from '../components/admin/QRScanner';

export const AdminPage: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  // Demo PIN is 1234
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === '1234') {
      setIsAuthenticated(true);
      setError(false);
    } else {
      setError(true);
      setPin('');
      setTimeout(() => setError(false), 2000);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPin('');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#0A0F1D] text-white flex items-center justify-center relative p-4">
        {/* Background elements */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(255,122,0,0.12)_0%,_transparent_50%)] pointer-events-none" />
        
        <motion.div 
          className="bg-[#12192B] border border-slate-700/60 rounded-3xl p-8 max-w-sm w-full relative z-10 shadow-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-orange-500/15 flex items-center justify-center mx-auto mb-4 border border-orange-500/30 text-[#FF7A00]">
              <Shield size={32} />
            </div>
            <h1 className="font-display text-2xl text-white font-bold mb-2">Admin Desk Portal</h1>
            <p className="text-slate-400 text-sm font-body">Enter PIN to access GarbaVerse desk ops</p>
          </div>

          <form onSubmit={handleLogin}>
            <div className="relative mb-6">
              <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="password"
                placeholder="PIN: 1234"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                className={`w-full bg-[#070B14] border ${error ? 'border-red-500' : 'border-slate-700'} rounded-xl py-3 pl-12 pr-4 text-center text-white font-mono tracking-[0.5em] focus:outline-none focus:border-[#FF7A00] focus:ring-1 focus:ring-[#FF7A00] transition-all`}
                autoFocus
              />
            </div>
            
            <AnimatePresence>
               {error && (
                  <motion.p 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-red-400 text-xs text-center mb-4 font-semibold"
                  >
                     Incorrect PIN. Default demo PIN is 1234.
                  </motion.p>
               )}
            </AnimatePresence>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#FF7A00] to-[#E11D48] hover:brightness-110 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-md shadow-orange-500/25"
            >
              Access Operations Desk
            </button>
          </form>

          <div className="mt-6 text-center">
             <a href="/" className="text-slate-400 hover:text-white text-sm flex items-center justify-center gap-2 transition-colors">
                <Home size={14} /> Back to Event Page
             </a>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0A0F1D] text-slate-100 font-body pb-12">
      {/* Admin Header */}
      <header className="bg-[#12192B] border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-lg bg-orange-500/20 text-[#FF7A00] flex items-center justify-center border border-orange-500/30">
                <Shield size={16} />
             </div>
             <span className="font-display tracking-widest text-lg font-bold text-white">
                GarbaVerse <span className="text-orange-400 font-mono text-xs ml-1 px-2 py-0.5 rounded bg-orange-500/10 border border-orange-500/20">DESK OPS</span>
             </span>
          </div>

          <div className="flex items-center gap-4">
             <a href="/" className="text-slate-400 hover:text-white transition-colors p-2 rounded-lg hover:bg-slate-800" title="View Site">
                <Home size={18} />
             </a>
             <button 
               onClick={handleLogout}
               className="text-xs text-orange-300 hover:text-white font-mono font-semibold px-3 py-1.5 rounded-lg bg-orange-500/15 border border-orange-500/30 transition-colors"
             >
               Exit Portal
             </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        
        {/* Page Title */}
        <div className="mb-8">
           <h1 className="text-2xl md:text-3xl font-display font-bold text-white mb-2">Event Operations Dashboard</h1>
           <p className="text-slate-400 text-sm">Manage attendee check-ins, cash tokens, and door verifications.</p>
        </div>

        {/* Dashboard Stats */}
        <AdminDashboard />

        {/* Main Grid: Scanner (Left) + Quick Actions (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
           {/* QR / Manual Scanner */}
           <div className="lg:col-span-2">
              <QRScanner />
           </div>

           {/* Operations Guide Card */}
           <div className="bg-[#12192B] border border-slate-800 rounded-2xl p-6 shadow-md">
              <h3 className="font-display text-lg mb-4 text-white font-bold flex items-center gap-2">
                <span>📋</span> Desk Operations
              </h3>
              <ul className="space-y-4">
                 <li className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-orange-500/20 text-[#FF7A00] flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">1</div>
                    <p className="text-xs text-slate-300 leading-relaxed"><strong>Collect Cash:</strong> Ask attendee for Cash Token. Search below, mark as <span className="text-teal-400 font-semibold">Paid</span>.</p>
                 </li>
                 <li className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-orange-500/20 text-[#FF7A00] flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">2</div>
                    <p className="text-xs text-slate-300 leading-relaxed"><strong>Verify Entry:</strong> Use Scanner to verify Pass ID. It will mark the pass as Checked In.</p>
                 </li>
                 <li className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-orange-500/20 text-[#FF7A00] flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-bold">3</div>
                    <p className="text-xs text-slate-300 leading-relaxed"><strong>Issue Badge:</strong> Hand over the physical event badge and Dandiya token.</p>
                 </li>
              </ul>
           </div>
        </div>

        {/* Participants Table */}
        <div className="mb-12">
           <h2 className="text-xl font-display font-bold text-white mb-4">All Registered Participants</h2>
           <ParticipantsTable />
        </div>

      </main>
    </div>
  );
};
