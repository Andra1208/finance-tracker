import { createContext, useContext, useState } from 'react'
import { translations } from '../lib/translations'

const LangContext = createContext(null)

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => localStorage.getItem('lang') ?? 'ro')

  function switchLang(newLang) {
    setLang(newLang)
    localStorage.setItem('lang', newLang)
  }

  function t(key) {
    return translations[lang]?.[key] ?? translations.ro[key] ?? key
  }

  return (
    <LangContext.Provider value={{ lang, switchLang, t }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used within LangProvider')
  return ctx
}
