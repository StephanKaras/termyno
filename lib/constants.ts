export const Colors = {
  primary: '#4F46E5',       // Electric Indigo — CTAs, logo, active states
  primaryLight: '#818CF8',  // Lighter indigo for hover/pressed states
  primaryDark: '#3730A3',   // Darker indigo for emphasis
  background: '#F8FAFC',    // Clean Slate White — 60% of UI
  surface: '#FFFFFF',       // Cards, inputs, modals
  text: '#0F172A',          // Charcoal Black — headings, body text
  textSecondary: '#64748B', // Muted text, descriptions
  textTertiary: '#94A3B8',  // Placeholder text, disabled
  success: '#10B981',       // Booking confirmed, active calls
  successLight: '#D1FAE5',  // Success background tint
  error: '#EF4444',         // Errors, destructive actions
  errorLight: '#FEE2E2',   // Error background tint
  warning: '#F59E0B',       // Pending states
  warningLight: '#FEF3C7',  // Warning background tint
  border: '#E2E8F0',        // Input borders, dividers
  borderFocus: '#4F46E5',   // Focused input border
  skeleton: '#E2E8F0',      // Skeleton loading shimmer
  overlay: 'rgba(15, 23, 42, 0.5)', // Modal/bottom sheet overlay
  white: '#FFFFFF',
  black: '#000000',
} as const;

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
} as const;

export const Radius = {
  sm: 6,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 20,
  full: 9999,
} as const;

export const FontSize = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
} as const;

export const FontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};

export const Shadow = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
} as const;

export const LEGAL_DOCS_VERSION = '2026-03-15';

export const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL!;
export const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;
