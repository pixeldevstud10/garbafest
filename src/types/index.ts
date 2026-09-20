// =====================================================
// GarbaVerse 2026 — TypeScript Interfaces
// =====================================================

// Pass Category options
export type PassCategory =
  | 'Solo Dancer Pass'
  | 'Dandiya Couple Pass'
  | 'Group Raas Pass';

// Payment status
export type PaymentStatus = 'PENDING_CASH' | 'VERIFIED';

// Attendance status
export type AttendanceStatus = 'NOT_ARRIVED' | 'CHECKED_IN' | 'CHECKED_OUT';

// Registration form data (what user fills in)
export interface RegistrationFormData {
  name: string;
  contact: string;
  college: string;
  passCategory: PassCategory;
  paymentMethod: 'cash';
}

// Ticket / Pass data for display
export interface TicketData {
  passId: string;           // DV-GARBA-XXXX
  cashToken: string;        // GARBA-2026-XXXX
  ticketNumber: string;     // Legacy compat (same as passId)
  name: string;
  contact: string;
  college: string;
  passCategory: PassCategory;
  paymentStatus: PaymentStatus;
  createdAt: string;
}

// Supabase DB registration record
export interface Registration {
  id: string;
  pass_id: string;
  cash_token: string;
  ticket_number: string;
  name: string;
  contact: string;
  college: string;
  pass_category: PassCategory;
  payment_status: PaymentStatus;
  attendance: AttendanceStatus;
  checked_in_at?: string | null;
  checked_out_at?: string | null;
  payment_verified_at?: string | null;
  created_at: string;
}

// Admin participant view
export interface Participant {
  id: string;
  passId: string;
  cashToken: string;
  name: string;
  contact: string;
  college: string;
  passCategory: PassCategory;
  paymentStatus: PaymentStatus;
  attendance: AttendanceStatus;
  checkedInAt?: string | null;
  checkedOutAt?: string | null;
  createdAt: string;
}

// Attendance log entry (from attendance_logs table)
export interface AttendanceLog {
  id: string;
  registration_id: string;
  pass_id: string;
  participant_name: string;
  action: 'CHECK_IN' | 'CHECK_OUT' | 'PAYMENT_VERIFIED';
  performed_at: string;
  notes?: string | null;
}

// Attendance session (one per day/session created by admin)
export interface AttendanceSession {
  id: string;
  session_date: string; // ISO date string YYYY-MM-DD
  session_name: string;
  notes?: string | null;
  created_by?: string;
  created_at: string;
}

// Per-participant attendance record
export interface ParticipantAttendance {
  id: string;
  session_id: string;
  registration_id: string;
  pass_id: string;
  participant_name: string;
  status: 'PRESENT' | 'ABSENT' | 'LATE';
  notes?: string | null;
  marked_at: string;
}

// Navigation links
export interface NavLink {
  label: string;
  href: string;
  id: string;
}

// FAQ item
export interface FAQItem {
  question: string;
  answer: string;
}

// Timeline / schedule event
export interface TimelineEvent {
  time: string;
  title: string;
  description: string;
  icon: string;
}

// Stats
export interface StatItem {
  label: string;
  value: string | number;
  suffix?: string;
}

// Gallery item
export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: 'all' | 'garba-2025' | 'best-dressed' | 'dj-night' | 'aarti';
  year: string;
  caption: string;
}

// Pass tier / pricing
export interface PassTier {
  id: PassCategory;
  name: string;
  price: number;
  priceLabel: string;
  description: string;
  features: string[];
  badge?: string;
  color: 'saffron' | 'rani' | 'teal';
  maxGroup?: number;
}
