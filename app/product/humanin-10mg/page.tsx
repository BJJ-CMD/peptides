import type { Metadata } from "next"
import { cookies } from "next/headers"
import Image from "next/image"
import { Footer } from "@/components/footer"
import { LOCALE_COOKIE_NAME, normalizeLocale } from "@/lib/locale"

export const metadata: Metadata = {
  title: "Humanin 10 mg | Research Information",
  robots: { index: false, follow: false },
}

export default async function HumaninResearchPreview() {
  const ru = normalizeLocale((await cookies()).get(LOCALE_COOKIE_NAME)?.value) === "ru"
  return (
    <>
      <main className="mx-auto grid w-full max-w-5xl gap-8 px-4 py-10 md:grid-cols-2">
        <div className="relative aspect-square w-full max-w-sm overflow-hidden rounded-xl border bg-white">
          <Image src="/humanin.jpg" alt={ru ? "Изображение упаковки Humanin 10 мг" : "Humanin 10 mg packaging artwork"} fill sizes="(max-width: 420px) 92vw, 384px" className="object-contain" />
        </div>
        <article className="space-y-4">
          <p className="text-sm font-semibold text-teal-800">{ru ? "Черновик · Только для лабораторных исследований" : "Draft · Laboratory research only"}</p>
          <h1 className="text-3xl font-bold">{ru ? "Хуманин (Humanin), 10 мг" : "Humanin, 10 mg"}</h1>
          <p>{ru ? "Хуманин — пептид митохондриального происхождения. В доклинических работах его изучают в клеточных моделях стресса и программируемой гибели клеток. Такие исследования не доказывают эффективность у людей." : "Humanin is a mitochondrial-derived peptide studied in preclinical cell models of stress and programmed cell death. These studies do not establish effectiveness in humans."}</p>
          <p className="font-semibold">{ru ? "Не предназначен для применения у людей или животных." : "Not for human or veterinary use."}</p>
          <p><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC33469/" className="underline underline-offset-4">{ru ? "Исходное исследование на клеточных моделях" : "Original cell-model study"}</a></p>
        </article>
      </main>
      <Footer />
    </>
  )
}
