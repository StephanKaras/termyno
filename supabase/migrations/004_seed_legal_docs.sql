-- =============================================
-- 004_seed_legal_docs.sql — Seed legal documents (GDPR)
-- Privacy Policy, Terms of Service, Impressum (de + en)
-- =============================================

-- Privacy Policy (German)
INSERT INTO public.legal_documents (type, version, language, content, is_current, published_at)
VALUES (
  'privacy_policy',
  '2026-03-15',
  'de',
  '# Datenschutzerklärung

**Termyno** (nachfolgend „wir", „uns") nimmt den Schutz Ihrer personenbezogenen Daten sehr ernst. Diese Datenschutzerklärung informiert Sie über die Verarbeitung Ihrer Daten gem. Art. 13 und 14 DSGVO.

## 1. Verantwortlicher
Termyno GmbH (i.G.)
E-Mail: privacy@termyno.de

## 2. Erhobene Daten
- **Kontodaten**: Name, E-Mail, Telefonnummer
- **Buchungsdaten**: Termine, gewählte Dienstleistungen, Notizen
- **Nutzungsdaten**: Geräteinformationen, App-Version
- **Standortdaten** (nur mit Einwilligung): zur Suche nahegelegener Anbieter

## 3. Rechtsgrundlagen
- **Vertragserfüllung** (Art. 6 Abs. 1 lit. b DSGVO): Buchungen, Kontoverwaltung
- **Einwilligung** (Art. 6 Abs. 1 lit. a DSGVO): Marketing, Standort, Push-Benachrichtigungen
- **Berechtigtes Interesse** (Art. 6 Abs. 1 lit. f DSGVO): Betrugsprävention, App-Verbesserung

## 4. Empfänger / Dritte
- **Supabase Inc.** (Datenbank & Authentifizierung) — EU-Hosting
- **Stripe Inc.** (Zahlungsabwicklung) — PCI DSS-konform
- **Expo / React Native** (Push-Benachrichtigungen)

## 5. Speicherdauer
Personenbezogene Daten werden gelöscht, sobald der Zweck entfällt. Buchungsdaten werden für steuerliche Aufbewahrungsfristen (10 Jahre) anonymisiert aufbewahrt.

## 6. Ihre Rechte (Art. 15–22 DSGVO)
- Auskunft, Berichtigung, Löschung
- Einschränkung der Verarbeitung
- Datenübertragbarkeit
- Widerspruch
- Widerruf von Einwilligungen

Kontaktieren Sie uns: privacy@termyno.de

## 7. Beschwerderecht
Sie können sich bei der zuständigen Aufsichtsbehörde beschweren.

Stand: 15.03.2026',
  true,
  '2026-03-15'
)
ON CONFLICT (type, version, language) DO NOTHING;

-- Privacy Policy (English)
INSERT INTO public.legal_documents (type, version, language, content, is_current, published_at)
VALUES (
  'privacy_policy',
  '2026-03-15',
  'en',
  '# Privacy Policy

**Termyno** ("we", "us") takes the protection of your personal data very seriously. This privacy policy informs you about data processing in accordance with Art. 13 and 14 GDPR.

## 1. Data Controller
Termyno GmbH (i.G.)
Email: privacy@termyno.de

## 2. Data Collected
- **Account data**: Name, email, phone number
- **Booking data**: Appointments, selected services, notes
- **Usage data**: Device information, app version
- **Location data** (only with consent): to find nearby providers

## 3. Legal Basis
- **Contract performance** (Art. 6(1)(b) GDPR): Bookings, account management
- **Consent** (Art. 6(1)(a) GDPR): Marketing, location, push notifications
- **Legitimate interest** (Art. 6(1)(f) GDPR): Fraud prevention, app improvement

## 4. Recipients / Third Parties
- **Supabase Inc.** (Database & Authentication) — EU hosting
- **Stripe Inc.** (Payment processing) — PCI DSS compliant
- **Expo / React Native** (Push notifications)

## 5. Storage Duration
Personal data is deleted when the purpose ceases. Booking data is anonymized and retained for tax retention periods (10 years).

## 6. Your Rights (Art. 15–22 GDPR)
- Access, rectification, erasure
- Restriction of processing
- Data portability
- Right to object
- Withdrawal of consent

Contact us: privacy@termyno.de

## 7. Right to Complain
You may lodge a complaint with the competent supervisory authority.

Effective: March 15, 2026',
  true,
  '2026-03-15'
)
ON CONFLICT (type, version, language) DO NOTHING;

-- Terms of Service (German)
INSERT INTO public.legal_documents (type, version, language, content, is_current, published_at)
VALUES (
  'terms_of_service',
  '2026-03-15',
  'de',
  '# Nutzungsbedingungen

## 1. Geltungsbereich
Diese Nutzungsbedingungen gelten für die Nutzung der Termyno-App und -Dienste.

## 2. Registrierung
Für die Nutzung bestimmter Funktionen ist eine Registrierung erforderlich. Sie sind verantwortlich für die Richtigkeit Ihrer Angaben.

## 3. Buchungen
Buchungen über Termyno stellen einen Vertrag zwischen Ihnen und dem jeweiligen Dienstleister dar. Termyno ist Vermittler, nicht Vertragspartei.

## 4. Stornierung
Stornierungsbedingungen werden vom jeweiligen Dienstleister festgelegt und vor der Buchung angezeigt.

## 5. Bewertungen
Bewertungen müssen wahrheitsgemäß und sachlich sein. Wir behalten uns vor, unangemessene Bewertungen zu entfernen.

## 6. Haftung
Termyno haftet nicht für die Qualität der über die Plattform gebuchten Dienstleistungen.

## 7. Änderungen
Wir behalten uns vor, diese Bedingungen zu ändern. Über wesentliche Änderungen werden Sie informiert.

Stand: 15.03.2026',
  true,
  '2026-03-15'
)
ON CONFLICT (type, version, language) DO NOTHING;

-- Terms of Service (English)
INSERT INTO public.legal_documents (type, version, language, content, is_current, published_at)
VALUES (
  'terms_of_service',
  '2026-03-15',
  'en',
  '# Terms of Service

## 1. Scope
These terms of service apply to the use of the Termyno app and services.

## 2. Registration
Registration is required for certain features. You are responsible for the accuracy of your information.

## 3. Bookings
Bookings through Termyno constitute a contract between you and the respective service provider. Termyno acts as an intermediary, not a contracting party.

## 4. Cancellation
Cancellation policies are set by the respective service provider and displayed before booking.

## 5. Reviews
Reviews must be truthful and objective. We reserve the right to remove inappropriate reviews.

## 6. Liability
Termyno is not liable for the quality of services booked through the platform.

## 7. Changes
We reserve the right to modify these terms. You will be notified of material changes.

Effective: March 15, 2026',
  true,
  '2026-03-15'
)
ON CONFLICT (type, version, language) DO NOTHING;

-- Impressum (German — required by TMG §5)
INSERT INTO public.legal_documents (type, version, language, content, is_current, published_at)
VALUES (
  'impressum',
  '2026-03-15',
  'de',
  '# Impressum

**Angaben gemäß § 5 TMG:**

Termyno GmbH (i.G.)
Musterstraße 1
80331 München
Deutschland

**Kontakt:**
E-Mail: info@termyno.de

**Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV:**
Stephan Karas
Musterstraße 1
80331 München

**Haftungsausschluss:**
Trotz sorgfältiger inhaltlicher Kontrolle übernehmen wir keine Haftung für die Inhalte externer Links.

Stand: 15.03.2026',
  true,
  '2026-03-15'
)
ON CONFLICT (type, version, language) DO NOTHING;

-- Impressum (English)
INSERT INTO public.legal_documents (type, version, language, content, is_current, published_at)
VALUES (
  'impressum',
  '2026-03-15',
  'en',
  '# Legal Notice (Impressum)

**Information according to § 5 TMG:**

Termyno GmbH (i.G.)
Musterstraße 1
80331 Munich
Germany

**Contact:**
Email: info@termyno.de

**Responsible for content according to § 55 Abs. 2 RStV:**
Stephan Karas
Musterstraße 1
80331 Munich

**Disclaimer:**
Despite careful content control, we assume no liability for the content of external links.

Effective: March 15, 2026',
  true,
  '2026-03-15'
)
ON CONFLICT (type, version, language) DO NOTHING;

-- DPA (Data Processing Agreement — for merchants)
INSERT INTO public.legal_documents (type, version, language, content, is_current, published_at)
VALUES (
  'dpa',
  '2026-03-15',
  'de',
  '# Auftragsverarbeitungsvertrag (AVV)

Gemäß Art. 28 DSGVO zwischen dem Auftraggeber (Dienstleister/Merchant) und Termyno GmbH (i.G.) als Auftragsverarbeiter.

## 1. Gegenstand
Termyno verarbeitet personenbezogene Daten der Kunden des Dienstleisters im Rahmen der Terminverwaltung.

## 2. Art der Daten
- Kundennamen, Kontaktdaten
- Buchungsdaten, Terminhistorie
- Bewertungen

## 3. Technische und organisatorische Maßnahmen
- Verschlüsselung in Transit und at Rest
- Zugangsbeschränkung nach Prinzip der geringsten Privilegien
- Regelmäßige Sicherheitsaudits

Stand: 15.03.2026',
  true,
  '2026-03-15'
)
ON CONFLICT (type, version, language) DO NOTHING;

INSERT INTO public.legal_documents (type, version, language, content, is_current, published_at)
VALUES (
  'dpa',
  '2026-03-15',
  'en',
  '# Data Processing Agreement (DPA)

According to Art. 28 GDPR between the Controller (Service Provider/Merchant) and Termyno GmbH (i.G.) as Processor.

## 1. Subject Matter
Termyno processes personal data of the service provider''s customers for appointment management.

## 2. Types of Data
- Customer names, contact details
- Booking data, appointment history
- Reviews

## 3. Technical and Organizational Measures
- Encryption in transit and at rest
- Access restriction based on least privilege principle
- Regular security audits

Effective: March 15, 2026',
  true,
  '2026-03-15'
)
ON CONFLICT (type, version, language) DO NOTHING;
