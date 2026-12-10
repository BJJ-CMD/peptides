import type { Locale } from "@/lib/locale"
import { SITE_URL } from "@/lib/site-url"

export const REGIONAL_LANGUAGE_HEADER = "x-pap-regional-language"

const regionalPaths = {
  azerbaijan: { en: "/peptides-azerbaijan", ru: "/ru/peptidy-azerbaijan" },
  baku: { en: "/peptides-baku", ru: "/ru/peptidy-baku" },
} as const

export function getRegionalLanguage(pathname: string): Locale | undefined {
  const path = pathname.endsWith("/") ? pathname.slice(0, -1) : pathname
  for (const pair of Object.values(regionalPaths)) {
    if (path === pair.en) return "en"
    if (path === pair.ru) return "ru"
  }
}

export function getRegionalLanguagePath(pathname: string, locale: Locale): string | undefined {
  const path = pathname.endsWith("/") ? pathname.slice(0, -1) : pathname
  for (const pair of Object.values(regionalPaths)) {
    if (path === pair.en || path === pair.ru) return pair[locale]
  }
}

export function regionalLanguageAlternates(region: keyof typeof regionalPaths, locale: Locale) {
  const pair = regionalPaths[region]
  return {
    canonical: `${SITE_URL}${pair[locale]}`,
    languages: {
      en: `${SITE_URL}${pair.en}`,
      ru: `${SITE_URL}${pair.ru}`,
      "x-default": `${SITE_URL}${pair.en}`,
    },
  }
}
