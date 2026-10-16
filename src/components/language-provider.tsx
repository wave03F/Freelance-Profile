"use client"

import * as React from "react"
import type { I18n, Lang } from "@/lib/portfolio-data"

type LangContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  toggle: () => void
  /** pick the string for the current language out of an I18n pair */
  tr: (value: I18n) => string
}

const LangContext = React.createContext<LangContextValue | null>(null)

const STORAGE_KEY = "site-lang"

/**
 * Holds the active language for the whole page. Client Component so section
 * components can read it and re-render on toggle. Defaults to English per the
 * site owner's choice; the choice is remembered in localStorage.
 */
export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = React.useState<Lang>("en")

  // Restore a saved choice after mount (localStorage is client-only, so this
  // runs post-hydration to avoid a server/client mismatch).
  React.useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved === "en" || saved === "th") setLangState(saved)
  }, [])

  const setLang = React.useCallback((next: Lang) => {
    setLangState(next)
    window.localStorage.setItem(STORAGE_KEY, next)
    document.documentElement.lang = next
  }, [])

  const toggle = React.useCallback(() => {
    setLang(lang === "en" ? "th" : "en")
  }, [lang, setLang])

  const tr = React.useCallback((value: I18n) => value[lang], [lang])

  const api = React.useMemo(
    () => ({ lang, setLang, toggle, tr }),
    [lang, setLang, toggle, tr]
  )

  return <LangContext.Provider value={api}>{children}</LangContext.Provider>
}

export function useLang() {
  const ctx = React.useContext(LangContext)
  if (!ctx) throw new Error("useLang must be used within <LanguageProvider>")
  return ctx
}
