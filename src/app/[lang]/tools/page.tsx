import HealingToolbox from "@/components/HealingToolbox"
import Link from "next/link"
import type { Locale } from "@/types"
import { ArrowRight, BookOpen, Download, Moon } from "lucide-react"

const extraCopy = {
  "zh": [
    "睡眠与心情打卡",
    "记下今天的睡眠感受和心情，无需登录。",
    "不用登录，也能做这些",
    "睡前放松练习",
    "照着提示做一轮轻松的呼吸练习。",
    "三行心情日记",
    "看看填写示例，复制或下载文字模板。",
    "七天睡眠日记",
    "下载 CSV，记录上床、起床时间和夜醒次数。",
    "到正式站使用云端心情日记（需验证邮箱）"
  ],
  "en": [
    "Daily Sleep and Mood Check-in",
    "Note how you slept and how you feel today. No sign-in needed.",
    "More tools without sign-in",
    "Bedtime wind-down",
    "Follow a short, gentle breathing exercise.",
    "Three-line mood journal",
    "See an example, then copy or download the template.",
    "Seven-day sleep diary",
    "Download the CSV to log bedtimes, rise times and night awakenings.",
    "Open the cloud mood journal on the live site (email verification required)"
  ],
  "ms": [
    "Catatan Harian Tidur dan Emosi",
    "Catat bagaimana anda tidur dan perasaan anda hari ini. Tidak perlu log masuk.",
    "Alat lain tanpa log masuk",
    "Relaksasi sebelum tidur",
    "Ikuti latihan pernafasan ringkas dan santai.",
    "Jurnal emosi tiga baris",
    "Lihat contoh, kemudian salin atau muat turun templat.",
    "Diari tidur tujuh hari",
    "Muat turun CSV untuk mencatat waktu masuk tidur, waktu bangun dan kekerapan terjaga pada waktu malam.",
    "Buka jurnal emosi awan di laman rasmi (perlu pengesahan e-mel)"
  ],
  "ja": [
    "今日の睡眠と気分の記録",
    "今日の眠りと気分を記録します。ログインは不要です。",
    "ログイン不要のツール",
    "寝る前のリラックス",
    "案内に沿って短い呼吸練習を試しましょう。",
    "三行の気分日記",
    "記入例を見て、テンプレートをコピーまたはダウンロードできます。",
    "7日間の睡眠日記",
    "CSVをダウンロードし、就床・起床時刻や夜中に目が覚めた回数を記録できます。",
    "公開サイトでクラウド版の気分日記を開く（メールアドレスの確認が必要）"
  ],
  "ko": [
    "오늘의 수면·기분 기록",
    "오늘 잠을 어떻게 잤고 기분이 어떤지 기록하세요. 로그인은 필요하지 않습니다.",
    "로그인 없이 쓰는 다른 도구",
    "잠들기 전 이완",
    "안내에 따라 짧고 편안한 호흡을 해 보세요.",
    "세 줄 감정 일기",
    "예시를 보고 양식을 복사하거나 다운로드하세요.",
    "7일 수면 일기",
    "CSV를 내려받아 잠자리에 든 시각, 일어난 시각과 밤중에 깬 횟수를 적으세요.",
    "정식 사이트에서 클라우드 감정 일기 열기(이메일 확인 필요)"
  ],
  "th": [
    "บันทึกการนอนและอารมณ์ประจำวัน",
    "จดว่าคุณนอนเป็นอย่างไรและรู้สึกอย่างไรในวันนี้ โดยไม่ต้องเข้าสู่ระบบ",
    "เครื่องมืออื่นที่ไม่ต้องเข้าสู่ระบบ",
    "ผ่อนคลายก่อนนอน",
    "ทำตามคำแนะนำเพื่อฝึกหายใจสั้น ๆ แบบสบาย ๆ",
    "บันทึกอารมณ์สามบรรทัด",
    "ดูตัวอย่าง แล้วคัดลอกหรือดาวน์โหลดแบบบันทึก",
    "บันทึกการนอน 7 วัน",
    "ดาวน์โหลด CSV เพื่อจดเวลาเข้านอน เวลาลุกจากเตียง และจำนวนครั้งที่ตื่นกลางคืน",
    "เปิดบันทึกอารมณ์บนคลาวด์ที่เว็บไซต์จริง (ต้องยืนยันอีเมล)"
  ],
  "es": [
    "Registro diario de sueño y ánimo",
    "Anota cómo dormiste y cómo te sientes hoy. No hace falta iniciar sesión.",
    "Más herramientas sin iniciar sesión",
    "Relajación antes de dormir",
    "Sigue un ejercicio breve y suave de respiración.",
    "Diario de emociones de tres líneas",
    "Consulta un ejemplo y luego copia o descarga la plantilla.",
    "Diario de sueño de siete días",
    "Descarga el CSV para anotar a qué hora te acuestas, a qué hora te levantas y cuántas veces te despiertas por la noche.",
    "Abrir el diario de emociones en la nube en el sitio oficial (requiere verificar el correo)"
  ]
} as const satisfies Record<Locale, readonly [string, string, string, string, string, string, string, string, string, string]>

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

const quickActions = {
  zh: ["你现在想做什么？", "放松一下", "记下睡眠和心情", "算今晚几点上床"],
  en: ["What would you like to do?", "Wind down", "Record sleep and mood", "Find a bedtime"],
  ms: ["Apa yang ingin anda lakukan?", "Berehat seketika", "Catat tidur dan emosi", "Kira waktu masuk tidur"],
  ja: ["今、何をしたいですか？", "ひと息つく", "睡眠と気分を記録", "就床時刻を計算"],
  ko: ["지금 무엇을 하고 싶나요?", "잠깐 쉬기", "수면과 기분 기록", "취침 시각 계산"],
  th: ["ตอนนี้อยากทำอะไร?", "ผ่อนคลายสักครู่", "จดการนอนและอารมณ์", "คำนวณเวลาขึ้นเตียง"],
  es: ["¿Qué quieres hacer ahora?", "Relajarme un momento", "Registrar mi sueño y ánimo", "Calcular a qué hora acostarme"],
} as const satisfies Record<Locale, readonly [string, string, string, string]>

export function generateMetadata({ params, searchParams }: { params: { lang: Locale }; searchParams: { tool?: string } }) {
  const [title, description] = searchParams.tool === "checkin" ? (extraCopy[params.lang] ?? extraCopy.en) : (calculatorCopy[params.lang] ?? calculatorCopy.en)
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
  const locale = params.lang
  const mode = searchParams.tool === "checkin" ? "checkin" : "sleep"
  const [sleepTitle, , sleepHint] = calculatorCopy[locale] ?? calculatorCopy.en
  const [checkTitle, checkHint, heading, relax, relaxHint, mood, moodHint, sleep, diaryHint, cloudLiveLink] = extraCopy[locale] ?? extraCopy.en
  const [intentTitle, relaxNow, logNow, calculateNow] = quickActions[locale] ?? quickActions.en
  const cards = [
    { href: `/${locale}/wind-down`, label: relax, hint: relaxHint, Icon: Moon, download: false },
    { href: `/${locale}/library/journaling`, label: mood, hint: moodHint, Icon: BookOpen, download: false },
    { href: `/${locale}/downloads/sleep-diary.csv`, label: sleep, hint: diaryHint, Icon: Download, download: true },
  ]
  return (
    <main data-ambient-in-flow="" className="relative z-10 bg-[#f2f7f3] pb-8 pt-20 [[data-cookie-notice]+&]:pt-1">
      <header className="mx-auto max-w-6xl px-4 pt-3 sm:px-6">
        <h1 className="max-w-2xl text-balance text-[1.55rem] font-bold leading-tight text-[#17352a] sm:text-3xl">{mode === "checkin" ? checkTitle : sleepTitle}</h1>
        <p className="mt-2 text-sm leading-relaxed text-[#375e4e]">{mode === "checkin" ? checkHint : sleepHint}</p>
        <nav aria-label={intentTitle} className="mt-4">
          <p className="text-sm font-semibold text-[#17352a]">{intentTitle}</p>
          <ul data-tool-quick-actions className="mt-2 grid gap-2 sm:grid-cols-3">
            {[
              { title: relaxNow, href: `/${locale}/wind-down` },
              { title: logNow, href: mode === "checkin" ? "#healing-toolbox" : `/${locale}/tools?tool=checkin#healing-toolbox` },
              { title: calculateNow, href: mode === "sleep" ? "#healing-toolbox" : `/${locale}/tools#healing-toolbox` },
            ].map(({href, title}) => <li key={title} className="min-w-0">
              <Link href={href} prefetch={false} className="flex min-h-11 items-center justify-between gap-2 rounded-xl border border-[#a5c0b2] bg-white px-3 py-2 text-sm font-semibold leading-snug text-[#214b3a] hover:bg-[#e2f2e9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
                {title}<ArrowRight aria-hidden="true" className="size-4 shrink-0" />
              </Link>
            </li>)}
          </ul>
        </nav>
      </header>
      <HealingToolbox key={mode} initialTab={mode} linkTabs />
      <section aria-labelledby="more-free-tools" className="mx-auto max-w-6xl px-4 pb-5 text-[#17352a] sm:px-6">
        <h2 id="more-free-tools" className="mb-3 text-lg font-bold">{heading}</h2>
        <ul className="grid gap-3 sm:grid-cols-3">
          {cards.map(({ href, label, hint, Icon, download }) => {
            const className = "block h-full rounded-2xl border border-[#b7cfc0] bg-white p-4 shadow-sm hover:bg-[#edf5ef] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            const content = <>
              <span className="flex items-center gap-2.5 font-semibold"><Icon aria-hidden="true" className="size-4 shrink-0" /><span className="flex-1">{label}</span>{!download && <ArrowRight aria-hidden="true" className="size-4 shrink-0" />}</span>
              <span className="mt-2 block text-sm leading-relaxed text-[#375e4e]">{hint}</span>
            </>
            return <li key={href} className="min-w-0">{download
              ? <a data-tool-resource href={href} download className={className}>{content}</a>
              : <Link data-tool-resource href={href} prefetch={false} className={className}>{content}</Link>}
            </li>
          })}
        </ul>
        <p data-cloud-journal-link className="mt-4 text-sm text-[#375e4e]"><a href={process.env.VERCEL_ENV === "preview" ? `https://deepcalm-ai.com/${locale}/journal` : `/${locale}/journal`} className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">{cloudLiveLink}</a></p>
      </section>
    </main>
  )
}
