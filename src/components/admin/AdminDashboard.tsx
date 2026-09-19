import React from 'react';
import { motion } from 'motion/react';
import { Users, IndianRupee, ShieldCheck, LogOut } from 'lucide-react';
import { useAdminStore } from '../../hooks/useAdminStore';

export const AdminDashboard: React.FC = () => {
  const { stats } = useAdminStore();

  const cards = [
    {
      title: 'Total Registered',
      value: stats.total,
      icon: <Users size={22} />,
      textColor: 'text-cyan-400',
      bg: 'bg-cyan-950/30',
      border: 'border-cyan-800/40',
    },
    {
      title: 'Pending Cash',
      value: stats.pendingCash,
      icon: <IndianRupee size={22} />,
      textColor: 'text-orange-400',
      bg: 'bg-orange-950/30',
      border: 'border-orange-800/40',
    },
    {
      title: 'Verified & Paid',
      value: stats.verified,
      icon: <ShieldCheck size={22} />,
      textColor: 'text-rose-400',
      bg: 'bg-rose-950/30',
      border: 'border-rose-800/40',
    },
    {
      title: 'Checked In',
      value: stats.checkedIn,
      icon: <LogOut size={22} className="rotate-180" />,
      textColor: 'text-amber-400',
      bg: 'bg-amber-950/30',
      border: 'border-amber-800/40',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {cards.map((card, i) => (
        <motion.div
          key={card.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className={`p-6 rounded-2xl border ${card.bg} ${card.border} backdrop-blur-sm relative overflow-hidden group shadow-sm`}
        >
          <div className="flex items-center justify-between mb-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-black/40 ${card.textColor} border border-white/5`}>
              {card.icon}
            </div>
          </div>
          <p className="text-slate-400 font-mono text-xs tracking-wider uppercase mb-1">
            {card.title}
          </p>
          <p className={`font-display text-4xl font-bold ${card.textColor}`}>
            {card.value}
          </p>
        </motion.div>
      ))}
    </div>
  );
};
