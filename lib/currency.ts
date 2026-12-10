export type DisplayCurrency = "USD" | "AZN"

export const DEFAULT_CURRENCY: DisplayCurrency = "USD"
export const CURRENCY_COOKIE_NAME = "site_currency"
/** Site display rate: USD amounts convert to AZN at this factor when no explicit AZN price is set. */
export const AZN_PER_USD = 1.7

const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export function formatUsd(value: number): string {
  return usdFormatter.format(value)
}

export function formatAzn(value: number): string {
  const rounded = Number.isInteger(value) ? value.toFixed(0) : value.toFixed(2)
  return `₼${rounded}`
}

export function normalizeCurrency(value: string | null | undefined): DisplayCurrency {
  if (!value) return DEFAULT_CURRENCY
  return value.toUpperCase() === "AZN" ? "AZN" : "USD"
}

export function resolveAznAmount(usdAmount: number, priceAzn?: number | null): number {
  if (typeof priceAzn === "number" && Number.isFinite(priceAzn)) return priceAzn
  return Math.round(usdAmount * AZN_PER_USD)
}

export function formatMoney(
  usdAmount: number,
  currency: DisplayCurrency,
  priceAzn?: number | null,
): string {
  if (currency === "AZN") return formatAzn(resolveAznAmount(usdAmount, priceAzn))
  return formatUsd(usdAmount)
}
