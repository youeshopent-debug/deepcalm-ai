import type { Locale } from "@/types"
import { getTopics } from "@/content/topics"
import { findEditorialGuide, libraryEditionLocale } from "@/content/core-guides"
import { insomniaNotes } from "@/content/insomnia-localized"
import { sleepHygieneGuide } from "@/content/sleep-hygiene-localized"
import { journalPageCopy } from "@/content/journaling-localized"
import { getDict, tt } from "@/lib/getDict"
import Breadcrumb from "@/components/Breadcrumb"
import LibraryFilterableGrid from "@/components/LibraryFilterableGrid"
import { CATEGORY_ORDER, CATEGORY_NAMES, categoryIcon } from "@/lib/library-constants"
import { BookOpen } from "lucide-react"

export function generateStaticParams() {
  const langs: Locale[] = ["zh", "en", "ms", "ja", "ko", "th", "es"]
  return langs.map((lang) => ({ lang }))
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const locale = lang as Locale
  const dict = getDict(locale)
  const en = getDict("en")
  const topicCount = getTopics(locale).length
  const localeTitles: Record<Locale, string> = {
    zh: `心理健康百科 | ${topicCount} 篇科学文章 - DeepCalm AI`,
    en: `Mental Health Encyclopedia | ${topicCount} Science-Backed Articles - DeepCalm AI`,
    ms: `Ensiklopedia Kesihatan Mental | ${topicCount} Artikel Saintifik - DeepCalm AI`,
    ja: `メンタルヘルス百科 | ${topicCount}の科学記事 - DeepCalm AI`,
    ko: `정신 건강 백과 | ${topicCount}개의 과학 기사 - DeepCalm AI`,
    th: `สารานุกรมสุขภาพจิต | ${topicCount} บทความวิทยาศาสตร์ - DeepCalm AI`,
    es: `Enciclopedia de Salud Mental | ${topicCount} Artículos Científicos - DeepCalm AI`,
  }
  const title = tt(dict, "library.title") || localeTitles[locale] || localeTitles.en
  const desc = tt(dict, "library.desc") || tt(en, "library.desc") || `Explore ${topicCount} science-backed articles on sleep, anxiety, mindfulness, and emotional health.`
  return {
    title,
    description: desc,
    metadataBase: new URL("https://deepcalm-ai.com"),
    alternates: {
      canonical: `https://deepcalm-ai.com/${lang}/library`,
      languages: {
        zh: "https://deepcalm-ai.com/zh/library", en: "https://deepcalm-ai.com/en/library", ms: "https://deepcalm-ai.com/ms/library",
        ja: "https://deepcalm-ai.com/ja/library", ko: "https://deepcalm-ai.com/ko/library", th: "https://deepcalm-ai.com/th/library", es: "https://deepcalm-ai.com/es/library",
      },
    },
    openGraph: { title, description: desc },
  }
}

const intro: Record<Locale, [string, string, string]> = {
  zh: ["深夜智慧馆", "个睡眠与情绪主题", "查找睡眠习惯、情绪记录和放松练习的入门指南。"],
  en: ["Library", "topics on sleep and emotional wellbeing", "Find practical guides to sleep habits, journaling, and relaxation."],
  ms: ["Perpustakaan", "topik tidur dan kesejahteraan emosi", "Temui panduan praktikal tentang tabiat tidur, jurnal dan relaksasi."],
  ja: ["ライブラリー", "の睡眠と心の健康に関するテーマ", "睡眠習慣、日記、リラクゼーションの実践ガイドを探せます。"],
  ko: ["자료실", "가지 수면 및 정서 건강 주제", "수면 습관, 감정 일기, 이완 연습에 관한 실용적인 안내를 찾아보세요."],
  th: ["คลังบทความ", "หัวข้อเรื่องการนอนและสุขภาวะทางอารมณ์", "ค้นหาคำแนะนำเรื่องพฤติกรรมการนอน การเขียนบันทึก และการผ่อนคลาย"],
  es: ["Biblioteca", "temas sobre sueño y bienestar emocional", "Encuentra guías prácticas sobre hábitos de sueño, escritura y relajación."],
}

export default async function LibraryPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  const locale = lang as Locale
  const dict = getDict(locale)
  const [libraryName, topicLabel, introText] = intro[locale] ?? intro.en

  const fallbackNotice: Record<Locale,string> = {"zh":"暂未提供本地化正文的主题会明确标注，并打开英文版本。","en":"Topics without a localized article are marked and open the English edition.","ms":"Topik yang belum mempunyai artikel setempat dilabel dan dibuka dalam bahasa Inggeris.","ja":"翻訳済みの本文がないテーマには表示があり、英語版が開きます。","ko":"현지 언어 본문이 없는 주제는 표시되며 영어판으로 연결됩니다.","th":"หัวข้อที่ยังไม่มีบทความภาษาไทยจะมีป้ายระบุและเปิดฉบับภาษาอังกฤษ","es":"Los temas aún no disponibles en este idioma están marcados y abren la versión inglesa."}
  const allTopics = getTopics(locale).map(topic=>{
    const edition=libraryEditionLocale(locale,topic.slug)
    const copy=edition===locale ? (findEditorialGuide(locale,topic.slug)?.copy ?? (topic.slug==="insomnia" ? insomniaNotes[locale] : topic.slug==="sleep-hygiene" ? sleepHygieneGuide[locale] : topic.slug==="journaling" ? journalPageCopy[locale] : undefined)) : undefined
    return {...topic, title:copy?.[0] ?? topic.title, hook:undefined, description:copy?.[1] ?? fallbackNotice[locale]}
  })
  const articleLocales=Object.fromEntries(allTopics.map(topic=>[topic.slug,libraryEditionLocale(locale,topic.slug)]))
  const topicCount = allTopics.length
  const categoriesWithTopics = CATEGORY_ORDER
    .map((cat) => ({ cat, topics: allTopics.filter(topic=>topic.category===cat) }))
    .filter(({ topics }) => topics.length > 0)

  const categories = CATEGORY_ORDER
    .map((cat) => {
      const topics = allTopics.filter(topic=>topic.category===cat)
      return {
        slug: cat,
        icon: categoryIcon[cat] || "📖",
        name: CATEGORY_NAMES[cat]?.[locale] || cat,
        count: topics.length,
      }
    })
    .filter((c) => c.count > 0)

  return (
    <div data-ambient-in-flow className="relative z-10 min-h-screen bg-nord-bg">
      <section className="py-20 sm:py-28 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-nord-card/50 via-nord-bg to-nord-bg pointer-events-none" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 rounded-2xl border border-white/15 bg-[#11251e] px-5 py-6 shadow-lg sm:px-8 sm:py-8">
            <div className="[&_ol]:flex-wrap [&_ol]:text-[#e7f0eb] [&_a:hover]:text-white [&_a:hover]:underline">
              <Breadcrumb
                items={[{ label: libraryName, href: `/${locale}/library` }]}
                locale={locale}
              />
            </div>

            <header className="text-center">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#b6e4cc] uppercase tracking-widest mb-3">
                <BookOpen className="w-3.5 h-3.5" />
                {libraryName}
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                {topicCount}{locale === "ja" ? "" : " "}{topicLabel}
              </h1>
              <p className="text-[#e7f0eb] max-w-2xl mx-auto leading-relaxed">
                {introText}
              </p>
              {Object.values(articleLocales).some(edition=>edition!==locale) && <p className="mt-2 text-sm text-[#d6e8df]">{fallbackNotice[locale]}</p>}
            </header>
          </div>

          <LibraryFilterableGrid
            categories={categories}
            allTopics={allTopics}
            categoriesWithTopics={categoriesWithTopics}
            locale={locale}
            articleLocales={articleLocales}
          />
        </div>
      </section>
    </div>
  )
}
