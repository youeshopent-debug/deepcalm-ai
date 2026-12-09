import { getAllSlugs, getTopicBySlug, getTopicContent, getTopicsByCategory } from "@/content/topics";
import { getDict, tt } from "@/lib/getDict";
import type { Locale } from "@/types";
import { ArrowLeft, BookOpen } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import SsrAccordion from "@/components/SsrAccordion";
import { TopicJsonLd, BreadcrumbJsonLd } from "@/components/JsonLd";
import AiEntrance from "@/components/AiEntrance";
import ScienceChart from "@/components/ScienceChart";
import MicroSelfTest from "@/components/MicroSelfTest";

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
const categoryIcon: Record<string, string> = {
  sleep: "🌙", anxiety: "🫀", grief_loss: "💧", loneliness: "🌊",
  self_worth: "✨", relationships: "💞", identity: "🎭",
  mindfulness: "🧘", emotional_health: "💪",
}

const EVIDENCE_NOTE: Record<Locale, string> = {
  zh: "本页提供自助教育资料，不替代医疗建议。请查看本页列出的来源，或到编辑政策页了解我们的内容做法。",
  en: "This page is for self-help education, not medical advice. Check the sources listed on the page or read our editorial policy to learn how we present information.",
  ms: "Halaman ini untuk pendidikan kendiri, bukan nasihat perubatan. Semak sumber yang disenaraikan atau dasar editorial kami untuk mengetahui cara maklumat disediakan.",
  ja: "このページは自己理解のための情報であり、医療上の助言ではありません。掲載した出典や編集方針をご確認ください。",
  ko: "이 페이지는 자기 이해를 위한 교육 자료이며 의료 조언이 아닙니다. 표시된 자료나 편집 정책을 확인해 주세요.",
  th: "หน้านี้ให้ข้อมูลเพื่อการดูแลตนเอง ไม่ใช่คำแนะนำทางการแพทย์ โปรดดูแหล่งอ้างอิงที่ระบุหรือนโยบายบรรณาธิการ",
  es: "Esta página ofrece información de autoayuda, no consejo médico. Consulta las fuentes indicadas o nuestra política editorial.",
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
  const topic = getTopicBySlug(slug, lang as Locale)
  if (!topic) return {}
  const locale = lang as Locale
  const catName = CATEGORY_NAMES[topic.category]?.[locale] || topic.category
  const seoTitle = `${topic.title} | ${catName} ${locale === "zh" ? "心理健康指南" : locale === "ms" ? "Panduan Kesihatan Mental" : locale === "ja" ? "メンタルヘルスガイド" : locale === "ko" ? "정신 건강 가이드" : locale === "th" ? "คู่มือสุขภาพจิต" : locale === "es" ? "Guía de Salud Mental" : "Mental Health Guide"} - DeepCalm AI`
  return {
    title: seoTitle,
    description: topic.description,
    keywords: topic.keywords,
    metadataBase: new URL("https://deepcalm-ai.com"),
    alternates: {
      canonical: `https://deepcalm-ai.com/${lang}/library/${slug}`,
      languages: {
        zh: `https://deepcalm-ai.com/zh/library/${slug}`,
        en: `https://deepcalm-ai.com/en/library/${slug}`,
        ms: `https://deepcalm-ai.com/ms/library/${slug}`,
        ja: `https://deepcalm-ai.com/ja/library/${slug}`,
        ko: `https://deepcalm-ai.com/ko/library/${slug}`,
        th: `https://deepcalm-ai.com/th/library/${slug}`,
        es: `https://deepcalm-ai.com/es/library/${slug}`,
      },
    },
    openGraph: { title: seoTitle, description: topic.description },
  }
}

export default async function TopicDetailPage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params
  const locale = lang as Locale
  const topic = getTopicBySlug(slug, locale)
  if (!topic) notFound()

  const dict = getDict(locale)
  const dictEn = getDict("en")
  const dictZh = getDict("zh")
  const content = getTopicContent(slug, locale)

  const catColor = categoryColors[topic.category] || "from-sky-200/30 to-slate-200/30"
  const t = (key: string, fallback: string) => tt(dict, key) || tt(dictEn, key) || tt(dictZh, key) || fallback

  return (
    <div className="min-h-screen bg-slate-50">
      <TopicJsonLd locale={locale} slug={slug} topic={topic} faqItems={content.faqItems} />
      <BreadcrumbJsonLd items={[
        { name: locale === "zh" ? "首页" : "Home", url: `https://deepcalm-ai.com/${locale}` },
        { name: CATEGORY_NAMES[topic.category]?.[locale] || topic.category, url: `https://deepcalm-ai.com/${locale}/library/${slug}` },
        { name: topic.title, url: `https://deepcalm-ai.com/${locale}/library/${slug}` },
      ]} />
      <section className="py-24 relative">
        <div className={`absolute inset-0 bg-gradient-to-b ${catColor}`} />

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href={`/${locale}`}
            className="inline-flex items-center gap-2 text-slate-500 hover:text-sky-700 text-sm mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            {t("common.back", locale === "zh" ? "返回" : "Back")}
          </Link>

          <div className="mb-8">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-700 uppercase tracking-wider">
              <BookOpen className="w-3.5 h-3.5" />
              {CATEGORY_NAMES[topic.category]?.[locale] || topic.category}
            </span>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-3 mb-4">
              {categoryIcon[topic.category] || "📖"} {topic.title}
            </h1>
            <p className="text-slate-800 leading-relaxed">{topic.description}</p>
          </div>

          {/* ── 首屏微自测工具：一键生成专属睡眠报告 ── */}
          <MicroSelfTest locale={locale} />

          <div className="space-y-8">
            <SsrAccordion
              title={locale === "zh" ? "🔬 科学原理" : locale === "ms" ? "🔬 Sains" : "🔬 The Science"}
              className="!bg-white/98 !backdrop-blur-3xl !border !border-slate-200/20"
            >
              <div className="prose max-w-none prose-p:text-slate-800 prose-p:leading-relaxed">
                {content.science.split("\n").map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                {/* ── 动态科学图表：注入到正文中部，打破模版化痕迹 ── */}
                <ScienceChart category={topic.category} locale={locale} />
              </div>
            </SsrAccordion>

            <div className="p-6 sm:p-8 bg-white/98 backdrop-blur-3xl border border-sky-200/20 rounded-2xl shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)]">
              <h2 className="text-lg font-bold text-slate-900 mb-4">
                {locale === "zh" ? "🏋️ 日常健身指南" : locale === "ms" ? "🏋️ Panduan Kecergasan" : "🏋️ Emotional Fitness Guide"}
              </h2>
              <div className="prose max-w-none prose-p:text-slate-800 prose-p:leading-relaxed prose-strong:text-slate-900">
                {content.fitnessGuide.split("\n").map((line, i) => {
                  if (line.startsWith("## ")) return <h3 key={i} className="text-base font-semibold text-slate-900 mt-4 mb-2">{line.slice(3)}</h3>
                  if (/^\d+\./.test(line.trim())) return <p key={i} className="text-slate-800 leading-relaxed mb-2">{line}</p>
                  if (line.trim() === "") return null
                  return <p key={i} className="text-slate-800 leading-relaxed">{line}</p>
                })}
              </div>
            </div>

            <div className="p-6 sm:p-8 bg-white/98 backdrop-blur-3xl border border-slate-200/20 rounded-2xl shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)]">
              <h2 className="text-lg font-bold text-slate-900 mb-6">
                {locale === "zh" ? "❓ 常见问题" : locale === "ms" ? "❓ Soalan Lazim" : "❓ FAQ"}
              </h2>
              <div className="space-y-4">
                {content.faqItems.map((item, i) => (
                  <div key={i} className="p-4 bg-white/95 rounded-xl border border-slate-200/20">
                    <p className="text-slate-900 font-medium text-sm mb-2">{item.q}</p>
                    <p className="text-slate-700 text-sm leading-relaxed">{item.a}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 sm:p-8 bg-white/98 backdrop-blur-3xl border border-slate-200/20 rounded-2xl shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)]">
              <h2 className="text-lg font-bold text-slate-900 mb-4">
                {locale === "zh" ? "📋 临床依据与引用" : locale === "ms" ? "📋 Rujukan Klinikal" : "📋 Clinical Evidence & References"}
              </h2>
              <div className="prose max-w-none">
                <p className="text-slate-700 text-sm leading-relaxed">{EVIDENCE_NOTE[locale] || EVIDENCE_NOTE.en}</p>
              </div>
            </div>

            {/* ── 相关推荐 ── */}
            {(() => {
              const related = getTopicsByCategory(topic.category, locale).filter((t) => t.slug !== slug)
              if (related.length === 0) return null
              const visible = related.slice(0, 4)
              return (
                <div className="p-6 sm:p-8 bg-white/98 backdrop-blur-3xl border border-slate-200/20 rounded-2xl shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)]">
                  <h2 className="text-lg font-bold text-slate-900 mb-6">
                    {locale === "zh" ? "📖 推荐阅读" : locale === "ms" ? "📖 Bacaan Disyorkan" : "📖 Recommended Reading"}
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {visible.map((r) => (
                      <Link
                        key={r.slug}
                        href={`/${locale}/topic/${r.slug}`}
                        className="block p-4 bg-white/95 rounded-xl border border-slate-200/20 hover:border-sky-300/30 hover:bg-sky-50/50 transition-all duration-300"
                      >
                        <span className="text-sm font-medium text-slate-900 leading-snug block mb-1">
                          {categoryIcon[r.category] || "📖"} {r.title}
                        </span>
                        <span className="text-xs text-slate-600 line-clamp-2">{r.description}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              )
            })()}

            {/* ── AI 诊断入口：携带话题上下文跳转首页 AI 咨询区 ── */}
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
          </div>
        </div>
      </section>

    </div>
  )
}
