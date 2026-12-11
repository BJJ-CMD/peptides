"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
  type RefObject,
  type WheelEvent as ReactWheelEvent,
} from "react"
import { Minus, Plus, X } from "lucide-react"
import { useLanguage } from "@/components/language-provider"
import { getProductBookletLabels, type ResolvedProductBooklet } from "@/lib/product-booklets"
import { cn } from "@/lib/utils"

type BookletViewerContextValue = {
  openBooklet: (booklet: ResolvedProductBooklet, trigger?: HTMLElement | null) => void
  closeBooklet: () => void
}

const BookletViewerContext = createContext<BookletViewerContextValue | null>(null)

const MIN_SCALE = 1
const MAX_SCALE = 4
const ZOOM_STEP = 0.35

export function useBookletViewer() {
  const ctx = useContext(BookletViewerContext)
  if (!ctx) throw new Error("useBookletViewer must be used within BookletViewerProvider")
  return ctx
}

type Transform = { scale: number; x: number; y: number }

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n))
}

function clampPan(next: Transform, viewport: DOMRect, natural: { w: number; h: number }): Transform {
  if (natural.w <= 0 || natural.h <= 0 || viewport.width <= 0 || viewport.height <= 0) return next

  const fit = Math.min(viewport.width / natural.w, viewport.height / natural.h)
  const displayW = natural.w * fit * next.scale
  const displayH = natural.h * fit * next.scale
  const maxX = Math.max(0, (displayW - viewport.width) / 2)
  const maxY = Math.max(0, (displayH - viewport.height) / 2)

  return {
    scale: next.scale,
    x: clamp(next.x, -maxX, maxX),
    y: clamp(next.y, -maxY, maxY),
  }
}

function BookletZoomStage({
  src,
  alt,
  zoomInLabel,
  zoomOutLabel,
  zoomInRef,
  zoomOutRef,
}: {
  src: string
  alt: string
  zoomInLabel: string
  zoomOutLabel: string
  zoomInRef: RefObject<HTMLButtonElement | null>
  zoomOutRef: RefObject<HTMLButtonElement | null>
}) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const [transform, setTransform] = useState<Transform>({ scale: 1, x: 0, y: 0 })
  const [isInteracting, setIsInteracting] = useState(false)
  const transformRef = useRef(transform)
  const naturalRef = useRef({ w: 0, h: 0 })
  const pointersRef = useRef(new Map<number, { x: number; y: number }>())
  const pinchRef = useRef<{ distance: number; scale: number } | null>(null)
  const dragRef = useRef<{ x: number; y: number; originX: number; originY: number } | null>(null)
  const lastTapRef = useRef<{ t: number; x: number; y: number } | null>(null)

  useEffect(() => {
    transformRef.current = transform
  }, [transform])

  useEffect(() => {
    setTransform({ scale: 1, x: 0, y: 0 })
    pointersRef.current.clear()
    pinchRef.current = null
    dragRef.current = null
    setIsInteracting(false)
  }, [src])

  const applyTransform = useCallback((next: Transform) => {
    const viewport = viewportRef.current?.getBoundingClientRect()
    if (!viewport) {
      setTransform(next)
      return
    }
    setTransform(clampPan(next, viewport, naturalRef.current))
  }, [])

  const zoomBy = useCallback(
    (delta: number, clientX?: number, clientY?: number) => {
      const viewport = viewportRef.current?.getBoundingClientRect()
      const current = transformRef.current
      const nextScale = clamp(Number((current.scale + delta).toFixed(2)), MIN_SCALE, MAX_SCALE)

      if (!viewport || nextScale === current.scale) {
        applyTransform({ ...current, scale: nextScale, ...(nextScale <= 1 ? { x: 0, y: 0 } : null) })
        return
      }

      const focusX = clientX ?? viewport.left + viewport.width / 2
      const focusY = clientY ?? viewport.top + viewport.height / 2
      const offsetX = focusX - (viewport.left + viewport.width / 2)
      const offsetY = focusY - (viewport.top + viewport.height / 2)
      const ratio = nextScale / current.scale

      applyTransform({
        scale: nextScale,
        x: nextScale <= 1 ? 0 : offsetX - (offsetX - current.x) * ratio,
        y: nextScale <= 1 ? 0 : offsetY - (offsetY - current.y) * ratio,
      })
    },
    [applyTransform],
  )

  const onWheel = useCallback(
    (event: ReactWheelEvent<HTMLDivElement>) => {
      event.preventDefault()
      const direction = event.deltaY > 0 ? -ZOOM_STEP : ZOOM_STEP
      zoomBy(direction, event.clientX, event.clientY)
    },
    [zoomBy],
  )

  const onPointerDown = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId)
    pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
    setIsInteracting(true)

    if (pointersRef.current.size === 2) {
      const pts = [...pointersRef.current.values()]
      const dx = pts[0].x - pts[1].x
      const dy = pts[0].y - pts[1].y
      pinchRef.current = {
        distance: Math.hypot(dx, dy) || 1,
        scale: transformRef.current.scale,
      }
      dragRef.current = null
      return
    }

    if (pointersRef.current.size === 1) {
      dragRef.current = {
        x: event.clientX,
        y: event.clientY,
        originX: transformRef.current.x,
        originY: transformRef.current.y,
      }
    }
  }, [])

  const onPointerMove = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (!pointersRef.current.has(event.pointerId)) return
      pointersRef.current.set(event.pointerId, { x: event.clientX, y: event.clientY })

      if (pointersRef.current.size === 2 && pinchRef.current) {
        const pts = [...pointersRef.current.values()]
        const dx = pts[0].x - pts[1].x
        const dy = pts[0].y - pts[1].y
        const distance = Math.hypot(dx, dy) || 1
        const nextScale = clamp(
          Number(((pinchRef.current.scale * distance) / pinchRef.current.distance).toFixed(2)),
          MIN_SCALE,
          MAX_SCALE,
        )
        applyTransform({
          scale: nextScale,
          x: nextScale <= 1 ? 0 : transformRef.current.x,
          y: nextScale <= 1 ? 0 : transformRef.current.y,
        })
        return
      }

      if (pointersRef.current.size === 1 && dragRef.current && transformRef.current.scale > 1) {
        const dx = event.clientX - dragRef.current.x
        const dy = event.clientY - dragRef.current.y
        applyTransform({
          scale: transformRef.current.scale,
          x: dragRef.current.originX + dx,
          y: dragRef.current.originY + dy,
        })
      }
    },
    [applyTransform],
  )

  const endPointer = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      const wasSingleFinger = pointersRef.current.size === 1 && !pinchRef.current
      const point = pointersRef.current.get(event.pointerId)
      pointersRef.current.delete(event.pointerId)

      if (wasSingleFinger && point && transformRef.current.scale <= 1.05) {
        const now = Date.now()
        const prev = lastTapRef.current
        if (prev && now - prev.t < 280 && Math.hypot(point.x - prev.x, point.y - prev.y) < 28) {
          zoomBy(1.5, point.x, point.y)
          lastTapRef.current = null
        } else {
          lastTapRef.current = { t: now, x: point.x, y: point.y }
        }
      }

      if (pointersRef.current.size < 2) pinchRef.current = null
      if (pointersRef.current.size === 0) {
        dragRef.current = null
        setIsInteracting(false)
      }
      if (pointersRef.current.size === 1) {
        const remaining = [...pointersRef.current.entries()][0]
        dragRef.current = {
          x: remaining[1].x,
          y: remaining[1].y,
          originX: transformRef.current.x,
          originY: transformRef.current.y,
        }
      }
    },
    [zoomBy],
  )

  const onDoubleClick = useCallback(
    (event: ReactMouseEvent<HTMLDivElement>) => {
      event.preventDefault()
      const current = transformRef.current
      if (current.scale > 1.05) {
        applyTransform({ scale: 1, x: 0, y: 0 })
        return
      }
      zoomBy(1.5, event.clientX, event.clientY)
    },
    [applyTransform, zoomBy],
  )

  return (
    <div className="relative flex min-h-0 flex-1 flex-col">
      <div
        ref={viewportRef}
        className="relative min-h-0 flex-1 touch-none overflow-hidden bg-[#F8FAFA]"
        onWheel={onWheel}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endPointer}
        onPointerCancel={endPointer}
        onDoubleClick={onDoubleClick}
      >
        <div className="flex h-full w-full items-center justify-center p-3 sm:p-5">
          {/* eslint-disable-next-line @next/next/no-img-element -- booklet assets are large locale posters */}
          <img
            src={src}
            alt={alt}
            draggable={false}
            onLoad={(event) => {
              naturalRef.current = {
                w: event.currentTarget.naturalWidth,
                h: event.currentTarget.naturalHeight,
              }
              applyTransform(transformRef.current)
            }}
            className="max-h-full max-w-full select-none rounded-lg object-contain shadow-sm"
            style={{
              transform: `translate3d(${transform.x}px, ${transform.y}px, 0) scale(${transform.scale})`,
              transformOrigin: "center center",
              transition: isInteracting ? "none" : "transform 120ms ease-out",
              cursor: transform.scale > 1 ? "grab" : "zoom-in",
            }}
          />
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2">
        <div className="pointer-events-auto flex items-center gap-1 rounded-xl border border-gray-200 bg-white p-1 shadow-md">
          <button
            ref={zoomOutRef}
            type="button"
            onClick={() => zoomBy(-ZOOM_STEP)}
            disabled={transform.scale <= MIN_SCALE}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition enabled:hover:bg-gray-50 enabled:hover:text-[#0d9488] disabled:opacity-35"
            aria-label={zoomOutLabel}
          >
            <Minus className="h-4 w-4" aria-hidden />
          </button>
          <span className="min-w-[3rem] text-center text-xs font-semibold tabular-nums text-slate-700">
            {Math.round(transform.scale * 100)}%
          </span>
          <button
            ref={zoomInRef}
            type="button"
            onClick={() => zoomBy(ZOOM_STEP)}
            disabled={transform.scale >= MAX_SCALE}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition enabled:hover:bg-gray-50 enabled:hover:text-[#0d9488] disabled:opacity-35"
            aria-label={zoomInLabel}
          >
            <Plus className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  )
}

export function BookletViewerProvider({ children }: { children: ReactNode }) {
  const { locale } = useLanguage()
  const labels = getProductBookletLabels(locale)
  const titleId = useId()
  const [booklet, setBooklet] = useState<ResolvedProductBooklet | null>(null)
  const triggerRef = useRef<HTMLElement | null>(null)
  const scrollYRef = useRef(0)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const zoomInRef = useRef<HTMLButtonElement>(null)
  const zoomOutRef = useRef<HTMLButtonElement>(null)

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
      if (event.key === "+" || event.key === "=") {
        event.preventDefault()
        zoomInRef.current?.click()
      }
      if (event.key === "-" || event.key === "_") {
        event.preventDefault()
        zoomOutRef.current?.click()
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
        <div
          className="fixed inset-0 z-[120] flex items-stretch justify-center p-0 sm:p-4 md:p-6"
          role="presentation"
        >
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
              "relative z-10 flex h-[100dvh] w-full max-w-none flex-col overflow-hidden bg-white shadow-2xl",
              "sm:h-[calc(100dvh-2rem)] sm:rounded-2xl sm:border sm:border-gray-200/80 md:h-[calc(100dvh-3rem)]",
            )}
          >
            <div className="flex items-center justify-between gap-3 border-b border-gray-100 px-4 py-3 sm:px-5">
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
            <BookletZoomStage
              src={booklet.asset.src}
              alt={booklet.asset.alt}
              zoomInLabel={labels.zoomIn}
              zoomOutLabel={labels.zoomOut}
              zoomInRef={zoomInRef}
              zoomOutRef={zoomOutRef}
            />
          </div>
        </div>
      ) : null}
    </BookletViewerContext.Provider>
  )
}
