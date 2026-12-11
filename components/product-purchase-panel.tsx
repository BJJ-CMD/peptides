"use client"

import { useMemo, useState } from "react"
import { Minus, Plus } from "lucide-react"
import { AddToCartRequestButton } from "@/components/add-to-cart-request-button"
import { DisplayPrice, useDisplayCurrency } from "@/components/display-currency"
import { useLanguage } from "@/components/language-provider"
import { Badge } from "@/components/ui/badge"
import type { Product } from "@/lib/products"
import { formatEstimatedAzn, formatUsd } from "@/lib/currency"
import {
  getLocalizedPeptideDosage,
  getLocalizedPeptideName,
  getLocalizedPeptideShortDescription,
} from "@/lib/product-translations"

interface ProductPurchasePanelProps {
  product: Product
}

type DosageOption = { dosage: string; price: number }

const DOSAGE_OPTIONS_BY_PRODUCT: Record<string, DosageOption[]> = {
  // AZN targets: 20→350, 30→400, 40→450, 50→500, 60→550
  "retatrutide-20mg": [
    { dosage: "20 mg", price: 205.88 },
    { dosage: "30 mg", price: 235 },
    { dosage: "40 mg", price: 264.7 },
    { dosage: "50 mg", price: 294 },
    { dosage: "60 mg", price: 323 },
  ],
  tirzepatide: [
    { dosage: "40 mg", price: 148 },
    { dosage: "50 mg", price: 177 },
    { dosage: "60 mg", price: 206 },
  ],
}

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
  "vip-10mg": [
    "Сигнальные пути рецепторов VPAC",
    "Исследования иммунных клеток",
    "Физиология сосудов",
  ],
  tirzepatide: [
    "Активация рецепторов ГИП и ГПП-1",
    "Исследования регуляции уровня глюкозы",
    "Исследования регуляции аппетита",
  ],
  "hgh-frag-176-191-5mg": [
    "Фрагмент гормона роста",
    "Исследования липидного обмена",
    "Биология жировых клеток",
  ],
  "p21-10mg": [
    "Нейротрофическая сигнализация",
    "Исследования нейрогенеза",
    "Исследования синапсов",
  ],
  "cjc-1295-ipamorelin": [
    "Исследования аналога GHRH",
    "Исследования секретагога GH",
    "Эндокринная сигнализация",
  ],
  kpv: [
    "Фрагмент α-MSH",
    "Исследования воспалительной сигнализации",
    "Эпителиальные клеточные модели",
  ],
  "testagen-20mg": [
    "Исследования биорегуляторов",
    "Модели репродуктивных тканей",
    "Эндокринная сигнализация",
  ],
  "klow-80mg": [
    "Многокомпонентная смесь",
    "Исследования восстановления тканей",
    "Исследования кожных путей",
  ],
  "kisspeptin-10mg": [
    "Исследования нейропептидов",
    "Модели пути GnRH",
    "Репродуктивная эндокринная сигнализация",
  ],
  "hgh-191aa-24iu": [
    "Исследования рецепторов GH",
    "Модели пути IGF-1",
    "Эндокринная сигнализация",
  ],
  "pt-141-10mg": [
    "Исследования рецепторов меланокортина",
    "Модели ЦНС-путей",
    "Автономная сигнализация",
  ],
  "dihexa-10mg": [
    "Исследования синаптической сигнализации",
    "Модели когнитивных путей",
    "Исследования, связанные с HGF",
  ],
  "igf-1-lr3-1mg": [
    "Исследования рецепторов IGF",
    "Модели путей роста клеток",
    "Исследования анаболической сигнализации",
  ],
  "follistatin-1mg": [
    "Исследования пути миостатина",
    "Модели мышечной сигнализации роста",
    "Связывание лигандов TGF-β",
  ],
}

function localizeAmountLabel(label: string, locale: "en" | "ru"): string {
  if (locale !== "ru") return label
  return label.replace(/\bmg\b/gi, "мг").replace(/\bml\b/gi, "мл")
}

export function ProductPurchasePanel({ product }: ProductPurchasePanelProps) {
  const { locale } = useLanguage()
  const { currency } = useDisplayCurrency()
  const dosageOptions = DOSAGE_OPTIONS_BY_PRODUCT[product.id]
  const hasDosageOptions = Boolean(dosageOptions?.length)
  const isBacteriostaticWater = product.id === "bacteriostatic-water"
  const [selectedDosage, setSelectedDosage] = useState(dosageOptions?.[0]?.dosage ?? "20 mg")
  const [selectedVolume, setSelectedVolume] = useState("3 ml")
  const [quantity, setQuantity] = useState(1)

  const selectedDosageOption = useMemo(() => {
    if (!dosageOptions?.length) return null
    return dosageOptions.find((option) => option.dosage === selectedDosage) ?? dosageOptions[0]
  }, [dosageOptions, selectedDosage])

  const selectedVolumeOption = useMemo(() => {
    if (!isBacteriostaticWater) return null
    return bacteriostaticWaterOptions.find((option) => option.dosage === selectedVolume) ?? bacteriostaticWaterOptions[0]
  }, [isBacteriostaticWater, selectedVolume])

  const name = getLocalizedPeptideName(product, locale)
  const displayDosage = localizeAmountLabel(
    selectedDosageOption?.dosage ??
      selectedVolumeOption?.dosage ??
      getLocalizedPeptideDosage(product, locale),
    locale,
  )
  const displayPrice = selectedDosageOption?.price ?? selectedVolumeOption?.price ?? product.price
  const description = getLocalizedPeptideShortDescription(product.id, product.shortDescription, locale)
  const benefits = locale === "ru" ? (RU_BENEFITS[product.id] ?? product.benefits) : product.benefits
  const priceOnRequest = locale === "ru" ? "Цена по запросу" : "Price on request"
  const requestPrice =
    displayPrice > 0
      ? currency === "AZN"
        ? formatEstimatedAzn(displayPrice, locale)
        : formatUsd(displayPrice)
      : priceOnRequest
  const optionPriceLabel = (usd: number) =>
    usd > 0 ? (currency === "AZN" ? formatEstimatedAzn(usd, locale) : formatUsd(usd)) : priceOnRequest
  const t = locale === "ru"
    ? {
        selectDosage: "Выберите дозировку",
        selectVolume: "Выберите объем",
        decrease: "Уменьшить количество",
        increase: "Увеличить количество",
        sendRequest: "Отправить запрос",
        researchOnly: "Только для лабораторного использования",
      }
    : {
        selectDosage: "Select dosage",
        selectVolume: "Select volume",
        decrease: "Decrease quantity",
        increase: "Increase quantity",
        sendRequest: "Send Request",
        researchOnly: "For laboratory use only",
      }

  return (
    <div className="flex flex-col">
      <h1 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl">{name}</h1>
      <p className="mt-3 text-sm font-medium text-amber-800">{t.researchOnly}</p>
      {displayDosage ? <p className="mt-1 text-lg text-muted-foreground">{displayDosage}</p> : null}
      <p className="mt-4 text-foreground">{description}</p>

      {hasDosageOptions && dosageOptions && (
        <div className="mt-5">
          <p className="text-sm font-medium text-foreground">{t.selectDosage}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {dosageOptions.map((option) => {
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
                  {localizeAmountLabel(option.dosage, locale)} - {optionPriceLabel(option.price)}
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
                  {localizeAmountLabel(option.dosage, locale)} - {optionPriceLabel(option.price)}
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
          productLabel={
            displayDosage
              ? `${name} (${displayDosage}, ${requestPrice}) x${quantity}`
              : `${name} (${requestPrice}) x${quantity}`
          }
          size="lg"
          className="flex-1 sm:flex-none sm:px-12"
        >
          {t.sendRequest}
        </AddToCartRequestButton>
      </div>
    </div>
  )
}
