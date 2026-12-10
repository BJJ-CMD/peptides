import type { Locale } from "@/lib/locale"
import type { Product } from "@/lib/products"

type LocalizedDetailedBenefit = {
  title: string
  description: string
}

type LocalizedProductFields = {
  name?: string
  dosage?: string
  shortDescription?: string
  benefits?: string[]
  detailedBenefits?: LocalizedDetailedBenefit[]
}

const RU_PRODUCT_FIELDS: Record<string, LocalizedProductFields> = {
  "retatrutide-20mg": {
    shortDescription:
      "Тройной агонист рецепторов GLP-1, GIP и глюкагона, изучаемый для комплексной метаболической поддержки. Исследуется в контексте контроля аппетита, увеличения энергозатрат и поддержания здорового уровня глюкозы.",
  },
  "bpc-157-10mg": {
    shortDescription:
      "Body Protection Compound-157 — пентадекпептид, производный компонентов желудочного сока, исследуемый как тканезащитный пептид. Изучается для поддержки заживления мягких тканей, связок и сухожилий, а также путей восстановления ЖКТ и ангиогенеза.",
  },
  "tb-500-10mg": {
    shortDescription:
      "Фрагмент Thymosin Beta-4, исследуемый в контексте восстановления тканей и клеточной миграции. Изучается для поддержки восстановления после травм, контроля воспалительных процессов, ангиогенеза и восстановления мышц, сухожилий и связок.",
  },
  "wolverine-10mg": {
    shortDescription:
      "Синергетическая комбинация BPC-157 (5 мг) и TB-500 (5 мг) для расширенной поддержки восстановления. Исследуется для ускорения восстановления после травм, регенерации тканей, снижения воспаления и локального/системного заживления.",
  },
  "mots-c-10mg": {
    shortDescription:
      "Митохондриальный пептид из 16 аминокислот, исследуемый для регуляции метаболизма, клеточной энергетики и устойчивости к нагрузкам. Изучается в контексте сжигания жира, чувствительности к инсулину и метаболической гибкости.",
  },
  "humanin-10mg": {
    name: "Хуманин (Humanin)",
    dosage: "10 мг",
    shortDescription:
      "Хуманин — пептид митохондриального происхождения, который изучают в связи с реакцией клеток на стресс. В лабораторных исследованиях оценивают его влияние на выживаемость клеток при окислительном стрессе и на процессы, регулирующие программируемую гибель клеток.",
    benefits: [
      "Митохондриальная сигнализация",
      "Исследования окислительного стресса",
      "Механизмы выживания клеток",
    ],
    detailedBenefits: [
      {
        title: "Митохондриальная сигнализация",
        description:
          "Хуманин изучают как сигнальную молекулу, участвующую в реакции клеток на стресс.",
      },
      {
        title: "Окислительный стресс",
        description:
          "В клеточных моделях исследуют, как хуманин влияет на реакцию клеток на окислительное повреждение.",
      },
      {
        title: "Выживание клеток",
        description:
          "В доклинических исследованиях изучают его роль в процессах, регулирующих программируемую гибель клеток.",
      },
    ],
  },
  "glow-10mg": {
    shortDescription:
      "Многокомпонентный пептидный комплекс, изучаемый для поддержки качества кожи, клеточного обновления и косметических протоколов. Сочетает GHK-Cu, BPC-157 и TB-500 для исследований, связанных с коллагеном, восстановлением тканей и внешним видом кожи.",
  },
  "epithalon-10mg": {
    shortDescription:
      "Синтетический тетрапептид, исследуемый для клеточной регуляции, протоколов долголетия и восстановления. Также изучается в контексте экспрессии теломеразы, регуляции мелатонина, иммунной поддержки и стресс-устойчивости.",
  },
  "tesamorelin-10mg": {
    shortDescription:
      "Пептид, стимулирующий высвобождение гормона роста, исследуемый для метаболических путей, композиции тела и восстановления. Тезаморелин — синтетический аналог GHRH, изучаемый в контексте естественной стимуляции GH и снижения висцерального жира.",
  },
  "ss-31-10mg": {
    shortDescription:
      "Митохондриально-таргетный пептид, изучаемый для поддержки клеточной энергетики, окислительно-восстановительного баланса и восстановления. SS-31 (Elamipretide) исследуется как митохондриальный антиоксидант, связанный с поддержкой ATP-путей.",
  },
  "thymosin-alpha-10mg": {
    shortDescription:
      "Аналог тимического пептида, исследуемый для иммунных сигнальных путей, восстановления и клеточной регуляции. Изучается в контексте иммуномодуляции, ответа на инфекции, ангиогенеза, заживления тканей и контроля воспаления.",
  },
  "nad-plus-10mg": {
    shortDescription:
      "Ключевой метаболический кофермент, исследуемый для клеточной энергетики, редокс-баланса и путей здорового старения. NAD+ участвует в синтезе ATP, системах репарации ДНК и работе митохондрий.",
  },
  "melanotan-2-10mg": {
    shortDescription:
      "Пептид меланокортинового пути, исследуемый для рецепторной сигнализации, пигментации и клеточных ответов. Melanotan 2 изучается в контексте путей выработки меланина, связанных с реакцией загара.",
  },
  "ghk-cu-10mg": {
    shortDescription:
      "Медный пептидный комплекс, исследуемый для тканевой сигнализации, кожных путей и клеточного обновления. GHK-Cu изучается в контексте поддержки коллагена, антиоксидантных сигналов, противовоспалительных эффектов и протоколов по волосам.",
  },
  "bacteriostatic-water": {
    shortDescription:
      "Стерильная бактериостатическая вода для восстановления пептидов в контролируемых исследовательских протоколах.",
  },
}

export function getLocalizedPeptideShortDescription(
  peptideId: string,
  shortDescription: string,
  locale: Locale,
): string {
  if (locale !== "ru") return shortDescription
  return RU_PRODUCT_FIELDS[peptideId]?.shortDescription ?? shortDescription
}

export function getLocalizedPeptideName(product: Pick<Product, "id" | "name">, locale: Locale): string {
  if (locale !== "ru") return product.name
  return RU_PRODUCT_FIELDS[product.id]?.name ?? product.name
}

export function getLocalizedPeptideDosage(
  product: Pick<Product, "id" | "dosage">,
  locale: Locale,
): string {
  if (locale !== "ru") return product.dosage
  return RU_PRODUCT_FIELDS[product.id]?.dosage ?? product.dosage
}

export function getLocalizedPeptideBenefits(
  product: Pick<Product, "id" | "benefits">,
  locale: Locale,
): string[] {
  if (locale !== "ru") return product.benefits
  return RU_PRODUCT_FIELDS[product.id]?.benefits ?? product.benefits
}

export function getLocalizedPeptideDetailedBenefits(
  product: Pick<Product, "id" | "detailedBenefits">,
  locale: Locale,
): LocalizedDetailedBenefit[] {
  if (locale !== "ru") return product.detailedBenefits
  return RU_PRODUCT_FIELDS[product.id]?.detailedBenefits ?? product.detailedBenefits
}
