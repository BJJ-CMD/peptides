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
export const AZN_PER_USD = 1.7

export function resolveDisplayCurrency(country: string | null, preference?: string): DisplayCurrency {
  if (preference === "AZN" || preference === "USD") return preference
  return country?.toUpperCase() === "AZ" ? "AZN" : "USD"
}

export function formatEstimatedAzn(usd: number, locale: "en" | "ru"): string {
  // Convert the integer USD cents to an integer AZN minor amount (round half up).
  const usdCents = Math.round(usd * 100)
  const aznAmount = Math.round(usdCents * AZN_PER_USD) / 100
  return new Intl.NumberFormat(locale === "ru" ? "ru-RU" : "en-US", {
    style: "currency",
    currency: "AZN",
    currencyDisplay: "code",
  }).format(aznAmount)
}
