import React from 'react';
import { motion } from 'motion/react';
import { Users, IndianRupee, ShieldCheck, LogIn, LogOut, RefreshCw } from 'lucide-react';
import { useAdminStore } from '../../hooks/useAdminStore';

export const AdminDashboard: React.FC = () => {
  const { stats, loading, fetchParticipants } = useAdminStore();

  const cards = [
    {
      title: 'Total Registered',
      value: stats.total,
      icon: <Users size={20} />,
      textColor: 'text-cyan-400',
      bg: 'bg-cyan-950/30',
      border: 'border-cyan-800/40',
      glow: 'shadow-cyan-900/20',
    },
    {
      title: 'Pending Cash',
      value: stats.pendingCash,
      icon: <IndianRupee size={20} />,
      textColor: 'text-orange-400',
      bg: 'bg-orange-950/30',
      border: 'border-orange-800/40',
      glow: 'shadow-orange-900/20',
    },
    {
      title: 'Verified & Paid',
      value: stats.verified,
      icon: <ShieldCheck size={20} />,
      textColor: 'text-emerald-400',
      bg: 'bg-emerald-950/30',
      border: 'border-emerald-800/40',
      glow: 'shadow-emerald-900/20',
    },
    {
      title: 'Inside Venue',
      value: stats.checkedIn,
      icon: <LogIn size={20} />,
      textColor: 'text-amber-400',
      bg: 'bg-amber-950/30',
      border: 'border-amber-800/40',
      glow: 'shadow-amber-900/20',
    },
    {
      title: 'Checked Out',
      value: stats.checkedOut,
      icon: <LogOut size={20} />,
      textColor: 'text-slate-400',
      bg: 'bg-slate-800/40',
      border: 'border-slate-700/50',
      glow: 'shadow-slate-900/20',
    },
  ];

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <p className="text-slate-400 text-xs font-mono uppercase tracking-widest">Live Event Stats</p>
        <button
          onClick={fetchParticipants}
          disabled={loading}
          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors font-mono disabled:opacity-50"
        >
          <RefreshCw size={12} className={loading ? 'animate-spin' : ''} />
          {loading ? 'Loading...' : 'Refresh'}
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {cards.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className={`p-5 rounded-2xl border ${card.bg} ${card.border} relative overflow-hidden shadow-md ${card.glow} backdrop-blur-sm`}
          >
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center bg-black/30 ${card.textColor} border border-white/5 mb-3`}>
              {loading ? (
                <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin opacity-60" />
              ) : (
                card.icon
              )}
            </div>
            <p className="text-slate-400 font-mono text-[10px] tracking-widest uppercase mb-0.5">
              {card.title}
            </p>
            <p className={`font-display text-3xl font-bold ${card.textColor}`}>
              {loading ? '–' : card.value}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
