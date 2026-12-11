import type { Metadata, Viewport } from 'next'
import { cookies, headers } from "next/headers"
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { BookletViewerProvider } from '@/components/booklet-viewer'
import { GoogleAnalytics } from '@/components/google-analytics'
import { CartRequestProvider } from '@/components/cart-request-provider'
import { ConsentGate } from '@/components/consent-gate'
import { Header } from '@/components/header'
import { CurrencyProvider } from "@/components/display-currency"
import { DISPLAY_CURRENCY_COOKIE, resolveDisplayCurrency } from "@/lib/currency"
import { LanguageProvider } from "@/components/language-provider"
import { RegionalDocumentLanguage } from "@/components/regional-document-language"
import { LOCALE_COOKIE_NAME, normalizeLocale } from "@/lib/locale"
import { SITE_URL } from "@/lib/site-url"
import { REGIONAL_LANGUAGE_HEADER } from "@/lib/regional-language"
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, organizationJsonLd } from "@/lib/social-links"
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Pure Amino Peptides',
  description: 'Clinical-grade research peptides with 99%+ purity.',
  icons: {
    icon: '/favicon.ico',
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'Pure Amino Peptides',
    description: 'Clinical-grade research peptides with 99%+ purity.',
    url: SITE_URL,
    siteName: 'Pure Amino Peptides',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pure Amino Peptides',
    description: 'High-purity laboratory-grade peptides.',
    images: ['/og-image.png'],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const [cookieStore, requestHeaders] = await Promise.all([cookies(), headers()])
  const locale = normalizeLocale(cookieStore.get(LOCALE_COOKIE_NAME)?.value)
  const currency = resolveDisplayCurrency(
    requestHeaders.get("x-vercel-ip-country"),
    cookieStore.get(DISPLAY_CURRENCY_COOKIE)?.value,
  )
  const regionalLanguage = requestHeaders.get(REGIONAL_LANGUAGE_HEADER)
  const documentLanguage = regionalLanguage === "en" || regionalLanguage === "ru" ? regionalLanguage : locale

  return (
    <html lang={documentLanguage} className="bg-background">
      <body className="min-h-screen bg-background font-sans antialiased">
        <RegionalDocumentLanguage fallbackLocale={locale} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <LanguageProvider initialLocale={locale}>
          <ConsentGate>
            <CartRequestProvider>
              <BookletViewerProvider>
                <CurrencyProvider initialCurrency={currency}>
                  <Header />
                  {children}
                </CurrencyProvider>
              </BookletViewerProvider>
            </CartRequestProvider>
          </ConsentGate>
        </LanguageProvider>
        <GoogleAnalytics />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
