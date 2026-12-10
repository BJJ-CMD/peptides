"use client"

import { useCurrency } from "@/components/currency-provider"
import { Button } from "@/components/ui/button"
import type { DisplayCurrency } from "@/lib/currency"

export function CurrencySwitcher() {
  const { currency, setCurrency } = useCurrency()

  const setNext = (next: DisplayCurrency) => {
    if (next === currency) return
    setCurrency(next)
  }

  return (
    <div className="inline-flex items-center rounded-lg border border-gray-200 bg-white p-0.5" role="group" aria-label="Currency">
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={() => setNext("USD")}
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
        onClick={() => setNext("AZN")}
        className={`h-7 rounded-md px-2 text-xs font-semibold ${
          currency === "AZN" ? "bg-[#14B8A6] text-white hover:bg-[#0f9f91]" : "text-slate-600 hover:text-slate-900"
        }`}
      >
        AZN
      </Button>
    </div>
  )
}
