"use client"

import { createContext, useCallback, useContext, useMemo, useState } from "react"
import {
  CURRENCY_COOKIE_NAME,
  DEFAULT_CURRENCY,
  formatMoney,
  normalizeCurrency,
  type DisplayCurrency,
} from "@/lib/currency"

type CurrencyContextValue = {
  currency: DisplayCurrency
  setCurrency: (currency: DisplayCurrency) => void
  formatPrice: (usdAmount: number, priceAzn?: number | null) => string
}

const CurrencyContext = createContext<CurrencyContextValue>({
  currency: DEFAULT_CURRENCY,
  setCurrency: () => undefined,
  formatPrice: (usdAmount) => formatMoney(usdAmount, DEFAULT_CURRENCY),
})

export function CurrencyProvider({
  children,
  initialCurrency = DEFAULT_CURRENCY,
}: {
  children: React.ReactNode
  initialCurrency?: DisplayCurrency
}) {
  const [currency, setCurrencyState] = useState<DisplayCurrency>(normalizeCurrency(initialCurrency))

  const setCurrency = useCallback((next: DisplayCurrency) => {
    const normalized = normalizeCurrency(next)
    setCurrencyState(normalized)
    document.cookie = `${CURRENCY_COOKIE_NAME}=${normalized}; path=/; max-age=31536000; samesite=lax`
  }, [])

  const formatPrice = useCallback(
    (usdAmount: number, priceAzn?: number | null) => formatMoney(usdAmount, currency, priceAzn),
    [currency],
  )

  const value = useMemo(
    () => ({ currency, setCurrency, formatPrice }),
    [currency, setCurrency, formatPrice],
  )

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>
}

export function useCurrency() {
  return useContext(CurrencyContext)
}
