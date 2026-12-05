import type { Metadata } from "next"

const titles: Record<string, string> = {
  zh: "情绪小日记", en: "Mood journal", ms: "Jurnal emosi", ja: "気分日記",
  ko: "감정 일기", th: "บันทึกอารมณ์", es: "Diario emocional",
}

export function generateMetadata({ params }: { params: { lang: string } }): Metadata {
  return {
    title: `${titles[params.lang] ?? titles.en} | DeepCalm AI`,
    robots: { index: false, follow: true },
    alternates: { canonical: `/${params.lang}/journal` },
  }
}

export default function JournalLayout({ children }: { children: React.ReactNode }) {
  return children
}
