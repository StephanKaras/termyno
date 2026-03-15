import { create } from 'zustand';

interface SearchState {
  query: string;
  categoryFilter: string | null;
  latitude: number | null;
  longitude: number | null;
  city: string;
  setQuery: (query: string) => void;
  setCategoryFilter: (categoryId: string | null) => void;
  setLocation: (lat: number, lng: number) => void;
  setCity: (city: string) => void;
  reset: () => void;
}

export const useSearchStore = create<SearchState>((set) => ({
  query: '',
  categoryFilter: null,
  latitude: null,
  longitude: null,
  city: '',

  setQuery: (query) => set({ query }),
  setCategoryFilter: (categoryId) => set({ categoryFilter: categoryId }),
  setLocation: (lat, lng) => set({ latitude: lat, longitude: lng }),
  setCity: (city) => set({ city }),
  reset: () => set({ query: '', categoryFilter: null, latitude: null, longitude: null, city: '' }),
}));
