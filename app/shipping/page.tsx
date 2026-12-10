import type { Metadata } from "next"
import { cookies } from "next/headers"
import Link from "next/link"
import { Footer } from "@/components/footer"
import { LOCALE_COOKIE_NAME, normalizeLocale } from "@/lib/locale"
import { SITE_URL } from "@/lib/site-url"
import { Truck } from "lucide-react"

export const metadata: Metadata = {
  title: "Shipping Information",
  description: "Delivery timelines and shipping details for Pure Amino Peptides.",
  alternates: {
    canonical: `${SITE_URL}/shipping`,
  },
}

export default async function ShippingPage() {
  const locale = normalizeLocale((await cookies()).get(LOCALE_COOKIE_NAME)?.value)
  const isRu = locale === "ru"
  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFA]">
      <main className="flex-1">
        <div className="mx-auto w-full max-w-lg px-4 py-14 text-center sm:max-w-xl sm:px-6 sm:py-20 lg:py-24">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#14B8A6]/10 text-[#14B8A6]">
            <Truck className="h-6 w-6" strokeWidth={1.75} aria-hidden />
          </div>
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{isRu ? "Информация о доставке" : "Shipping Information"}</h1>

          <div className="mt-10 rounded-2xl border border-gray-200/90 bg-white px-6 py-9 text-center shadow-[0_2px_12px_rgba(0,0,0,0.04)] sm:px-8 sm:py-10">
            <div className="space-y-5 text-[15px] leading-relaxed text-slate-600 sm:text-base sm:leading-[1.75]">
              <p>
                {isRu
                  ? "Мы обеспечиваем быструю и надежную доставку: большинство заказов приезжает в течение 48 часов."
                  : "We offer fast and reliable delivery, with most orders arriving within 48 hours."}
              </p>
              <p>
                {isRu
                  ? "Сроки доставки могут корректироваться в зависимости от вашего региона и индивидуальных запросов. Если нужны особые условия, свяжитесь с нами — мы постараемся помочь."
                  : "Delivery timing may be adjusted based on your location or specific requests. If you need special arrangements, feel free to contact us and we will do our best to accommodate."}
              </p>
            </div>
            <div className="mt-6 border-t border-gray-200 pt-5">
              <p className="text-sm leading-relaxed text-slate-600">
                {isRu
                  ? "Чтобы уточнить, доступна ли доставка и какие сроки возможны, укажите свой город и страну при обращении."
                  : "To check whether delivery is available and what timing may apply, include your city and country when you contact us."}
              </p>
              <Link className="inline-flex min-h-11 items-center rounded px-1 font-semibold text-teal-800 underline underline-offset-4 hover:text-teal-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700" href="/contact">
                {isRu ? "Связаться с нами по вопросу доставки" : "Contact us about shipping"}
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
