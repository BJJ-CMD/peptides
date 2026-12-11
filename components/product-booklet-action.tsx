"use client"

import { BookOpen } from "lucide-react"
import { useBookletViewer } from "@/components/booklet-viewer"
import { useLanguage } from "@/components/language-provider"
import { getBookletForProduct, getProductBookletLabels } from "@/lib/product-booklets"
import type { AnalyticsSource } from "@/lib/site-analytics"
import { cn } from "@/lib/utils"

type Props = {
  productId: string
  source: AnalyticsSource
  className?: string
  size?: "sm" | "md"
  /**
   * `group` — show on parent card hover/focus; hide when idle (desktop).
   * `always` — parent owns visibility wrapper.
   */
  reveal?: "group" | "always"
}

/**
 * Teal CTA matching primary buttons. Soft pulse draws attention while visible.
 * Hover alone does not fire analytics — only a successful open in the viewer does.
 */
export function ProductBookletAction({
  productId,
  source,
  className,
  size = "md",
  reveal = "group",
}: Props) {
  const { locale } = useLanguage()
  const booklet = getBookletForProduct(productId, locale)
  const { openBooklet } = useBookletViewer()
  const labels = getProductBookletLabels(locale)

  if (!booklet) return null

  return (
    <button
      type="button"
      onClick={(event) => {
        event.preventDefault()
        event.stopPropagation()
        openBooklet(booklet, event.currentTarget, { source })
      }}
      className={cn(
        "booklet-cta-pulse inline-flex items-center gap-1.5 rounded-full bg-[#14B8A6] font-semibold text-white shadow-md",
        "transition-colors hover:bg-[#0f9f91]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6]/45 focus-visible:ring-offset-2",
        reveal === "always"
          ? "opacity-100"
          : "opacity-100 max-md:opacity-100 md:pointer-events-none md:opacity-0 md:group-hover:pointer-events-auto md:group-hover:opacity-100 md:group-focus-within:pointer-events-auto md:group-focus-within:opacity-100",
        size === "sm" ? "px-2.5 py-1 text-[10px]" : "px-3.5 py-1.5 text-xs",
        className,
      )}
      aria-label={`${labels.openBooklet}: ${booklet.label}`}
    >
      <BookOpen className={size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5"} aria-hidden />
      <span>{labels.openBooklet}</span>
    </button>
  )
}
