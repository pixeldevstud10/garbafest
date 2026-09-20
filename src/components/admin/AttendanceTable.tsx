import React, { useEffect, useState, useCallback } from 'react';
import { motion } from 'motion/react';
import { ClipboardList, RefreshCw, Filter, CheckCircle, LogOut, IndianRupee, Clock } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import type { AttendanceLog } from '../../types';

const ACTION_CONFIG = {
  CHECK_IN: {
    label: 'Check In',
    icon: <CheckCircle size={13} />,
    bg: 'bg-teal-950/60 border-teal-700/50',
    text: 'text-teal-300',
  },
  CHECK_OUT: {
    label: 'Check Out',
    icon: <LogOut size={13} />,
    bg: 'bg-slate-800/60 border-slate-700',
    text: 'text-slate-300',
  },
  PAYMENT_VERIFIED: {
    label: 'Payment Verified',
    icon: <IndianRupee size={13} />,
    bg: 'bg-amber-950/60 border-amber-700/50',
    text: 'text-amber-300',
  },
} as const;

export const AttendanceTable: React.FC = () => {
  const [logs, setLogs] = useState<AttendanceLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterAction, setFilterAction] = useState<AttendanceLog['action'] | 'ALL'>('ALL');
  const [lastRefreshed, setLastRefreshed] = useState<Date>(new Date());

  const fetchLogs = useCallback(async () => {
    setLoading(true);
    if (!isSupabaseConfigured) {
      // Demo: show empty state
      setLogs([]);
      setLoading(false);
      return;
    }

    const { data, error } = await supabase
      .from('attendance_logs')
      .select('*')
      .order('performed_at', { ascending: false })
      .limit(200);

    if (!error && data) {
      setLogs(data as AttendanceLog[]);
    }
    setLastRefreshed(new Date());
    setLoading(false);
  }, []);

  // Initial fetch + auto-refresh every 30s
  useEffect(() => {
    fetchLogs();
    const interval = setInterval(fetchLogs, 30_000);
    return () => clearInterval(interval);
  }, [fetchLogs]);

  const filteredLogs = logs.filter(
    (l) => filterAction === 'ALL' || l.action === filterAction
  );

  const formatTime = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleString('en-IN', {
      day: '2-digit', month: 'short',
      hour: '2-digit', minute: '2-digit', second: '2-digit',
      hour12: true,
    });
  };

  return (
    <div className="bg-[#12192B] border border-slate-800 rounded-2xl overflow-hidden shadow-md">
      {/* Header */}
      <div className="p-4 border-b border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-500/15 text-amber-400 flex items-center justify-center border border-amber-500/20">
            <ClipboardList size={17} />
          </div>
          <div>
            <h2 className="font-display text-base font-bold text-white">Attendance Log</h2>
            <p className="text-slate-500 text-[11px] flex items-center gap-1">
              <Clock size={10} /> Last refreshed: {lastRefreshed.toLocaleTimeString()} · Auto-refreshes every 30s
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Action filter */}
          <div className="flex items-center gap-2 bg-[#080D18] border border-slate-700 rounded-xl px-3 py-1.5">
            <Filter size={13} className="text-slate-400" />
            <select
              value={filterAction}
              onChange={(e) => setFilterAction(e.target.value as AttendanceLog['action'] | 'ALL')}
              className="bg-transparent text-xs font-semibold text-slate-200 focus:outline-none cursor-pointer"
            >
              <option value="ALL" className="bg-[#12192B]">All Actions</option>
              <option value="CHECK_IN" className="bg-[#12192B]">Check In</option>
              <option value="CHECK_OUT" className="bg-[#12192B]">Check Out</option>
              <option value="PAYMENT_VERIFIED" className="bg-[#12192B]">Payment Verified</option>
            </select>
          </div>

          <button
            onClick={fetchLogs}
            disabled={loading}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#080D18] border border-slate-700 text-slate-300 hover:text-white rounded-xl text-xs font-semibold transition-colors disabled:opacity-50"
          >
            <RefreshCw size={13} className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-[#080D18] text-slate-400 text-xs font-mono uppercase tracking-wider border-b border-slate-800">
            <tr>
              <th className="py-3 px-4 font-semibold">#</th>
              <th className="py-3 px-4 font-semibold">Pass ID</th>
              <th className="py-3 px-4 font-semibold">Participant</th>
              <th className="py-3 px-4 font-semibold">Action</th>
              <th className="py-3 px-4 font-semibold">Time</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/80 text-sm">
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i}>
                  {Array.from({ length: 5 }).map((_, j) => (
                    <td key={j} className="py-3 px-4">
                      <div className="h-4 bg-slate-800/60 rounded animate-pulse" />
                    </td>
                  ))}
                </tr>
              ))
            ) : filteredLogs.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-16 text-center">
                  <ClipboardList size={36} className="mx-auto mb-3 text-slate-600" />
                  <p className="text-slate-500 text-sm font-body">
                    {!isSupabaseConfigured
                      ? 'Connect Supabase to see live attendance logs'
                      : 'No attendance events recorded yet'}
                  </p>
                </td>
              </tr>
            ) : (
              filteredLogs.map((log, i) => {
                const cfg = ACTION_CONFIG[log.action];
                return (
                  <motion.tr
                    key={log.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.02 }}
                    className="hover:bg-slate-800/30 transition-colors"
                  >
                    <td className="py-3 px-4 text-slate-500 font-mono text-xs">{filteredLogs.length - i}</td>
                    <td className="py-3 px-4">
                      <span className="font-mono text-xs font-bold text-white">{log.pass_id}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className="text-slate-200 text-sm">{log.participant_name}</span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-mono font-bold ${cfg.bg} ${cfg.text}`}>
                        {cfg.icon} {cfg.label}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-slate-400 text-xs font-mono">
                      {formatTime(log.performed_at)}
                    </td>
                  </motion.tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Footer summary */}
      {filteredLogs.length > 0 && (
        <div className="p-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-500">
          <span>{filteredLogs.length} event{filteredLogs.length !== 1 ? 's' : ''} shown</span>
          <span className="font-mono">
            {logs.filter(l => l.action === 'CHECK_IN').length} check-ins ·{' '}
            {logs.filter(l => l.action === 'CHECK_OUT').length} check-outs ·{' '}
            {logs.filter(l => l.action === 'PAYMENT_VERIFIED').length} payments
          </span>
        </div>
      )}
    </div>
  );
};
