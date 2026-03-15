import { create } from 'zustand';
import { supabase } from '@/lib/supabase';
import type { Database } from '@/types/database';

type Profile = Database['public']['Tables']['profiles']['Row'];

// Pending profile data to apply after email confirmation
let pendingProfileUpdate: {
  phone?: string | null;
  marketingConsent: boolean;
  acceptedTermsVersion: string;
} | null = null;

interface AuthState {
  session: Awaited<ReturnType<typeof supabase.auth.getSession>>['data']['session'];
  profile: Profile | null;
  isLoading: boolean;
  isInitialized: boolean;
  needsEmailConfirmation: boolean;
  initialize: () => Promise<void>;
  signUp: (params: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone?: string;
    phoneCountryCode?: string;
    acceptedTermsVersion: string;
    marketingConsent: boolean;
  }) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  updateProfile: (updates: Partial<Profile>) => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  session: null,
  profile: null,
  isLoading: true,
  isInitialized: false,
  needsEmailConfirmation: false,

  initialize: async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      set({ session });

      if (session?.user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', session.user.id)
          .single();
        set({ profile: profile as Profile | null });
      }

      // Listen for auth state changes
      supabase.auth.onAuthStateChange(async (_event, session) => {
        set({ session });
        if (session?.user) {
          // Apply any pending profile data from signup
          if (pendingProfileUpdate) {
            const pending = pendingProfileUpdate;
            pendingProfileUpdate = null;
            await supabase
              .from('profiles')
              .update({
                phone: pending.phone ?? null,
                marketing_consent: pending.marketingConsent,
                gdpr_consent_version: pending.acceptedTermsVersion,
              })
              .eq('id', session.user.id);

            // Log consents now that we have a session
            const consents = [
              { user_id: session.user.id, consent_type: 'terms', granted: true, version: pending.acceptedTermsVersion },
              { user_id: session.user.id, consent_type: 'privacy_policy', granted: true, version: pending.acceptedTermsVersion },
              { user_id: session.user.id, consent_type: 'data_processing', granted: true, version: pending.acceptedTermsVersion },
            ];
            if (pending.marketingConsent) {
              consents.push({ user_id: session.user.id, consent_type: 'marketing', granted: true, version: pending.acceptedTermsVersion });
            }
            await supabase.from('consent_logs').insert(consents);
          }

          const { data: profile } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', session.user.id)
            .single();
          set({ profile: profile as Profile | null, needsEmailConfirmation: false });
        } else {
          set({ profile: null });
        }
      });
    } finally {
      set({ isLoading: false, isInitialized: true });
    }
  },

  signUp: async (params) => {
    set({ isLoading: true });
    try {
      // Pass first/last name as metadata so the handle_new_user trigger
      // creates the profile with these values automatically
      const { data, error } = await supabase.auth.signUp({
        email: params.email,
        password: params.password,
        options: {
          data: {
            first_name: params.firstName,
            last_name: params.lastName,
          },
        },
      });
      if (error) throw error;
      if (!data.user) throw new Error('Signup failed');

      // Check if email confirmation is required
      // When confirmation is required, data.session will be null
      if (!data.session) {
        // Store pending updates to apply after email confirmation
        pendingProfileUpdate = {
          phone: params.phone ?? null,
          marketingConsent: params.marketingConsent,
          acceptedTermsVersion: params.acceptedTermsVersion,
        };
        set({ needsEmailConfirmation: true });
        return;
      }

      // If we got a session immediately (email confirmation disabled),
      // update the profile with extra fields and log consents now
      await supabase
        .from('profiles')
        .update({
          phone: params.phone ?? null,
          marketing_consent: params.marketingConsent,
          gdpr_consent_version: params.acceptedTermsVersion,
        })
        .eq('id', data.user.id);

      const consents = [
        { user_id: data.user.id, consent_type: 'terms', granted: true, version: params.acceptedTermsVersion },
        { user_id: data.user.id, consent_type: 'privacy_policy', granted: true, version: params.acceptedTermsVersion },
        { user_id: data.user.id, consent_type: 'data_processing', granted: true, version: params.acceptedTermsVersion },
      ];
      if (params.marketingConsent) {
        consents.push({ user_id: data.user.id, consent_type: 'marketing', granted: true, version: params.acceptedTermsVersion });
      }
      await supabase.from('consent_logs').insert(consents);

      // Fetch profile
      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', data.user.id)
        .single();
      set({ profile: profile as Profile | null });
    } finally {
      set({ isLoading: false });
    }
  },

  signIn: async (email, password) => {
    set({ isLoading: true });
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  signOut: async () => {
    await supabase.auth.signOut();
    set({ session: null, profile: null });
  },

  refreshProfile: async () => {
    const session = get().session;
    if (!session?.user) return;
    const { data: profile } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', session.user.id)
      .single();
    set({ profile: profile as Profile | null });
  },

  updateProfile: async (updates) => {
    const session = get().session;
    if (!session?.user) return;
    const { error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', session.user.id);
    if (error) throw error;
    await get().refreshProfile();
  },
}));
