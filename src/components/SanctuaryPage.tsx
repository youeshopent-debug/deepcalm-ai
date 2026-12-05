import Link from "next/link"
import type { Locale } from "@/types"
import DailyBriefing from "./DailyBriefing"
import InteractiveAreas from "./InteractiveAreas"
import PublisherContentBlock, { type PublisherTopic } from "./PublisherContentBlock"
import SsrAccordion from "./SsrAccordion"

export default function SanctuaryPage({
  lang,
  heroTitle,
  heroSubtitle,
  heroCtaText,
  healingIntro,
  publisherTitle,
  publisherIntro,
  publisherTopics,
  children,
}: {
  lang: Locale
  heroTitle: string
  heroSubtitle: string
  heroCtaText: string
  healingIntro: string
  publisherTitle: string
  publisherIntro: string
  publisherTopics: PublisherTopic[]
  children?: React.ReactNode
}) {
  const copy = {
    zh: ["了解 CBT-I 与睡眠", "这篇指南解释常见的睡眠习惯，以及专业人员所说的失眠认知行为疗法（CBT-I）是什么。DeepCalm 提供自助练习和记录工具，不提供诊断或个体化治疗。", "你的心灵庇护所", "阅读睡眠指南"],
    en: ["Understanding CBT-I and sleep", "This guide explains common sleep habits and what clinicians mean by cognitive behavioral therapy for insomnia (CBT-I). DeepCalm offers self-help exercises and tracking tools, not diagnosis or individual treatment.", "Your Sanctuary", "Read the sleep guide"],
    ms: ["Memahami CBT-I dan tidur", "Panduan ini menerangkan tabiat tidur dan maksud terapi tingkah laku kognitif untuk insomnia (CBT-I). DeepCalm menyediakan latihan kendiri dan alat catatan, bukan diagnosis atau rawatan individu.", "Ruang tenang anda", "Baca panduan tidur"],
    ja: ["CBT-Iと睡眠を知る", "睡眠習慣と不眠症の認知行動療法（CBT-I）について紹介します。DeepCalmはセルフケアや記録のためのツールであり、診断や個別治療は行いません。", "あなたの安らぎの場所", "睡眠ガイドを読む"],
    ko: ["CBT-I와 수면 이해하기", "수면 습관과 불면증 인지 행동 치료(CBT-I)를 소개합니다. DeepCalm은 자가 관리 연습과 기록 도구를 제공하며 진단이나 개인별 치료를 제공하지 않습니다.", "당신의 쉼터", "수면 가이드 읽기"],
    th: ["ทำความรู้จัก CBT-I และการนอน", "คู่มือนี้อธิบายพฤติกรรมการนอนและการบำบัดความคิดและพฤติกรรมสำหรับอาการนอนไม่หลับ (CBT-I) DeepCalm มีแบบฝึกดูแลตัวเองและเครื่องมือบันทึก ไม่ได้ให้การวินิจฉัยหรือการรักษาเฉพาะบุคคล", "พื้นที่พักใจของคุณ", "อ่านคู่มือการนอน"],
    es: ["Entender la TCC-I y el sueño", "Esta guía explica los hábitos de sueño y qué es la terapia cognitivo-conductual para el insomnio (TCC-I). DeepCalm ofrece ejercicios de autocuidado y herramientas de registro, no diagnósticos ni tratamientos individuales.", "Tu espacio de calma", "Leer la guía de sueño"],
  }
  const [featuredInsightTitle, featuredInsightBody, sanctuaryTitle, readGuide] = copy[lang] ?? copy.en

  return (
    <div className="relative min-h-screen">
      <main data-ambient-in-flow className="relative z-10">
        {/* ═══ Interactive layer (Hero + Tools + Counselor + Resonance) ═══ */}
        <InteractiveAreas
          lang={lang}
          heroTitle={heroTitle}
          heroSubtitle={heroSubtitle}
          heroCtaText={heroCtaText}
        >
          {children}
        </InteractiveAreas>

        {/* ═══ 入门层：简短疗愈 Intro — SSR visible ═══ */}
        <section aria-labelledby="sanctuary-intro" className="mx-auto max-w-3xl px-4 pb-5 sm:px-6">
          <div className="rounded-3xl border border-[#c4d8cd] bg-[#f8fcf9] p-5 shadow-xl sm:p-8">
            <h2 id="sanctuary-intro" className="text-lg font-semibold text-[#214b3a]">
              {sanctuaryTitle}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#263e34] sm:text-lg">
              {healingIntro}
            </p>
          </div>
        </section>

        {/* ── Daily Health Briefing — SSR ready ── */}
        <DailyBriefing lang={lang} />

        {/* ═══ 深度层：SSR 可折叠前沿洞察 — 1500+ chars visible in HTML ═══ */}
        <section className="mx-auto max-w-3xl px-4 pb-8 sm:px-6 sm:pb-12">
          <SsrAccordion title={featuredInsightTitle}>
              <p className="text-base sm:text-lg text-slate-800 leading-relaxed">
                {featuredInsightBody}
              </p>
              <div className="mt-6">
                <Link
                  href={`/${lang}/library/sleep-science-guide`}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#214b3a] text-white font-semibold text-sm hover:bg-[#16382b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#214b3a] transition-colors"
                >
                  {readGuide} <span aria-hidden="true">→</span>
                </Link>
              </div>
          </SsrAccordion>
        </section>

        {/* ═══ 发布商内容 — SSR 静态可见 ═══ */}
        <PublisherContentBlock
          lang={lang}
          title={publisherTitle}
          intro={publisherIntro}
          topics={publisherTopics}
        />
      </main>
    </div>
  )
}
