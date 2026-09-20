import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CalendarCheck, Plus, ChevronDown, ChevronUp, RefreshCw,
  CheckCircle, XCircle, Clock, Pencil, Trash2, Search, Download,
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from '../../lib/supabase';
import { useAdminStore } from '../../hooks/useAdminStore';
import type { AttendanceSession, ParticipantAttendance } from '../../types';

// ── Status config ────────────────────────────────────────────────
const STATUS = {
  PRESENT: { label: 'Present', icon: <CheckCircle size={13} />, bg: 'bg-emerald-950/60 border-emerald-700/50', text: 'text-emerald-300' },
  ABSENT:  { label: 'Absent',  icon: <XCircle size={13} />,     bg: 'bg-red-950/60 border-red-700/50',     text: 'text-red-300'     },
  LATE:    { label: 'Late',    icon: <Clock size={13} />,        bg: 'bg-amber-950/60 border-amber-700/50', text: 'text-amber-300'   },
} as const;

// ── Create Session Modal ─────────────────────────────────────────
interface CreateSessionModalProps {
  onClose: () => void;
  onCreated: (session: AttendanceSession) => void;
}

const CreateSessionModal: React.FC<CreateSessionModalProps> = ({ onClose, onCreated }) => {
  const today = new Date().toISOString().slice(0, 10);
  const [date, setDate] = useState(today);
  const [name, setName] = useState('Practice Session');
  const [notes, setNotes] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (!isSupabaseConfigured) {
      // Demo mode
      const demo: AttendanceSession = { id: `demo-${Date.now()}`, session_date: date, session_name: name, notes, created_at: new Date().toISOString() };
      onCreated(demo);
      return;
    }

    const { data, error: err } = await supabase
      .from('attendance_sessions')
      .insert({ session_date: date, session_name: name, notes: notes || null })
      .select()
      .single();

    setLoading(false);
    if (err) { setError(err.message); return; }
    if (data) onCreated(data as AttendanceSession);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="bg-[#0F1829] border border-slate-700 rounded-2xl p-6 w-full max-w-md shadow-2xl"
      >
        <h3 className="font-display text-lg font-bold text-white mb-5">Create Attendance Session</h3>
        <form onSubmit={handleCreate} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1.5">Date</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} required
              className="w-full bg-[#080D18] border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-orange-500 transition-colors" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1.5">Session Name</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} required placeholder="e.g. Morning Practice"
              className="w-full bg-[#080D18] border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-orange-500 transition-colors" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-400 mb-1.5">Notes (optional)</label>
            <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={2} placeholder="Any session notes…"
              className="w-full bg-[#080D18] border border-slate-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:border-orange-500 transition-colors resize-none" />
          </div>
          {error && <p className="text-red-400 text-xs">{error}</p>}
          <div className="flex gap-3 pt-1">
            <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl bg-slate-800 text-slate-300 text-sm font-semibold hover:bg-slate-700 transition-colors">Cancel</button>
            <button type="submit" disabled={loading}
              className="flex-1 py-2.5 rounded-xl font-bold text-white text-sm transition-all disabled:opacity-60"
              style={{ background: 'linear-gradient(135deg,#FF7A00,#E11D48)' }}>
              {loading ? 'Creating…' : 'Create Session'}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

// ── Session Row ──────────────────────────────────────────────────
interface SessionRowProps {
  session: AttendanceSession;
  allParticipants: { id: string; passId: string; name: string }[];
  onDelete: (id: string) => void;
}

const SessionRow: React.FC<SessionRowProps> = ({ session, allParticipants, onDelete }) => {
  const [expanded, setExpanded] = useState(false);
  const [records, setRecords] = useState<ParticipantAttendance[]>([]);
  const [loadingRecords, setLoadingRecords] = useState(false);
  const [search, setSearch] = useState('');
  const [saving, setSaving] = useState<string | null>(null);

  const fetchRecords = useCallback(async () => {
    if (!isSupabaseConfigured) return;
    setLoadingRecords(true);
    const { data } = await supabase
      .from('participant_attendance')
      .select('*')
      .eq('session_id', session.id);
    if (data) setRecords(data as ParticipantAttendance[]);
    setLoadingRecords(false);
  }, [session.id]);

  useEffect(() => {
    if (expanded) fetchRecords();
  }, [expanded, fetchRecords]);

  const getRecord = (registrationId: string) =>
    records.find(r => r.registration_id === registrationId);

  const markAttendance = async (participant: { id: string; passId: string; name: string }, status: 'PRESENT' | 'ABSENT' | 'LATE', notes = '') => {
    setSaving(participant.id);
    const existing = getRecord(participant.id);

    if (!isSupabaseConfigured) {
      const rec: ParticipantAttendance = {
        id: existing?.id ?? `demo-${Date.now()}`,
        session_id: session.id, registration_id: participant.id,
        pass_id: participant.passId, participant_name: participant.name,
        status, notes, marked_at: new Date().toISOString(),
      };
      setRecords(prev => existing ? prev.map(r => r.registration_id === participant.id ? rec : r) : [...prev, rec]);
      setSaving(null);
      return;
    }

    if (existing) {
      const { data } = await supabase.from('participant_attendance')
        .update({ status, notes, marked_at: new Date().toISOString() })
        .eq('id', existing.id).select().single();
      if (data) setRecords(prev => prev.map(r => r.id === existing.id ? data as ParticipantAttendance : r));
    } else {
      const { data } = await supabase.from('participant_attendance')
        .insert({ session_id: session.id, registration_id: participant.id, pass_id: participant.passId, participant_name: participant.name, status, notes })
        .select().single();
      if (data) setRecords(prev => [...prev, data as ParticipantAttendance]);
    }
    setSaving(null);
  };

  const presentCount = records.filter(r => r.status === 'PRESENT').length;
  const lateCount    = records.filter(r => r.status === 'LATE').length;
  const absentCount  = records.filter(r => r.status === 'ABSENT').length;

  const filtered = allParticipants.filter(p =>
    !search || 
    (p.name && p.name.toLowerCase().includes(search.toLowerCase())) || 
    (p.passId && p.passId.toLowerCase().includes(search.toLowerCase()))
  );

  const exportCSV = () => {
    const rows = allParticipants.map(p => {
      const rec = getRecord(p.id);
      return `"${p.name}","${p.passId}","${rec?.status ?? 'NOT MARKED'}","${rec?.notes ?? ''}"`;
    });
    const csv = `"Name","Pass ID","Status","Notes"\n${rows.join('\n')}`;
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Attendance-${session.session_date}-${session.session_name}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-[#0F1829] border border-slate-800 rounded-xl overflow-hidden">
      {/* Session header */}
      <div className="flex items-center justify-between p-4 cursor-pointer hover:bg-slate-800/30 transition-colors" onClick={() => setExpanded(e => !e)}>
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-orange-500/15 text-orange-400 flex items-center justify-center border border-orange-500/20 flex-shrink-0 font-mono font-bold text-xs">
            {new Date(session.session_date + 'T00:00:00').getDate()}
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-white text-sm truncate">{session.session_name}</p>
            <p className="text-slate-500 text-xs font-mono">
              {new Date(session.session_date + 'T00:00:00').toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' })}
              {session.notes && ` · ${session.notes}`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-shrink-0">
          {/* Mini stats */}
          {records.length > 0 && (
            <div className="hidden sm:flex items-center gap-2 text-xs font-mono">
              <span className="text-emerald-400">{presentCount}P</span>
              <span className="text-amber-400">{lateCount}L</span>
              <span className="text-red-400">{absentCount}A</span>
            </div>
          )}
          <button onClick={e => { e.stopPropagation(); onDelete(session.id); }} className="text-slate-700 hover:text-red-400 transition-colors p-1"><Trash2 size={14} /></button>
          {expanded ? <ChevronUp size={16} className="text-slate-500" /> : <ChevronDown size={16} className="text-slate-500" />}
        </div>
      </div>

      {/* Expanded content */}
      <AnimatePresence>
        {expanded && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.2 }}>
            <div className="border-t border-slate-800 p-4">
              {/* Toolbar */}
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <div className="relative flex-1 min-w-[160px]">
                  <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Filter participants…"
                    className="w-full bg-[#080D18] border border-slate-700 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-orange-500 transition-colors" />
                </div>
                <button onClick={fetchRecords} disabled={loadingRecords} className="flex items-center gap-1.5 px-3 py-1.5 bg-[#080D18] border border-slate-700 text-slate-400 hover:text-white rounded-lg text-xs font-semibold transition-colors disabled:opacity-50">
                  <RefreshCw size={12} className={loadingRecords ? 'animate-spin' : ''} /> Refresh
                </button>
                <button onClick={exportCSV} className="flex items-center gap-1.5 px-3 py-1.5 bg-teal-600/15 border border-teal-600/40 text-teal-300 hover:bg-teal-600/25 rounded-lg text-xs font-bold transition-colors">
                  <Download size={12} /> CSV
                </button>
              </div>

              {/* Summary strip */}
              {records.length > 0 && (
                <div className="flex gap-3 mb-4 flex-wrap">
                  {[
                    { label: 'Present', count: presentCount, color: 'text-emerald-400' },
                    { label: 'Late',    count: lateCount,    color: 'text-amber-400' },
                    { label: 'Absent',  count: absentCount,  color: 'text-red-400' },
                    { label: 'Unmarked', count: allParticipants.length - records.length, color: 'text-slate-500' },
                  ].map(({ label, count, color }) => (
                    <div key={label} className="text-xs font-mono">
                      <span className={`font-bold ${color}`}>{count}</span>
                      <span className="text-slate-600"> {label}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Participant list */}
              <div className="space-y-1.5 max-h-80 overflow-y-auto scrollbar-hide">
                {loadingRecords ? (
                  Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="h-11 bg-slate-800/40 rounded-lg animate-pulse" />
                  ))
                ) : filtered.map(p => {
                  const rec = getRecord(p.id);
                  const isSaving = saving === p.id;
                  return (
                    <div key={p.id} className="flex items-center gap-3 p-2.5 rounded-lg bg-[#080D18]/60 border border-slate-800/60">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-white truncate">{p.name}</p>
                        <p className="text-xs font-mono text-slate-500">{p.passId}</p>
                      </div>
                      {/* Status pill if marked */}
                      {rec && (
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[11px] font-mono font-bold ${STATUS[rec.status].bg} ${STATUS[rec.status].text}`}>
                          {STATUS[rec.status].icon} {STATUS[rec.status].label}
                        </span>
                      )}
                      {/* Mark buttons */}
                      <div className="flex items-center gap-1 flex-shrink-0">
                        {(['PRESENT', 'LATE', 'ABSENT'] as const).map(s => (
                          <button
                            key={s}
                            onClick={() => markAttendance(p, s)}
                            disabled={isSaving}
                            title={s}
                            className={`w-7 h-7 rounded-lg border text-[10px] font-bold font-mono transition-all disabled:opacity-50 ${
                              rec?.status === s
                                ? STATUS[s].bg + ' ' + STATUS[s].text
                                : 'bg-slate-800/50 border-slate-700 text-slate-500 hover:border-slate-500'
                            }`}
                          >
                            {isSaving ? '…' : s[0]}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
                {!loadingRecords && filtered.length === 0 && (
                  <p className="text-center py-6 text-slate-600 text-sm">No participants match your search</p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ── Main Attendance Page ─────────────────────────────────────────
export const AttendancePage: React.FC = () => {
  const [sessions, setSessions] = useState<AttendanceSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [monthFilter, setMonthFilter] = useState(() => new Date().toISOString().slice(0, 7)); // YYYY-MM
  const { participants } = useAdminStore();

  const pList = participants.map(p => ({ id: p.id, passId: p.passId, name: p.name }));

  const fetchSessions = useCallback(async () => {
    setLoading(true);
    if (!isSupabaseConfigured) { setSessions([]); setLoading(false); return; }
    
    // Calculate first day of next month to use less-than operator (avoids 31st day issues)
    const nextMonth = new Date(monthFilter + '-01');
    nextMonth.setMonth(nextMonth.getMonth() + 1);
    const nextMonthStr = nextMonth.toISOString().slice(0, 10);

    const { data, error } = await supabase
      .from('attendance_sessions')
      .select('*')
      .gte('session_date', `${monthFilter}-01`)
      .lt('session_date', nextMonthStr)
      .order('session_date', { ascending: false });
      
    if (error) console.error("Fetch sessions error:", error);
    if (data) setSessions(data as AttendanceSession[]);
    setLoading(false);
  }, [monthFilter]);

  useEffect(() => { fetchSessions(); }, [fetchSessions]);

  const deleteSession = async (id: string) => {
    if (!window.confirm('Delete this session and all its attendance records?')) return;
    if (isSupabaseConfigured) await supabase.from('attendance_sessions').delete().eq('id', id);
    setSessions(prev => prev.filter(s => s.id !== id));
  };

  // Month navigation
  const changeMonth = (delta: number) => {
    const d = new Date(monthFilter + '-01');
    d.setMonth(d.getMonth() + delta);
    setMonthFilter(d.toISOString().slice(0, 7));
  };

  return (
    <div className="space-y-5">
      {/* Header bar */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <button onClick={() => changeMonth(-1)} className="px-2.5 py-1.5 bg-[#0F1829] border border-slate-700 rounded-lg text-slate-400 hover:text-white transition-colors text-sm">‹</button>
          <input
            type="month"
            value={monthFilter}
            onChange={e => setMonthFilter(e.target.value)}
            className="bg-[#0F1829] border border-slate-700 rounded-lg px-3 py-1.5 text-white text-sm font-mono focus:outline-none focus:border-orange-500 transition-colors"
          />
          <button onClick={() => changeMonth(1)} className="px-2.5 py-1.5 bg-[#0F1829] border border-slate-700 rounded-lg text-slate-400 hover:text-white transition-colors text-sm">›</button>
          <button onClick={fetchSessions} disabled={loading} className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0F1829] border border-slate-700 text-slate-400 hover:text-white rounded-lg text-xs font-semibold transition-colors disabled:opacity-50">
            <RefreshCw size={12} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>

        <button
          onClick={() => setShowCreate(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-white text-sm shadow-lg shadow-orange-500/20 hover:brightness-110 transition-all"
          style={{ background: 'linear-gradient(135deg,#FF7A00,#E11D48)' }}
        >
          <Plus size={16} /> New Session
        </button>
      </div>

      {/* Month summary */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-[#0F1829] border border-slate-800 rounded-xl p-4 text-center">
          <p className="font-display text-2xl font-bold text-orange-400">{sessions.length}</p>
          <p className="text-slate-500 text-xs font-mono mt-0.5">Sessions</p>
        </div>
        <div className="bg-[#0F1829] border border-slate-800 rounded-xl p-4 text-center">
          <p className="font-display text-2xl font-bold text-slate-300">{participants.length}</p>
          <p className="text-slate-500 text-xs font-mono mt-0.5">Participants</p>
        </div>
        <div className="bg-[#0F1829] border border-slate-800 rounded-xl p-4 text-center">
          <p className="font-display text-2xl font-bold text-cyan-400">
            {sessions.length * participants.length}
          </p>
          <p className="text-slate-500 text-xs font-mono mt-0.5">Total Slots</p>
        </div>
      </div>

      {/* Sessions list */}
      {loading ? (
        Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-16 bg-[#0F1829] border border-slate-800 rounded-xl animate-pulse" />)
      ) : sessions.length === 0 ? (
        <div className="text-center py-16 bg-[#0F1829] border border-slate-800 rounded-2xl">
          <CalendarCheck size={40} className="mx-auto mb-3 text-slate-700" />
          <p className="text-slate-500 text-sm font-body mb-3">No sessions in {new Date(monthFilter + '-01').toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</p>
          <button onClick={() => setShowCreate(true)} className="text-orange-400 hover:text-orange-300 text-xs font-semibold transition-colors">
            + Create first session
          </button>
          {!isSupabaseConfigured && (
            <p className="text-slate-600 text-xs mt-2 font-mono">Connect Supabase to save sessions</p>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {sessions.map(session => (
            <SessionRow key={session.id} session={session} allParticipants={pList} onDelete={deleteSession} />
          ))}
        </div>
      )}

      {/* Create modal */}
      <AnimatePresence>
        {showCreate && (
          <CreateSessionModal
            onClose={() => setShowCreate(false)}
            onCreated={s => { setSessions(prev => [s, ...prev]); setShowCreate(false); }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
