"use client"

import { usePathname } from "next/navigation"
import { useEffect, useRef } from "react"
import { LOCALE_COOKIE_NAME, normalizeLocale, type Locale } from "@/lib/locale"
import { getRegionalLanguage } from "@/lib/regional-language"

export function RegionalDocumentLanguage({ fallbackLocale }: { fallbackLocale: Locale }) {
  const pathname = usePathname()
  const hadRegionalLanguage = useRef(false)

  useEffect(() => {
    const regionalLanguage = pathname ? getRegionalLanguage(pathname) : undefined
    if (regionalLanguage) {
      document.documentElement.lang = regionalLanguage
      hadRegionalLanguage.current = true
    } else if (hadRegionalLanguage.current) {
      const localeCookie = document.cookie
        .split(";")
        .map((entry) => entry.trim())
        .find((entry) => entry.startsWith(`${LOCALE_COOKIE_NAME}=`))
        ?.slice(LOCALE_COOKIE_NAME.length + 1)
      document.documentElement.lang = localeCookie ? normalizeLocale(localeCookie) : fallbackLocale
      hadRegionalLanguage.current = false
    }
  }, [pathname, fallbackLocale])

  return null
}
