'use client'
import { useEffect } from 'react'
import { I18nextProvider } from 'react-i18next'
import i18n, { LANGUAGE_STORAGE_KEY, SUPPORTED_LANGUAGES } from '@/locales/i18n'

// Первый рендер всегда на русском, как у сервера (без ошибок гидрации).
// Сохранённый язык пользователя включается сразу после загрузки страницы.
function restoreSavedLanguage() {
  let saved = null
  try {
    saved = localStorage.getItem(LANGUAGE_STORAGE_KEY)
  } catch {}
  if (saved && saved !== i18n.language && SUPPORTED_LANGUAGES.includes(saved)) {
    i18n.changeLanguage(saved)
  }
}

// Язык страницы для браузера: иначе он предлагает «перевести с русского»
function updateHtmlLang(language) {
  document.documentElement.lang = language
}

export default function I18nProvider({ children }) {
  useEffect(() => {
    i18n.on('languageChanged', updateHtmlLang)
    restoreSavedLanguage()
    return () => i18n.off('languageChanged', updateHtmlLang)
  }, [])

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>
}
