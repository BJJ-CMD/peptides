import type { Metadata } from "next"
import { ProductInformationPageClient } from "@/components/product-information-page-client"
import { SITE_URL } from "@/lib/site-url"

export const metadata: Metadata = {
  title: "Product Information | Pure Amino Peptides",
  description: "Download and view research peptide product information booklets.",
  alternates: {
    canonical: `${SITE_URL}/product-information`,
  },
}

export default function ProductInformationPage() {
  return <ProductInformationPageClient />
}
