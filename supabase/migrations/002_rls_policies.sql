-- =============================================
-- 002_rls_policies.sql — Row Level Security
-- =============================================

-- Enable RLS on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.consent_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.merchant_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.businesses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.staff ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.service_options ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.booking_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.favourites ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.legal_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.data_export_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.data_deletion_requests ENABLE ROW LEVEL SECURITY;

-- =============================================
-- PROFILES
-- =============================================
CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- =============================================
-- CONSENT LOGS
-- =============================================
CREATE POLICY "Users can view own consent logs"
  ON public.consent_logs FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own consent logs"
  ON public.consent_logs FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- =============================================
-- MERCHANT CATEGORIES (public read)
-- =============================================
CREATE POLICY "Anyone can read active categories"
  ON public.merchant_categories FOR SELECT
  USING (is_active = true);

-- =============================================
-- BUSINESSES
-- =============================================
CREATE POLICY "Anyone can read active businesses"
  ON public.businesses FOR SELECT
  USING (is_active = true);

CREATE POLICY "Owners can update own business"
  ON public.businesses FOR UPDATE
  USING (auth.uid() = owner_id)
  WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "Authenticated users can create a business"
  ON public.businesses FOR INSERT
  WITH CHECK (auth.uid() = owner_id);

-- =============================================
-- STAFF
-- =============================================
CREATE POLICY "Anyone can read staff of active business"
  ON public.staff FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.businesses b
      WHERE b.id = business_id AND b.is_active = true
    )
  );

CREATE POLICY "Business owner can manage staff"
  ON public.staff FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.businesses b
      WHERE b.id = business_id AND b.owner_id = auth.uid()
    )
  );

-- =============================================
-- SERVICES
-- =============================================
CREATE POLICY "Anyone can read active services"
  ON public.services FOR SELECT
  USING (is_active = true);

CREATE POLICY "Business owner can manage services"
  ON public.services FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.businesses b
      WHERE b.id = business_id AND b.owner_id = auth.uid()
    )
  );

-- =============================================
-- SERVICE OPTIONS
-- =============================================
CREATE POLICY "Anyone can read active service options"
  ON public.service_options FOR SELECT
  USING (is_active = true);

CREATE POLICY "Business owner can manage service options"
  ON public.service_options FOR ALL
  USING (
    EXISTS (
      SELECT 1 FROM public.services s
      JOIN public.businesses b ON b.id = s.business_id
      WHERE s.id = service_id AND b.owner_id = auth.uid()
    )
  );

-- =============================================
-- BOOKINGS
-- =============================================
CREATE POLICY "Customers can view own bookings"
  ON public.bookings FOR SELECT
  USING (auth.uid() = customer_id);

CREATE POLICY "Business owners can view their bookings"
  ON public.bookings FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.businesses b
      WHERE b.id = business_id AND b.owner_id = auth.uid()
    )
  );

CREATE POLICY "Customers can create bookings"
  ON public.bookings FOR INSERT
  WITH CHECK (auth.uid() = customer_id);

CREATE POLICY "Customers can update own bookings"
  ON public.bookings FOR UPDATE
  USING (auth.uid() = customer_id)
  WITH CHECK (auth.uid() = customer_id);

CREATE POLICY "Business owners can update their bookings"
  ON public.bookings FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.businesses b
      WHERE b.id = business_id AND b.owner_id = auth.uid()
    )
  );

-- =============================================
-- BOOKING SERVICES
-- =============================================
CREATE POLICY "Users can read booking services for their bookings"
  ON public.booking_services FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.bookings bk
      WHERE bk.id = booking_id AND (bk.customer_id = auth.uid() OR EXISTS (
        SELECT 1 FROM public.businesses b WHERE b.id = bk.business_id AND b.owner_id = auth.uid()
      ))
    )
  );

CREATE POLICY "Customers can insert booking services"
  ON public.booking_services FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.bookings bk
      WHERE bk.id = booking_id AND bk.customer_id = auth.uid()
    )
  );

-- =============================================
-- REVIEWS
-- =============================================
CREATE POLICY "Anyone can read reviews"
  ON public.reviews FOR SELECT
  USING (true);

CREATE POLICY "Customers can create reviews"
  ON public.reviews FOR INSERT
  WITH CHECK (auth.uid() = customer_id);

CREATE POLICY "Business owners can reply to reviews"
  ON public.reviews FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.businesses b
      WHERE b.id = business_id AND b.owner_id = auth.uid()
    )
  );

-- =============================================
-- FAVOURITES
-- =============================================
CREATE POLICY "Users can view own favourites"
  ON public.favourites FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can add favourites"
  ON public.favourites FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can remove own favourites"
  ON public.favourites FOR DELETE
  USING (auth.uid() = user_id);

-- =============================================
-- LEGAL DOCUMENTS (public read)
-- =============================================
CREATE POLICY "Anyone can read current legal documents"
  ON public.legal_documents FOR SELECT
  USING (is_current = true);

-- =============================================
-- DATA EXPORT / DELETION REQUESTS
-- =============================================
CREATE POLICY "Users can view own export requests"
  ON public.data_export_requests FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create export requests"
  ON public.data_export_requests FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own deletion requests"
  ON public.data_deletion_requests FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create deletion requests"
  ON public.data_deletion_requests FOR INSERT
  WITH CHECK (auth.uid() = user_id);
