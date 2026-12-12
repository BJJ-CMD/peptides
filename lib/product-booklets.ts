import type { Locale } from "@/lib/locale"

/**
 * Product booklet assets by language.
 *
 * To add a future booklet:
 * 1. Place EN/RU files in `public/booklets/` (e.g. `retatrutide-en.png`, `retatrutide-ru.png`)
 * 2. Add or extend an entry below with `productId` matching `lib/products.ts`
 * 3. Set a clear `downloadFilename` per language
 *
 * Card “Open booklet” and the Product Information page both use this map via
 * `getBookletForProduct` / `listBookletsForLocale`. The active website language
 * selects which poster opens. If a language asset is missing, that product is
 * hidden from Product Information and card actions for that language.
 */
export type ProductBookletAsset = {
  /** Public URL under /booklets/… */
  src: string
  /** Suggested download filename shown to the browser */
  downloadFilename: string
  /** Accessible label for the booklet image */
  alt: string
}

export type ProductBookletEntry = {
  productId: string
  /** Stable display name used in the Product Information menu */
  label: string
  assets: Partial<Record<Locale, ProductBookletAsset>>
}

function bilingualBooklet(
  productId: string,
  label: string,
  fileStem: string,
  downloadStem: string,
): ProductBookletEntry {
  return {
    productId,
    label,
    assets: {
      en: {
        src: `/booklets/${fileStem}-en.png`,
        downloadFilename: `${downloadStem}-Product-Information-EN.png`,
        alt: `${label} product information booklet`,
      },
      ru: {
        src: `/booklets/${fileStem}-ru.png`,
        downloadFilename: `${downloadStem}-Product-Information-RU.png`,
        alt: `Буклет с информацией о продукте ${label}`,
      },
    },
  }
}

export const PRODUCT_BOOKLETS: ProductBookletEntry[] = [
  bilingualBooklet("retatrutide-20mg", "Retatrutide", "retatrutide", "Retatrutide"),
  bilingualBooklet("mots-c-10mg", "MOTS-c", "mots-c", "MOTS-c"),
  bilingualBooklet("wolverine-10mg", "Wolverine", "wolverine", "Wolverine"),
  bilingualBooklet("cjc-1295-ipamorelin", "CJC-1295 + Ipamorelin", "cjc-1295-ipamorelin", "CJC-1295-Ipamorelin"),
  bilingualBooklet("humanin-10mg", "Humanin", "humanin", "Humanin"),
  bilingualBooklet("vip-10mg", "VIP", "vip", "VIP"),
  bilingualBooklet("hgh-frag-176-191-5mg", "HGH FRAG 176-191", "hgh-frag-176-191", "HGH-FRAG-176-191"),
  bilingualBooklet("p21-10mg", "P21", "p21", "P21"),
  bilingualBooklet("kpv", "KPV", "kpv", "KPV"),
  bilingualBooklet("testagen-20mg", "Testagen", "testagen", "Testagen"),
  bilingualBooklet("kisspeptin-10mg", "Kisspeptin", "kisspeptin", "Kisspeptin"),
  bilingualBooklet("hgh-191aa-24iu", "HGH 191AA", "hgh-191aa", "HGH-191AA"),
  bilingualBooklet("pt-141-10mg", "PT-141", "pt-141", "PT-141"),
  bilingualBooklet("dihexa-10mg", "Dihexa", "dihexa", "Dihexa"),
  bilingualBooklet("igf-1-lr3-1mg", "IGF-1 LR3", "igf-1-lr3", "IGF-1-LR3"),
  bilingualBooklet("follistatin-1mg", "Follistatin", "follistatin", "Follistatin"),
  bilingualBooklet("klow-80mg", "KLOW", "klow", "KLOW"),
  bilingualBooklet("glow-10mg", "GLOW", "glow", "GLOW"),
  bilingualBooklet("epithalon-10mg", "Epithalon", "epithalon", "Epithalon"),
  bilingualBooklet("ss-31-10mg", "SS-31", "ss-31", "SS-31"),
  bilingualBooklet("thymosin-alpha-10mg", "Thymosin-Alpha", "thymosin-alpha", "Thymosin-Alpha"),
  bilingualBooklet("nad-plus-10mg", "NAD+", "nad-plus", "NAD-plus"),
  bilingualBooklet("ghk-cu-10mg", "GHK-CU", "ghk-cu", "GHK-Cu"),
]

export type ResolvedProductBooklet = {
  productId: string
  label: string
  locale: Locale
  asset: ProductBookletAsset
}

export function getBookletForProduct(
  productId: string,
  locale: Locale,
): ResolvedProductBooklet | null {
  const entry = PRODUCT_BOOKLETS.find((item) => item.productId === productId)
  const asset = entry?.assets[locale]
  if (!entry || !asset) return null
  return { productId: entry.productId, label: entry.label, locale, asset }
}

export function listBookletsForLocale(locale: Locale): ResolvedProductBooklet[] {
  return PRODUCT_BOOKLETS.flatMap((entry) => {
    const asset = entry.assets[locale]
    if (!asset) return []
    return [{ productId: entry.productId, label: entry.label, locale, asset }]
  })
}

export function getProductBookletLabels(locale: Locale) {
  return locale === "ru"
    ? {
        menu: "Информация о продукте",
        openBooklet: "Открыть буклет",
        closeBooklet: "Закрыть буклет",
        downloadHint: "Скачать буклет",
        empty: "Буклеты на этом языке пока не добавлены.",
        viewerTitle: "Информация о продукте",
      }
    : {
        menu: "Product Information",
        openBooklet: "Open booklet",
        closeBooklet: "Close booklet",
        downloadHint: "Download booklet",
        empty: "No booklets are available in this language yet.",
        viewerTitle: "Product Information",
      }
}
