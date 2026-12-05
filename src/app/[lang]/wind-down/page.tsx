import Link from "next/link"
import type { Metadata } from "next"
import type { Locale } from "@/types"
import { windDownCopy } from "@/lib/wind-down-copy"
import { homeCopy } from "@/lib/home-copy"
import WindDownStart from "@/components/WindDownStart"
import styles from "./story.module.css"
import { notFound } from "next/navigation"

const storyCopy: Record<Locale, [string, string, string, string]> = {
  zh: ["今晚，慢一点", "先停一停", "再写三行", "刚才发生了什么？我有什么感受？明天能做的一件小事是什么？"],
  en: ["A quieter end to the day", "Take a pause", "Then write three lines", "What happened? How did I feel? What’s one small thing I can do tomorrow?"],
  ms: ["Akhiri hari dengan tenang", "Berhenti seketika", "Kemudian tulis tiga baris", "Apa yang berlaku? Apa yang saya rasa? Apa satu langkah kecil yang boleh saya ambil esok?"],
  ja: ["一日の終わりに、ひと息", "まず、ひと休み", "次に、三行書く", "何があった？ どう感じた？ 明日できる小さなことは何だろう？"],
  ko: ["하루 끝에 잠깐의 여유", "먼저 잠깐 쉬기", "그다음 세 줄 쓰기", "무슨 일이 있었나요? 어떤 기분이 들었나요? 내일 할 수 있는 작은 일 한 가지는 무엇인가요?"],
  th: ["ปิดท้ายวันอย่างสงบ", "หยุดพักสักครู่", "แล้วเขียนสามบรรทัด", "เกิดอะไรขึ้น? ฉันรู้สึกอย่างไร? พรุ่งนี้มีเรื่องเล็ก ๆ อะไรที่ฉันทำได้บ้าง?"],
  es: ["Un final de día más tranquilo", "Haz una pausa", "Después, escribe tres líneas", "¿Qué pasó? ¿Cómo me sentí? ¿Qué pequeña cosa puedo hacer mañana?"],
}

const locales = Object.keys(windDownCopy) as Locale[]
export function generateStaticParams() { return locales.map(lang => ({ lang })) }

export function generateMetadata({ params: {lang} }: { params: { lang: Locale } }): Metadata {
  const copy = windDownCopy[lang]
  if (!copy) notFound()
  const title = `${copy[0]} | DeepCalm AI`
  const description = copy[1]
  return {
    title, description,
    alternates: {
      canonical: `/${lang}/wind-down`,
      languages: { ...Object.fromEntries(locales.map(l => [l, `/${l}/wind-down`])), "x-default": "/en/wind-down" },
    },
    openGraph: { title, description },
  }
}

export default function WindDownPage({ params: {lang} }: { params: {lang: Locale} }) {
  const copy = windDownCopy[lang]
  if (!copy) notFound()
  const [title, intro, , comfort, journal] = copy
  const [eyebrow, pause, write, prompts] = storyCopy[lang]
  return (
    <main className={styles.main} data-ambient-in-flow>
      <section className={styles.hero} aria-labelledby="wind-down-title">
        <div className={styles.intro}>
          <p className={styles.eyebrow}><span aria-hidden="true">✦</span> {eyebrow}</p>
          <h1 id="wind-down-title">{title}</h1>
          <p>{intro}</p>
          <WindDownStart buttonLabel={homeCopy[lang][3]} />
        </div>
        <div className={styles.scene} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/breathing/moonlit-forest.webp" alt="" width="540" height="674" className={styles.forest} fetchPriority="high" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/breathing/fox-character.webp" alt="" width="540" height="530" className={styles.fox} />
        </div>
      </section>
      <div className={styles.chapters}>
        <section className={styles.chapter}>
          <span aria-hidden="true" className={styles.icon}>☾</span>
          <div>
            <h2>{pause}</h2>
            <p>{comfort}</p>
          </div>
        </section>
        <section className={styles.chapter}>
          <span aria-hidden="true" className={styles.icon}>✎</span>
          <div>
            <h2>{write}</h2>
            <p>{prompts}</p>
            <Link href={`/${lang}/library/journaling`}>{journal}</Link>
          </div>
        </section>
      </div>
    </main>
  )
}
