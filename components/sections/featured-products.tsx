"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { buttonVariants } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/components/language-provider"
import { FlaskConical } from "lucide-react"
import { DisplayPrice } from "@/components/display-currency"
import { ProductBookletAction } from "@/components/product-booklet-action"
import { getBookletForProduct } from "@/lib/product-booklets"
import { trackProductClick } from "@/lib/site-analytics"

const products = [
  {
    id: "retatrutide-20mg",
    name: "Retatrutide",
    dosage: "20 / 30 / 40 / 50 / 60 mg",
    price: 205.88,
    image: "/retatrutide.png",
    benefits: ["GLP-1 / GIP / Glucagon", "Fat Loss", "Appetite Control"],
  },
  {
    id: "mots-c-10mg",
    name: "MOTS-c",
    dosage: "30 mg",
    price: 149.99,
    image: "/motsc.png",
    benefits: ["Mitochondrial Support", "Metabolic Health", "Endurance"],
  },
  {
    id: "ghk-cu-10mg",
    name: "GHK-CU",
    dosage: "50 mg",
    price: 59.99,
    image: "/ghk-cu.png",
    benefits: ["Skin Research", "Cellular Renewal", "Tissue Support"],
  },
  {
    id: "epithalon-10mg",
    name: "Epithalon",
    dosage: "50 mg",
    price: 169.99,
    image: "/epithalon.png",
    benefits: ["Longevity Research", "Cellular Support", "Recovery"],
  },
  {
    id: "wolverine-10mg",
    name: "Wolverine",
    dosage: "20 mg",
    price: 149.99,
    image: "/wolverine.png",
    benefits: ["Tissue Repair", "Recovery", "Healing"],
  },
]

export function FeaturedProductsSection() {
  const { locale } = useLanguage()
  const readMoreLabel = locale === "ru" ? "Подробнее" : "Read more"
  const highlightsLabel = locale === "ru" ? "Кратко" : "Highlights"

  return (
    <section className="border-t border-border/50 bg-secondary/30 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Featured Peptides
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">
              Our most popular research compounds
            </p>
          </div>
          <Link href="/products" className={buttonVariants({ variant: "outline" })}>
            View All Products
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 pr-1 sm:mt-10 sm:grid-cols-2 sm:gap-6 sm:pr-0 lg:grid-cols-3 lg:gap-8 lg:px-0 lg:pr-8 xl:grid-cols-3 xl:gap-10 xl:pr-10 2xl:grid-cols-4 2xl:gap-10 2xl:pr-12">
          {products.map((product) => {
            const hasBooklet = Boolean(getBookletForProduct(product.id, locale))
            const onProductClick = () => {
              trackProductClick({
                productId: product.id,
                productName: product.name,
                language: locale,
                source: "homepage",
              })
            }

            return (
              <div
                key={product.id}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-border/50 bg-background transition-all hover:border-primary/30 hover:shadow-lg lg:overflow-visible lg:shadow-sm lg:hover:shadow-xl"
              >
                <div className="absolute right-3 top-3 z-[25]">
                  <Badge variant="secondary" className="gap-1 bg-background/90 backdrop-blur-sm">
                    <FlaskConical className="h-3 w-3" />
                    {locale === "ru" ? "Для исследований" : "Research Use"}
                  </Badge>
                </div>

                {/* Absolute so Open booklet never shifts the vial vs other cards */}
                {hasBooklet ? (
                  <div className="pointer-events-none absolute left-3 top-3 z-[26] opacity-0 transition-opacity duration-200 group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100 max-md:pointer-events-auto max-md:opacity-100">
                    <ProductBookletAction productId={product.id} source="homepage" reveal="always" size="sm" />
                  </div>
                ) : null}

                <div className="flex min-h-0 flex-1 flex-col">
                  <div className="relative flex h-[390px] items-center justify-center bg-secondary/50 p-6 sm:h-48 sm:p-4 lg:h-56 lg:p-6 xl:h-60">
                    <Link
                      href={`/product/${product.id}`}
                      onClick={onProductClick}
                      className="absolute inset-0 z-0 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6]/30 focus-visible:ring-offset-2"
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        width={120}
                        height={180}
                        className="h-full w-auto scale-[1.04] object-contain transition-transform group-hover:scale-[1.06] sm:scale-100 sm:group-hover:scale-105 lg:scale-100 lg:group-hover:scale-[1.04]"
                      />
                    </Link>

                    {/* LEFT side: Highlights — reveal on card hover (desktop) */}
                    <div
                      className="pointer-events-none absolute right-full top-1/2 z-30 mr-2 hidden w-[min(14rem,calc(100vw-2rem))] max-w-[220px] -translate-y-1/2 -translate-x-2 opacity-0 transition-all duration-200 ease-out group-hover:translate-x-0 group-hover:opacity-100 lg:block"
                      aria-hidden
                    >
                      <div className="flex flex-col gap-2 rounded-xl border border-border/60 bg-background p-3 shadow-xl ring-1 ring-black/5">
                        <p className="text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                          {highlightsLabel}
                        </p>
                        <div className="flex flex-col gap-1.5">
                          {product.benefits.map((benefit) => (
                            <span
                              key={`${product.id}-d-${benefit}`}
                              className="w-fit rounded-full bg-primary/10 px-2.5 py-1 text-xs leading-tight text-primary"
                            >
                              {benefit}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <Link
                    href={`/product/${product.id}`}
                    onClick={onProductClick}
                    className="relative z-0 flex flex-1 flex-col p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6]/30 focus-visible:ring-offset-2 sm:p-4 lg:p-5"
                  >
                    <h3 className="text-2xl font-semibold leading-tight text-foreground sm:text-lg lg:text-xl">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-xl leading-tight text-muted-foreground sm:text-sm lg:text-base">
                      {product.dosage}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2 sm:mt-3 sm:gap-1.5 lg:hidden">
                      {product.benefits.map((benefit) => (
                        <span
                          key={`${product.id}-m-${benefit}`}
                          className="rounded-full bg-primary/10 px-2.5 py-1 text-sm leading-tight text-primary sm:px-2 sm:py-0.5 sm:text-xs"
                        >
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </Link>
                </div>

                <div className="relative z-0 border-t border-border/40 px-5 pb-5 pt-4 sm:px-4 lg:px-5">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-stretch lg:gap-3">
                    <Link
                      href={`/product/${product.id}`}
                      onClick={onProductClick}
                      className="text-2xl font-bold tabular-nums leading-none text-foreground transition-colors hover:text-[#14B8A6] sm:text-xl lg:text-2xl"
                    >
                      <DisplayPrice usd={product.price} />
                    </Link>
                    <Button
                      asChild
                      size="sm"
                      className="h-12 w-full px-6 text-base opacity-100 transition-opacity sm:h-9 sm:w-auto sm:px-3 sm:text-sm sm:opacity-0 sm:group-hover:opacity-100 lg:h-11 lg:w-full lg:px-4 lg:text-sm lg:opacity-100 lg:shadow-sm"
                    >
                      <Link href={`/product/${product.id}`} onClick={onProductClick}>
                        {readMoreLabel}
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
