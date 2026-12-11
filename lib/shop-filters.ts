import type { Product } from "@/lib/products"
import { getAllProducts } from "@/lib/products"

/** Internal ids for shop filter checkboxes (aligned with UI labels in shop page). */
export type ShopFilterId =
  | "weight-loss"
  | "anti-aging"
  | "performance"
  | "muscle"
  | "cognitive"
  | "general-health"

export const SHOP_FILTER_OPTIONS: { id: ShopFilterId; label: string }[] = [
  { id: "weight-loss", label: "Weight Loss / Fat Burning" },
  { id: "anti-aging", label: "Anti-Aging / Longevity" },
  { id: "performance", label: "Performance / Recovery" },
  { id: "muscle", label: "Muscle Growth / Strength" },
  { id: "cognitive", label: "Brain / Cognitive" },
  { id: "general-health", label: "General Health" },
]

/**
 * Maps each catalog product to one or more shop categories for filtering.
 * Tags follow primary research themes (not therapeutic claims).
 */
const SHOP_CATEGORY_BY_PRODUCT_ID: Record<string, ShopFilterId[]> = {
  // Incretin / metabolic
  "retatrutide-20mg": ["weight-loss", "anti-aging"],
  tirzepatide: ["weight-loss", "anti-aging"],
  "hgh-frag-176-191-5mg": ["weight-loss", "anti-aging"],
  "tesamorelin-10mg": ["weight-loss", "anti-aging", "muscle"],

  // Tissue repair / recovery
  "bpc-157-10mg": ["performance", "muscle", "general-health"],
  "tb-500-10mg": ["performance", "muscle"],
  "wolverine-10mg": ["performance", "muscle"],

  // Mitochondrial / longevity
  "mots-c-10mg": ["anti-aging", "performance", "weight-loss"],
  "humanin-10mg": ["anti-aging", "general-health"],
  "ss-31-10mg": ["anti-aging", "performance"],
  "nad-plus-10mg": ["anti-aging", "cognitive", "performance"],
  "epithalon-10mg": ["anti-aging", "general-health"],

  // Skin / cosmetic research
  "glow-10mg": ["anti-aging", "general-health"],
  "klow-80mg": ["anti-aging", "general-health", "performance"],
  "ghk-cu-10mg": ["anti-aging", "general-health", "performance"],

  // Immune / neuropeptide / cognitive
  "vip-10mg": ["general-health"],
  "p21-10mg": ["cognitive"],
  "thymosin-alpha-10mg": ["general-health", "performance"],
  kpv: ["general-health", "performance"],
  "testagen-20mg": ["anti-aging", "general-health"],
  "kisspeptin-10mg": ["general-health", "anti-aging"],
  "hgh-191aa-24iu": ["muscle", "anti-aging", "performance"],
  "pt-141-10mg": ["general-health"],
  "dihexa-10mg": ["cognitive", "anti-aging"],
  "igf-1-lr3-1mg": ["muscle", "performance", "anti-aging"],
  "follistatin-1mg": ["muscle", "performance"],

  // GH-axis research
  "cjc-1295-ipamorelin": ["muscle", "anti-aging", "performance"],

  // Other
  "melanotan-2-10mg": ["general-health"],
  "bacteriostatic-water": ["general-health"],
}

export type ShopPeptideListing = Product & { shopCategories: ShopFilterId[] }

export function getShopPeptideListings(): ShopPeptideListing[] {
  return getAllProducts().map((p) => ({
    ...p,
    shopCategories: SHOP_CATEGORY_BY_PRODUCT_ID[p.id] ?? ["general-health"],
  }))
}

/**
 * Maps footer / marketing `?category=` slugs to internal shop filter ids.
 * Supports comma-separated values, e.g. `?category=fat-loss,longevity`
 */
const CATEGORY_SLUG_TO_FILTER: Record<string, ShopFilterId> = {
  "fat-loss": "weight-loss",
  "weight-loss": "weight-loss",
  recovery: "performance",
  longevity: "anti-aging",
  "anti-aging": "anti-aging",
  performance: "performance",
  muscle: "muscle",
  cognitive: "cognitive",
  "general-health": "general-health",
  general: "general-health",
}

export function shopFiltersFromCategoryParam(param: string | null | undefined): ShopFilterId[] {
  if (param == null || param === "") return []
  const raw = Array.isArray(param) ? param.join(",") : param
  const parts = raw
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter((s) => s.length > 0 && s !== "all" && s !== "bundles")
  const out: ShopFilterId[] = []
  for (const p of parts) {
    const id = CATEGORY_SLUG_TO_FILTER[p]
    if (id && !out.includes(id)) out.push(id)
  }
  return out
}
