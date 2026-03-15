import { create } from 'zustand';
import type { Database } from '@/types/database';

type Business = Database['public']['Tables']['businesses']['Row'];

interface MerchantState {
  currentBusiness: Business | null;
  setCurrentBusiness: (business: Business | null) => void;
  reset: () => void;
}

export const useMerchantStore = create<MerchantState>((set) => ({
  currentBusiness: null,
  setCurrentBusiness: (business) => set({ currentBusiness: business }),
  reset: () => set({ currentBusiness: null }),
}));
