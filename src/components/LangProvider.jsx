import { useEffect, useState } from 'react'
import { DEFAULT_LANG, LANGS, LangContext } from '@/lib/i18n'

const KEY = 'lang'

function savedLang() {
  try {
    const v = localStorage.getItem(KEY)
    return LANGS.includes(v) ? v : DEFAULT_LANG
  } catch {
    return DEFAULT_LANG
  }
}

/* Menyimpan pilihan bahasa (default Indonesia) dan mengingatnya di browser pengunjung */
export default function LangProvider({ children }) {
  const [lang, setLang] = useState(savedLang)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem(KEY, lang)
    } catch {
      // mode privat: pilihan tidak disimpan, tidak masalah
    }
  }, [lang])

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>
}
