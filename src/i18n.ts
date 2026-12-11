import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locales/en.json';
import uz from './locales/uz.json';

const STORAGE_KEY = 'lang';
const saved = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    uz: { translation: uz },
  },
  lng: saved === 'en' ? 'en' : 'uz',
  fallbackLng: 'uz',
  interpolation: {
    escapeValue: false, // React o'zi XSS'dan himoya qiladi
  },
});

// <html lang> va tanlangan tilni saqlash (SEO va ekran o'qiydigan dasturlar uchun)
const syncLang = (lng: string) => {
  document.documentElement.lang = lng;
  localStorage.setItem(STORAGE_KEY, lng);
};
syncLang(i18n.language);
i18n.on('languageChanged', syncLang);

export default i18n;
