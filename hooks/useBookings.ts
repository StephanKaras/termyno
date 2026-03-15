import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuthStore } from '@/stores/authStore';
import type { Database } from '@/types/database';

type Booking = Database['public']['Tables']['bookings']['Row'];

export function useBookings(filter: 'upcoming' | 'past' = 'upcoming') {
  const [data, setData] = useState<(Booking & { business_name?: string })[]>([]);
  const [loading, setLoading] = useState(true);
  const session = useAuthStore((s) => s.session);

  useEffect(() => {
    if (!session?.user?.id) {
      setData([]);
      setLoading(false);
      return;
    }
    fetchBookings();
  }, [session?.user?.id, filter]);

  async function fetchBookings() {
    if (!session?.user?.id) return;
    setLoading(true);

    const now = new Date().toISOString();
    let q = supabase
      .from('bookings')
      .select('*, businesses(name)')
      .eq('customer_id', session.user.id);

    if (filter === 'upcoming') {
      q = q.gte('start_time', now).order('start_time', { ascending: true });
    } else {
      q = q.lt('start_time', now).order('start_time', { ascending: false });
    }

    const { data: result } = await q.limit(50);
    const mapped = (result ?? []).map((r: any) => ({
      ...r,
      business_name: r.businesses?.name ?? '',
    }));
    setData(mapped);
    setLoading(false);
  }

  return { data, loading, refetch: fetchBookings };
}
