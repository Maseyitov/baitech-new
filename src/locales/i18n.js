'use client'
import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';

import translationEN from './en/en.json';
import translationRU from './ru/ru.json';
import translationKG from './kg/kg.json';

const resources = {
  en: { translation: translationEN },
  ru: { translation: translationRU },
  ky: { translation: translationKG },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'ru',
    supportedLngs: ['ru', 'en', 'ky'],
    debug: false,
    interpolation: {
      escapeValue: false,
    },
    detection: {
      // Только выбор пользователя (localStorage). Язык браузера не учитываем:
      // иначе Googlebot и сервер (en-US) получали английскую версию. По умолчанию — ru.
      order: ['localStorage'],
      lookupLocalStorage: 'language',
      caches: ['localStorage'],
    },
  });

export default i18n;
