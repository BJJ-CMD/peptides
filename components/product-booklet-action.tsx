"use client"

import { BookOpen } from "lucide-react"
import { useBookletViewer } from "@/components/booklet-viewer"
import { useLanguage } from "@/components/language-provider"
import { getBookletForProduct, getProductBookletLabels } from "@/lib/product-booklets"
import { cn } from "@/lib/utils"

type Props = {
  productId: string
  className?: string
  /** Compact control for dense shop cards */
  size?: "sm" | "md"
  /**
   * `group` — reveal on parent card hover/focus (shop).
   * `always` — visibility controlled by parent (featured side-hover).
   */
  reveal?: "group" | "always"
}

/**
 * Opens the locale booklet overlay. Place inside a `group` card so desktop
 * hover/focus-within reveal stays continuous when moving onto this control.
 */
export function ProductBookletAction({
  productId,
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
        openBooklet(booklet, event.currentTarget)
      }}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-[#14B8A6]/30 bg-white/95 font-semibold text-[#0d9488] shadow-sm backdrop-blur-sm transition-all duration-200",
        "hover:border-[#14B8A6]/50 hover:bg-white hover:text-[#0f766e]",
        "focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6]/40 focus-visible:ring-offset-2",
        reveal === "always"
          ? "opacity-100"
          : "opacity-100 max-md:opacity-100 md:opacity-0 md:translate-y-1 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:translate-y-0 md:group-focus-within:opacity-100",
        size === "sm" ? "px-2.5 py-1 text-[10px]" : "px-3 py-1.5 text-xs",
        className,
      )}
      aria-label={`${labels.openBooklet}: ${booklet.label}`}
    >
      <BookOpen className={size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5"} aria-hidden />
      <span>{labels.openBooklet}</span>
    </button>
  )
}
