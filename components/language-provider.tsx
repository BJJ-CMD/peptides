"use client"

import { usePathname } from "next/navigation"
import { getRegionalLanguage } from "@/lib/regional-language"
import { createContext, useContext, useEffect, useMemo, useState } from "react"
import { DEFAULT_LOCALE, LOCALE_COOKIE_NAME, type Locale, normalizeLocale } from "@/lib/locale"

type LanguageContextValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: DEFAULT_LOCALE,
  setLocale: () => {},
})

export function LanguageProvider({
  initialLocale,
  children,
}: {
  initialLocale: Locale
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const [preferredLocale, setLocaleState] = useState<Locale>(normalizeLocale(initialLocale))
  const normalizedInitialLocale = normalizeLocale(initialLocale)

  useEffect(() => {
    // Keep client state aligned with server-resolved locale after navigation.
    setLocaleState(normalizedInitialLocale)
  }, [normalizedInitialLocale])

  useEffect(() => {
    const saved = window.localStorage.getItem(LOCALE_COOKIE_NAME)
    if (saved === "en" || saved === "ru") setLocaleState(saved)
  }, [normalizedInitialLocale])

  const setLocale = (next: Locale) => {
    const normalized = normalizeLocale(next)
    setLocaleState(normalized)
    window.localStorage.setItem(LOCALE_COOKIE_NAME, normalized)
    document.cookie = `${LOCALE_COOKIE_NAME}=${normalized}; path=/; max-age=31536000; samesite=lax`
  }

  // A direct visit to a regional URL changes the UI language, not the saved preference.
  const locale = (pathname && getRegionalLanguage(pathname)) || preferredLocale
  const value = useMemo(() => ({ locale, setLocale }), [locale])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  return useContext(LanguageContext)
}
