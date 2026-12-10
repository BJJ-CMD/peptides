const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

export function formatUsd(value: number): string {
  return usdFormatter.format(value)
}

export type DisplayCurrency = "USD" | "AZN"
export const DISPLAY_CURRENCY_COOKIE = "display_currency"

// Reference rate: Central Bank of Azerbaijan, https://www.cbar.az/currency/rates?language=en
// Display estimate only. Do not use this rate in order, payment, or structured data.
const AZN_TENTHS_PER_USD = 17
export const AZN_PER_USD = AZN_TENTHS_PER_USD / 10

export function resolveDisplayCurrency(country: string | null, preference?: string): DisplayCurrency {
  if (preference === "AZN" || preference === "USD") return preference
  return country?.toUpperCase() === "AZ" ? "AZN" : "USD"
}

function formatAznAmount(aznAmount: number, locale: "en" | "ru"): string {
  return new Intl.NumberFormat(locale === "ru" ? "ru-RU" : "en-US", {
    style: "currency",
    currency: "AZN",
    currencyDisplay: "code",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(aznAmount)
}

export function formatEstimatedAzn(usd: number, locale: "en" | "ru"): string {
  // Work in USD cents and tenths of AZN to preserve exact whole-manat boundaries.
  const usdCents = Math.round(usd * 100)
  const aznAmount = Math.ceil((usdCents * AZN_TENTHS_PER_USD) / 1000)
  return formatAznAmount(aznAmount, locale)
}

/** Format an explicit whole-manat catalog AZN price (not a conversion estimate). */
export function formatCatalogAzn(azn: number, locale: "en" | "ru"): string {
  return formatAznAmount(Math.round(azn), locale)
}
