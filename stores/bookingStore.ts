import { create } from 'zustand';

export interface SelectedService {
  serviceId: string;
  name: string;
  durationMinutes: number;
  priceCents: number;
}

interface BookingState {
  businessId: string | null;
  selectedServices: SelectedService[];
  staffId: string | null;
  date: string | null;
  time: string | null;
  isFirstVisit: boolean | null;
  notes: string;
  discountCode: string;

  setBusinessId: (id: string) => void;
  addService: (service: SelectedService) => void;
  removeService: (serviceId: string) => void;
  clearServices: () => void;
  setStaffId: (id: string | null) => void;
  setDate: (date: string) => void;
  setTime: (time: string) => void;
  setIsFirstVisit: (isFirst: boolean) => void;
  setNotes: (notes: string) => void;
  setDiscountCode: (code: string) => void;
  reset: () => void;

  getTotalPrice: () => number;
  getTotalDuration: () => number;
}

const initialState = {
  businessId: null as string | null,
  selectedServices: [] as SelectedService[],
  staffId: null as string | null,
  date: null as string | null,
  time: null as string | null,
  isFirstVisit: null as boolean | null,
  notes: '',
  discountCode: '',
};

export const useBookingStore = create<BookingState>((set, get) => ({
  ...initialState,

  setBusinessId: (id) => set({ businessId: id }),

  addService: (service) =>
    set((state) => ({
      selectedServices: [...state.selectedServices, service],
    })),

  removeService: (serviceId) =>
    set((state) => ({
      selectedServices: state.selectedServices.filter((s) => s.serviceId !== serviceId),
    })),

  clearServices: () => set({ selectedServices: [] }),

  setStaffId: (id) => set({ staffId: id }),

  setDate: (date) => set({ date }),

  setTime: (time) => set({ time }),

  setIsFirstVisit: (isFirst) => set({ isFirstVisit: isFirst }),

  setNotes: (notes) => set({ notes }),

  setDiscountCode: (code) => set({ discountCode: code }),

  reset: () => set(initialState),

  getTotalPrice: () =>
    get().selectedServices.reduce((sum, s) => sum + s.priceCents, 0),

  getTotalDuration: () =>
    get().selectedServices.reduce((sum, s) => sum + s.durationMinutes, 0),
}));
