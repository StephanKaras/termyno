-- =============================================
-- 003_seed_categories.sql — Default merchant categories
-- =============================================

INSERT INTO public.merchant_categories (slug, name_i18n, icon, display_order, config)
VALUES
  ('barbershop', '{"de":"Friseur & Barbershop","en":"Hair & Barbershop","tr":"Kuaför & Berber","ar":"حلاق وصالون"}', 'cut-outline', 1, '{"requires_license":false}'),
  ('nail_salon', '{"de":"Nagelstudio","en":"Nail Salon","tr":"Tırnak Salonu","ar":"صالون أظافر"}', 'color-palette-outline', 2, '{"requires_license":false}'),
  ('beauty_salon', '{"de":"Kosmetikstudio","en":"Beauty Salon","tr":"Güzellik Salonu","ar":"صالون تجميل"}', 'sparkles-outline', 3, '{}'),
  ('spa_wellness', '{"de":"Spa & Wellness","en":"Spa & Wellness","tr":"Spa & Wellness","ar":"سبا وعافية"}', 'water-outline', 4, '{}'),
  ('massage', '{"de":"Massage","en":"Massage","tr":"Masaj","ar":"مساج"}', 'body-outline', 5, '{}'),
  ('tattoo_piercing', '{"de":"Tattoo & Piercing","en":"Tattoo & Piercing","tr":"Dövme & Piercing","ar":"وشم وثقب"}', 'brush-outline', 6, '{}'),
  ('doctor_general', '{"de":"Allgemeinmedizin","en":"General Practitioner","tr":"Aile Hekimi","ar":"طبيب عام"}', 'medkit-outline', 7, '{"requires_license":true}'),
  ('doctor_dentist', '{"de":"Zahnarzt","en":"Dentist","tr":"Diş Hekimi","ar":"طبيب أسنان"}', 'happy-outline', 8, '{"requires_license":true}'),
  ('doctor_dermatology', '{"de":"Dermatologie","en":"Dermatology","tr":"Dermatoloji","ar":"طب جلدية"}', 'medical-outline', 9, '{"requires_license":true}'),
  ('physiotherapy', '{"de":"Physiotherapie","en":"Physiotherapy","tr":"Fizik Tedavi","ar":"علاج طبيعي"}', 'fitness-outline', 10, '{"requires_license":true}'),
  ('lawyer', '{"de":"Rechtsanwalt","en":"Lawyer","tr":"Avukat","ar":"محامي"}', 'briefcase-outline', 11, '{"requires_license":true}'),
  ('tax_advisor', '{"de":"Steuerberater","en":"Tax Advisor","tr":"Mali Müşavir","ar":"مستشار ضريبي"}', 'calculator-outline', 12, '{"requires_license":true}'),
  ('driving_school', '{"de":"Fahrschule","en":"Driving School","tr":"Sürücü Kursu","ar":"مدرسة قيادة"}', 'car-outline', 13, '{"requires_license":true}'),
  ('personal_trainer', '{"de":"Personal Trainer","en":"Personal Trainer","tr":"Kişisel Antrenör","ar":"مدرب شخصي"}', 'barbell-outline', 14, '{}'),
  ('photography', '{"de":"Fotografie","en":"Photography","tr":"Fotoğrafçılık","ar":"تصوير"}', 'camera-outline', 15, '{}'),
  ('other', '{"de":"Sonstiges","en":"Other","tr":"Diğer","ar":"أخرى"}', 'ellipsis-horizontal-outline', 99, '{}')
ON CONFLICT (slug) DO NOTHING;
