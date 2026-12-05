"use client"

import { useState, useRef, useEffect } from "react"
import { Palette, Leaf, Sunset, Sun, Sparkles, Snowflake } from "lucide-react"
import { useTheme, type ThemeType } from "@/context/ThemeContext"
import { useLanguage } from "@/context/LanguageContext"
import type { Locale } from "@/types"
import { audioEngine } from "@/lib/audioEngine"

const themes: { key: ThemeType; label: string; labelEn: string; icon: typeof Leaf; color: string }[] = [
  { key: "deepcalm", label: "深邃空间", labelEn: "Deep Space", icon: Sparkles, color: "#1A2238" },
  { key: "forest", label: "森林空间", labelEn: "Forest Space", icon: Leaf, color: "#9CAF88" },
  { key: "twilight", label: "暮色空间", labelEn: "Twilight Space", icon: Sunset, color: "#778899" },
  { key: "earth", label: "大地空间", labelEn: "Earth Space", icon: Sun, color: "#E5D3B3" },
  { key: "winter_night", label: "冬夜落雪", labelEn: "Winter Night", icon: Snowflake, color: "#B4C8FF" },
]

const themeCopy: Record<Locale, [string, string, ...string[]]> = {
  zh: ["切换主题", "氛围选择", "深邃空间", "森林空间", "暮色空间", "大地空间", "冬夜落雪"],
  en: ["Change theme", "Ambience", "Deep Space", "Forest", "Twilight", "Earth", "Winter Night"],
  ms: ["Tukar tema", "Suasana", "Angkasa", "Hutan", "Senja", "Bumi", "Malam Musim Sejuk"],
  ja: ["テーマを変更", "雰囲気", "宇宙", "森", "夕暮れ", "大地", "冬の夜"],
  ko: ["테마 변경", "분위기", "우주", "숲", "황혼", "대지", "겨울밤"],
  th: ["เปลี่ยนธีม", "บรรยากาศ", "อวกาศ", "ป่า", "ยามพลบค่ำ", "ผืนดิน", "คืนฤดูหนาว"],
  es: ["Cambiar tema", "Ambiente", "Espacio", "Bosque", "Crepúsculo", "Tierra", "Noche de invierno"],
}

export default function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()
  const { locale } = useLanguage()
  const [switchLabel, heading, ...themeNames] = themeCopy[locale]
  const [open, setOpen] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const btnRef = useRef<HTMLButtonElement>(null)
  const audioLoadedRef = useRef(false)

  useEffect(() => {
    Promise.all([
      audioEngine.loadAudioBuffer('birds', '/audio/birds-nature.mp3'),
      audioEngine.loadAudioBuffer('rain', '/audio/rain-nature.mp3'),
      audioEngine.loadAudioBuffer('wind', '/audio/wind-nature.mp3'),
      audioEngine.loadAudioBuffer('fire', '/audio/fire-nature.mp3'),
      audioEngine.loadAudioBuffer('stream', '/audio/stream-nature.mp3'),
      audioEngine.loadAudioBuffer('insects', '/audio/insects-nature.mp3'),
    ]).then(() => {
      audioLoadedRef.current = true
      audioEngine.applyThemeAudio(theme)
    })
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!audioLoadedRef.current) return
    audioEngine.applyThemeAudio(theme)
  }, [theme])

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (
        open &&
        panelRef.current &&
        !panelRef.current.contains(e.target as Node) &&
        btnRef.current &&
        !btnRef.current.contains(e.target as Node)
      ) {
        setOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClick)
    return () => document.removeEventListener("mousedown", handleClick)
  }, [open])

  const current = themes.find((t) => t.key === theme) ?? themes[0]

  return (
    <div data-ambient-theme className="fixed bottom-6 right-6 z-[110]">
      <button
        ref={btnRef}
        onClick={() => setOpen(!open)}
        className="w-11 h-11 rounded-full border border-[#91b9ab] bg-[#132723] flex items-center justify-center
          hover:scale-110 active:scale-95 transition-all duration-300
          shadow-lg hover:shadow-xl"
        aria-label={switchLabel}
        aria-expanded={open}
      >
        <Palette className="w-5 h-5 text-[#c2f4df]" />
      </button>

      {open && (
        <div
          ref={panelRef}
          className="absolute bottom-full right-0 mb-3 w-52 py-2 px-1
            bg-[#132723] border border-[#91b9ab]
            rounded-xl shadow-2xl animate-fade-in-up"
        >
          <p className="px-3 py-1.5 text-xs text-[#d6e8df] tracking-wider uppercase">
            {heading}
          </p>
          {themes.map((t, index) => {
            const Icon = t.icon
            const active = theme === t.key
            return (
              <button
                key={t.key}
                onClick={() => {
                  audioEngine.init()
                  setTheme(t.key)
                  audioEngine.applyThemeAudio(t.key)
                  setOpen(false)
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm rounded-lg transition-all duration-200
                  ${active
                    ? "bg-[#25443a] text-[#c2f4df]"
                    : "text-[#f4faf6] hover:bg-[#203b33]"
                  }`}
              >
                <span
                  className="w-4 h-4 rounded-full border border-white/10 flex-shrink-0"
                  style={{ backgroundColor: t.color }}
                />
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span className="flex-1 text-left">{themeNames[index]}</span>
                {active && <span className="w-1.5 h-1.5 rounded-full bg-[#c2f4df]" />}
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
