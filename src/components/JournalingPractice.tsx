import Link from "next/link"
import { ArrowRight, BookOpen } from "lucide-react"
import type { Locale } from "@/types"
import CopyJournalTemplate from "./CopyJournalTemplate"
import { moodJournalTemplate } from "@/content/mood-journal-template"
import type { TopicContent } from "@/content/topics"

type Words = [string, string, string, string, string, string, string, string, string, string]
const words: Record<Locale, Words> = {
  zh: ["资料库", "实用练习", "三行模板 · 附填写示例", "今晚可以这样写", "查看空白模板", "把下面三行复制到自己的纸本或笔记里。", "来源与边界", "日记写作研究综述", "睡前先放松一分钟", "这是自我记录练习，不是诊断或治疗。"],
  en: ["Library", "Practical exercise", "Three-line template · Worked example", "Try this tonight", "View the blank template", "Copy these lines to your own notebook or notes app.", "Sources and limits", "Review of journaling research", "Try a one-minute wind-down", "This is a reflection exercise, not diagnosis or treatment."],
  ms: ["Perpustakaan", "Latihan praktikal", "Templat tiga baris · Contoh", "Cuba malam ini", "Lihat templat kosong", "Salin baris ini ke buku nota atau aplikasi nota anda.", "Sumber dan batasan", "Ulasan penyelidikan tentang jurnal", "Cuba berehat seminit sebelum tidur", "Ini latihan refleksi, bukan diagnosis atau rawatan."],
  ja: ["ライブラリー", "実践ガイド", "三行テンプレート・記入例", "今夜の書き方", "空欄のテンプレートを見る", "この三行を手帳やメモアプリに写してください。", "出典と注意点", "日記に関する研究レビュー", "眠る前の1分リラックス", "振り返りのための練習であり、診断や治療ではありません。"],
  ko: ["자료실", "실천 연습", "세 줄 양식 · 작성 예시", "오늘 밤 이렇게 적어 보세요", "빈 양식 보기", "아래 세 줄을 공책이나 메모 앱에 옮겨 적어 보세요.", "출처와 한계", "일기 쓰기 연구 검토", "잠들기 전 1분 휴식", "자기 성찰을 위한 연습이며 진단이나 치료가 아닙니다."],
  th: ["คลังบทความ", "แบบฝึกปฏิบัติ", "แบบสามบรรทัด · พร้อมตัวอย่าง", "ลองเขียนแบบนี้คืนนี้", "ดูแบบฟอร์มเปล่า", "คัดลอกสามบรรทัดนี้ลงสมุดหรือแอปจดบันทึกของคุณ", "แหล่งอ้างอิงและข้อจำกัด", "บททบทวนงานวิจัยเรื่องการเขียนบันทึก", "ลองผ่อนคลายก่อนนอน 1 นาที", "นี่เป็นแบบฝึกทบทวนตนเอง ไม่ใช่การวินิจฉัยหรือการรักษา"],
  es: ["Biblioteca", "Ejercicio práctico", "Plantilla de tres líneas · Ejemplo", "Pruébalo esta noche", "Ver la plantilla en blanco", "Copia estas tres líneas en tu cuaderno o aplicación de notas.", "Fuentes y límites", "Revisión de estudios sobre la escritura de diarios", "Haz una pausa de un minuto antes de dormir", "Es un ejercicio de reflexión, no de diagnóstico ni tratamiento."],
}

export default function JournalingPractice({ locale, title, description, content, references }: {
  locale: Locale
  title: string
  description: string
  content: TopicContent
  references: string[]
}) {
  const [library, practice, tag, tryTonight, , copy, source, paper, unwind, disclaimer] = words[locale] ?? words.en
  const template = moodJournalTemplate[locale]
  const blankText = template.lines.map((prompt, i) => `${i + 1}. ${prompt} ________`).join("\n")
  const lines = content.fitnessGuide.split("\n").filter(Boolean)
  const prompts = lines.filter(l => /^[1-3]\.\s/u.test(l)).map(l => l.replace(/^[1-3]\.\s/u, ""))
  const sections = lines.reduce<{heading: string; body: string[]}[]>((groups, line) => {
    if (line.startsWith("## ")) groups.push({ heading: line.slice(3), body: [] })
    else if (!/^[1-3]\.\s/u.test(line)) groups[groups.length - 1]?.body.push(line)
    return groups
  }, []).filter(x => x.body.length)
  const [example, ...followUp] = sections
  return (
    <main className="relative z-10 bg-[#f2f7f3] px-5 pb-14 pt-20 [[data-cookie-notice]+&]:pt-3 text-[#17352a] sm:px-8">
      <article className="mx-auto max-w-3xl break-words [overflow-wrap:anywhere]">
        <p className="flex flex-wrap items-center gap-x-3 text-sm text-[#375e4e]"><BookOpen aria-hidden="true" className="size-4" /><Link href={`/${locale}/library`} className="underline underline-offset-4">{library}</Link><span aria-hidden="true">/</span>{practice}</p>
        <header className="mb-6 mt-4">
          <h1 className="text-balance text-3xl font-bold leading-tight sm:text-5xl">{title}</h1>
          <p className="mt-3 text-sm leading-relaxed text-[#375e4e] sm:text-base">{description}</p>
          <span className="mt-3 inline-block rounded-full bg-[#dceee2] px-3 py-1 text-xs font-semibold text-[#224e3a]">{tag}</span>
        </header>
        <div className="grid gap-3 md:grid-cols-2">
          <section aria-labelledby="tonight" className="min-w-0 rounded-2xl border border-[#bacfc3] bg-white p-4 shadow-sm sm:p-5">
            <h2 id="tonight" className="scroll-mt-24 font-bold sm:text-xl">{tryTonight}</h2>
            <p className="mt-2 text-sm text-[#375e4e]">{copy}</p>
            <ol data-mood-template className="my-3 divide-y divide-[#d6e7dc] rounded-xl bg-[#edf5ef] px-3">
              {template.lines.map((prompt, i) => <li key={prompt} className="flex items-baseline gap-2 py-2.5 text-sm leading-relaxed"><span aria-hidden="true" className="font-bold tabular-nums text-[#375e4e]">0{i+1}</span><span>{prompt}</span></li>)}
            </ol>
            <div className="flex flex-wrap items-center gap-2">
              <CopyJournalTemplate text={blankText} label={template.copy} done={template.done} failed={template.failed} />
              <a className="inline-flex min-h-11 items-center rounded-xl border border-[#769b85] px-4 py-2 text-sm font-semibold text-[#224d3a] hover:bg-[#e5f0e9] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2" href={`/${locale}/downloads/mood-journal.txt`} download>{template.download}</a>
            </div>
          </section>
          {example && <section data-journal-example className="min-w-0 rounded-2xl border border-[#bacfc3] bg-[#e5f0e9] p-4 sm:p-5">
            <h2 className="font-bold sm:text-xl">{example.heading}</h2>
            {example.body.map(line => <p key={line} className="mt-2 text-sm leading-relaxed text-[#36584a]">{line}</p>)}
            <ol className="mt-3 list-decimal space-y-2 border-t border-[#bacfc3] pt-3 ps-5 text-sm leading-relaxed text-[#17352a]">
              {prompts.map(prompt => <li key={prompt}>{prompt}</li>)}
            </ol>
          </section>}
        </div>
        {followUp.map((s) => <section key={s.heading} className="mt-4 rounded-r-xl border-l-4 border-[#67977f] bg-[#e5f0e9] px-4 py-3">
          <h2 className="font-semibold">{s.heading}</h2>{s.body.map(line => <p key={line} className="mt-1 text-sm leading-relaxed text-[#36584a]">{line}</p>)}
        </section>)}
        <a href={`/${locale}/downloads/sleep-diary.csv`} download className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-[#224d3a] underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">{template.sleep}</a>
        <p className="mt-4 text-sm text-[#36584a]">{disclaimer}</p>
        <section className="mt-5 border-t border-[#bacfc3] pt-4 text-sm leading-relaxed text-[#36584a]">
          <h2 className="mb-2 font-semibold text-[#17352a]">{source}</h2>
          {content.science.split("\n").filter(Boolean).map(line => <p key={line} className="mb-2">{line}</p>)}
          {references[0] && <a href={references[0]} className="underline underline-offset-4">{paper} (PubMed)</a>}
        </section>
        <div className="mt-4 space-y-2">{content.faqItems.map(item => <details key={item.q} className="rounded-xl border border-[#bacfc3] bg-white p-3 text-sm leading-relaxed"><summary className="cursor-pointer font-semibold">{item.q}</summary><p className="mt-2 text-[#36584a]">{item.a}</p></details>)}</div>
        <Link href={`/${locale}/wind-down`} className="mt-6 inline-flex items-center gap-2 font-semibold text-[#224d3a] underline underline-offset-4">{unwind}<ArrowRight aria-hidden="true" className="size-4" /></Link>
      </article>
    </main>
  )
}
