/** Runtime twin of lib/site-analytics.ts for Node verification (keep in sync). */

function toGaParams(payload) {
  return {
    product_id: payload.productId.slice(0, 255),
    product_name: payload.productName.slice(0, 255),
    language: payload.language.slice(0, 255),
    source: payload.source,
  }
}

function sendGaEvent(eventName, payload) {
  if (typeof globalThis.window === "undefined") return
  if (typeof globalThis.window.gtag !== "function") return
  globalThis.window.gtag("event", eventName, toGaParams(payload))
}

export function trackProductClick(payload) {
  sendGaEvent("product_click", payload)
}

export function trackBookletOpen(payload) {
  sendGaEvent("booklet_open", payload)
}

export function trackBookletDownloadClick(payload) {
  sendGaEvent("booklet_download_click", payload)
}
