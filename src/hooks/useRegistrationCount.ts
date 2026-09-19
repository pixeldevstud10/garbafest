import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';

export function useRegistrationCount() {
  const [count, setCount] = useState<number>(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const { count: c, error } = await supabase
          .from('registrations')
          .select('*', { count: 'exact', head: true });
        if (!error && c !== null) {
          setCount(c);
        }
      } catch {
        // Silently fail — show 0
      } finally {
        setLoading(false);
      }
    };

    fetchCount();

    // Real-time subscription for live count
    const subscription = supabase
      .channel('registrations_count')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'registrations' }, () => {
        setCount((prev) => prev + 1);
      })
      .subscribe();

    return () => {
      supabase.removeChannel(subscription);
    };
  }, []);

  return { count, loading };
}
