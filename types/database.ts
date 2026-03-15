export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          first_name: string | null;
          last_name: string | null;
          phone: string | null;
          avatar_url: string | null;
          role: string;
          preferred_language: string | null;
          push_consent: boolean;
          marketing_consent: boolean;
          gdpr_consent_version: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          first_name?: string | null;
          last_name?: string | null;
          phone?: string | null;
          avatar_url?: string | null;
          role?: string;
          preferred_language?: string | null;
          push_consent?: boolean;
          marketing_consent?: boolean;
          gdpr_consent_version?: string | null;
        };
        Update: {
          id?: string;
          email?: string;
          first_name?: string | null;
          last_name?: string | null;
          phone?: string | null;
          avatar_url?: string | null;
          role?: string;
          preferred_language?: string | null;
          push_consent?: boolean;
          marketing_consent?: boolean;
          gdpr_consent_version?: string | null;
        };
        Relationships: [];
      };
      consent_logs: {
        Row: {
          id: string;
          user_id: string;
          consent_type: string;
          granted: boolean;
          version: string;
          ip_address: string | null;
          user_agent: string | null;
          created_at: string;
        };
        Insert: {
          user_id: string;
          consent_type: string;
          granted: boolean;
          version: string;
          ip_address?: string | null;
          user_agent?: string | null;
        };
        Update: {
          user_id?: string;
          consent_type?: string;
          granted?: boolean;
          version?: string;
          ip_address?: string | null;
          user_agent?: string | null;
        };
        Relationships: [];
      };
      merchant_categories: {
        Row: {
          id: string;
          slug: string;
          name_i18n: Json;
          icon: string | null;
          description_i18n: Json;
          display_order: number;
          is_active: boolean;
          config: Json;
          created_at: string;
        };
        Insert: {
          slug: string;
          name_i18n: Json;
          icon?: string | null;
          description_i18n?: Json;
          display_order?: number;
          is_active?: boolean;
          config?: Json;
        };
        Update: {
          slug?: string;
          name_i18n?: Json;
          icon?: string | null;
          description_i18n?: Json;
          display_order?: number;
          is_active?: boolean;
          config?: Json;
        };
        Relationships: [];
      };
      businesses: {
        Row: {
          id: string;
          owner_id: string;
          category_id: string;
          name: string;
          slug: string | null;
          description: string | null;
          cover_image_url: string | null;
          gallery_urls: string[];
          phone: string | null;
          email: string | null;
          website: string | null;
          address_line1: string;
          address_line2: string | null;
          city: string;
          state: string | null;
          postal_code: string;
          country: string;
          latitude: number | null;
          longitude: number | null;
          opening_hours: Json;
          rating_average: number;
          rating_count: number;
          is_active: boolean;
          is_verified: boolean;
          stripe_customer_id: string | null;
          stripe_subscription_id: string | null;
          subscription_status: string;
          trial_ends_at: string | null;
          dpa_signed_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          owner_id: string;
          category_id: string;
          name: string;
          slug?: string | null;
          description?: string | null;
          cover_image_url?: string | null;
          gallery_urls?: string[];
          phone?: string | null;
          email?: string | null;
          website?: string | null;
          address_line1: string;
          address_line2?: string | null;
          city: string;
          state?: string | null;
          postal_code: string;
          country?: string;
          latitude?: number | null;
          longitude?: number | null;
          opening_hours?: Json;
          is_active?: boolean;
          is_verified?: boolean;
          stripe_customer_id?: string | null;
          stripe_subscription_id?: string | null;
          subscription_status?: string;
          trial_ends_at?: string | null;
          dpa_signed_at?: string | null;
        };
        Update: {
          owner_id?: string;
          category_id?: string;
          name?: string;
          slug?: string | null;
          description?: string | null;
          cover_image_url?: string | null;
          gallery_urls?: string[];
          phone?: string | null;
          email?: string | null;
          website?: string | null;
          address_line1?: string;
          address_line2?: string | null;
          city?: string;
          state?: string | null;
          postal_code?: string;
          country?: string;
          latitude?: number | null;
          longitude?: number | null;
          opening_hours?: Json;
          is_active?: boolean;
          is_verified?: boolean;
          stripe_customer_id?: string | null;
          stripe_subscription_id?: string | null;
          subscription_status?: string;
          trial_ends_at?: string | null;
          dpa_signed_at?: string | null;
        };
        Relationships: [];
      };
      staff: {
        Row: {
          id: string;
          business_id: string;
          user_id: string | null;
          name: string;
          role: string;
          avatar_url: string | null;
          is_active: boolean;
          created_at: string;
        };
        Insert: {
          business_id: string;
          user_id?: string | null;
          name: string;
          role?: string;
          avatar_url?: string | null;
          is_active?: boolean;
        };
        Update: {
          business_id?: string;
          user_id?: string | null;
          name?: string;
          role?: string;
          avatar_url?: string | null;
          is_active?: boolean;
        };
        Relationships: [];
      };
      services: {
        Row: {
          id: string;
          business_id: string;
          name: string;
          description: string | null;
          category_label: string | null;
          duration_minutes: number;
          price_cents: number;
          currency: string;
          is_active: boolean;
          display_order: number;
          created_at: string;
        };
        Insert: {
          business_id: string;
          name: string;
          description?: string | null;
          category_label?: string | null;
          duration_minutes: number;
          price_cents: number;
          currency?: string;
          is_active?: boolean;
          display_order?: number;
        };
        Update: {
          business_id?: string;
          name?: string;
          description?: string | null;
          category_label?: string | null;
          duration_minutes?: number;
          price_cents?: number;
          currency?: string;
          is_active?: boolean;
          display_order?: number;
        };
        Relationships: [];
      };
      service_options: {
        Row: {
          id: string;
          service_id: string;
          name: string;
          additional_duration_minutes: number;
          additional_price_cents: number;
          is_active: boolean;
        };
        Insert: {
          service_id: string;
          name: string;
          additional_duration_minutes?: number;
          additional_price_cents?: number;
          is_active?: boolean;
        };
        Update: {
          service_id?: string;
          name?: string;
          additional_duration_minutes?: number;
          additional_price_cents?: number;
          is_active?: boolean;
        };
        Relationships: [];
      };
      bookings: {
        Row: {
          id: string;
          business_id: string;
          customer_id: string;
          staff_id: string | null;
          start_time: string;
          end_time: string;
          total_price_cents: number;
          total_duration_minutes: number;
          status: string;
          notes: string | null;
          is_first_visit: boolean;
          cancelled_by: string | null;
          cancelled_at: string | null;
          cancellation_reason: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          business_id: string;
          customer_id: string;
          staff_id?: string | null;
          start_time: string;
          end_time: string;
          total_price_cents: number;
          total_duration_minutes: number;
          status?: string;
          notes?: string | null;
          is_first_visit?: boolean;
          cancelled_by?: string | null;
          cancelled_at?: string | null;
          cancellation_reason?: string | null;
        };
        Update: {
          business_id?: string;
          customer_id?: string;
          staff_id?: string | null;
          start_time?: string;
          end_time?: string;
          total_price_cents?: number;
          total_duration_minutes?: number;
          status?: string;
          notes?: string | null;
          is_first_visit?: boolean;
          cancelled_by?: string | null;
          cancelled_at?: string | null;
          cancellation_reason?: string | null;
        };
        Relationships: [];
      };
      booking_services: {
        Row: {
          id: string;
          booking_id: string;
          service_id: string;
          price_cents: number;
          duration_minutes: number;
        };
        Insert: {
          booking_id: string;
          service_id: string;
          price_cents: number;
          duration_minutes: number;
        };
        Update: {
          booking_id?: string;
          service_id?: string;
          price_cents?: number;
          duration_minutes?: number;
        };
        Relationships: [];
      };
      reviews: {
        Row: {
          id: string;
          business_id: string;
          customer_id: string;
          booking_id: string | null;
          rating: number;
          comment: string | null;
          reply: string | null;
          replied_at: string | null;
          created_at: string;
        };
        Insert: {
          business_id: string;
          customer_id: string;
          booking_id?: string | null;
          rating: number;
          comment?: string | null;
          reply?: string | null;
          replied_at?: string | null;
        };
        Update: {
          business_id?: string;
          customer_id?: string;
          booking_id?: string | null;
          rating?: number;
          comment?: string | null;
          reply?: string | null;
          replied_at?: string | null;
        };
        Relationships: [];
      };
      favourites: {
        Row: {
          id: string;
          user_id: string;
          business_id: string;
          created_at: string;
        };
        Insert: {
          user_id: string;
          business_id: string;
        };
        Update: {
          user_id?: string;
          business_id?: string;
        };
        Relationships: [];
      };
      legal_documents: {
        Row: {
          id: string;
          type: string;
          version: string;
          language: string;
          content: string;
          is_current: boolean;
          published_at: string | null;
          created_at: string;
        };
        Insert: {
          type: string;
          version: string;
          language: string;
          content: string;
          is_current?: boolean;
          published_at?: string | null;
        };
        Update: {
          type?: string;
          version?: string;
          language?: string;
          content?: string;
          is_current?: boolean;
          published_at?: string | null;
        };
        Relationships: [];
      };
      data_export_requests: {
        Row: {
          id: string;
          user_id: string;
          status: string;
          download_url: string | null;
          completed_at: string | null;
          created_at: string;
        };
        Insert: {
          user_id: string;
          status?: string;
          download_url?: string | null;
          completed_at?: string | null;
        };
        Update: {
          user_id?: string;
          status?: string;
          download_url?: string | null;
          completed_at?: string | null;
        };
        Relationships: [];
      };
      data_deletion_requests: {
        Row: {
          id: string;
          user_id: string;
          status: string;
          reason: string | null;
          completed_at: string | null;
          created_at: string;
        };
        Insert: {
          user_id: string;
          status?: string;
          reason?: string | null;
          completed_at?: string | null;
        };
        Update: {
          user_id?: string;
          status?: string;
          reason?: string | null;
          completed_at?: string | null;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
