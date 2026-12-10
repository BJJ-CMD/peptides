"use client"

import type { ComponentProps } from "react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/components/language-provider"
import { cn } from "@/lib/utils"

type Props = Omit<ComponentProps<typeof Button>, "onClick" | "type" | "asChild"> & {
  productLabel: string
}

const WHATSAPP_NUMBER = "77773244837"

function buildWhatsappUrl(productLabel: string): string {
  const text = `Hello, I’m interested in this peptide:\n\n${productLabel}\n\nCan you share availability and details?`
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}

export function AddToCartRequestButton({ productLabel, className, children = "Send Request", ...rest }: Props) {
  const { locale } = useLanguage()
  const href = buildWhatsappUrl(productLabel)
  const helperText =
    locale === "ru"
      ? "Вы будете перенаправлены в WhatsApp для завершения запроса"
      : "You'll be redirected to WhatsApp to complete your request"

  return (
    <div className="flex flex-col gap-1.5">
      {/* Use a real link — window.open is often blocked by desktop popup blockers. */}
      <Button
        asChild
        className={cn("h-14 rounded-xl bg-[#14B8A6] text-lg font-semibold text-white shadow-md hover:bg-[#0f9f91]", className)}
        {...rest}
      >
        <a href={href} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      </Button>
      <p className="text-center text-xs leading-snug text-slate-500">
        {helperText}
      </p>
    </div>
  )
}
