import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuthStore } from '@/stores/authStore';

export function useFavourites() {
  const [ids, setIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);
  const session = useAuthStore((s) => s.session);

  useEffect(() => {
    if (!session?.user?.id) {
      setIds(new Set());
      setLoading(false);
      return;
    }
    fetchFavourites();
  }, [session?.user?.id]);

  async function fetchFavourites() {
    if (!session?.user?.id) return;
    const { data } = await supabase
      .from('favourites')
      .select('business_id')
      .eq('user_id', session.user.id);
    setIds(new Set((data ?? []).map((f: any) => f.business_id)));
    setLoading(false);
  }

  async function toggle(businessId: string) {
    if (!session?.user?.id) return;
    const isFav = ids.has(businessId);

    if (isFav) {
      await supabase
        .from('favourites')
        .delete()
        .eq('user_id', session.user.id)
        .eq('business_id', businessId);
      setIds((prev) => {
        const next = new Set(prev);
        next.delete(businessId);
        return next;
      });
    } else {
      await supabase
        .from('favourites')
        .insert({ user_id: session.user.id, business_id: businessId });
      setIds((prev) => new Set(prev).add(businessId));
    }
  }

  function isFavourite(businessId: string) {
    return ids.has(businessId);
  }

  return { ids, loading, toggle, isFavourite, refetch: fetchFavourites };
}
