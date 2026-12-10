"use client"

import { useCurrency } from "@/components/currency-provider"

export function FormattedProductPrice({
  usdAmount,
  priceAzn,
  className,
}: {
  usdAmount: number
  priceAzn?: number | null
  className?: string
}) {
  const { formatPrice } = useCurrency()
  return <span className={className}>{formatPrice(usdAmount, priceAzn)}</span>
}
