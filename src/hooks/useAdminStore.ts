import { useState, useCallback } from 'react';
import { MOCK_PARTICIPANTS } from '../lib/constants';
import type { Participant, PassCategory, PaymentStatus, AttendanceStatus } from '../types';

// =====================================================
// GarbaVerse 2026 — Admin State Store (localStorage backed)
// =====================================================

const STORAGE_KEY = 'garbaverse_admin_participants';

function loadParticipants(): Participant[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {
    // ignore parse errors
  }
  // Initialize with mock data on first load
  const initial = MOCK_PARTICIPANTS as Participant[];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
  return initial;
}

function saveParticipants(participants: Participant[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(participants));
  } catch {
    // ignore storage errors
  }
}

export function useAdminStore() {
  const [participants, setParticipants] = useState<Participant[]>(loadParticipants);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<PaymentStatus | 'ALL'>('ALL');
  const [filterAttendance, setFilterAttendance] = useState<AttendanceStatus | 'ALL'>('ALL');

  const updateParticipants = useCallback((updated: Participant[]) => {
    setParticipants(updated);
    saveParticipants(updated);
  }, []);

  // Mark cash received → status becomes VERIFIED
  const markCashReceived = useCallback((id: string) => {
    const updated = participants.map((p) =>
      p.id === id
        ? {
            ...p,
            paymentStatus: 'VERIFIED' as PaymentStatus,
            // If not yet arrived, keep that status
          }
        : p
    );
    updateParticipants(updated);
  }, [participants, updateParticipants]);

  // Check in a participant
  const checkIn = useCallback((id: string) => {
    const updated = participants.map((p) =>
      p.id === id && p.paymentStatus === 'VERIFIED' && p.attendance === 'NOT_ARRIVED'
        ? {
            ...p,
            attendance: 'CHECKED_IN' as AttendanceStatus,
            checkedInAt: new Date().toISOString(),
          }
        : p
    );
    updateParticipants(updated);
  }, [participants, updateParticipants]);

  // Check out a participant
  const checkOut = useCallback((id: string) => {
    const updated = participants.map((p) =>
      p.id === id && p.attendance === 'CHECKED_IN'
        ? {
            ...p,
            attendance: 'CHECKED_OUT' as AttendanceStatus,
            checkedOutAt: new Date().toISOString(),
          }
        : p
    );
    updateParticipants(updated);
  }, [participants, updateParticipants]);

  // Add a walk-in participant
  const addWalkIn = useCallback((
    name: string,
    contact: string,
    college: string,
    passCategory: PassCategory,
    alreadyPaid: boolean
  ) => {
    const num = Math.floor(1000 + Math.random() * 8999);
    const passId = `DV-GARBA-${num}`;
    const cashToken = `GARBA-2026-${num}`;

    const newParticipant: Participant = {
      id: `walkin-${Date.now()}`,
      passId,
      cashToken,
      name: name.trim(),
      contact: contact.trim(),
      college: college.trim(),
      passCategory,
      paymentStatus: alreadyPaid ? 'VERIFIED' : 'PENDING_CASH',
      attendance: 'NOT_ARRIVED',
      checkedInAt: null,
      checkedOutAt: null,
      createdAt: new Date().toISOString(),
    };

    const updated = [newParticipant, ...participants];
    updateParticipants(updated);
    return newParticipant;
  }, [participants, updateParticipants]);

  // Find participant by pass ID (for QR scanning)
  const findByPassId = useCallback((passId: string): Participant | null => {
    return participants.find((p) =>
      p.passId.toLowerCase() === passId.toLowerCase()
    ) ?? null;
  }, [participants]);

  // Scan and verify (returns result message)
  const scanAndVerify = useCallback((passId: string): {
    status: 'approved' | 'already_in' | 'unverified' | 'not_found';
    participant?: Participant;
    message: string;
  } => {
    const p = findByPassId(passId);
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
    checkIn(p.id);
    return {
      status: 'approved',
      participant: { ...p, attendance: 'CHECKED_IN', checkedInAt: new Date().toISOString() },
      message: `✅ Entry Approved: ${p.name} — ${p.passCategory}`,
    };
  }, [findByPassId, checkIn]);

  // Filtered list
  const filteredParticipants = participants.filter((p) => {
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.contact.includes(q) ||
      p.passId.toLowerCase().includes(q) ||
      p.cashToken.toLowerCase().includes(q);

    const matchesStatus = filterStatus === 'ALL' || p.paymentStatus === filterStatus;
    const matchesAttendance = filterAttendance === 'ALL' || p.attendance === filterAttendance;

    return matchesSearch && matchesStatus && matchesAttendance;
  });

  // Dashboard stats
  const stats = {
    total: participants.length,
    pendingCash: participants.filter((p) => p.paymentStatus === 'PENDING_CASH').length,
    verified: participants.filter((p) => p.paymentStatus === 'VERIFIED').length,
    checkedIn: participants.filter((p) => p.attendance === 'CHECKED_IN').length,
    checkedOut: participants.filter((p) => p.attendance === 'CHECKED_OUT').length,
  };

  // Export to CSV
  const exportCSV = useCallback(() => {
    const headers = ['Pass ID', 'Cash Token', 'Name', 'Contact', 'College', 'Pass Type', 'Payment Status', 'Attendance', 'Checked In At', 'Registered At'];
    const rows = participants.map((p) => [
      p.passId,
      p.cashToken,
      p.name,
      p.contact,
      p.college,
      p.passCategory,
      p.paymentStatus,
      p.attendance,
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
    searchQuery,
    setSearchQuery,
    filterStatus,
    setFilterStatus,
    filterAttendance,
    setFilterAttendance,
    markCashReceived,
    checkIn,
    checkOut,
    addWalkIn,
    findByPassId,
    scanAndVerify,
    exportCSV,
  };
}
