import type { Locale } from "@/lib/locale"

/**
 * Product booklet assets by language.
 *
 * To add a future booklet:
 * 1. Place the file in `public/booklets/` (e.g. `retatrutide-en.jpg`, `retatrutide-ru.jpg`)
 * 2. Add or extend an entry below with `productId` matching `lib/products.ts`
 * 3. Set a clear `downloadFilename` per language
 *
 * Nav downloads and card “Open booklet” both use this map. If a language
 * asset is missing, that product is hidden from Product Information and
 * card actions for that language.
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

export const PRODUCT_BOOKLETS: ProductBookletEntry[] = [
  {
    productId: "mots-c-10mg",
    label: "MOTS-c",
    assets: {
      en: {
        src: "/booklets/mots-c-en.jpg",
        downloadFilename: "MOTS-c-Product-Information-EN.jpg",
        alt: "MOTS-c product information booklet",
      },
      ru: {
        src: "/booklets/mots-c-ru.jpg",
        downloadFilename: "MOTS-c-Product-Information-RU.jpg",
        alt: "Буклет с информацией о продукте MOTS-c",
      },
    },
  },
  {
    productId: "thymosin-alpha-10mg",
    label: "Thymosin-Alpha",
    assets: {
      // Russian booklet only for now — EN action stays hidden until an EN asset is added.
      ru: {
        src: "/booklets/thymosin-alpha-ru.jpg",
        downloadFilename: "Thymosin-Alpha-Product-Information-RU.jpg",
        alt: "Буклет с информацией о продукте Thymosin-Alpha",
      },
    },
  },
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
        viewerHint: "Ущипните или используйте кнопки, чтобы увеличить. Смахивайте, чтобы перемещать.",
        zoomIn: "Увеличить",
        zoomOut: "Уменьшить",
      }
    : {
        menu: "Product Information",
        openBooklet: "Open booklet",
        closeBooklet: "Close booklet",
        downloadHint: "Download booklet",
        empty: "No booklets are available in this language yet.",
        viewerTitle: "Product Information",
        viewerHint: "Pinch or use the buttons to zoom. Swipe to pan around.",
        zoomIn: "Zoom in",
        zoomOut: "Zoom out",
      }
}
