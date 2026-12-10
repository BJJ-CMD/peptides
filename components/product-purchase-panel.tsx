"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { Minus, Plus } from "lucide-react"
import { AddToCartRequestButton } from "@/components/add-to-cart-request-button"
import { DisplayPrice } from "@/components/display-currency"
import { useLanguage } from "@/components/language-provider"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Product } from "@/lib/products"
import { formatUsd } from "@/lib/currency"
import {
  getLocalizedPeptideDosage,
  getLocalizedPeptideName,
  getLocalizedPeptideShortDescription,
} from "@/lib/product-translations"

interface ProductPurchasePanelProps {
  product: Product
}

const retatrutideOptions = [
  { dosage: "20 mg", price: 210.99 },
]

const bacteriostaticWaterOptions = [
  { dosage: "3 ml", price: 5.99 },
  { dosage: "10 ml", price: 25 },
]

const RU_BENEFITS: Record<string, string[]> = {
  "humanin-10mg": [
    "Митохондриальная сигнализация",
    "Исследования окислительного стресса",
    "Механизмы выживания клеток",
  ],
}

/** Preview-only gate: no purchase/request CTA until market eligibility is confirmed. */
const SALES_DISABLED_PRODUCT_IDS = new Set(["humanin-10mg"])

export function ProductPurchasePanel({ product }: ProductPurchasePanelProps) {
  const { locale } = useLanguage()
  const isRetatrutide = product.id === "retatrutide-20mg"
  const isBacteriostaticWater = product.id === "bacteriostatic-water"
  const salesDisabled = SALES_DISABLED_PRODUCT_IDS.has(product.id)
  const [selectedDosage, setSelectedDosage] = useState("20 mg")
  const [selectedVolume, setSelectedVolume] = useState("3 ml")
  const [quantity, setQuantity] = useState(1)

  const selectedDosageOption = useMemo(() => {
    if (!isRetatrutide) return null
    return retatrutideOptions.find((option) => option.dosage === selectedDosage) ?? retatrutideOptions[0]
  }, [isRetatrutide, selectedDosage])

  const selectedVolumeOption = useMemo(() => {
    if (!isBacteriostaticWater) return null
    return bacteriostaticWaterOptions.find((option) => option.dosage === selectedVolume) ?? bacteriostaticWaterOptions[0]
  }, [isBacteriostaticWater, selectedVolume])

  const name = getLocalizedPeptideName(product, locale)
  const displayDosage =
    selectedDosageOption?.dosage ??
    selectedVolumeOption?.dosage ??
    getLocalizedPeptideDosage(product, locale)
  const displayPrice = selectedDosageOption?.price ?? selectedVolumeOption?.price ?? product.price
  const description = getLocalizedPeptideShortDescription(product.id, product.shortDescription, locale)
  const benefits = locale === "ru" ? (RU_BENEFITS[product.id] ?? product.benefits) : product.benefits
  const t = locale === "ru"
    ? {
        selectDosage: "Выберите дозировку",
        selectVolume: "Выберите объем",
        decrease: "Уменьшить количество",
        increase: "Увеличить количество",
        sendRequest: "Отправить запрос",
        researchOnly: "Только для лабораторных исследований. Не предназначен для применения у людей или животных.",
        salesHold:
          "Продажа пока не активирована: сначала нужно подтвердить допуск продукта для целевого рынка. Пока доступна только информационная страница.",
        contact: "Связаться",
      }
    : {
        selectDosage: "Select dosage",
        selectVolume: "Select volume",
        decrease: "Decrease quantity",
        increase: "Increase quantity",
        sendRequest: "Send Request",
        researchOnly: "For laboratory research use only. Not for human or veterinary use.",
        salesHold:
          "Sales are not enabled yet. Confirm market eligibility before activating requests. This preview is informational only.",
        contact: "Contact",
      }

  return (
    <div className="flex flex-col">
      <h1 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl">{name}</h1>
      <p className="mt-3 text-sm font-medium text-amber-800">{t.researchOnly}</p>
      <p className="mt-1 text-lg text-muted-foreground">{displayDosage}</p>
      <p className="mt-4 text-foreground">{description}</p>

      {isRetatrutide && (
        <div className="mt-5">
          <p className="text-sm font-medium text-foreground">{t.selectDosage}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {retatrutideOptions.map((option) => {
              const isSelected = option.dosage === selectedDosage
              return (
                <button
                  key={option.dosage}
                  type="button"
                  onClick={() => setSelectedDosage(option.dosage)}
                  className={`rounded-lg border px-3 py-1.5 text-sm transition-colors ${
                    isSelected
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-background text-foreground hover:border-primary/40"
                  }`}
                >
                  {option.dosage} - {formatUsd(option.price)}
                </button>
              )
            })}
          </div>
        </div>
      )}

      {isBacteriostaticWater && (
        <div className="mt-5">
          <p className="text-sm font-medium text-foreground">{t.selectVolume}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {bacteriostaticWaterOptions.map((option) => {
              const isSelected = option.dosage === selectedVolume
              return (
                <button
                  key={option.dosage}
                  type="button"
                  onClick={() => setSelectedVolume(option.dosage)}
                  className={`rounded-lg border px-3 py-1.5 text-sm transition-colors ${
                    isSelected
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-background text-foreground hover:border-primary/40"
                  }`}
                >
                  {option.dosage} - {formatUsd(option.price)}
                </button>
              )
            })}
          </div>
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        {benefits.map((benefit) => (
          <Badge key={benefit} variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/10">
            {benefit}
          </Badge>
        ))}
      </div>

      <div className="mt-6 text-3xl font-bold text-foreground">
        <DisplayPrice usd={displayPrice} />
      </div>

      {salesDisabled ? (
        <div className="mt-6 space-y-3 rounded-xl border border-amber-200/80 bg-amber-50/70 p-4">
          <p className="text-sm leading-relaxed text-amber-950">{t.salesHold}</p>
          <Button asChild variant="outline" className="h-11 rounded-xl">
            <Link href="/contact">{t.contact}</Link>
          </Button>
        </div>
      ) : (
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center rounded-lg border border-border">
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center text-muted-foreground hover:text-foreground disabled:opacity-40"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              disabled={quantity <= 1}
              aria-label={t.decrease}
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="flex h-10 w-12 items-center justify-center text-sm font-medium">{quantity}</span>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center text-muted-foreground hover:text-foreground"
              onClick={() => setQuantity((q) => Math.min(99, q + 1))}
              aria-label={t.increase}
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
          <AddToCartRequestButton
            productLabel={`${name} (${displayDosage}) x${quantity}`}
            size="lg"
            className="flex-1 sm:flex-none sm:px-12"
          >
            {t.sendRequest}
          </AddToCartRequestButton>
        </div>
      )}
    </div>
  )
}
