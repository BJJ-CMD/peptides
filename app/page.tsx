import type { Metadata } from "next"
import Link from "next/link"
import { Footer } from "@/components/footer"
import { BundlesTeaserSection } from "@/components/sections/bundles-teaser-section"
import { ComingSoonTeaserSection } from "@/components/sections/coming-soon-teaser-section"
import { FeaturedProductsSection } from "@/components/sections/featured-products"
import { FinalCTASection } from "@/components/sections/final-cta"
import { HeroSection } from "@/components/sections/hero"
import { TrustSection } from "@/components/sections/trust"
import { SITE_URL } from "@/lib/site-url"

export const metadata: Metadata = {
  title: "Pure Amino Peptides",
  description: "Clinical-grade research peptides with 99%+ purity.",
  robots: { index: true, follow: true },
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "Pure Amino Peptides",
    description: "Clinical-grade research peptides with 99%+ purity.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
      },
    ],
    url: SITE_URL,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pure Amino Peptides",
    description: "Clinical-grade research peptides with 99%+ purity.",
    images: ["/og-image.png"],
  },
}

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        <HeroSection />
        <TrustSection />
        <FeaturedProductsSection />
        <BundlesTeaserSection />
        <ComingSoonTeaserSection />
        <FinalCTASection />
        <nav aria-label="Regional pages / Региональные страницы" className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6">
          <h2 className="text-lg font-semibold">Regional pages <span lang="ru" className="font-normal">/ Региональные страницы</span></h2>
          <div className="mt-3 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            <div lang="en">
              <p className="text-sm text-slate-600">English</p>
              <ul className="flex flex-wrap gap-x-4">
                <li><Link className="inline-flex min-h-11 items-center rounded px-1 font-semibold text-teal-800 underline underline-offset-4 hover:text-teal-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700" href="/peptides-baku">Baku</Link></li>
                <li><Link className="inline-flex min-h-11 items-center rounded px-1 font-semibold text-teal-800 underline underline-offset-4 hover:text-teal-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700" href="/peptides-azerbaijan">Azerbaijan</Link></li>
              </ul>
            </div>
            <div lang="ru">
              <p className="text-sm text-slate-600">Русский</p>
              <ul className="flex flex-wrap gap-x-4">
                <li><Link className="inline-flex min-h-11 items-center rounded px-1 font-semibold text-teal-800 underline underline-offset-4 hover:text-teal-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700" href="/ru/peptidy-baku">Баку</Link></li>
                <li><Link className="inline-flex min-h-11 items-center rounded px-1 font-semibold text-teal-800 underline underline-offset-4 hover:text-teal-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700" href="/ru/peptidy-azerbaijan">Азербайджан</Link></li>
              </ul>
            </div>
          </div>
        </nav>
      </main>
      <Footer />
    </div>
  )
}
