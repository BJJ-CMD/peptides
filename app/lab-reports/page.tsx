import type { Metadata } from "next"
import { cookies } from "next/headers"
import Link from "next/link"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { LOCALE_COOKIE_NAME, normalizeLocale } from "@/lib/locale"
import { SITE_URL } from "@/lib/site-url"
import { FileSearch } from "lucide-react"

export const metadata: Metadata = {
  title: "Lab Reports",
  description: "How to request lab report information from Pure Amino Peptides.",
  alternates: {
    canonical: `${SITE_URL}/lab-reports`,
  },
}

export default async function LabReportsPage() {
  const locale = normalizeLocale((await cookies()).get(LOCALE_COOKIE_NAME)?.value)
  const isRu = locale === "ru"
  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFA]">
      <main className="flex-1">
        <div className="mx-auto w-full max-w-lg px-4 py-14 text-center sm:max-w-xl sm:px-6 sm:py-20 lg:py-24">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#14B8A6]/10 text-[#14B8A6]">
            <FileSearch className="h-6 w-6" strokeWidth={1.75} aria-hidden />
          </div>
          <h1 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{isRu ? "Лаб-отчеты" : "Lab Reports"}</h1>

          <div className="mt-10 rounded-2xl border border-gray-200/90 bg-white px-6 py-9 text-center shadow-[0_2px_12px_rgba(0,0,0,0.04)] sm:px-8 sm:py-10">
            <p className="text-[15px] leading-relaxed text-slate-600 sm:text-base sm:leading-[1.75]">
              {isRu
                ? "Чтобы запросить информацию о лабораторном отчёте, откройте страницу контактов и отправьте нам сообщение в WhatsApp. Укажите, какой отчёт вас интересует."
                : "To request lab report information, open the Contact page and send us a WhatsApp message. Let us know which report you’re asking about."}
            </p>
            <Button
              asChild
              className="mt-8 min-h-12 w-full max-w-sm whitespace-normal rounded-xl bg-[#14B8A6] text-base font-medium text-white shadow-sm transition-colors hover:bg-[#0f9f91]"
            >
              <Link href="/contact">{isRu ? "Связаться с нами по вопросу отчёта" : "Contact us about a lab report"}</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
