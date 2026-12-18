import { findEditorialGuide, guideLabels, hasLibraryEdition, libraryAlternates, libraryLocales } from "@/content/core-guides"
import type { Locale } from "@/types"
import { getAllSlugs, getTopicBySlug } from "@/content/topics"
import { notFound, redirect } from "next/navigation"
import JournalingPractice from "@/components/JournalingPractice"
import { insomniaNotes } from "@/content/insomnia-localized"
import { sleepHygieneGuide } from "@/content/sleep-hygiene-localized"
import { mindfulnessGuides } from "@/content/mindfulness-guides"
import { getLocalizedJournaling, journalPageCopy } from "@/content/journaling-localized"
import Link from "next/link"

const CATEGORY_NAMES: Record<string, Record<Locale, string>> = {
  sleep: { zh: "睡眠", en: "Sleep", ms: "Tidur", ja: "睡眠", ko: "수면", th: "การนอนหลับ", es: "Sueño" },
  anxiety: { zh: "焦虑", en: "Anxiety", ms: "Kebimbangan", ja: "不安", ko: "불안", th: "ความกังวล", es: "Ansiedad" },
  grief_loss: { zh: "哀伤与失落", en: "Grief & Loss", ms: "Kesedihan & Kehilangan", ja: "悲しみと喪失", ko: "슬픔과 상실", th: "ความเศร้าและการสูญเสีย", es: "Duelo y Pérdida" },
  loneliness: { zh: "孤独", en: "Loneliness", ms: "Kesunyian", ja: "孤独", ko: "외로움", th: "ความเหงา", es: "Soledad" },
  self_worth: { zh: "自我价值", en: "Self-Worth", ms: "Harga Diri", ja: "自己価値", ko: "자존감", th: "คุณค่าในตนเอง", es: "Autoestima" },
  relationships: { zh: "人际关系", en: "Relationships", ms: "Hubungan", ja: "人間関係", ko: "관계", th: "ความสัมพันธ์", es: "Relaciones" },
  identity: { zh: "身份认同", en: "Identity", ms: "Identiti", ja: "アイデンティティ", ko: "정체성", th: "อัตลักษณ์", es: "Identidad" },
  mindfulness: { zh: "正念", en: "Mindfulness", ms: "Kesedaran", ja: "マインドフルネス", ko: "마음챙김", th: "การมีสติ", es: "Atención Plena" },
  emotional_health: { zh: "情绪健康", en: "Emotional Health", ms: "Kesihatan Emosi", ja: "感情的健康", ko: "정서 건강", th: "สุขภาพทางอารมณ์", es: "Salud Emocional" },
}

export const dynamic = "force-static"

export async function generateStaticParams() {
  const slugs = getAllSlugs()
  const langs: Locale[] = ["zh", "en", "ms", "ja", "ko", "th", "es"]
  const params: { lang: string; slug: string }[] = []
  for (const lang of langs) {
    for (const slug of slugs) {
      params.push({ lang, slug })
    }
  }
  return params
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params
  const locale = lang as Locale
  if (!libraryLocales.includes(locale)) return {}
  const topic = getTopicBySlug(slug, locale)
  if (!topic || !hasLibraryEdition(locale, slug)) return {}
  const catName = CATEGORY_NAMES[topic.category]?.[locale] || topic.category
  const suffix = locale === "zh" ? "心理健康指南" : locale === "ms" ? "Panduan Kesihatan Mental" : locale === "ja" ? "メンタルヘルスガイド" : locale === "ko" ? "정신 건강 가이드" : locale === "th" ? "คู่มือสุขภาพจิต" : locale === "es" ? "Guía de Salud Mental" : "Mental Health Guide"
  const guideCopy = findEditorialGuide(locale, slug)?.copy ?? (slug === "journaling" ? journalPageCopy[locale] : slug === "sleep-hygiene" ? sleepHygieneGuide[locale] : slug === "insomnia" ? insomniaNotes[locale] : undefined)
  const description = guideCopy?.[1] ?? topic.description
  const seoTitle = guideCopy ? `${guideCopy[0]} | DeepCalm AI` : `${topic.title} | ${catName} ${suffix} - DeepCalm AI`
  return {
    title: seoTitle,
    description,
    keywords: topic.keywords,
    metadataBase: new URL("https://deepcalm-ai.com"),
    alternates: {
      canonical: `https://deepcalm-ai.com/${lang}/library/${slug}`,
      languages: libraryAlternates(slug),
    },
    openGraph: { title: seoTitle, description },
  }
}

export default async function LibraryDetailPage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params
  const locale = lang as Locale
  if (!libraryLocales.includes(locale)) notFound()
  const topic = getTopicBySlug(slug, locale)
  if (!topic) notFound()
  if (!hasLibraryEdition(locale, slug)) {
    if (locale !== "en" && hasLibraryEdition("en", slug)) redirect(`/en/library/${slug}`)
    notFound()
  }

  const editorial = findEditorialGuide(locale, slug)
  if (editorial) {
    const [title, intro, practice, example, limit] = editorial.copy
    const [practiceLabel, exampleLabel, toolLabel, sourceLabel] = guideLabels[locale]
    const [sourceName, sourceUrl, toolPath] = editorial.source
    return (
      <main data-ambient-in-flow className="relative z-10 mx-auto max-w-3xl px-4 pb-12 pt-24 sm:px-6">
        <article data-core-guide={slug} className="break-words rounded-3xl border border-[#bacfc3] bg-[#f8fcf9] p-5 text-[#17352a] sm:p-9">
          <h1 className="text-balance text-3xl font-bold leading-tight sm:text-4xl">{title}</h1>
          <p className="mt-3 leading-relaxed text-[#375e4e]">{intro}</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <section className="min-w-0 rounded-2xl border border-[#bacfc3] bg-white p-4">
              <h2 className="font-bold">{practiceLabel}</h2>
              <p className="mt-2 leading-relaxed">{practice}</p>
              <Link data-guide-tool href={`/${locale}/${toolPath}`} className="mt-3 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">{toolLabel} →</Link>
            </section>
            <section className="min-w-0 rounded-2xl bg-[#e5f0e9] p-4">
              <h2 className="font-bold">{exampleLabel}</h2>
              <p className="mt-2 leading-relaxed">{example}</p>
            </section>
          </div>
          <p className="mt-5 text-sm leading-relaxed text-[#375e4e]">{limit}</p>
          <p className="mt-4 border-t border-[#bacfc3] pt-4 text-sm"><a data-guide-source className="font-semibold underline underline-offset-4" href={sourceUrl}>{sourceLabel}: {sourceName}</a></p>
        </article>
      </main>
    )
  }

  if (slug === "insomnia") {
    const [title, intro, recordTitle, recordNight, recordDay, sampleTitle, sample, helpTitle, help, download, source] = insomniaNotes[locale]
    return (
      <main data-ambient-in-flow className="relative z-10 mx-auto max-w-3xl px-4 pb-12 pt-24 sm:px-6">
        <article className="rounded-3xl border border-[#d4ded5] bg-[#faf9f3] p-5 leading-relaxed text-[#1e332a] sm:p-10">
          <h1 className="break-words text-3xl font-bold leading-tight sm:text-4xl">{title}</h1>
          <p className="mt-4 text-lg">{intro}</p>
          <h2 className="mt-8 text-xl font-bold">{recordTitle}</h2>
          <p className="mt-3">{recordNight}</p>
          <p className="mt-2">{recordDay}</p>
          <section className="mt-6 rounded-2xl bg-[#e5eee5] p-5">
            <h2 className="text-lg font-bold">{sampleTitle}</h2>
            <p className="mt-2">{sample}</p>
          </section>
          <a className="mt-5 inline-flex min-h-11 items-center rounded-xl bg-[#215640] px-4 py-2 font-semibold text-white focus-visible:outline focus-visible:outline-offset-4 focus-visible:outline-[#215640]" href={`/${locale}/downloads/sleep-diary.csv`} download>{download}</a>
          <h2 className="mt-8 text-xl font-bold">{helpTitle}</h2>
          <p className="mt-2">{help}</p>
          <p className="mt-7 border-t border-[#d4ded5] pt-4 text-sm">
            <a className="text-[#215640] underline underline-offset-4" href="https://www.nhlbi.nih.gov/health/insomnia/diagnosis">{source}</a>
          </p>
        </article>
      </main>
    )
  }

  if (slug === "sleep-hygiene") {
    const [title, summary, stepsTitle, step1, step2, step3, exampleTitle, example, sourceLabel, windDown, tools] = sleepHygieneGuide[locale]
    return (
      <main data-ambient-in-flow className="relative z-10 mx-auto max-w-3xl px-4 pb-12 pt-24 sm:px-6">
        <article className="rounded-3xl border border-[#d4ded5] bg-[#faf9f3] p-5 text-[#1e332a] sm:p-10">
          <h1 className="break-words text-3xl font-bold leading-tight sm:text-4xl">{title}</h1>
          <p className="mt-4 text-lg leading-relaxed">{summary}</p>
          <h2 className="mt-8 text-xl font-bold">{stepsTitle}</h2>
          <ol className="mt-3 list-decimal space-y-3 pl-6 leading-relaxed">
            {[step1, step2, step3].map(step => <li key={step}>{step}</li>)}
          </ol>
          <section className="mt-8 rounded-2xl bg-[#e5eee5] p-5">
            <h2 className="text-lg font-bold">{exampleTitle}</h2>
            <p className="mt-2 leading-relaxed">{example}</p>
          </section>
          <div className="mt-6 flex flex-col gap-4">
            <Link className="font-semibold text-[#215640] underline underline-offset-4" href={`/${locale}/wind-down`}>{windDown}</Link>
            <Link className="font-semibold text-[#215640] underline underline-offset-4" href={`/${locale}/tools`}>{tools}</Link>
          </div>
          <p className="mt-7 border-t border-[#d4ded5] pt-4 text-sm">
            <a className="text-[#215640] underline underline-offset-4" href="https://www.nhlbi.nih.gov/health/insomnia/treatment">{sourceLabel}</a>
          </p>
        </article>
      </main>
    )
  }

  if (slug === "journaling") {
    const content = getLocalizedJournaling(locale) ?? ((locale === "zh" || locale === "en") ? mindfulnessGuides.journaling[locale] : undefined)
    if (!content) notFound()
    const [title, description] = journalPageCopy[locale]
    return <JournalingPractice locale={locale} title={title} description={description} content={content} references={topic.references ?? []} />
  }

  notFound()
}
