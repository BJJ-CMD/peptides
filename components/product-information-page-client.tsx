"use client"

import Image from "next/image"
import Link from "next/link"
import { BookOpen, Download, ExternalLink } from "lucide-react"
import { Footer } from "@/components/footer"
import { useBookletViewer } from "@/components/booklet-viewer"
import { useLanguage } from "@/components/language-provider"
import { Button } from "@/components/ui/button"
import { getProduct, type Product } from "@/lib/products"
import {
  getProductBookletLabels,
  listBookletsForLocale,
  type ResolvedProductBooklet,
} from "@/lib/product-booklets"
import { productHasCatalogImage } from "@/components/product-image-placeholder"
import { trackBookletDownloadClick, trackProductClick } from "@/lib/site-analytics"

function BookletRow({
  booklet,
  product,
  openLabel,
  downloadLabel,
  viewProductLabel,
  language,
}: {
  booklet: ResolvedProductBooklet
  product: Product | undefined
  openLabel: string
  downloadLabel: string
  viewProductLabel: string
  language: "en" | "ru"
}) {
  const { openBooklet } = useBookletViewer()
  const productName = product?.name ?? booklet.label

  return (
    <article className="flex flex-col gap-4 rounded-2xl border border-gray-200/90 bg-white p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] sm:flex-row sm:items-center sm:gap-5 sm:p-5">
      <div className="relative mx-auto h-36 w-28 shrink-0 overflow-hidden rounded-xl bg-secondary/40 sm:mx-0">
        {product && productHasCatalogImage(product.image) ? (
          <Image
            src={product.image}
            alt={booklet.label}
            fill
            className="object-contain p-2"
            sizes="112px"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[#14B8A6]">
            <BookOpen className="h-8 w-8" aria-hidden />
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1 text-center sm:text-left">
        <h2 className="text-lg font-semibold text-slate-900">{booklet.label}</h2>
        {product?.dosage ? (
          <p className="mt-0.5 text-sm text-slate-500">{product.dosage}</p>
        ) : null}
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {booklet.asset.downloadFilename}
        </p>
      </div>

      <div className="flex flex-col gap-2 sm:w-48">
        <Button
          type="button"
          className="h-11 rounded-xl bg-[#14B8A6] text-white hover:bg-[#0f9f91]"
          onClick={(event) =>
            openBooklet(booklet, event.currentTarget, { source: "product_information" })
          }
        >
          <BookOpen className="h-4 w-4" aria-hidden />
          {openLabel}
        </Button>
        <Button asChild variant="outline" className="h-11 rounded-xl border-gray-200">
          <a
            href={booklet.asset.src}
            download={booklet.asset.downloadFilename}
            onClick={() => {
              trackBookletDownloadClick({
                productId: booklet.productId,
                productName,
                language,
                source: "product_information",
              })
            }}
          >
            <Download className="h-4 w-4" aria-hidden />
            {downloadLabel}
          </a>
        </Button>
        {product ? (
          <Button asChild variant="ghost" className="h-10 rounded-xl text-[#0d9488] hover:bg-[#14B8A6]/10 hover:text-[#0f766e]">
            <Link
              href={`/product/${product.id}`}
              onClick={() => {
                trackProductClick({
                  productId: product.id,
                  productName: product.name,
                  language,
                  source: "product_information",
                })
              }}
            >
              <ExternalLink className="h-4 w-4" aria-hidden />
              {viewProductLabel}
            </Link>
          </Button>
        ) : null}
      </div>
    </article>
  )
}

export function ProductInformationPageClient() {
  const { locale } = useLanguage()
  const labels = getProductBookletLabels(locale)
  const booklets = listBookletsForLocale(locale)
  const copy =
    locale === "ru"
      ? {
          title: "Информация о продукте",
          subtitle:
            "Буклеты исследовательских пептидов на выбранном языке сайта. Откройте на странице или скачайте файл.",
          empty: labels.empty,
          open: labels.openBooklet,
          download: labels.downloadHint,
          viewProduct: "Страница продукта",
        }
      : {
          title: "Product Information",
          subtitle:
            "Research peptide booklets in your selected website language. Open them on this page or download the file.",
          empty: labels.empty,
          open: labels.openBooklet,
          download: labels.downloadHint,
          viewProduct: "Product page",
        }

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFA]">
      <main className="flex-1">
        <div className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#14B8A6]/10 text-[#14B8A6]">
            <BookOpen className="h-6 w-6" strokeWidth={1.75} aria-hidden />
          </div>
          <h1 className="mt-6 text-center text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {copy.title}
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-center text-[15px] leading-relaxed text-slate-600 sm:text-base">
            {copy.subtitle}
          </p>

          <div className="mt-10 space-y-4">
            {booklets.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-gray-300 bg-white px-6 py-12 text-center text-sm text-slate-600">
                {copy.empty}
              </div>
            ) : (
              booklets.map((booklet) => (
                <BookletRow
                  key={`${booklet.productId}-${booklet.locale}`}
                  booklet={booklet}
                  product={getProduct(booklet.productId)}
                  openLabel={copy.open}
                  downloadLabel={copy.download}
                  viewProductLabel={copy.viewProduct}
                  language={locale}
                />
              ))
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
