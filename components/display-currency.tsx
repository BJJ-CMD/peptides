"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import { usePathname } from "next/navigation"
import { useLanguage } from "@/components/language-provider"
import {
  DISPLAY_CURRENCY_COOKIE,
  formatCatalogAzn,
  formatEstimatedAzn,
  formatUsd,
  type DisplayCurrency,
} from "@/lib/currency"

const CurrencyContext = createContext<{
  currency: DisplayCurrency
  selectCurrency: (currency: DisplayCurrency) => void
}>({ currency: "USD", selectCurrency: () => {} })

export function CurrencyProvider({ initialCurrency, children }: {
  initialCurrency: DisplayCurrency
  children: ReactNode
}) {
  const [currency, setCurrency] = useState(initialCurrency)

  function selectCurrency(next: DisplayCurrency) {
    setCurrency(next)
    const secure = window.location.protocol === "https:" ? "; Secure" : ""
    document.cookie = `${DISPLAY_CURRENCY_COOKIE}=${next}; Path=/; Max-Age=31536000; SameSite=Lax${secure}`
  }

  return <CurrencyContext.Provider value={{ currency, selectCurrency }}>{children}</CurrencyContext.Provider>
}

export function CurrencySelector() {
  const pathname = usePathname()
  const { currency, selectCurrency } = useContext(CurrencyContext)
  const { locale } = useLanguage()

  if (pathname !== "/" && pathname !== "/products" && !pathname?.startsWith("/product/")) return null

  return (
    <div className="border-b bg-background">
      <div className="mx-auto flex min-h-12 max-w-7xl flex-wrap items-center justify-end gap-x-3 px-4 py-1 text-xs text-muted-foreground sm:px-6 lg:px-8">
        <label className="flex items-center gap-2">
          <span>{locale === "ru" ? "Валюта цен" : "Display currency"}</span>
          <select
            value={currency}
            onChange={(event) => selectCurrency(event.target.value === "AZN" ? "AZN" : "USD")}
            className="min-h-10 rounded-md border bg-background px-2 text-sm font-medium text-foreground focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            <option value="USD">USD</option>
            <option value="AZN">AZN</option>
          </select>
        </label>
        {currency === "AZN" && <span>{locale === "ru" ? "Суммы в AZN округлены вверх до целого маната. Базовые цены в USD." : "AZN estimates are rounded up to whole manat. Base prices are in USD."}</span>}
      </div>
    </div>
  )
}

export function DisplayPrice({ usd, azn }: { usd: number; azn?: number }) {
  const { currency } = useContext(CurrencyContext)
  const { locale } = useLanguage()
  const usdLabel = formatUsd(usd)
  if (currency === "USD") return <>{usdLabel}</>

  const hasCatalogAzn = typeof azn === "number" && Number.isFinite(azn)
  const aznLabel = hasCatalogAzn ? formatCatalogAzn(azn, locale) : formatEstimatedAzn(usd, locale)

  return (
    <span className="inline-flex max-w-full flex-wrap items-baseline gap-x-2">
      <span>
        {!hasCatalogAzn ? (
          <>
            <span className="sr-only">{locale === "ru" ? "Приблизительно: " : "Approximately: "}</span>
            <span aria-hidden="true">≈ </span>
          </>
        ) : null}
        {aznLabel}
      </span>
      <span className="whitespace-nowrap text-xs font-normal text-muted-foreground">{usdLabel} USD</span>
    </span>
  )
}
