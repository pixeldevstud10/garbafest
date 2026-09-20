import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Users, Search, CheckCircle2, LogIn, LogOut,
  IndianRupee, RefreshCw, Filter, Clock, ChevronDown, ChevronUp,
} from 'lucide-react';
import { useAdminStore } from '../../hooks/useAdminStore';
import type { PaymentStatus, AttendanceStatus, Participant } from '../../types';

// ── Attendance Manager: per-participant attendance control ───────
// Different from AttendanceLogs (which shows event history).
// This shows CURRENT state of every participant + manage check-in/out.

export const AttendanceManager: React.FC = () => {
  const {
    participants,
    filteredParticipants,
    searchQuery, setSearchQuery,
    filterAttendance, setFilterAttendance,
    markCashReceived,
    checkIn, checkOut,
    loading, fetchParticipants,
  } = useAdminStore();

  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [actioningId, setActioningId] = useState<string | null>(null);
  const [localFilter, setLocalFilter] = useState<AttendanceStatus | 'ALL'>('ALL');

  // Stats specifically for attendance
  const arrivedCount = participants.filter(p => p.attendance !== 'NOT_ARRIVED').length;
  const insideCount = participants.filter(p => p.attendance === 'CHECKED_IN').length;
  const leftCount = participants.filter(p => p.attendance === 'CHECKED_OUT').length;
  const notArrivedCount = participants.filter(p => p.attendance === 'NOT_ARRIVED').length;

  // Apply attendance filter locally on top of global store filter
  const displayed = filteredParticipants.filter(p => {
    if (localFilter === 'ALL') return true;
    return p.attendance === localFilter;
  });

  const handleCheckIn = async (p: Participant) => {
    setActioningId(p.id);
    if (p.paymentStatus !== 'VERIFIED') {
      await markCashReceived(p.id);
    }
    await checkIn(p.id);
    setActioningId(null);
    setExpandedId(null);
  };

  const handleCheckOut = async (id: string) => {
    setActioningId(id);
    await checkOut(id);
    setActioningId(null);
    setExpandedId(null);
  };

  const getAttendanceBadge = (status: AttendanceStatus) => {
    switch (status) {
      case 'CHECKED_IN':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-950/60 text-emerald-300 border border-emerald-700/50 text-xs font-mono font-bold"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />INSIDE</span>;
      case 'CHECKED_OUT':
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700 text-xs font-mono">LEFT</span>;
      default:
        return <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-slate-800/50 text-slate-500 border border-slate-700/50 text-xs font-mono">NOT ARRIVED</span>;
    }
  };

  return (
    <div className="space-y-5">
      {/* ── Attendance Summary Strip ──────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Total', value: participants.length, color: 'text-slate-300', bg: 'bg-slate-800/40 border-slate-700/40', onClick: () => setLocalFilter('ALL') },
          { label: 'Inside Now', value: insideCount, color: 'text-emerald-400', bg: 'bg-emerald-950/30 border-emerald-800/40', onClick: () => setLocalFilter('CHECKED_IN') },
          { label: 'Checked Out', value: leftCount, color: 'text-slate-400', bg: 'bg-slate-800/30 border-slate-700/40', onClick: () => setLocalFilter('CHECKED_OUT') },
          { label: 'Not Arrived', value: notArrivedCount, color: 'text-amber-400', bg: 'bg-amber-950/30 border-amber-800/40', onClick: () => setLocalFilter('NOT_ARRIVED') },
        ].map(({ label, value, color, bg, onClick }) => (
          <button
            key={label}
            onClick={onClick}
            className={`p-4 rounded-xl border ${bg} text-left hover:brightness-110 transition-all cursor-pointer`}
          >
            <p className="text-slate-500 font-mono text-[10px] uppercase tracking-widest mb-1">{label}</p>
            <p className={`font-display text-2xl font-bold ${color}`}>{loading ? '–' : value}</p>
          </button>
        ))}
      </div>

      {/* ── Attendance Table ──────────────────────────────────── */}
      <div className="bg-[#0F1829] border border-slate-800 rounded-2xl overflow-hidden shadow-md">
        {/* Toolbar */}
        <div className="p-4 border-b border-slate-800 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div className="relative flex-1 max-w-xs w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
            <input
              type="text"
              placeholder="Search name or pass ID..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-[#080D18] border border-slate-700 rounded-xl py-2 pl-8 pr-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-orange-500 transition-all"
            />
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Filter tabs */}
            <div className="flex items-center gap-1 bg-[#080D18] border border-slate-700 rounded-xl p-1">
              {(['ALL', 'NOT_ARRIVED', 'CHECKED_IN', 'CHECKED_OUT'] as const).map(s => (
                <button
                  key={s}
                  onClick={() => setLocalFilter(s)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold font-mono transition-all ${
                    localFilter === s
                      ? 'bg-orange-500/20 text-orange-300 border border-orange-500/30'
                      : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {s === 'ALL' ? 'All' : s === 'NOT_ARRIVED' ? 'Pending' : s === 'CHECKED_IN' ? 'Inside' : 'Left'}
                </button>
              ))}
            </div>

            <button
              onClick={fetchParticipants}
              disabled={loading}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#080D18] border border-slate-700 text-slate-400 hover:text-white rounded-xl text-xs font-semibold transition-colors disabled:opacity-50"
            >
              <RefreshCw size={12} className={loading ? 'animate-spin' : ''} />
              Sync
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead className="bg-[#080D18] text-slate-500 text-xs font-mono uppercase tracking-wider border-b border-slate-800">
              <tr>
                <th className="py-3 px-4">Participant</th>
                <th className="py-3 px-4 hidden sm:table-cell">Pass ID</th>
                <th className="py-3 px-4 hidden md:table-cell">Payment</th>
                <th className="py-3 px-4">Attendance</th>
                <th className="py-3 px-4 hidden md:table-cell">Check-in Time</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {loading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <tr key={i}>
                    {Array.from({ length: 6 }).map((_, j) => (
                      <td key={j} className="py-3 px-4">
                        <div className="h-4 bg-slate-800/50 rounded animate-pulse" />
                      </td>
                    ))}
                  </tr>
                ))
              ) : displayed.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-14 text-center">
                    <Users size={36} className="mx-auto mb-3 text-slate-700" />
                    <p className="text-slate-500 text-sm">No participants match this filter</p>
                  </td>
                </tr>
              ) : (
                displayed.map(p => (
                  <React.Fragment key={p.id}>
                    <tr
                      className={`hover:bg-slate-800/25 transition-colors cursor-pointer ${expandedId === p.id ? 'bg-slate-800/20' : ''}`}
                      onClick={() => setExpandedId(expandedId === p.id ? null : p.id)}
                    >
                      <td className="py-3 px-4">
                        <div>
                          <p className="font-semibold text-white text-sm">{p.name}</p>
                          <p className="text-slate-500 text-xs sm:hidden font-mono">{p.passId}</p>
                        </div>
                      </td>
                      <td className="py-3 px-4 hidden sm:table-cell">
                        <span className="font-mono text-xs font-bold text-slate-300">{p.passId}</span>
                      </td>
                      <td className="py-3 px-4 hidden md:table-cell">
                        {p.paymentStatus === 'VERIFIED' ? (
                          <span className="flex items-center gap-1 text-xs text-emerald-400 font-mono font-bold">
                            <IndianRupee size={11} /> Verified
                          </span>
                        ) : (
                          <span className="text-xs text-orange-400 font-mono">Pending</span>
                        )}
                      </td>
                      <td className="py-3 px-4">{getAttendanceBadge(p.attendance)}</td>
                      <td className="py-3 px-4 hidden md:table-cell text-slate-500 font-mono text-xs">
                        {p.checkedInAt ? new Date(p.checkedInAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }) : '—'}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button className="text-slate-500 hover:text-slate-300 transition-colors">
                          {expandedId === p.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                        </button>
                      </td>
                    </tr>

                    {/* Expanded quick-actions row */}
                    <AnimatePresence>
                      {expandedId === p.id && (
                        <motion.tr
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="bg-[#080D18]/70 border-b border-slate-800"
                        >
                          <td colSpan={6} className="px-4 py-3">
                            <div className="flex flex-wrap items-center gap-2 justify-between">
                              {/* Info */}
                              <div className="text-xs text-slate-500 space-y-0.5">
                                <p>{p.college} · {p.contact}</p>
                                <p className="font-mono text-orange-400/80">{p.cashToken}</p>
                                {p.checkedOutAt && <p>Left at: {new Date(p.checkedOutAt).toLocaleTimeString()}</p>}
                              </div>

                              {/* Actions */}
                              <div className="flex items-center gap-2 flex-wrap">
                                {/* Verify payment first if needed */}
                                {p.paymentStatus === 'PENDING_CASH' && (
                                  <button
                                    onClick={() => handleCheckIn(p)}
                                    disabled={actioningId === p.id}
                                    className="flex items-center gap-1.5 px-3 py-1.5 bg-teal-600/20 border border-teal-600/40 text-teal-300 hover:bg-teal-600/30 rounded-lg text-xs font-bold transition-colors disabled:opacity-50"
                                  >
                                    {actioningId === p.id ? <div className="w-3 h-3 border-2 border-teal-300 border-t-transparent rounded-full animate-spin" /> : <IndianRupee size={12} />}
                                    Verify & Check In
                                  </button>
                                )}

                                {/* Check in (already verified) */}
                                {p.paymentStatus === 'VERIFIED' && p.attendance === 'NOT_ARRIVED' && (
                                  <button
                                    onClick={() => handleCheckIn(p)}
                                    disabled={actioningId === p.id}
                                    className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 text-white hover:bg-emerald-500 rounded-lg text-xs font-bold transition-colors disabled:opacity-50"
                                  >
                                    {actioningId === p.id ? <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <LogIn size={12} />}
                                    Check In
                                  </button>
                                )}

                                {/* Re-check in if left */}
                                {p.attendance === 'CHECKED_OUT' && (
                                  <button
                                    onClick={() => handleCheckIn(p)}
                                    disabled={actioningId === p.id}
                                    className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600/20 border border-blue-600/40 text-blue-300 hover:bg-blue-600/30 rounded-lg text-xs font-bold transition-colors disabled:opacity-50"
                                  >
                                    {actioningId === p.id ? <div className="w-3 h-3 border-2 border-blue-300 border-t-transparent rounded-full animate-spin" /> : <LogIn size={12} />}
                                    Re-enter
                                  </button>
                                )}

                                {/* Check out */}
                                {p.attendance === 'CHECKED_IN' && (
                                  <button
                                    onClick={() => handleCheckOut(p.id)}
                                    disabled={actioningId === p.id}
                                    className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-700 text-slate-300 hover:bg-slate-600 border border-slate-600 rounded-lg text-xs font-medium transition-colors disabled:opacity-50"
                                  >
                                    {actioningId === p.id ? <div className="w-3 h-3 border-2 border-slate-300 border-t-transparent rounded-full animate-spin" /> : <LogOut size={12} />}
                                    Check Out
                                  </button>
                                )}
                              </div>
                            </div>
                          </td>
                        </motion.tr>
                      )}
                    </AnimatePresence>
                  </React.Fragment>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        {!loading && displayed.length > 0 && (
          <div className="px-4 py-2.5 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-600 font-mono">
            <span>{displayed.length} shown</span>
            <span className="flex items-center gap-1"><Clock size={10} /> Live data from Supabase</span>
          </div>
        )}
      </div>
    </div>
  );
};
