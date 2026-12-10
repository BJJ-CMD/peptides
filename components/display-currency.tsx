"use client"

import { createContext, useContext, useState, type ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/components/language-provider"
import { DISPLAY_CURRENCY_COOKIE, formatEstimatedAzn, formatUsd, type DisplayCurrency } from "@/lib/currency"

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

/** Compact USD/AZN toggle matching the EN/RU language switcher. */
export function CurrencySelector() {
  const { currency, selectCurrency } = useContext(CurrencyContext)

  return (
    <div className="inline-flex items-center rounded-lg border border-gray-200 bg-white p-0.5" role="group" aria-label="Currency">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => selectCurrency("USD")}
        className={`h-7 rounded-md px-2 text-xs font-semibold ${
          currency === "USD" ? "bg-[#14B8A6] text-white hover:bg-[#0f9f91]" : "text-slate-600 hover:text-slate-900"
        }`}
      >
        USD
      </Button>
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => selectCurrency("AZN")}
        className={`h-7 rounded-md px-2 text-xs font-semibold ${
          currency === "AZN" ? "bg-[#14B8A6] text-white hover:bg-[#0f9f91]" : "text-slate-600 hover:text-slate-900"
        }`}
      >
        AZN
      </Button>
    </div>
  )
}

export function useDisplayCurrency() {
  return useContext(CurrencyContext)
}

export function DisplayPrice({ usd }: { usd: number }) {
  const { currency } = useDisplayCurrency()
  const { locale } = useLanguage()
  if (!(usd > 0)) {
    return <>{locale === "ru" ? "Цена по запросу" : "Price on request"}</>
  }
  const usdLabel = formatUsd(usd)
  if (currency === "USD") return <>{usdLabel}</>
  return (
    <span className="inline-flex max-w-full flex-wrap items-baseline gap-x-2">
      <span>
        <span className="sr-only">{locale === "ru" ? "Приблизительно: " : "Approximately: "}</span>
        <span aria-hidden="true">≈ </span>{formatEstimatedAzn(usd, locale)}
      </span>
      <span className="whitespace-nowrap text-xs font-normal text-muted-foreground">{usdLabel} USD</span>
    </span>
  )
}
