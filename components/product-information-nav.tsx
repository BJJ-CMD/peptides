"use client"

import { BookOpen, ChevronDown, Download } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { getProductBookletLabels, listBookletsForLocale } from "@/lib/product-booklets"
import { cn } from "@/lib/utils"

export function ProductInformationNavDesktop() {
  const { locale } = useLanguage()
  const labels = getProductBookletLabels(locale)
  const booklets = listBookletsForLocale(locale)

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          "inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors outline-none",
          "hover:text-[#14B8A6] focus-visible:text-[#14B8A6] data-[state=open]:text-[#14B8A6]",
        )}
      >
        {labels.menu}
        <ChevronDown className="h-3.5 w-3.5 opacity-70" aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="min-w-[14rem]">
        <DropdownMenuLabel className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          {labels.downloadHint}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {booklets.length === 0 ? (
          <div className="px-2 py-2 text-sm text-muted-foreground">{labels.empty}</div>
        ) : (
          booklets.map((booklet) => (
            <DropdownMenuItem key={`${booklet.productId}-${booklet.locale}`} asChild>
              <a
                href={booklet.asset.src}
                download={booklet.asset.downloadFilename}
                className="cursor-pointer"
              >
                <Download className="h-4 w-4 text-[#14B8A6]" aria-hidden />
                <span>{booklet.label}</span>
              </a>
            </DropdownMenuItem>
          ))
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export function ProductInformationNavMobile({ onNavigate }: { onNavigate?: () => void }) {
  const { locale } = useLanguage()
  const labels = getProductBookletLabels(locale)
  const booklets = listBookletsForLocale(locale)

  return (
    <div className="mt-2 border-t border-gray-100 px-3 pt-3">
      <p className="flex items-center gap-2 px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#14B8A6]">
        <BookOpen className="h-3.5 w-3.5" aria-hidden />
        {labels.menu}
      </p>
      {booklets.length === 0 ? (
        <p className="px-3 py-2 text-sm text-slate-500">{labels.empty}</p>
      ) : (
        <div className="mt-1 flex flex-col gap-0.5">
          {booklets.map((booklet) => (
            <a
              key={`${booklet.productId}-${booklet.locale}`}
              href={booklet.asset.src}
              download={booklet.asset.downloadFilename}
              onClick={() => onNavigate?.()}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-[#14B8A6]"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gray-200/80 bg-[#FAFAFA] text-slate-500">
                <Download className="h-4 w-4" aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block">{booklet.label}</span>
                <span className="block text-xs font-normal text-slate-400">{labels.downloadHint}</span>
              </span>
            </a>
          ))}
        </div>
      )}
    </div>
  )
}
