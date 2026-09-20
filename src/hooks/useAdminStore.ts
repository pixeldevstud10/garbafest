import { useState, useCallback, useEffect } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { MOCK_PARTICIPANTS } from '../lib/constants';
import type { Participant, PassCategory, PaymentStatus, AttendanceStatus } from '../types';

// =====================================================
// GarbaVerse 2026 — Admin State Store (Supabase-backed)
// =====================================================

// Map Supabase snake_case row to camelCase Participant
function mapRow(row: Record<string, unknown>): Participant {
  return {
    id: row.id as string,
    passId: row.pass_id as string,
    cashToken: row.cash_token as string,
    name: row.name as string,
    contact: row.contact as string,
    college: row.college as string,
    passCategory: row.pass_category as PassCategory,
    paymentStatus: row.payment_status as PaymentStatus,
    attendance: row.attendance as AttendanceStatus,
    checkedInAt: row.checked_in_at as string | null,
    checkedOutAt: row.checked_out_at as string | null,
    createdAt: row.created_at as string,
  };
}

// Insert an attendance log entry
async function logAttendance(
  registrationId: string,
  passId: string,
  participantName: string,
  action: 'CHECK_IN' | 'CHECK_OUT' | 'PAYMENT_VERIFIED',
  notes?: string
) {
  if (!isSupabaseConfigured) return;
  await supabase.from('attendance_logs').insert({
    registration_id: registrationId,
    pass_id: passId,
    participant_name: participantName,
    action,
    notes: notes ?? null,
  });
}

export function useAdminStore() {
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<PaymentStatus | 'ALL'>('ALL');
  const [filterAttendance, setFilterAttendance] = useState<AttendanceStatus | 'ALL'>('ALL');

  // ── Fetch all participants from Supabase ─────────────────────
  const fetchParticipants = useCallback(async () => {
    setLoading(true);
    if (!isSupabaseConfigured) {
      // Fall back to mock data in demo mode
      setParticipants(MOCK_PARTICIPANTS as Participant[]);
      setLoading(false);
      return;
    }
    const { data, error } = await supabase
      .from('registrations')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('[Admin] Failed to fetch participants:', error.message);
    } else {
      setParticipants((data ?? []).map(mapRow));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchParticipants();
  }, [fetchParticipants]);

  // ── Mark cash received → VERIFIED ───────────────────────────
  const markCashReceived = useCallback(async (id: string) => {
    const p = participants.find((x) => x.id === id);
    if (!p) return;

    if (!isSupabaseConfigured) {
      setParticipants((prev) =>
        prev.map((x) => x.id === id ? { ...x, paymentStatus: 'VERIFIED' as PaymentStatus } : x)
      );
      return;
    }

    const now = new Date().toISOString();
    const { error } = await supabase
      .from('registrations')
      .update({ payment_status: 'VERIFIED', payment_verified_at: now })
      .eq('id', id);

    if (!error) {
      setParticipants((prev) =>
        prev.map((x) => x.id === id ? { ...x, paymentStatus: 'VERIFIED' as PaymentStatus } : x)
      );
      await logAttendance(id, p.passId, p.name, 'PAYMENT_VERIFIED', `Cash received at desk`);
    }
  }, [participants]);

  // ── Check in a participant ───────────────────────────────────
  const checkIn = useCallback(async (id: string) => {
    const p = participants.find((x) => x.id === id);
    if (!p) return;
    if (p.paymentStatus !== 'VERIFIED' || p.attendance === 'CHECKED_IN') return;

    const now = new Date().toISOString();

    if (!isSupabaseConfigured) {
      setParticipants((prev) =>
        prev.map((x) => x.id === id ? { ...x, attendance: 'CHECKED_IN' as AttendanceStatus, checkedInAt: now } : x)
      );
      return;
    }

    const { error } = await supabase
      .from('registrations')
      .update({ attendance: 'CHECKED_IN', checked_in_at: now })
      .eq('id', id);

    if (!error) {
      setParticipants((prev) =>
        prev.map((x) => x.id === id ? { ...x, attendance: 'CHECKED_IN' as AttendanceStatus, checkedInAt: now } : x)
      );
      await logAttendance(id, p.passId, p.name, 'CHECK_IN');
    }
  }, [participants]);

  // ── Check out a participant ──────────────────────────────────
  const checkOut = useCallback(async (id: string) => {
    const p = participants.find((x) => x.id === id);
    if (!p || p.attendance !== 'CHECKED_IN') return;

    const now = new Date().toISOString();

    if (!isSupabaseConfigured) {
      setParticipants((prev) =>
        prev.map((x) => x.id === id ? { ...x, attendance: 'CHECKED_OUT' as AttendanceStatus, checkedOutAt: now } : x)
      );
      return;
    }

    const { error } = await supabase
      .from('registrations')
      .update({ attendance: 'CHECKED_OUT', checked_out_at: now })
      .eq('id', id);

    if (!error) {
      setParticipants((prev) =>
        prev.map((x) => x.id === id ? { ...x, attendance: 'CHECKED_OUT' as AttendanceStatus, checkedOutAt: now } : x)
      );
      await logAttendance(id, p.passId, p.name, 'CHECK_OUT');
    }
  }, [participants]);

  // ── Add walk-in participant ──────────────────────────────────
  const addWalkIn = useCallback(async (
    name: string,
    contact: string,
    college: string,
    passCategory: PassCategory,
    alreadyPaid: boolean
  ) => {
    const num = Math.floor(1000 + Math.random() * 8999);
    const passId = `DV-GARBA-${num}`;
    const cashToken = `GARBA-2026-${num}`;

    if (!isSupabaseConfigured) {
      const newP: Participant = {
        id: `walkin-${Date.now()}`,
        passId, cashToken,
        name: name.trim(), contact: contact.trim(), college: college.trim(),
        passCategory,
        paymentStatus: alreadyPaid ? 'VERIFIED' : 'PENDING_CASH',
        attendance: 'NOT_ARRIVED',
        checkedInAt: null, checkedOutAt: null,
        createdAt: new Date().toISOString(),
      };
      setParticipants((prev) => [newP, ...prev]);
      return newP;
    }

    const { data, error } = await supabase
      .from('registrations')
      .insert({
        pass_id: passId,
        cash_token: cashToken,
        ticket_number: passId,
        name: name.trim(), contact: contact.trim(), college: college.trim(),
        pass_category: passCategory,
        payment_status: alreadyPaid ? 'VERIFIED' : 'PENDING_CASH',
        attendance: 'NOT_ARRIVED',
      })
      .select()
      .single();

    if (!error && data) {
      const newP = mapRow(data as Record<string, unknown>);
      setParticipants((prev) => [newP, ...prev]);
      return newP;
    }
    return null;
  }, [participants]);

  // ── Find participant by pass ID (for QR scanning) ───────────
  const findByPassId = useCallback((passId: string): Participant | null => {
    return participants.find((p) =>
      p.passId.toLowerCase() === passId.trim().toLowerCase()
    ) ?? null;
  }, [participants]);

  // ── Scan and verify (returns result message) ─────────────────
  const scanAndVerify = useCallback(async (passId: string): Promise<{
    status: 'approved' | 'already_in' | 'unverified' | 'not_found';
    participant?: Participant;
    message: string;
  }> => {
    // Try local state first (fast path)
    let p = findByPassId(passId);

    // If not found locally, try fetching from Supabase directly
    if (!p && isSupabaseConfigured) {
      const { data } = await supabase
        .from('registrations')
        .select('*')
        .ilike('pass_id', passId.trim())
        .single();
      if (data) p = mapRow(data as Record<string, unknown>);
    }

    if (!p) return { status: 'not_found', message: 'Pass ID not found in database.' };

    if (p.paymentStatus !== 'VERIFIED') {
      return {
        status: 'unverified',
        participant: p,
        message: `${p.name} — Payment not verified. Please direct to cash desk.`,
      };
    }

    if (p.attendance === 'CHECKED_IN') {
      return {
        status: 'already_in',
        participant: p,
        message: `${p.name} already checked in at ${p.checkedInAt ? new Date(p.checkedInAt).toLocaleTimeString() : 'unknown time'}.`,
      };
    }

    // Approve entry
    await checkIn(p.id);
    return {
      status: 'approved',
      participant: { ...p, attendance: 'CHECKED_IN', checkedInAt: new Date().toISOString() },
      message: `✅ Entry Approved: ${p.name} — ${p.passCategory}`,
    };
  }, [findByPassId, checkIn]);

  // ── Filtered list ────────────────────────────────────────────
  const filteredParticipants = participants.filter((p) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.contact.includes(q) ||
      p.passId.toLowerCase().includes(q) ||
      p.cashToken.toLowerCase().includes(q) ||
      p.college.toLowerCase().includes(q);

    const matchesStatus = filterStatus === 'ALL' || p.paymentStatus === filterStatus;
    const matchesAttendance = filterAttendance === 'ALL' || p.attendance === filterAttendance;

    return matchesSearch && matchesStatus && matchesAttendance;
  });

  // ── Dashboard stats ──────────────────────────────────────────
  const stats = {
    total: participants.length,
    pendingCash: participants.filter((p) => p.paymentStatus === 'PENDING_CASH').length,
    verified: participants.filter((p) => p.paymentStatus === 'VERIFIED').length,
    checkedIn: participants.filter((p) => p.attendance === 'CHECKED_IN').length,
    checkedOut: participants.filter((p) => p.attendance === 'CHECKED_OUT').length,
  };

  // ── Export to CSV ────────────────────────────────────────────
  const exportCSV = useCallback(() => {
    const headers = ['Pass ID', 'Cash Token', 'Name', 'Contact', 'College', 'Pass Type', 'Payment Status', 'Attendance', 'Checked In At', 'Registered At'];
    const rows = participants.map((p) => [
      p.passId, p.cashToken, p.name, p.contact, p.college, p.passCategory,
      p.paymentStatus, p.attendance,
      p.checkedInAt ? new Date(p.checkedInAt).toLocaleString() : '',
      new Date(p.createdAt).toLocaleString(),
    ]);
    const csv = [headers, ...rows].map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `GarbaVerse-2026-Participants-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }, [participants]);

  return {
    participants,
    filteredParticipants,
    stats,
    loading,
    searchQuery, setSearchQuery,
    filterStatus, setFilterStatus,
    filterAttendance, setFilterAttendance,
    markCashReceived,
    checkIn,
    checkOut,
    addWalkIn,
    findByPassId,
    scanAndVerify,
    exportCSV,
    fetchParticipants,
  };
}
