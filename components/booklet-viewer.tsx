"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react"
import { X } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { getProductBookletLabels, type ResolvedProductBooklet } from "@/lib/product-booklets"
import { cn } from "@/lib/utils"

type BookletViewerContextValue = {
  openBooklet: (booklet: ResolvedProductBooklet, trigger?: HTMLElement | null) => void
  closeBooklet: () => void
}

const BookletViewerContext = createContext<BookletViewerContextValue | null>(null)

export function useBookletViewer() {
  const ctx = useContext(BookletViewerContext)
  if (!ctx) throw new Error("useBookletViewer must be used within BookletViewerProvider")
  return ctx
}

export function BookletViewerProvider({ children }: { children: ReactNode }) {
  const { locale } = useLanguage()
  const labels = getProductBookletLabels(locale)
  const titleId = useId()
  const [booklet, setBooklet] = useState<ResolvedProductBooklet | null>(null)
  const triggerRef = useRef<HTMLElement | null>(null)
  const scrollYRef = useRef(0)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  const closeBooklet = useCallback(() => {
    setBooklet(null)
  }, [])

  const openBooklet = useCallback((next: ResolvedProductBooklet, trigger?: HTMLElement | null) => {
    triggerRef.current = trigger ?? (document.activeElement instanceof HTMLElement ? document.activeElement : null)
    scrollYRef.current = window.scrollY
    setBooklet(next)
  }, [])

  useEffect(() => {
    if (!booklet) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeButtonRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        closeBooklet()
      }
    }
    window.addEventListener("keydown", onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKeyDown)
      window.scrollTo({ top: scrollYRef.current })
      const trigger = triggerRef.current
      if (trigger && document.contains(trigger)) {
        trigger.focus()
      }
    }
  }, [booklet, closeBooklet])

  return (
    <BookletViewerContext.Provider value={{ openBooklet, closeBooklet }}>
      {children}
      {booklet ? (
        <div className="fixed inset-0 z-[120] flex items-stretch justify-center p-3 sm:p-6 md:p-8" role="presentation">
          <button
            type="button"
            className="absolute inset-0 bg-slate-950/65 backdrop-blur-[2px]"
            aria-label={labels.closeBooklet}
            onClick={closeBooklet}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className={cn(
              "relative z-10 flex h-full max-h-full w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-white shadow-2xl",
            )}
          >
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-gray-100 px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <p id={titleId} className="truncate text-sm font-semibold text-slate-900 sm:text-base">
                  {labels.viewerTitle}: {booklet.label}
                </p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeBooklet}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gray-200 bg-white text-slate-600 transition-colors hover:border-[#14B8A6]/35 hover:text-[#0d9488] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14B8A6]/40"
                aria-label={labels.closeBooklet}
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            </div>
            <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#F8FAFA] p-2 sm:p-3">
              {/* eslint-disable-next-line @next/next/no-img-element -- booklet assets are large locale posters */}
              <img
                src={booklet.asset.src}
                alt={booklet.asset.alt}
                className="mx-auto block h-auto max-h-full w-auto max-w-full object-contain"
              />
            </div>
          </div>
        </div>
      ) : null}
    </BookletViewerContext.Provider>
  )
}
