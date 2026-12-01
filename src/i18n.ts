import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import LocizeBackend from 'i18next-locize-backend'
import { locizePlugin } from 'locize'

const isDev = import.meta.env.DEV

const locizeOptions = {
  projectId: import.meta.env.VITE_LOCIZE_PROJECTID,
  // dev-only: set it in .env.development.local (gitignored), never where you build for production
  apiKey: isDev ? import.meta.env.VITE_LOCIZE_APIKEY : undefined,
  version: import.meta.env.VITE_LOCIZE_VERSION
}

i18n
  // InContext editor of Locize (opens with ?incontext=true)
  .use(locizePlugin)
  // i18next-locize-backend
  // loads translations from your project, saves new keys to it (saveMissing: true)
  // https://github.com/locize/i18next-locize-backend
  .use(LocizeBackend)
  // detect user language
  // learn more: https://github.com/i18next/i18next-browser-languageDetector
  .use(LanguageDetector)
  // Bind i18next to React
  .use(initReactI18next)
  // init i18next
  // for all options read: https://www.i18next.com/overview/configuration-options
  .init({
    debug: isDev, // Enable logging for development
    fallbackLng: 'en', // Default language
    interpolation: {
      escapeValue: false // React already escapes
    },
    backend: locizeOptions,
    saveMissing: isDev // you should not use saveMissing in production
  })

export default i18n
