import i18next from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from '@/locales/en.json'
import de from '@/locales/de.json'

void i18next.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    de: { translation: de },
  },
  lng: localStorage.getItem('app-language') ?? 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

export const setLanguage = (lng: 'en' | 'de') => {
  localStorage.setItem('app-language', lng)
  void i18next.changeLanguage(lng)
}

export default i18next
