import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { Database } from '@/types/database';

type Review = Database['public']['Tables']['reviews']['Row'];

export function useReviews(businessId: string | undefined) {
  const [data, setData] = useState<(Review & { customer_name?: string })[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!businessId) return;
    supabase
      .from('reviews')
      .select('*, profiles(first_name, last_name)')
      .eq('business_id', businessId)
      .order('created_at', { ascending: false })
      .limit(20)
      .then(({ data: result }) => {
        const mapped = (result ?? []).map((r: any) => ({
          ...r,
          customer_name: [r.profiles?.first_name, r.profiles?.last_name].filter(Boolean).join(' '),
        }));
        setData(mapped);
        setLoading(false);
      });
  }, [businessId]);

  return { data, loading };
}
