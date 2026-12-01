import { createContext, useContext } from 'react'
import { terms } from '@/content/ui'

/* Dua bahasa: 'id' (default) dan 'en'.
   Teks dua bahasa ditulis sebagai { id: '...', en: '...' }.
   Teks biasa (string) dipakai untuk kedua bahasa, mis. nama orang atau nama alat. */

export const LANGS = ['id', 'en']
export const DEFAULT_LANG = 'id'

export const LangContext = createContext({ lang: DEFAULT_LANG, setLang: () => {} })

const isPair = (v) => v !== null && typeof v === 'object' && !Array.isArray(v) && ('id' in v || 'en' in v)

// Ambil teks sesuai bahasa
export const pick = (value, lang) => (isPair(value) ? (value[lang] ?? value.id ?? value.en) : value)

// Istilah baku (kategori, jenis, tingkat, dst.) diterjemahkan lewat kamus di content/ui.js
export const termIn = (value, lang) => (lang === 'id' && terms[value]) || value

export function useLang() {
  const { lang, setLang } = useContext(LangContext)
  return {
    lang,
    setLang,
    t: (value) => pick(value, lang),
    term: (value) => termIn(value, lang),
  }
}
