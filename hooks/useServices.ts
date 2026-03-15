import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { Database } from '@/types/database';

type ServiceRow = Database['public']['Tables']['services']['Row'];

export function useServices(businessId: string | undefined) {
  const [data, setData] = useState<ServiceRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!businessId) return;
    supabase
      .from('services')
      .select('*')
      .eq('business_id', businessId)
      .eq('is_active', true)
      .order('display_order')
      .then(({ data: result }) => {
        setData((result ?? []) as ServiceRow[]);
        setLoading(false);
      });
  }, [businessId]);

  return { data, loading };
}
