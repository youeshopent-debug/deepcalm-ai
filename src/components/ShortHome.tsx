"use client"

import Image from "next/image"
import Link from "next/link"
import JournalReminder from "@/components/JournalReminder"
import { useEffect, useState } from "react"
import { ArrowRight, BedDouble, BookOpen, MessageCircleHeart } from "lucide-react"
import { useLanguage } from "@/context/LanguageContext"
import BreathingGuide from "./BreathingGuide"
import { homeCopy } from "@/lib/home-copy"
import { windDownCopy } from "@/lib/wind-down-copy"

export default function ShortHome({ journalAvailable }: { journalAvailable?: boolean }) {
  const { locale } = useLanguage()
  const [relaxing, setRelaxing] = useState(false)
  const [eyebrow, title, intro, relax, note, section, sectionNote, journal, journalInfo, sleep, sleepInfo, talk, talkInfo] = homeCopy[locale] ?? homeCopy.en
  const cards = [
    { icon: BookOpen, label: journal, detail: journalInfo, path: "library/journaling" },
    { icon: BedDouble, label: sleep, detail: sleepInfo, path: "tools#healing-toolbox" },
    { icon: MessageCircleHeart, label: talk, detail: talkInfo, path: "support" },
  ]

  useEffect(() => {
    const { hash, search } = window.location
    const [anchor, legacyQuery] = hash.split("?")
    if (anchor === "#ai-counselor" || new URLSearchParams(search).has("ai")) {
      window.location.replace(`/${locale}/support${search || (legacyQuery ? `?${legacyQuery}` : "")}`)
    } else if (anchor === "#daily-checkin" || anchor === "#healing-toolbox") {
      const query = anchor === "#daily-checkin" ? "?tool=checkin" : ""
      window.location.replace(`/${locale}/tools${query}#healing-toolbox`)
    } else if (anchor === "#resonance-wall") {
      window.location.replace(`/${locale}/sanctuary#resonance-wall`)
    }
  }, [locale])

  const focus = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c2f4df]"
  return (
    <main className="short-home relative z-10 mx-auto w-full max-w-6xl grow px-4 pb-10 pt-20 sm:px-6">
      <section className="relative isolate flex min-h-[24rem] flex-col items-start justify-center overflow-hidden rounded-3xl border border-[#537263] bg-[#101f18] px-6 py-9 sm:min-h-[30rem] sm:px-12">
        <Image src="/images/sleep-forest.webp" alt="" fill priority sizes="(min-width: 1152px) 1104px, 100vw" className="-z-20 object-cover object-[45%_55%]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(9,29,21,0.94),rgba(11,33,24,0.70)_65%,rgba(16,37,25,0.52))]" />
        <p className="mb-4 flex items-center gap-2 text-xs font-semibold tracking-[0.15em] text-[#c9edd2]"><span aria-hidden="true" className="size-2 rounded-full border border-current" />{eyebrow}</p>
        <h1 className="max-w-3xl text-[2.15rem] font-semibold leading-tight text-[#f4faf6] sm:text-6xl">{locale === "zh" ? <>今晚，先给自己<br className="sm:hidden" />一分钟。</> : title}</h1>
        <p className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-[#edf7f1] sm:text-lg">{intro}</p>
        <button type="button" onClick={() => setRelaxing(true)} className={`mt-6 flex min-h-12 max-w-full items-center gap-4 rounded-xl bg-[#c9f0d3] px-4 py-3 text-left font-semibold text-[#132723] hover:bg-[#d8f9eb] ${focus}`}>
          {relax}<ArrowRight aria-hidden="true" className="size-5 shrink-0" />
        </button>
        <p className="mt-3 max-w-full text-xs leading-normal text-[#c2d6cb]">{note}</p>
        <Link className={`mt-2 rounded-sm text-sm text-[#d8eddf] underline underline-offset-4 ${focus}`} href={`/${locale}/wind-down`}>{(windDownCopy[locale] ?? windDownCopy.en)[5]}</Link>
      </section>
      <section className="mt-4 rounded-2xl border border-[#537263] bg-[#13251c] p-4 text-[#edf7f1] sm:p-6">
        <h2 className="text-lg font-semibold">{section}</h2>
        <p className="mt-1 text-sm text-[#c2d6cb]">{sectionNote}</p>
        <nav aria-label={section} className="mt-3 grid gap-2 sm:grid-cols-3">
          {cards.map(({ icon: Icon, label, detail, path }) => (
            <Link key={path} href={`/${locale}/${path}`} className={`flex min-w-0 items-center gap-3 rounded-xl border border-[#496658] bg-[#1d3027] p-3 hover:bg-[#294339] ${focus}`}>
              <Icon aria-hidden="true" className="size-5 shrink-0 text-[#c9f0d3]" />
              <span className="min-w-0 flex-1"><span className="block font-semibold">{label}</span><span className="mt-1 block text-xs leading-snug text-[#c2d6cb]">{detail}</span></span>
              <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-[#c9f0d3]" />
            </Link>
          ))}
        </nav>
      </section>
      {journalAvailable && <div className="mt-4 empty:hidden"><JournalReminder lang={locale} /></div>}
      {relaxing && <BreathingGuide onClose={() => setRelaxing(false)} />}
    </main>
  )
}
