import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Shield, Home, LockKeyhole, LayoutDashboard,
  ScanLine, Users, ClipboardList, LogOut,
  CalendarCheck, Menu, X, ChevronRight,
} from 'lucide-react';
import { AdminDashboard } from '../components/admin/AdminDashboard';
import { ParticipantsTable } from '../components/admin/ParticipantsTable';
import { QRScanner } from '../components/admin/QRScanner';
import { AttendanceTable } from '../components/admin/AttendanceTable';
import { AttendancePage } from '../components/admin/AttendancePage';

type AdminTab = 'dashboard' | 'scanner' | 'participants' | 'attendance' | 'logs';

interface TabDef {
  id: AdminTab;
  label: string;
  icon: React.ReactNode;
  description: string;
  badge?: string;
}

const TABS: TabDef[] = [
  { id: 'dashboard',   label: 'Dashboard',   icon: <LayoutDashboard size={17} />, description: 'Live stats & overview' },
  { id: 'scanner',     label: 'QR Scanner',  icon: <ScanLine size={17} />,         description: 'Scan & verify passes' },
  { id: 'participants',label: 'Participants', icon: <Users size={17} />,            description: 'All registrations' },
  { id: 'attendance',  label: 'Attendance',  icon: <CalendarCheck size={17} />,    description: 'Manage check-in / out' },
  { id: 'logs',        label: 'Event Logs',  icon: <ClipboardList size={17} />,    description: 'Audit trail of actions' },
];

// ── Live Clock ───────────────────────────────────────────────────
const LiveClock: React.FC = () => {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="text-right">
      <p className="font-mono text-sm text-white tabular-nums">
        {time.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true })}
      </p>
      <p className="font-mono text-[10px] text-slate-500 tracking-wider">
        {time.toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short' })}
      </p>
    </div>
  );
};

// ── Admin Login ──────────────────────────────────────────────────
const AdminLogin: React.FC<{ onLogin: () => void }> = ({ onLogin }) => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);
  const [shaking, setShaking] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === '1234') {
      onLogin();
    } else {
      setError(true);
      setShaking(true);
      setPin('');
      setTimeout(() => { setError(false); setShaking(false); }, 800);
    }
  };

  return (
    <div className="min-h-screen bg-[#070C18] flex items-center justify-center relative p-4 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(255,122,0,0.15),transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_80%_100%,rgba(225,29,72,0.08),transparent)]" />
        <div className="absolute inset-0 opacity-[0.025]" style={{
          backgroundImage: 'linear-gradient(#FF7A00 1px,transparent 1px),linear-gradient(90deg,#FF7A00 1px,transparent 1px)',
          backgroundSize: '60px 60px',
        }} />
      </div>

      <motion.div
        className="relative z-10 w-full max-w-sm"
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="bg-[#0F1829]/90 border border-slate-700/50 rounded-3xl p-8 shadow-2xl shadow-black/50 backdrop-blur-sm">
          <div className="text-center mb-8">
            <motion.div
              className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500/20 to-rose-500/20 flex items-center justify-center mx-auto mb-4 border border-orange-500/30 text-[#FF7A00]"
              animate={{ boxShadow: ['0 0 20px rgba(255,122,0,0.2)', '0 0 35px rgba(255,122,0,0.38)', '0 0 20px rgba(255,122,0,0.2)'] }}
              transition={{ duration: 2.5, repeat: Infinity }}
            >
              <Shield size={30} />
            </motion.div>
            <h1 className="font-display text-2xl text-white font-bold mb-1 tracking-wide">Admin Portal</h1>
            <p className="text-slate-400 text-sm">GarbaVerse 2026 · Operations Desk</p>
          </div>

          <form onSubmit={handleLogin}>
            <motion.div
              className="relative mb-5"
              animate={shaking ? { x: [-8, 8, -6, 6, -4, 4, 0] } : {}}
              transition={{ duration: 0.4 }}
            >
              <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={17} />
              <input
                type="password"
                placeholder="Enter PIN"
                value={pin}
                onChange={e => setPin(e.target.value)}
                maxLength={8}
                className={`w-full bg-[#080D18] border-2 ${error ? 'border-red-500/70' : 'border-slate-700/70'} rounded-2xl py-3.5 pl-12 pr-4 text-center text-white font-mono tracking-[0.6em] text-lg focus:outline-none focus:border-[#FF7A00] focus:ring-2 focus:ring-[#FF7A00]/20 transition-all`}
                autoFocus
              />
            </motion.div>

            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                  className="text-red-400 text-xs text-center mb-4 font-semibold"
                >
                  Incorrect PIN. Try again.
                </motion.p>
              )}
            </AnimatePresence>

            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl font-bold text-white tracking-wide transition-all shadow-lg shadow-orange-500/20 hover:brightness-110 active:scale-[0.98]"
              style={{ background: 'linear-gradient(135deg,#FF7A00 0%,#E11D48 100%)' }}
            >
              Access Operations Desk
            </button>
          </form>

          <div className="mt-6 text-center">
            <a href="/" className="text-slate-600 hover:text-slate-300 text-xs flex items-center justify-center gap-2 transition-colors">
              <Home size={13} /> Back to Event Page
            </a>
          </div>
        </div>
        <p className="text-center text-slate-700 text-xs font-mono mt-4">Demo PIN: <span className="text-slate-500">1234</span></p>
      </motion.div>
    </div>
  );
};

// ── Page content map ─────────────────────────────────────────────
const PAGE_TITLES: Record<AdminTab, { h1: string; sub: string }> = {
  dashboard:    { h1: 'Event Dashboard',   sub: 'Live stats for GarbaVerse 2026 — pulled from Supabase.' },
  scanner:      { h1: 'QR Scanner',        sub: 'Use your device camera to scan attendee QR codes for instant check-in.' },
  participants: { h1: 'All Participants',  sub: 'Search, filter, manage payments. Data synced live from Supabase.' },
  attendance:   { h1: 'Attendance',        sub: 'Manage individual participant check-in and check-out status.' },
  logs:         { h1: 'Event Logs',        sub: 'Audit trail of all check-ins, check-outs and payment verifications.' },
};

// ── Main Admin Page ──────────────────────────────────────────────
export const AdminPage: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState<AdminTab>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (!isAuthenticated) {
    return <AdminLogin onLogin={() => setIsAuthenticated(true)} />;
  }

  const { h1, sub } = PAGE_TITLES[activeTab];

  const handleTabClick = (id: AdminTab) => {
    setActiveTab(id);
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#070C18] text-slate-100 font-body flex">

      {/* ── Sidebar Overlay (mobile) ─────────────────────────────── */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* ── Sidebar ─────────────────────────────────────────────── */}
      <aside className={`
        fixed top-0 left-0 h-full z-50 w-64 bg-[#0A111E] border-r border-slate-800/80
        flex flex-col transition-transform duration-300 ease-out
        lg:static lg:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Sidebar Header */}
        <div className="p-5 border-b border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-orange-500/25 to-rose-500/25 text-[#FF7A00] flex items-center justify-center border border-orange-500/30">
              <Shield size={16} />
            </div>
            <div>
              <p className="font-display text-sm font-bold text-white tracking-widest leading-none">GarbaVerse</p>
              <p className="font-mono text-[9px] text-orange-400/80 tracking-[0.25em] uppercase mt-0.5">Desk Ops</p>
            </div>
          </div>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-slate-500 hover:text-white transition-colors p-1">
            <X size={18} />
          </button>
        </div>

        {/* Clock */}
        <div className="px-5 py-3 border-b border-slate-800/60">
          <LiveClock />
        </div>

        {/* Nav Items */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {TABS.map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all group relative ${
                  isActive
                    ? 'bg-gradient-to-r from-orange-500/15 to-rose-500/10 border border-orange-500/20 text-white'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                {/* Active indicator */}
                {isActive && (
                  <motion.div
                    layoutId="sidebar-indicator"
                    className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-gradient-to-b from-[#FF7A00] to-[#E11D48] rounded-full"
                  />
                )}
                <span className={`flex-shrink-0 ${isActive ? 'text-orange-400' : 'text-slate-500 group-hover:text-slate-300'}`}>
                  {tab.icon}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">{tab.label}</p>
                  <p className={`text-[10px] truncate ${isActive ? 'text-slate-400' : 'text-slate-600'}`}>{tab.description}</p>
                </div>
                <ChevronRight size={13} className={`flex-shrink-0 transition-opacity ${isActive ? 'opacity-100 text-orange-400' : 'opacity-0 group-hover:opacity-50'}`} />
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-800/80 space-y-2">
          <a
            href="/"
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-slate-500 hover:text-white hover:bg-slate-800/50 transition-all text-sm"
          >
            <Home size={15} />
            View Event Site
          </a>
          <button
            onClick={() => setIsAuthenticated(false)}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-orange-400/80 hover:text-orange-300 hover:bg-orange-500/10 transition-all text-sm font-semibold"
          >
            <LogOut size={15} />
            Exit Portal
          </button>
        </div>
      </aside>

      {/* ── Main Area ────────────────────────────────────────────── */}
      <div className="flex-1 min-w-0 flex flex-col">

        {/* ── Top Bar (mobile) ────────────────────────────────────── */}
        <header className="lg:hidden bg-[#0A111E]/95 border-b border-slate-800 h-14 flex items-center px-4 gap-3 sticky top-0 z-30 backdrop-blur-sm">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <Menu size={20} />
          </button>
          <div className="flex items-center gap-2 flex-1">
            <div className="w-6 h-6 rounded-lg bg-orange-500/20 text-[#FF7A00] flex items-center justify-center border border-orange-500/30">
              <Shield size={12} />
            </div>
            <span className="font-display text-sm font-bold text-white tracking-wider">{h1}</span>
          </div>
          <LiveClock />
        </header>

        {/* ── Page Content ──────────────────────────────────────── */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto">
          {/* Page heading */}
          <div className="mb-6 hidden lg:block">
            <div className="flex items-center gap-2 text-slate-600 text-xs font-mono mb-1">
              <span>Admin</span>
              <ChevronRight size={12} />
              <span className="text-orange-400">{TABS.find(t => t.id === activeTab)?.label}</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-display font-bold text-white mb-1">{h1}</h1>
            <p className="text-slate-400 text-sm">{sub}</p>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'dashboard' && (
                <div>
                  <AdminDashboard />
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                    {[
                      { step: '1', title: 'Collect Cash', body: 'Ask for Cash Token on pass. Go to Participants tab → mark as Paid.', color: 'border-orange-800/40 bg-orange-950/20' },
                      { step: '2', title: 'Verify Entry', body: 'Use QR Scanner to scan attendee\'s pass → system auto checks in.', color: 'border-teal-800/40 bg-teal-950/20' },
                      { step: '3', title: 'Issue Badge', body: 'Hand physical badge and Dandiya token from Counter B.', color: 'border-amber-800/40 bg-amber-950/20' },
                    ].map(({ step, title, body, color }) => (
                      <div key={step} className={`border ${color} rounded-2xl p-5`}>
                        <div className="w-6 h-6 rounded-full bg-orange-500/20 text-[#FF7A00] flex items-center justify-center text-xs font-bold font-mono mb-3">{step}</div>
                        <h3 className="font-display text-sm font-bold text-white mb-1">{title}</h3>
                        <p className="text-xs text-slate-400 leading-relaxed">{body}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'scanner' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                  <div className="lg:col-span-2">
                    <QRScanner />
                  </div>
                  <div className="bg-[#0F1829] border border-slate-800 rounded-2xl p-5">
                    <h3 className="font-display text-sm font-bold text-white mb-4 flex items-center gap-2">
                      <ScanLine size={15} className="text-teal-400" /> Scanner Tips
                    </h3>
                    <ul className="space-y-2.5 text-xs text-slate-400 leading-relaxed">
                      <li className="flex gap-2"><span className="text-teal-400 font-bold mt-0.5 flex-shrink-0">→</span> Allow camera access when prompted</li>
                      <li className="flex gap-2"><span className="text-teal-400 font-bold mt-0.5 flex-shrink-0">→</span> Hold QR 10–30cm from camera</li>
                      <li className="flex gap-2"><span className="text-teal-400 font-bold mt-0.5 flex-shrink-0">→</span> Good lighting = faster scan</li>
                      <li className="flex gap-2"><span className="text-teal-400 font-bold mt-0.5 flex-shrink-0">→</span> Switch to Manual if camera fails</li>
                      <li className="flex gap-2"><span className="text-amber-400 font-bold mt-0.5 flex-shrink-0">⚠</span> Payment must be VERIFIED first</li>
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'participants' && <ParticipantsTable />}

              {activeTab === 'attendance' && <AttendancePage />}

              {activeTab === 'logs' && <AttendanceTable />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};
