import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { en, type Content } from '@/data/portfolio'
import { vi } from '@/data/portfolio.vi'

export type Lang = 'en' | 'vi'
export const languages: Lang[] = ['en', 'vi']

const contents: Record<Lang, Content> = { en, vi }
const STORAGE_KEY = 'lang'

interface LanguageState {
  lang: Lang
  setLang: (lang: Lang) => void
  content: Content
}

const LanguageContext = createContext<LanguageState | null>(null)

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'vi') return saved
  } catch {
    // storage blocked: fall through to the default
  }
  return 'en' // recruiters read English first
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)
  const content = contents[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = content.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', content.meta.description)
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      // ignore
    }
  }, [lang, content])

  const value = useMemo(() => ({ lang, setLang, content }), [lang, content])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider>')
  return ctx
}

/** The site copy in the current language. */
export function useContent() {
  return useLanguage().content
}
