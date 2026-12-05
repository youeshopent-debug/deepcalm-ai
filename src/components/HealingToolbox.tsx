"use client"

import { useState } from "react"
import Link from "next/link"
import { useLanguage } from "@/context/LanguageContext"
import DailyCheckin from "./DailyCheckin"
import SleepCalculator from "./SleepCalculator"
import { Moon, Clock } from "lucide-react"

const TABS = [
  { id: "checkin", icon: Moon },
  { id: "sleep", icon: Clock },
] as const

type TabId = (typeof TABS)[number]["id"]

const TAB_LABELS: Record<string, Record<string, string>> = {
  checkin: { zh: "睡眠与心情打卡", en: "Daily Check-in", ms: "Catatan Harian", ja: "デイリーチェックイン", ko: "데일리 체크인", th: "เช็คอินรายวัน", es: "Registro Diario" },
  sleep: { zh: "睡眠计算器", en: "Sleep Calculator", ms: "Kalkulator Tidur", ja: "睡眠計算機", ko: "수면 계산기", th: "เครื่องคำนวณการนอน", es: "Calculadora de Sueño" },
}

export default function HealingToolbox({ initialTab = "checkin", linkTabs = false }: { initialTab?: TabId; linkTabs?: boolean }) {
  const [activeTab, setActiveTab] = useState<TabId>(initialTab)
  const { locale } = useLanguage()

  return (
    <section id="healing-toolbox" className="relative z-10 mx-auto w-full max-w-6xl scroll-mt-16 px-4 py-4 sm:px-6">
      <div className="w-full">
        <div className="overflow-hidden rounded-3xl border border-[#c9d9d0] bg-[#f8fcf9]">
          <div className="grid grid-cols-2 gap-2 border-b border-[#c9d9d0] bg-[#edf5ef] p-3">
            {TABS.map((tab) => {
              const Icon = tab.icon
              const isActive = (linkTabs ? initialTab : activeTab) === tab.id
              const className = `flex min-h-12 min-w-0 items-center justify-center gap-2 rounded-xl border px-2 py-2 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#214b3a] sm:px-4 sm:text-base ${
                isActive ? "border-[#214b3a] bg-[#214b3a] text-white" : "border-[#a5c0b2] bg-white text-[#214b3a] hover:bg-[#e2f2e9]"
              }`
              const label = <><Icon aria-hidden="true" className="h-4 w-4 shrink-0" /><span className="min-w-0 break-words">{TAB_LABELS[tab.id][locale] || TAB_LABELS[tab.id].en}</span></>
              if (linkTabs) return (
                <Link key={tab.id} className={className} href={`/${locale}/tools${tab.id === "checkin" ? "?tool=checkin" : ""}`} aria-current={isActive ? "page" : undefined} prefetch={false}>
                  {label}
                </Link>
              )
              return <button key={tab.id} type="button" aria-pressed={isActive} onClick={() => setActiveTab(tab.id)} className={className}>{label}</button>
            })}
          </div>

          <div className="p-2 sm:p-4">
            {(linkTabs ? initialTab : activeTab) === "checkin" ? <DailyCheckin /> : <SleepCalculator />}
          </div>
        </div>
      </div>
    </section>
  )
}
