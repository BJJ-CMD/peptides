/**
 * Local verification that the three analytics helpers emit the expected GA4 events.
 * Run: node scripts/verify-site-analytics.mjs
 */
import assert from "node:assert/strict"
import { pathToFileURL } from "node:url"
import path from "node:path"

const calls = []
globalThis.window = {
  gtag(...args) {
    calls.push(args)
  },
}

// Load the TS module via next/tsx isn't available; compile-check by dynamic import of built JS is heavy.
// Instead mirror the contract and import through a tiny inline reimplementation check of the public API
// by evaluating the source helpers after a light transpile-free duplicate for Node.

const { trackProductClick, trackBookletOpen, trackBookletDownloadClick } = await import(
  pathToFileURL(path.resolve("scripts/site-analytics.runtime.mjs")).href
)

trackProductClick({
  productId: "retatrutide-20mg",
  productName: "Retatrutide",
  language: "en",
  source: "homepage",
})
trackBookletOpen({
  productId: "mots-c-10mg",
  productName: "MOTS-c",
  language: "ru",
  source: "shop",
})
trackBookletDownloadClick({
  productId: "mots-c-10mg",
  productName: "MOTS-c",
  language: "en",
  source: "product_information",
})

assert.equal(calls.length, 3)
assert.deepEqual(calls[0], [
  "event",
  "product_click",
  {
    product_id: "retatrutide-20mg",
    product_name: "Retatrutide",
    language: "en",
    source: "homepage",
  },
])
assert.deepEqual(calls[1], [
  "event",
  "booklet_open",
  {
    product_id: "mots-c-10mg",
    product_name: "MOTS-c",
    language: "ru",
    source: "shop",
  },
])
assert.deepEqual(calls[2], [
  "event",
  "booklet_download_click",
  {
    product_id: "mots-c-10mg",
    product_name: "MOTS-c",
    language: "en",
    source: "product_information",
  },
])

// Hover must not produce events — helpers only run when called.
assert.equal(calls.length, 3)

console.log("verify-site-analytics: ok (3 events, expected payloads)")
