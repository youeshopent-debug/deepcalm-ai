import { findEditorialGuide, guideLabels } from "@/content/core-guides"
import type { Locale } from "@/types"
import { getAllSlugs, getTopicBySlug, getTopicContent } from "@/content/topics"
import { getRecommendations } from "@/lib/recommendation-engine"
import { getDict, tt } from "@/lib/getDict"
import { notFound } from "next/navigation"
import Breadcrumb from "@/components/Breadcrumb"
import LibraryCard from "@/components/LibraryCard"
import JournalingPractice from "@/components/JournalingPractice"
import { insomniaNotes } from "@/content/insomnia-localized"
import { sleepHygieneGuide } from "@/content/sleep-hygiene-localized"
import { journalPageCopy } from "@/content/journaling-localized"
import AiEntrance from "@/components/AiEntrance"
import ExternalReferences from "@/components/ExternalReferences"
import SsrAccordion from "@/components/SsrAccordion"
import KnowledgeMap from "@/components/KnowledgeMap"
import SleepStreakBadge from "@/components/SleepStreakBadge"
import PrintPdfButtons from "@/components/PrintPdfButtons"
import TableOfContents from "@/components/TableOfContents"
import { TopicJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd"
import { extractHeadings } from "@/lib/extractHeadings"
import Link from "next/link"
import { BookOpen } from "lucide-react"

const categoryIcon: Record<string, string> = {
  sleep: "🌙", anxiety: "🫀", grief_loss: "💧", loneliness: "🌊",
  self_worth: "✨", relationships: "💞", identity: "🎭",
  mindfulness: "🧘", emotional_health: "💪",
}

const categoryColors: Record<string, string> = {
  sleep: "from-indigo-500/10 to-purple-500/10",
  anxiety: "from-rose-500/10 to-orange-500/10",
  grief_loss: "from-slate-500/10 to-zinc-500/10",
  loneliness: "from-sky-500/10 to-teal-500/10",
  self_worth: "from-emerald-500/10 to-teal-500/10",
  relationships: "from-pink-500/10 to-rose-500/10",
  identity: "from-violet-500/10 to-blue-500/10",
  mindfulness: "from-amber-500/10 to-yellow-500/10",
  emotional_health: "from-red-500/10 to-rose-500/10",
}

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
  const topic = getTopicBySlug(slug, locale)
  if (!topic) return {}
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
      languages: {
        "x-default": `https://deepcalm-ai.com/zh/library/${slug}`,
        zh: `https://deepcalm-ai.com/zh/library/${slug}`, en: `https://deepcalm-ai.com/en/library/${slug}`, ms: `https://deepcalm-ai.com/ms/library/${slug}`,
        ja: `https://deepcalm-ai.com/ja/library/${slug}`, ko: `https://deepcalm-ai.com/ko/library/${slug}`, th: `https://deepcalm-ai.com/th/library/${slug}`, es: `https://deepcalm-ai.com/es/library/${slug}`,
      },
    },
    openGraph: { title: seoTitle, description },
  }
}

function renderGuideLine(line: string) {
  return line.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
    part.startsWith("**") && part.endsWith("**")
      ? <strong key={i}>{part.slice(2, -2)}</strong>
      : part
  )
}

export default async function LibraryDetailPage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params
  const locale = lang as Locale
  const topic = getTopicBySlug(slug, locale)
  if (!topic) notFound()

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

  const dict = getDict(locale)
  const dictEn = getDict("en")
  const dictZh = getDict("zh")
  const content = getTopicContent(slug, locale)
  if (slug === "journaling") {
    const [title, description] = journalPageCopy[locale]
    return <JournalingPractice locale={locale} title={title} description={description} content={content} references={topic.references ?? []} />
  }

  const catColor = categoryColors[topic.category] || "from-sky-500/10 to-sky-500/5"
  const icon = categoryIcon[topic.category] || "📖"
  const catName = CATEGORY_NAMES[topic.category]?.[locale] || topic.category

  const related = getRecommendations(slug, locale, 6)

  const t = (key: string, fallback: string) => tt(dict, key) || tt(dictEn, key) || tt(dictZh, key) || fallback

  const headings = extractHeadings(content)

  return (
    <div className="relative z-10 min-h-screen break-words bg-slate-50 [overflow-wrap:anywhere]">
      <section className="py-24 relative">
        <div aria-hidden="true" className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${catColor}`} />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: "Library", href: `/${locale}/library` },
              { label: catName, href: `/${locale}/library#${topic.category}` },
              { label: topic.title, href: `/${locale}/library/${slug}` },
            ]}
            locale={locale}
          />

          <div className="mb-10">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-700 uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5" />
              {catName}
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-3 mb-4">
              {icon} {topic.title}
            </h1>
            <p className="text-slate-600 leading-relaxed">{topic.description}</p>
          </div>

          {/* P3-B: 在沉浸模式中阅读 — 快捷入口 */}
          <div className="mt-4 text-center">
            <Link
              href={`/${locale}/sanctuary`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-900 text-sm font-medium border border-dc-accent/20 hover:border-dc-accent/40 transition-all"
            >
              🌙 {locale === "zh" ? "在沉浸模式中阅读" : locale === "ms" ? "Baca dalam Mod Imersif" : locale === "ja" ? "没入モードで読む" : locale === "ko" ? "몰입 모드로 읽기" : locale === "th" ? "อ่านในโหมดดื่มด่ำ" : locale === "es" ? "Leer en modo inmersivo" : "Read in Immersive Mode"}
            </Link>
          </div>

          <div className="lg:grid lg:grid-cols-[280px_1fr] lg:gap-8">
            {/* TOC Sidebar - desktop sticky, mobile collapsible */}
            <div className="lg:order-1">
              <TableOfContents headings={headings} locale={locale} />
            </div>

            {/* Main Content */}
            <div className="lg:order-2 min-w-0">
              <div className="space-y-8 max-w-3xl">
                {/* Science Section */}
                <div id="science" className="scroll-mt-24">
                  <SsrAccordion
                    title={locale === "zh" ? "🔬 科学原理" : locale === "ms" ? "🔬 Sains" : "🔬 The Science"}
                    className="!bg-white !backdrop-blur-3xl !border-slate-200/30 shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)]"
                  >
                    <div className="prose max-w-none prose-p:text-slate-800 prose-p:leading-relaxed">
                      {content.science.split("\n").filter(Boolean).map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>
                    {topic.references && topic.references.length > 0 && (
                      <ExternalReferences references={topic.references} locale={locale} />
                    )}
                  </SsrAccordion>
                </div>

                {/* Fitness Guide Section */}
                <div className="p-6 sm:p-8 bg-white backdrop-blur-3xl border border-sky-200/30 rounded-2xl shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)]">
                  <h2 className="text-lg font-bold text-slate-900 mb-4">
                    {locale === "zh" ? "🏋️ 日常健身指南" : locale === "ms" ? "🏋️ Panduan Kecergasan" : "🏋️ Emotional Fitness Guide"}
                  </h2>
                  <div className="prose max-w-none prose-p:text-slate-800 prose-p:leading-relaxed prose-strong:text-slate-900">
                    {content.fitnessGuide.split("\n").map((line, i) => {
                      if (line.startsWith("## ")) {
                        const text = line.slice(3).trim()
                        const id = text.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fff]+/g, "-").replace(/^-+|-+$/g, "")
                        return <h3 key={i} id={id} className="text-base font-semibold text-slate-900 mt-4 mb-2 scroll-mt-24">{text}</h3>
                      }
                      if (/^\d+\./.test(line.trim())) return <p key={i} className="text-slate-800 leading-relaxed mb-2">{renderGuideLine(line)}</p>
                      if (line.trim() === "") return null
                      return <p key={i} className="text-slate-800 leading-relaxed">{renderGuideLine(line)}</p>
                    })}
                  </div>
                </div>

                {/* FAQ Section */}
                <div id="faq" className="p-6 sm:p-8 bg-white backdrop-blur-3xl border border-slate-200/30 rounded-2xl shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)] scroll-mt-24">
                  <h2 className="text-lg font-bold text-slate-900 mb-6">
                    {locale === "zh" ? "❓ 常见问题" : locale === "ms" ? "❓ Soalan Lazim" : "❓ FAQ"}
                  </h2>
                  <div className="space-y-4">
                    {content.faqItems.map((item, i) => (
                      <div key={i} id={`faq-${i}`} className="p-4 bg-slate-100/80 rounded-xl border border-slate-200/40 scroll-mt-24">
                        <p className="text-slate-900 font-medium text-sm mb-2">{item.q}</p>
                        <p className="text-slate-700 text-sm leading-relaxed">{item.a}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <PrintPdfButtons locale={locale} slug={slug} />

              <AiEntrance
                locale={locale}
                topicPrompt={
                  locale === "zh"
                    ? `我想了解「${topic.title}」的循证应对方案，请帮我做一次针对性的心理状态分析。`
                    : locale === "ms"
                      ? `Saya ingin memahami strategi berasaskan bukti untuk "${topic.title}". Sila lakukan analisis psikologi yang disasarkan.`
                      : locale === "ja"
                        ? `「${topic.title}」のエビデンスに基づく対処法を知りたいです。的を絞った心理状態の分析をお願いします。`
                        : locale === "ko"
                          ? `"${topic.title}"에 대한 근거 기반 대처 방안을 알고 싶습니다. 맞춤형 심리 상태 분석을 부탁드립니다.`
                          : locale === "th"
                            ? `ฉันต้องการทราบแนวทางรับมือตามหลักฐานสำหรับ "${topic.title}" กรุณาวิเคราะห์สภาพจิตใจแบบเฉพาะเจาะจง`
                            : locale === "es"
                              ? `Quiero conocer estrategias basadas en evidencia para "${topic.title}". Por favor, haz un análisis psicológico específico.`
                              : `I want to understand evidence-based coping strategies for "${topic.title}". Please do a targeted psychological analysis.`
                }
              />

              <KnowledgeMap slug={slug} locale={locale} />

              {related.length > 0 && (
                <div className="mt-16">
                  <h2 className="text-lg font-bold text-slate-900 mb-6">
                    {locale === "zh" ? "📖 相关阅读" : locale === "ms" ? "📖 Bacaan Berkaitan" : "📖 Related Reading"}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {related.map((r) => (
                      <LibraryCard
                        key={r.slug}
                        slug={r.slug}
                        title={r.title}
                        description={r.description}
                        category={r.category}
                        locale={locale}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* 守夜勋章 — 每日阅读习惯游戏化 */}
              <SleepStreakBadge locale={locale} />
            </div>
          </div>

          <BreadcrumbJsonLd
            items={[
              { name: catName === "睡眠" ? "Library" : "Library", url: `https://deepcalm-ai.com/${locale}/library` },
              { name: catName, url: `https://deepcalm-ai.com/${locale}/library#${topic.category}` },
              { name: topic.title, url: `https://deepcalm-ai.com/${locale}/library/${slug}` },
            ]}
          />
          <TopicJsonLd
            locale={locale}
            slug={slug}
            topic={{
              title: topic.title,
              description: topic.description,
              keywords: topic.keywords,
              category: topic.category,
            }}
            faqItems={content.faqItems.map((item) => ({ q: item.q, a: item.a }))}
          />
        </div>
      </section>
    </div>
  )
}
