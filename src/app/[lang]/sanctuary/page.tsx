import SanctuaryPage from "@/components/SanctuaryPage"
import { getDict, tt } from "@/lib/getDict"
import { sanctuaryCopy } from "@/lib/sanctuary-copy"
import { notFound } from "next/navigation"
import type { Locale } from "@/types"

const locales = Object.keys(sanctuaryCopy) as Locale[]
const origin = "https://deepcalm-ai.com"

function getLocale(lang: string): Locale {
  if (!locales.includes(lang as Locale)) notFound()
  return lang as Locale
}

export async function generateStaticParams() {
  return locales.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const locale = getLocale((await params).lang)
  const [name, description] = sanctuaryCopy[locale]
  const title = `${name} | DeepCalm AI`
  const canonical = `${origin}/${locale}/sanctuary`
  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical,
      languages: Object.fromEntries(locales.map((lang) => [lang, `${origin}/${lang}/sanctuary`])),
    },
    openGraph: { title, description, url: canonical },
  }
}

export default async function SanctuaryRoute({ params }: { params: Promise<{ lang: string }> }) {
  const lang = getLocale((await params).lang)
  const dict = getDict(lang)
  const [heroTitle, heroSubtitle] = sanctuaryCopy[lang]
  return <SanctuaryPage lang={lang} heroTitle={heroTitle} heroSubtitle={heroSubtitle}
    heroCtaText={tt(dict, "hero.cta")} />
}
