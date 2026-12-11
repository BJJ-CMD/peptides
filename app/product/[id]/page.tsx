import type { Metadata } from "next"
import { cookies } from "next/headers"
import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Footer } from "@/components/footer"
import { ProductImagePlaceholder, productHasCatalogImage } from "@/components/product-image-placeholder"
import { ProductPurchasePanel } from "@/components/product-purchase-panel"
import { DisplayPrice } from "@/components/display-currency"
import { LOCALE_COOKIE_NAME, normalizeLocale } from "@/lib/locale"
import { getAllProducts, getProduct, getRelatedProducts } from "@/lib/products"
import { getLocalizedDetailedBenefits, getProductImageAlt } from "@/lib/product-translations"
import { SITE_URL } from "@/lib/site-url"

/** Catalog entries kept noindex/out of sitemap until public release is approved. */
const PREVIEW_CATALOG_PRODUCT_IDS = new Set([
  "humanin-10mg",
  "vip-10mg",
  "tirzepatide",
  "hgh-frag-176-191-5mg",
  "p21-10mg",
  "cjc-1295-ipamorelin",
  "kpv",
  "testagen-20mg",
  "klow-80mg",
  "kisspeptin-10mg",
  "hgh-191aa-24iu",
  "pt-141-10mg",
  "dihexa-10mg",
  "igf-1-lr3-1mg",
  "follistatin-1mg",
])

const PREVIEW_PRODUCT_META: Record<string, { title: string; description: string }> = {
  "humanin-10mg": {
    title: "Humanin 10 mg | Pure Amino Peptides",
    description:
      "Humanin 10 mg research peptide information for laboratory use only. Not for human or veterinary use.",
  },
  "vip-10mg": {
    title: "VIP 10 mg | Pure Amino Peptides",
    description:
      "VIP 10 mg research peptide information for laboratory use only. Not for human or veterinary use.",
  },
  tirzepatide: {
    title: "Tirzepatide | Pure Amino Peptides",
    description:
      "Tirzepatide research peptide information for laboratory use only. Vial sizes 40 mg, 50 mg, and 60 mg.",
  },
  "hgh-frag-176-191-5mg": {
    title: "HGH FRAG 176-191 5 mg | Pure Amino Peptides",
    description: "HGH FRAG 176-191 5 mg research peptide information for laboratory use only.",
  },
  "p21-10mg": {
    title: "P21 10 mg | Pure Amino Peptides",
    description:
      "P21 10 mg research peptide information for laboratory use only. CNTF-region research peptide.",
  },
  "cjc-1295-ipamorelin": {
    title: "CJC-1295 + Ipamorelin 5 mg + 5 mg | Pure Amino Peptides",
    description:
      "CJC-1295 + Ipamorelin research peptide blend information for laboratory use only.",
  },
  kpv: {
    title: "KPV 10 mg | Pure Amino Peptides",
    description: "KPV 10 mg research peptide information for laboratory use only. α-MSH C-terminal tripeptide.",
  },
  "testagen-20mg": {
    title: "Testagen 20 mg | Pure Amino Peptides",
    description:
      "Testagen 20 mg research peptide information for laboratory use only. Khavinson bioregulator peptide.",
  },
  "klow-80mg": {
    title: "KLOW 80 mg | Pure Amino Peptides",
    description:
      "KLOW 80 mg research peptide blend information for laboratory use only. BPC-157, TB-500, GHK-Cu, and KPV.",
  },
  "kisspeptin-10mg": {
    title: "Kisspeptin 10 mg | Pure Amino Peptides",
    description:
      "Kisspeptin 10 mg research peptide information for laboratory use only. GnRH pathway research peptide.",
  },
  "hgh-191aa-24iu": {
    title: "HGH 191AA 24 IU | Pure Amino Peptides",
    description:
      "HGH 191AA 24 IU research peptide information for laboratory use only. 191-amino-acid growth hormone sequence.",
  },
  "pt-141-10mg": {
    title: "PT-141 10 mg | Pure Amino Peptides",
    description:
      "PT-141 10 mg research peptide information for laboratory use only. Melanocortin receptor agonist peptide.",
  },
  "dihexa-10mg": {
    title: "Dihexa 10 mg | Pure Amino Peptides",
    description:
      "Dihexa 10 mg research peptide information for laboratory use only. Synaptic and cognitive pathway research peptide.",
  },
  "igf-1-lr3-1mg": {
    title: "IGF-1 LR3 1 mg | Pure Amino Peptides",
    description:
      "IGF-1 LR3 1 mg research peptide information for laboratory use only. Long-acting IGF-1 analog.",
  },
  "follistatin-1mg": {
    title: "Follistatin 1 mg | Pure Amino Peptides",
    description:
      "Follistatin 1 mg research peptide information for laboratory use only. Myostatin-pathway research glycoprotein.",
  },
}

export function generateStaticParams() {
  return getAllProducts().map((product) => ({ id: product.id }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const product = getProduct(id)
  if (!product) {
    return {
      title: "Research Peptide | Pure Amino Peptides",
      description: "Explore laboratory-grade peptide details and request high-purity compounds for research workflows.",
      robots: { index: true, follow: true },
      alternates: {
        canonical: `${SITE_URL}/products`,
      },
      openGraph: {
        title: "Research Peptide | Pure Amino Peptides",
        description: "Explore laboratory-grade peptide details and request high-purity compounds for research workflows.",
        images: [
          {
            url: "/og-image.png",
            width: 1200,
            height: 630,
          },
        ],
        url: `${SITE_URL}/products`,
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title: "Pure Amino Peptides",
        description: "High-purity laboratory-grade peptides.",
        images: ["/og-image.png"],
      },
    }
  }

  const isPreviewListing = PREVIEW_CATALOG_PRODUCT_IDS.has(product.id)
  const previewMeta = PREVIEW_PRODUCT_META[product.id]
  const title = previewMeta?.title ?? `${product.name} | Pure Amino Peptides`
  const description =
    previewMeta?.description ??
    `${product.name} is a high-purity, laboratory-grade research peptide with structured protocol and sourcing details.`
  const canonical = `${SITE_URL}/product/${product.id}`
  const ogImage = product.image?.trim() ? product.image : "/og-image.png"

  return {
    title,
    description,
    // Keep preview catalog entries noindex until public indexing is approved.
    robots: isPreviewListing ? { index: false, follow: false } : { index: true, follow: true },
    alternates: {
      canonical,
    },
    openGraph: {
      title,
      description,
      images: [
        {
          url: ogImage,
          width: isPreviewListing ? 1024 : 1200,
          height: isPreviewListing ? 1024 : 630,
        },
      ],
      url: canonical,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  }
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const locale = normalizeLocale((await cookies()).get(LOCALE_COOKIE_NAME)?.value)
  const t =
    locale === "ru"
      ? {
          researchBenefits: "Исследовательские преимущества",
          relatedProducts: "Похожие продукты",
        }
      : {
          researchBenefits: "Research Benefits",
          relatedProducts: "Related Products",
        }

  const { id } = await params
  const product = getProduct(id)

  if (!product) {
    notFound()
  }

  const related = getRelatedProducts(product.relatedProducts)
  const imageAlt = getProductImageAlt(product, locale)
  const detailedBenefits = getLocalizedDetailedBenefits(product, locale)

  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        <section className="bg-background py-8 sm:py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
              <div className="relative flex min-h-[280px] items-center justify-center overflow-hidden rounded-2xl bg-secondary/30 p-4 sm:p-8 lg:p-12">
                {productHasCatalogImage(product.image) ? (
                  <Image
                    src={product.image}
                    alt={imageAlt}
                    width={300}
                    height={450}
                    className="h-auto max-h-[400px] w-auto object-contain"
                    priority
                  />
                ) : (
                  <div className="h-full min-h-[260px] w-full max-w-md overflow-hidden rounded-xl">
                    <ProductImagePlaceholder variant="hero" />
                  </div>
                )}
              </div>

              <ProductPurchasePanel product={product} />
            </div>
          </div>
        </section>

        <section className="bg-background py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold text-foreground">
              {t.researchBenefits}
            </h2>
            <div className={`mt-6 grid gap-4 sm:grid-cols-2 ${detailedBenefits.length <= 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
              {detailedBenefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="rounded-xl border border-border/50 bg-secondary/30 p-6"
                >
                  <h3 className="font-semibold text-foreground">{benefit.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="border-t border-border/50 bg-secondary/30 py-12">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl font-bold text-foreground">
                {t.relatedProducts}
              </h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((relatedProduct) => (
                  <Link
                    key={relatedProduct.id}
                    href={`/product/${relatedProduct.id}`}
                    className="group flex gap-4 rounded-xl border border-border/50 bg-background p-4 transition-all hover:border-primary/30"
                  >
                    <div className="flex h-24 w-20 shrink-0 items-stretch justify-stretch overflow-hidden rounded-lg bg-secondary/50">
                      {productHasCatalogImage(relatedProduct.image) ? (
                        <div className="relative flex h-full w-full items-center justify-center p-1">
                          <Image
                            src={relatedProduct.image}
                            alt={relatedProduct.name}
                            width={60}
                            height={90}
                            className="h-auto w-auto object-contain"
                          />
                        </div>
                      ) : (
                        <ProductImagePlaceholder variant="thumb" />
                      )}
                    </div>
                    <div className="flex flex-col">
                      <h3 className="font-semibold text-foreground group-hover:text-primary">
                        {relatedProduct.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {relatedProduct.dosage}
                      </p>
                      <p className="mt-auto font-bold text-foreground">
                        <DisplayPrice usd={relatedProduct.price} />
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  )
}
