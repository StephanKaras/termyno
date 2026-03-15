import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { Database } from '@/types/database';

type Business = Database['public']['Tables']['businesses']['Row'];

export function useBusinesses(options?: {
  categoryId?: string | null;
  query?: string;
  limit?: number;
}) {
  const [data, setData] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchBusinesses();
  }, [options?.categoryId, options?.query]);

  async function fetchBusinesses() {
    setLoading(true);
    setError(null);

    let q = supabase
      .from('businesses')
      .select('*')
      .eq('is_active', true)
      .order('rating_average', { ascending: false })
      .limit(options?.limit ?? 20);

    if (options?.categoryId) {
      q = q.eq('category_id', options.categoryId);
    }

    if (options?.query && options.query.trim()) {
      q = q.ilike('name', `%${options.query.trim()}%`);
    }

    const { data: result, error: err } = await q;
    if (err) {
      setError(err.message);
    } else {
      setData((result ?? []) as Business[]);
    }
    setLoading(false);
  }

  return { data, loading, error, refetch: fetchBusinesses };
}

export function useBusiness(id: string | undefined) {
  const [data, setData] = useState<Business | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    supabase
      .from('businesses')
      .select('*')
      .eq('id', id)
      .single()
      .then(({ data: result }) => {
        setData(result as Business | null);
        setLoading(false);
      });
  }, [id]);

  return { data, loading };
}
