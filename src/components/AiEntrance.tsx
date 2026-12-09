import Link from "next/link"
import { MessageCircle } from "lucide-react"

interface AiEntranceProps {
  locale: string
  /** 话题上下文文案，例如「我想了解失眠的 CBT-I 方案」。点击后把上下文传到自助支持页。 */
  topicPrompt?: string
}

const COPY: Record<string, readonly [string,string,string,string]> = {
  zh: ["和 AI 聊聊", "和 AI 聊聊这个主题", "用于自助了解和整理想法，不提供诊断或治疗。", "打开支持页"],
  en: ["Chat with AI", "Explore this topic with AI", "For self-help and reflection, not diagnosis or treatment.", "Open support"],
  ms: ["Berbual dengan AI", "Terokai topik ini dengan AI", "Untuk bantuan kendiri dan refleksi, bukan diagnosis atau rawatan.", "Buka halaman sokongan"],
  ja: ["AIと話す", "このテーマをAIと考える", "自己理解や振り返りのための機能です。診断や治療は行いません。", "サポートを開く"],
  ko: ["AI와 대화하기", "AI와 이 주제 살펴보기", "자기 이해와 생각 정리를 돕는 기능이며 진단이나 치료를 제공하지 않습니다.", "지원 페이지 열기"],
  th: ["คุยกับ AI", "สำรวจหัวข้อนี้กับ AI", "เพื่อทำความเข้าใจและทบทวนความรู้สึก ไม่ใช่การวินิจฉัยหรือรักษา", "เปิดหน้าช่วยเหลือ"],
  es: ["Charlar con la IA", "Explorar este tema con la IA", "Para la reflexión y la autoayuda, no para diagnosticar ni tratar.", "Abrir ayuda"],
}

export default function AiEntrance({ locale, topicPrompt }: AiEntranceProps) {
  const [label, topicLabel, subtitle, action] = COPY[locale] || COPY.en
  const href = topicPrompt
    ? `/${locale}/support?ai=${encodeURIComponent(topicPrompt)}`
    : `/${locale}/support`

  return (
    <Link
      href={href}
      className="block mt-12 p-6 bg-gradient-to-br from-nord-accent/[0.08] to-nord-card
        border border-nord-accent/20 rounded-2xl hover:border-nord-accent/40
        transition-all duration-300 group"
    >
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-nord-accent/10 flex items-center justify-center shrink-0
          group-hover:bg-nord-accent/20 transition-colors">
          <MessageCircle className="w-5 h-5 text-nord-accent" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-nord-text font-medium text-sm">{topicPrompt ? topicLabel : label}</p>
          <p className="text-nord-text/40 text-xs mt-0.5">
            {subtitle}
          </p>
        </div>
        {topicPrompt && (
          <span className="shrink-0 text-xs text-nord-accent font-medium opacity-0 group-hover:opacity-100 transition-opacity">
            {action} →
          </span>
        )}
      </div>
    </Link>
  )
}
