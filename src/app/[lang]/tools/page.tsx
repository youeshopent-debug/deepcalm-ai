import HealingToolbox from "@/components/HealingToolbox"
import { getDict, tt } from "@/lib/getDict"
import type { Locale } from "@/types"

const calculatorCopy: Record<Locale, readonly [title: string, description: string, hint: string]> = {
  "zh": [
    "睡眠计算器：明早几点起，今晚几点上床？",
    "选择明早的起床时间，立即查看预留 7、8 或 9 小时在床的上床时间。计算的是在床时长，不是实际睡眠时长。无需登录。",
    "选起床时间，直接看 7、8、9 小时在床对应的上床时间。"
  ],
  "en": [
    "Sleep Calculator: What Time Should I Go to Bed?",
    "Choose your wake-up time to see bedtimes that allow 7, 8 or 9 hours in bed. These are estimates of time in bed, not time asleep. No sign-in needed.",
    "Choose a wake-up time to see example bedtimes for 7, 8 or 9 hours in bed."
  ],
  "ms": [
    "Kalkulator Tidur: Pukul Berapa Perlu Masuk Tidur?",
    "Pilih waktu bangun untuk melihat waktu masuk tidur jika anda memperuntukkan 7, 8 atau 9 jam di katil. Ini tempoh di katil, bukan tempoh tidur sebenar. Tidak perlu log masuk.",
    "Pilih waktu bangun untuk melihat contoh waktu masuk tidur bagi 7, 8 atau 9 jam di katil."
  ],
  "ja": [
    "睡眠計算機：何時に寝床に入ればいい？",
    "起床時刻を選ぶと、寝床で過ごす時間を7・8・9時間とした場合の就床時刻が分かります。実際に眠る時間とは異なります。ログイン不要です。",
    "起床時刻を選ぶと、寝床で過ごす時間を7・8・9時間とした場合の就床時刻が表示されます。"
  ],
  "ko": [
    "수면 계산기: 몇 시에 잠자리에 들어야 할까요?",
    "기상 시각을 선택하면 침대에 머무는 시간을 7시간, 8시간 또는 9시간으로 잡았을 때의 취침 시각을 확인할 수 있습니다. 실제로 잠든 시간은 아닙니다. 로그인은 필요하지 않습니다.",
    "기상 시각을 선택하면 침대에 7시간, 8시간 또는 9시간 머무르기 위한 취침 시각을 볼 수 있습니다."
  ],
  "th": [
    "เครื่องคำนวณการนอน: ควรขึ้นเตียงกี่โมง?",
    "เลือกเวลาตื่นเพื่อดูเวลาขึ้นเตียงเมื่อเผื่อเวลาอยู่บนเตียงไว้ 7, 8 หรือ 9 ชั่วโมง ตัวเลขนี้คือเวลาอยู่บนเตียง ไม่ใช่เวลาที่หลับจริง ไม่ต้องเข้าสู่ระบบ",
    "เลือกเวลาตื่นเพื่อดูตัวอย่างเวลาขึ้นเตียงสำหรับการอยู่บนเตียง 7, 8 หรือ 9 ชั่วโมง"
  ],
  "es": [
    "Calculadora de sueño: ¿A qué hora acostarme?",
    "Elige a qué hora vas a levantarte y consulta a qué hora acostarte para pasar 7, 8 o 9 horas en cama. Es tiempo en cama, no tiempo que realmente duermes. No hace falta iniciar sesión.",
    "Elige a qué hora vas a levantarte para ver ejemplos de cuándo acostarte y pasar 7, 8 o 9 horas en cama."
  ]
}

export function generateMetadata({ params }: { params: { lang: Locale } }) {
  const [title, description] = calculatorCopy[params.lang] ?? calculatorCopy.en
  return {
    title: `${title} | DeepCalm AI`,
    description,
    alternates: {
      canonical: `/${params.lang}/tools`,
      languages: {
        ...Object.fromEntries(["zh", "en", "ms", "ja", "ko", "th", "es"].map(lang => [lang, `/${lang}/tools`])),
        "x-default": "/en/tools",
      },
    },
  }
}

export default function ToolsPage({ params, searchParams }: { params: { lang: Locale }; searchParams: { tool?: string } }) {
  const isCalculator = searchParams.tool !== "checkin"
  const [title, , hint] = calculatorCopy[params.lang] ?? calculatorCopy.en
  return (
    <main className="relative z-10 bg-[#f2f7f3] pb-8 pt-20 [[data-cookie-notice]+&]:pt-1">
      {isCalculator ? (
        <header className="mx-auto max-w-6xl px-4 pt-3 sm:px-6">
          <h1 className="max-w-2xl text-balance text-[1.55rem] font-bold leading-tight text-[#17352a] sm:text-3xl">{title}</h1>
          <p className="mt-2 text-sm leading-relaxed text-[#375e4e]">{hint}</p>
        </header>
      ) : (
        <h1 className="sr-only">{tt(getDict(params.lang), "sleepCalculator.title")}</h1>
      )}
      <HealingToolbox initialTab={searchParams.tool === "checkin" ? "checkin" : "sleep"} />
    </main>
  )
}
