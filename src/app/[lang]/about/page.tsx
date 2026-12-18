import { editorialCopy, publicEditorial } from "@/lib/editorial-copy"
import Link from "next/link"
import type { Locale } from "@/types"

const locales: Locale[] = ["zh", "en", "ms", "ja", "ko", "th", "es"]

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const locale = lang as Locale
  const suffix = locale === "zh" ? "关于我们" : locale === "ms" ? "Tentang Kami" : locale === "ja" ? "私たちについて" : locale === "ko" ? "소개" : locale === "th" ? "เกี่ยวกับเรา" : locale === "es" ? "Sobre Nosotros" : "About Us"
  const rawTitle = (publicEditorial[locale] ?? publicEditorial.en)[0]
  const seoTitle = rawTitle.includes("DeepCalm") ? `${rawTitle} | ${suffix}` : `${rawTitle} | ${suffix} - DeepCalm AI`
  return {
    title: seoTitle,
    description: (publicEditorial[locale] ?? publicEditorial.en)[1],
    metadataBase: new URL("https://deepcalm-ai.com"),
    alternates: {
      canonical: `https://deepcalm-ai.com/${lang}/about`,
      languages: {
        zh: "https://deepcalm-ai.com/zh/about",
        en: "https://deepcalm-ai.com/en/about",
        ms: "https://deepcalm-ai.com/ms/about",
        ja: "https://deepcalm-ai.com/ja/about",
        ko: "https://deepcalm-ai.com/ko/about",
        th: "https://deepcalm-ai.com/th/about",
        es: "https://deepcalm-ai.com/es/about",
      },
    },
    openGraph: {
      title: seoTitle,
      description: (publicEditorial[locale] ?? publicEditorial.en)[1],
    },
  }
}

export default async function AboutPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const d = publicEditorial[lang as Locale] ?? publicEditorial.en
  const copy = editorialCopy[lang as Locale] ?? editorialCopy.en

  const sections = [
    { title: d[2], desc: d[3] },
    { title: d[4], desc: d[5] },
    { title: d[6], desc: d[7] },
  ]

  return (
    <main className="min-h-screen bg-dc-deep text-dc-text">
      <section className="relative px-4 pt-20 pb-12 text-center">
        <div className="max-w-3xl mx-auto glass rounded-2xl p-6 sm:p-10 border border-dc-border/40">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">{d[0]}</h1>
          <p className="text-lg text-dc-muted/80 leading-relaxed">{d[1]}</p>
        </div>
      </section>

      {sections.map((s, i) => (
        <section key={i} className="px-4 py-10 max-w-4xl mx-auto">
          <div className="glass rounded-2xl p-6 sm:p-8 border border-dc-border/40">
            <h2 className="text-2xl sm:text-3xl font-semibold mb-4">{s.title}</h2>
            <p className="text-dc-muted/80 leading-relaxed whitespace-pre-line">{s.desc}</p>
          </div>
        </section>
      ))}

      <section className="mx-auto max-w-4xl px-4 py-10">
        <div className="glass rounded-2xl border border-dc-border/40 p-6 sm:p-8">
          <h2 className="mb-4 text-2xl font-semibold">{copy.references}</h2>
          <ul className="space-y-3 text-dc-muted">
            <li><a className="underline underline-offset-4" href="https://doi.org/10.5664/jcsm.8986">AASM · Clinical guideline for chronic insomnia in adults</a></li>
            <li><a className="underline underline-offset-4" href="https://www.nhs.uk/conditions/insomnia/">NHS · Insomnia</a></li>
            <li><a className="underline underline-offset-4" href="https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress/">NHS · Breathing exercises for stress</a></li>
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-12"><Link className="font-semibold underline underline-offset-4" href={`/${lang}/editorial-policy`}>{copy.editorial}</Link></section>
    </main>
  )
}
