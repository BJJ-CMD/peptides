import type { Metadata } from "next"
import { cookies } from "next/headers"
import Link from "next/link"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { LOCALE_COOKIE_NAME, normalizeLocale } from "@/lib/locale"
import { SITE_URL } from "@/lib/site-url"
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/social-links"
import { Instagram, Phone, Send } from "lucide-react"

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Reach Pure Amino Peptides via WhatsApp.",
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
}

export default async function ContactPage() {
  const locale = normalizeLocale((await cookies()).get(LOCALE_COOKIE_NAME)?.value)
  const isRu = locale === "ru"
  const channels = [
    {
      title: "WhatsApp",
      description: isRu ? "Основной канал связи" : "Main contact channel",
      placeholder: "+7 777 324 4837",
      buttonLabel: isRu ? "Написать в WhatsApp" : "Contact on WhatsApp",
      href: "https://wa.me/77773244837",
      icon: Phone,
      available: true,
    },
    {
      title: "Telegram",
      description: isRu ? "Скоро" : "Coming soon",
      placeholder: isRu ? "Скоро" : "Coming soon",
      buttonLabel: isRu ? "Скоро" : "Coming soon",
      icon: Send,
      available: false,
    },
    {
      title: "Instagram",
      description: isRu ? "Обновления каталога и контактная информация" : "Catalog updates and contact information",
      placeholder: INSTAGRAM_HANDLE,
      buttonLabel: isRu ? "Подписаться в Instagram" : "Follow us on Instagram",
      href: INSTAGRAM_URL,
      icon: Instagram,
      available: true,
    },
  ] as const

  return (
    <div className="flex min-h-screen flex-col bg-[#FAFAFA]">
      <main className="flex-1">
        <div className="mx-auto w-full max-w-lg px-4 py-14 text-center sm:max-w-xl sm:px-6 sm:py-20 lg:max-w-2xl lg:py-24">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#14B8A6]">{isRu ? "Свяжитесь с нами" : "Get in touch"}</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">{isRu ? "Контакты" : "Contact Us"}</h1>
          <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-slate-600 sm:text-lg">
            {isRu ? "По вопросам доставки и лабораторных отчётов напишите нам в WhatsApp." : "For shipping and lab report questions, message us on WhatsApp."}
          </p>

          <nav aria-label={isRu ? "Справочная информация" : "Support information"} className="mt-3 flex flex-wrap justify-center gap-x-4 text-sm">
            <Link className="inline-flex min-h-11 items-center rounded px-1 font-semibold text-teal-800 underline underline-offset-4 hover:text-teal-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700" href="/shipping">
                {isRu ? "Информация о доставке" : "Shipping information"}
              </Link>
            <Link className="inline-flex min-h-11 items-center rounded px-1 font-semibold text-teal-800 underline underline-offset-4 hover:text-teal-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700" href="/lab-reports">
                {isRu ? "Как запросить лабораторный отчёт" : "How to request a lab report"}
              </Link>
            <Link className="inline-flex min-h-11 items-center rounded px-1 font-semibold text-teal-800 underline underline-offset-4 hover:text-teal-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700" href="/refunds">
              {isRu ? "Политика возврата" : "Refund policy"}
            </Link>
          </nav>

          <div className="mt-7 flex flex-col gap-6 sm:mt-9 sm:gap-7">
            {channels.map((channel) => {
              const Icon = channel.icon
              return (
                <article
                  key={channel.title}
                  className="rounded-2xl border border-gray-200/90 bg-white px-6 py-8 text-center shadow-[0_2px_12px_rgba(0,0,0,0.04)] transition-all duration-200 hover:border-[#14B8A6]/25 hover:shadow-[0_8px_28px_rgba(20,184,166,0.12)] sm:px-8 sm:py-9"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#14B8A6]/10 text-[#14B8A6]">
                    <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden />
                  </div>
                  <h2 className="mt-5 text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">{channel.title}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500 sm:text-[15px]">{channel.description}</p>
                  <p className="mt-4 font-mono text-sm font-medium tracking-tight text-slate-700 sm:text-base">
                    {channel.placeholder}
                  </p>
                  {channel.available ? (
                    <Button
                      asChild
                      type="button"
                      className="mt-6 h-12 w-full rounded-xl bg-[#14B8A6] text-base font-medium text-white shadow-sm transition-colors hover:bg-[#0f9f91] sm:h-11"
                    >
                      <Link href={channel.href} target="_blank" rel="noopener noreferrer">
                        {channel.buttonLabel}
                      </Link>
                    </Button>
                  ) : (
                    <Button
                      type="button"
                      disabled
                      className="mt-6 h-12 w-full rounded-xl bg-slate-200 text-base font-medium text-slate-500 shadow-none hover:bg-slate-200 sm:h-11"
                    >
                      {channel.buttonLabel}
                    </Button>
                  )}
                </article>
              )
            })}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
