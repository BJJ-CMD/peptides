/**
 * Product / booklet interaction analytics (GA4 custom events).
 *
 * Vercel Analytics is already used for pageviews, but Pro plans only allow
 * 2 custom properties per event — we need 4 — so these events go through GA4.
 *
 * Set NEXT_PUBLIC_GA_MEASUREMENT_ID (G-...) in the host environment.
 */

export type AnalyticsSource = "homepage" | "shop" | "product_information"

export type PeptideAnalyticsPayload = {
  productId: string
  productName: string
  language: string
  source: AnalyticsSource
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    dataLayer?: unknown[]
  }
}

function toGaParams(payload: PeptideAnalyticsPayload) {
  return {
    product_id: payload.productId.slice(0, 255),
    product_name: payload.productName.slice(0, 255),
    language: payload.language.slice(0, 255),
    source: payload.source,
  }
}

function sendGaEvent(eventName: string, payload: PeptideAnalyticsPayload) {
  if (typeof window === "undefined") return
  if (typeof window.gtag !== "function") return
  window.gtag("event", eventName, toGaParams(payload))
}

/** Someone clicks a peptide card or link to visit its product page. */
export function trackProductClick(payload: PeptideAnalyticsPayload) {
  sendGaEvent("product_click", payload)
}

/** A peptide booklet successfully displays in the existing viewer. */
export function trackBookletOpen(payload: PeptideAnalyticsPayload) {
  sendGaEvent("booklet_open", payload)
}

/** Someone clicks to download a booklet from the Product Information page. */
export function trackBookletDownloadClick(payload: PeptideAnalyticsPayload) {
  sendGaEvent("booklet_download_click", payload)
}
