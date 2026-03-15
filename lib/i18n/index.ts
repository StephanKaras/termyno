import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';

import de from './de.json';
import en from './en.json';
import tr from './tr.json';
import ar from './ar.json';

const resources = { de: { translation: de }, en: { translation: en }, tr: { translation: tr }, ar: { translation: ar } };

const deviceLocale = Localization.getLocales()[0]?.languageCode ?? 'de';
const supportedLngs = ['de', 'en', 'tr', 'ar'];
const fallbackLng = 'de';

i18n.use(initReactI18next).init({
  resources,
  lng: supportedLngs.includes(deviceLocale) ? deviceLocale : fallbackLng,
  fallbackLng,
  supportedLngs,
  interpolation: { escapeValue: false },
  react: { useSuspense: false },
});

export default i18n;
