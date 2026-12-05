"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { sanctuaryScenes } from "@/lib/sanctuary-scenes"
import Link from "next/link"
import { useLanguage } from "@/context/LanguageContext"
import { useTheme, type ThemeType } from "@/context/ThemeContext"
import type { Locale } from "@/types"
import BreathingGuide from "./BreathingGuide"

const RELAX_LABELS: Record<string, string> = {
  zh: "🧘 1分钟快速放松",
  en: "🧘 1-Min Quick Relax",
  ms: "🧘 Relaksasi 1 Minit",
  ja: "🧘 1分クイックリラックス",
  ko: "🧘 1분 퀵 릴렉스",
  th: "🧘 ผ่อนคลายด่วน 1 นาที",
  es: "🧘 Relajación Rápida 1 Min",
}

const THEME_OPTIONS = ["forest", "twilight", "deepsea", "starry", "deepcalm", "earth", "winter_night"] as const satisfies readonly ThemeType[]

const copy = {
  zh: ["页面主题", "森林", "暮色", "深海", "星空", "宇宙", "大地", "冬夜", "下载七天睡眠日记"],
  en: ["Page theme", "Forest", "Twilight", "Deep sea", "Starry sky", "Space", "Earth", "Winter night", "Download seven-day sleep diary"],
  ms: ["Tema halaman", "Hutan", "Senja", "Laut dalam", "Langit berbintang", "Angkasa", "Bumi", "Malam musim sejuk", "Muat turun diari tidur tujuh hari"],
  ja: ["ページのテーマ", "森", "夕暮れ", "深海", "星空", "宇宙", "大地", "冬の夜", "7日分の睡眠日記をダウンロード"],
  ko: ["페이지 테마", "숲", "황혼", "심해", "별이 빛나는 하늘", "우주", "대지", "겨울밤", "7일 수면 일기 내려받기"],
  th: ["ธีมหน้าเว็บ", "ป่า", "ยามพลบค่ำ", "ทะเลลึก", "ท้องฟ้าที่มีดาว", "อวกาศ", "ผืนดิน", "คืนฤดูหนาว", "ดาวน์โหลดแบบบันทึกการนอน 7 วัน"],
  es: ["Tema de la página", "Bosque", "Crepúsculo", "Mar profundo", "Cielo estrellado", "Espacio", "Tierra", "Noche de invierno", "Descargar el diario de sueño de siete días"],
} as const satisfies Record<Locale, readonly [string,string,string,string,string,string,string,string,string]>

export default function HeroSection({
  title,
  subtitle,
  ctaText,
}: {
  title: string
  subtitle: string
  ctaText: string
}) {
  const [showBreathing, setShowBreathing] = useState(false)
  const { locale, tt } = useLanguage()
  const { theme, setTheme } = useTheme()
  const scene = sanctuaryScenes[theme]
  const labels = copy[locale]
  const forest = theme === "forest"
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])

  return (
    <>
      <section className={forest ? "relative z-20 mx-auto max-w-6xl px-4 pb-6 pt-20 sm:px-6 sm:pb-8 sm:pt-24" : "relative z-20 mx-auto max-w-6xl px-4 pb-6 pt-20 sm:px-6 sm:pb-8 sm:pt-20"}>
        <div className={forest
          ? "relative grid rounded-3xl border border-[#709488] bg-[#132723]/90 shadow-xl md:grid-cols-[1.15fr_0.85fr]"
          : "relative isolate grid overflow-hidden rounded-3xl border border-white/20 bg-[#101b23] shadow-[0_24px_70px_-36px_rgba(0,0,0,.85)] md:grid-cols-[1fr_1fr]"}>
          <div className={forest ? "min-w-0 px-5 py-8 sm:px-9 sm:py-12" : "relative z-10 min-w-0 px-5 py-8 sm:px-9 sm:py-12"}>
            <h1 className="max-w-xl text-4xl font-bold leading-tight text-[#f4faf6] sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-[#d6e8df] sm:text-lg">
              {subtitle}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                onClick={() => setShowBreathing(true)}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#6e9888] bg-[#c2f4df] px-7 py-3 text-sm font-semibold text-[#132723] shadow-lg transition-colors hover:bg-[#d8f9eb] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                <span className="w-2 h-2 rounded-full bg-[#377458]" />
                {RELAX_LABELS[locale] || RELAX_LABELS.en}
              </button>

              <a
                href="#ai-counselor"
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[#789588] bg-[#f8fcf9] px-6 py-3 text-sm font-semibold text-[#172a24] transition-colors hover:bg-[#e5f2e9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                {ctaText}
              </a>
            </div>

            <label className="mt-6 flex w-fit max-w-full flex-col gap-1 text-sm font-medium text-[#d6e8df]">
              {labels[0]}
              <select value={theme} onChange={(event) => {
                const value = THEME_OPTIONS.find((item) => item === event.target.value)
                if (value) setTheme(value)
              }} disabled={!ready} className="min-h-11 max-w-full appearance-none rounded-lg border border-[#91b9ab] bg-[#203b33] pl-3 pr-9 text-sm text-[#f4faf6] focus-visible:outline focus-visible:outline-2">
                {THEME_OPTIONS.map((id, i) => <option key={id} value={id}>{labels[i + 1]}</option>)}
              </select>
            </label>
          </div>
          <div className={forest ? "relative isolate flex min-h-40 items-end overflow-hidden rounded-b-3xl p-4 sm:p-6 md:rounded-bl-none md:rounded-r-3xl" : "relative isolate flex min-h-48 items-end overflow-hidden p-4 sm:min-h-56 sm:p-6"} style={{ backgroundColor: scene.color }}>
            <Image data-sanctuary-hero-image src={scene.image} alt="" fill unoptimized sizes="(min-width: 768px) 45vw, 100vw" className="-z-20 object-cover" style={{ objectPosition: theme === "twilight" ? "54% 52%" : theme === "deepcalm" ? "42% 42%" : "center" }} />
            <div className={forest ? "absolute inset-0 -z-10 bg-gradient-to-t from-[#10171e]/85 via-[#10171e]/10 to-transparent" : "pointer-events-none absolute inset-0 -z-10 bg-gradient-to-t from-[#10171e]/90 via-transparent to-transparent"} />
            {!forest && <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-[#101b23] via-transparent to-transparent md:bg-gradient-to-r md:from-[#101b23] md:via-transparent md:to-transparent" />}
            <div className="flex flex-wrap gap-2">
              <Link href={`/${locale}/library`} className="rounded-xl bg-[#f8fcf9] px-4 py-2.5 text-sm font-semibold text-[#172a24] hover:bg-[#e5f2e9]">
                {tt("nav.library")} <span aria-hidden="true">→</span>
              </Link>
              <a href={`/${locale}/downloads/sleep-diary.csv`} download className="rounded-xl bg-[#203b33] px-4 py-2.5 text-sm font-semibold text-[#f4faf6] hover:bg-[#25443a]">
                {labels[8]}
              </a>
            </div>
          </div>
        </div>
      </section>

      {showBreathing && <BreathingGuide onClose={() => setShowBreathing(false)} />}
    </>
  )
}
