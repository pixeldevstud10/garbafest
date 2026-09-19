import { useState } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { generatePassId, generateCashToken } from '../utils/ticketNumber';
import type { RegistrationFormData, TicketData } from '../types';

type RegistrationStatus = 'idle' | 'loading' | 'success' | 'duplicate' | 'error';

export function useRegistration() {
  const [status, setStatus] = useState<RegistrationStatus>('idle');
  const [ticket, setTicket] = useState<TicketData | null>(null);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const register = async (data: RegistrationFormData) => {
    setStatus('loading');
    setErrorMessage('');

    try {
      const passId = generatePassId();
      const cashToken = generateCashToken();

      // Demo mode — Supabase not configured
      if (!isSupabaseConfigured) {
        await new Promise((r) => setTimeout(r, 1200)); // Simulate network delay
        const ticketData: TicketData = {
          passId,
          cashToken,
          ticketNumber: passId, // legacy compat
          name: data.name.trim(),
          contact: data.contact.trim(),
          college: data.college.trim(),
          passCategory: data.passCategory,
          paymentStatus: 'PENDING_CASH',
          createdAt: new Date().toISOString(),
        };
        setTicket(ticketData);
        setStatus('success');
        return;
      }

      // Check for duplicate contact (friendly check)
      const { data: existing } = await supabase
        .from('registrations')
        .select('pass_id, name')
        .eq('contact', data.contact.trim())
        .single();

      if (existing) {
        setStatus('duplicate');
        return;
      }

      // Insert registration
      const { data: inserted, error } = await supabase
        .from('registrations')
        .insert({
          pass_id: passId,
          cash_token: cashToken,
          ticket_number: passId,
          name: data.name.trim(),
          contact: data.contact.trim(),
          college: data.college.trim(),
          pass_category: data.passCategory,
          payment_status: 'PENDING_CASH',
          attendance: 'NOT_ARRIVED',
        })
        .select()
        .single();

      if (error) {
        if (error.code === '23505') {
          setStatus('duplicate');
          return;
        }
        throw new Error(error.message);
      }

      if (inserted) {
        setTicket({
          passId: inserted.pass_id,
          cashToken: inserted.cash_token,
          ticketNumber: inserted.pass_id,
          name: inserted.name,
          contact: inserted.contact,
          college: inserted.college,
          passCategory: inserted.pass_category,
          paymentStatus: inserted.payment_status,
          createdAt: inserted.created_at,
        });
        setStatus('success');
      }
    } catch (err) {
      console.error('[GarbaVerse Registration] Error:', err);
      setErrorMessage(
        err instanceof Error ? err.message : 'Something went wrong. Please try again.'
      );
      setStatus('error');
    }
  };

  const reset = () => {
    setStatus('idle');
    setTicket(null);
    setErrorMessage('');
  };

  return { status, ticket, errorMessage, register, reset };
}
