'use client'
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import translationRU from './ru/ru.json';

export const SUPPORTED_LANGUAGES = ['ru', 'en', 'ky'];
export const LANGUAGE_STORAGE_KEY = 'language';

// Русский вшит в сборку: на нём рендерит сервер и его видит Google.
// Английский и кыргызский подгружаются отдельными файлами только при выборе языка.
const lazyTranslations = {
  type: 'backend',
  init() {},
  read(language, namespace, callback) {
    const load = {
      en: () => import('./en/en.json'),
      ky: () => import('./kg/kg.json'),
    }[language];
    if (!load) return callback(null, {});
    load()
      .then((module) => callback(null, module.default))
      .catch((error) => callback(error, null));
  },
};

i18n
  .use(lazyTranslations)
  .use(initReactI18next)
  .init({
    resources: { ru: { translation: translationRU } },
    partialBundledLanguages: true,
    lng: 'ru',
    fallbackLng: 'ru',
    supportedLngs: SUPPORTED_LANGUAGES,
    debug: false,
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
