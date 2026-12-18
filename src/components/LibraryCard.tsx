"use client"

import type { Locale } from "@/types"
import Link from "next/link"
import { motion } from "framer-motion"
import { BookOpen, ArrowRight, Wind, MessageCircleHeart } from "lucide-react"
import TopicIcon from "@/components/TopicIcon"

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

/** 每个类别的渐变背景 — 从深到浅的径向渐变，确保文字可读 */
interface LibraryCardProps {
  slug: string
  title: string
  hook?: string
  description: string
  category: string
  locale: Locale
  articleLocale?: Locale
  onStartMeditation?: (slug: string, emotion: string) => void
  onStartCounseling?: (slug: string, title: string) => void
}

const READ_LABEL: Record<Locale, string> = {
  zh: "阅读全文", en: "Read Full Article", ms: "Baca Penuh", ja: "全文を読む", ko: "전문 읽기", th: "อ่านเต็ม", es: "Leer Artículo",
}

const BREATH_LABEL: Record<Locale, string> = {
  zh: "开始 1 分钟呼吸练习", en: "Start 1-min Breathing", ms: "Mulai Pernafasan 1 Minit", ja: "1分の呼吸練習を開始",
  ko: "1분 호흡 연습 시작", th: "เริ่มฝึกหายใจ 1 นาที", es: "Iniciar Respiración de 1 Min",
}

const COUNSEL_LABEL: Record<Locale, string> = {
  zh: "咨询 AI 导师", en: "Ask AI Mentor", ms: "Tanya Mentor AI", ja: "AIメンターに相談",
  ko: "AI 멘토에게 문의", th: "ปรึกษา AI Mentor", es: "Consultar Mentor IA",
}

export default function LibraryCard({ slug, title, hook, description, category, locale, articleLocale = locale, onStartMeditation, onStartCounseling }: LibraryCardProps) {
  const catName = CATEGORY_NAMES[category]?.[locale] || category
  const displayTitle = hook || title

  const handleMeditation = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    onStartMeditation?.(slug, displayTitle)
  }

  const handleCounseling = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    onStartCounseling?.(slug, displayTitle)
  }

  return (
    <motion.div initial={false} className="group h-full">
      <article className="relative flex h-full flex-col rounded-2xl border border-[#bacfc3] bg-[#f8fcf9] text-[#17352a] shadow-sm transition-shadow hover:shadow-md">
        <div className="p-5 pb-3">
          <div className="mb-3 flex items-center gap-3">
            <TopicIcon category={category} className="h-10 w-10 shrink-0" />
            <span className="text-xs font-semibold text-[#375e4e]">{catName}</span>
          </div>
          <h3 className="mb-2 break-words text-lg font-bold leading-snug">{displayTitle}</h3>
          <p className="text-sm leading-relaxed text-[#375e4e]">{description}</p>
        </div>
        <div className="mt-auto space-y-3 p-5 pt-3">
          <Link href={`/${articleLocale}/library/${slug}`} className="flex min-h-11 items-center justify-between gap-2 rounded-xl bg-[#215640] px-3 py-2 text-sm font-semibold text-white hover:bg-[#173f30] focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-[#215640]">
            <span className="flex items-center gap-2"><BookOpen className="h-4 w-4 shrink-0" />{READ_LABEL[locale] || READ_LABEL.en}{articleLocale !== locale && " (English)"}</span><ArrowRight className="h-4 w-4 shrink-0" />
          </Link>
          {(onStartMeditation || onStartCounseling) && <div className="grid grid-cols-2 gap-2">
            {onStartMeditation && <button onClick={handleMeditation} className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-[#bacfc3] bg-white px-2 py-2 text-center text-xs font-semibold leading-normal text-[#17352a] hover:bg-[#e5f0e9]"><Wind className="h-4 w-4 shrink-0" />{BREATH_LABEL[locale] || BREATH_LABEL.en}</button>}
            {onStartCounseling && <button onClick={handleCounseling} className="flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-[#bacfc3] bg-white px-2 py-2 text-center text-xs font-semibold leading-normal text-[#17352a] hover:bg-[#e5f0e9]"><MessageCircleHeart className="h-4 w-4 shrink-0" />{COUNSEL_LABEL[locale] || COUNSEL_LABEL.en}</button>}
          </div>}
        </div>
      </article>
    </motion.div>
  )
}
