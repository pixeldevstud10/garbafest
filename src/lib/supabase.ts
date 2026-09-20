import { createClient } from '@supabase/supabase-js';
import type { Registration, AttendanceLog, AttendanceSession, ParticipantAttendance } from '../types';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

const isConfigured = Boolean(
  supabaseUrl &&
  !supabaseUrl.includes('placeholder') &&
  supabaseAnonKey &&
  !supabaseAnonKey.includes('placeholder')
);

if (!isConfigured) {
  console.warn(
    '[GarbaFest] Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your .env.local file.\n' +
    'Registrations will not be saved until Supabase is connected.'
  );
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder'
);

export { isConfigured as isSupabaseConfigured };

// Database helper types
export type Database = {
  public: {
    Tables: {
      registrations: {
        Row: Registration;
        Insert: Omit<Registration, 'id' | 'created_at'>;
        Update: Partial<Omit<Registration, 'id'>>;
      };
      attendance_logs: {
        Row: AttendanceLog;
        Insert: Omit<AttendanceLog, 'id' | 'performed_at'>;
        Update: Partial<Omit<AttendanceLog, 'id'>>;
      };
      attendance_sessions: {
        Row: AttendanceSession;
        Insert: Omit<AttendanceSession, 'id' | 'created_at'>;
        Update: Partial<Omit<AttendanceSession, 'id'>>;
      };
      participant_attendance: {
        Row: ParticipantAttendance;
        Insert: Omit<ParticipantAttendance, 'id' | 'marked_at'>;
        Update: Partial<Omit<ParticipantAttendance, 'id'>>;
      };
    };
  };
};
