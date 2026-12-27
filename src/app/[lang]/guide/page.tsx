import type { Locale } from "@/types"
import { getDict } from "@/lib/getDict"
import { getGuides, getGuideLocale } from "@/content/guides"
import { insomniaNotes } from "@/content/insomnia-localized"
import Link from "next/link"
import { ArrowRight, BookOpen } from "lucide-react"

export async function generateStaticParams() {
  return ["zh", "en", "ms", "ja", "ko", "th", "es"].map(lang => ({ lang }))
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const locale = lang as Locale
  const dict = await getDict(locale)
  const suffix = locale === "zh" ? "自助指南" : locale === "ms" ? "Panduan Bantuan Diri" : locale === "ja" ? "セルフヘルプガイド" : locale === "ko" ? "셀프헬프 가이드" : locale === "th" ? "คู่มือช่วยเหลือตนเอง" : locale === "es" ? "Guía de Autoayuda" : "Self-Help Guide"
  const seoTitle = `${dict.guide.meta_title} | ${suffix} - DeepCalm AI`
  return {
    title: seoTitle,
    description: dict.guide.meta_desc,
    metadataBase: new URL("https://deepcalm-ai.com"),
    alternates: {
      canonical: `https://deepcalm-ai.com/${lang}/guide`,
      languages: {
        zh: "https://deepcalm-ai.com/zh/guide",
        en: "https://deepcalm-ai.com/en/guide",
        ms: "https://deepcalm-ai.com/ms/guide",
        ja: "https://deepcalm-ai.com/ja/guide",
        ko: "https://deepcalm-ai.com/ko/guide",
        th: "https://deepcalm-ai.com/th/guide",
        es: "https://deepcalm-ai.com/es/guide",
      },
    },
    openGraph: {
      title: seoTitle,
      description: dict.guide.meta_desc,
    },
  }
}

export default async function GuidePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const locale = lang as Locale
  const dict = await getDict(locale)
  const guideLocale = getGuideLocale(lang)
  const usesFallback = lang !== guideLocale
  const guides = getGuides(guideLocale)
  const fallbackLanguage: Record<string, string> = { ja: "以下のガイドは英語版です。", ko: "아래 가이드는 영어로 제공됩니다.", th: "คู่มือด้านล่างเป็นภาษาอังกฤษ", es: "Las guías siguientes están en inglés." }

  return (
    <main data-ambient-in-flow className="relative z-10 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="bg-[#f8fcf9] rounded-2xl p-6 sm:p-8 border border-dc-border/40">
          <div className="flex items-center gap-3 mb-3">
            <BookOpen aria-hidden="true" className="w-7 h-7 text-[#215640]" />
            <h1 className="text-3xl sm:text-4xl font-bold text-[#17352a]">
              {dict.guide.title}
            </h1>
          </div>
          <p className="text-[#375e4e] text-base sm:text-lg leading-relaxed">
            {dict.guide.subtitle}
          </p>
          <Link
            href={`/${locale}/library/insomnia`}
            className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-md font-semibold text-[#215640] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            {insomniaNotes[locale][0]}
            <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
          </Link>
        </div>

        {usesFallback && <p className="mt-5 rounded-xl bg-[#f8fcf9] p-3 text-sm text-[#17352a]">{fallbackLanguage[lang] ?? "Guides available in English."}</p>}
        <div lang={usesFallback ? guideLocale : undefined} className="grid gap-6 sm:gap-8 sm:grid-cols-2 mt-10">
          {guides.map((guide) => (
            <Link
              key={guide.slug}
              href={`/${guideLocale}/guide/${guide.slug}`}
              className="group bg-[#f8fcf9] rounded-2xl p-6 border border-dc-border/40 hover:border-dc-accent/30 transition-colors"
            >
              <h2 className="text-lg font-semibold text-[#17352a] mt-2 group-hover:text-dc-accent transition-colors">
                {guide.title}
              </h2>
              <p className="text-[#375e4e] text-sm mt-2 leading-relaxed">{guide.description}</p>
              <span lang={usesFallback ? lang : undefined} className="inline-block text-dc-accent text-sm font-medium mt-4">
                {dict.guide.readMore} →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
