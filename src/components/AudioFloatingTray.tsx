"use client"

import { useLanguage } from "@/context/LanguageContext";
import { audioEngine, type ChannelId, type BinauralType } from "@/lib/audioEngine";
import { Music, Volume2, Headphones } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const TRACKS: { id: ChannelId; label: string; emoji: string }[] = [
  { id: "rain", label: "Rain", emoji: "🌧" },
  { id: "wind", label: "Wind", emoji: "💨" },
  { id: "stream", label: "Stream", emoji: "🌊" },
  { id: "birds", label: "Birds", emoji: "🐦" },
  { id: "fire", label: "Fire", emoji: "🔥" },
  { id: "insects", label: "Insects", emoji: "🦗" },
]

const BINAURAL_TYPES: { type: BinauralType; label: string; emoji: string; description: string }[] = [
  { type: 'delta',  label: 'Delta',  emoji: '🧠', description: '3 Hz' },
  { type: 'theta',  label: 'Theta',  emoji: '🧘', description: '6 Hz' },
  { type: 'alpha',  label: 'Alpha',  emoji: '🌊', description: '10 Hz' },
  { type: 'beta',   label: 'Beta',   emoji: '⚡',  description: '18 Hz' },
  { type: 'gamma',  label: 'Gamma',  emoji: '💎',  description: '40 Hz' },
]

const trayCopy: Record<string, [string, string, string, string, string, string, string[]]> = {
  zh: ["环境音", "播放中", "3D 音效", "音量", "双耳节拍", "已开启", ["雨声", "风声", "流水", "鸟鸣", "炉火", "虫鸣"]],
  en: ["Ambient", "Playing", "3D sound", "Volume", "Binaural beats", "On", ["Rain", "Wind", "Stream", "Birds", "Fire", "Insects"]],
  ms: ["Bunyi latar", "Sedang dimainkan", "Bunyi 3D", "Kelantangan", "Rentak binaural", "Aktif", ["Hujan", "Angin", "Aliran air", "Burung", "Api", "Serangga"]],
  ja: ["環境音", "再生中", "3Dサウンド", "音量", "バイノーラルビート", "再生中", ["雨", "風", "小川", "鳥", "焚き火", "虫"]],
  ko: ["환경음", "재생 중", "3D 사운드", "음량", "바이노럴 비트", "켜짐", ["비", "바람", "시냇물", "새", "모닥불", "풀벌레"]],
  th: ["เสียงบรรยากาศ", "กำลังเล่น", "เสียง 3 มิติ", "ระดับเสียง", "บีนอรัลบีต", "เปิด", ["ฝน", "ลม", "ลำธาร", "นก", "กองไฟ", "แมลง"]],
  es: ["Sonido ambiente", "Reproduciendo", "Sonido 3D", "Volumen", "Pulsos binaurales", "Activo", ["Lluvia", "Viento", "Arroyo", "Pájaros", "Fuego", "Insectos"]],
}

export default function AudioFloatingTray() {
  const [expanded, setExpanded] = useState(false)
  const [channelStates, setChannelStates] = useState<Record<ChannelId, boolean>>(
    { rain: false, wind: false, fire: false, stream: false, birds: false, insects: false }
  )
  const [loading, setLoading] = useState<ChannelId[]>([])
  const [binauralMode, setBinauralMode] = useState(false)
  const [activeBinauralType, setActiveBinauralType] = useState<BinauralType | null>(null)
  const [masterVolume, setMasterVolume] = useState(audioEngine.volume)
  const trayRef = useRef<HTMLDivElement>(null)
  const { locale } = useLanguage()

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (trayRef.current && !trayRef.current.contains(e.target as Node)) {
        setExpanded(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  useEffect(() => {
    const sync = () => {
      const ids = TRACKS.map(track => track.id)
      setChannelStates(Object.fromEntries(ids.map(id => [id, audioEngine.isActive(id)])) as Record<ChannelId, boolean>)
      setLoading(ids.filter(id => audioEngine.isRequested(id) && !audioEngine.isActive(id)))
    }
    sync()
    return audioEngine.subscribe(sync)
  }, [])

  const isAnyPlaying = Object.values(channelStates).some((v) => v)
  const [ambient, playing, spatial, volumeLabel, binaural, onLabel, trackNames] = trayCopy[locale] ?? trayCopy.en
  const label = binauralMode ? spatial : isAnyPlaying ? playing : ambient

  function handleChannelToggle(id: ChannelId) {
    audioEngine.init()
    // If binaural is active, stop it first (mutual exclusion)
    if (audioEngine.isBinauralActive()) {
      audioEngine.stopBinaural()
      setBinauralMode(false)
      setActiveBinauralType(null)
    }
    const next = !audioEngine.isRequested(id)
    audioEngine.toggleChannel(id, next)
  }

  function handleBinauralToggle(type: BinauralType) {
    audioEngine.init()
    if (activeBinauralType === type) {
      // Toggle off
      audioEngine.stopBinaural()
      setBinauralMode(false)
      setActiveBinauralType(null)
    } else {
      // Stop all ambient channels first
      setChannelStates({
        rain: false, wind: false, fire: false,
        stream: false, birds: false, insects: false,
      })
      audioEngine.startBinaural(type)
      setBinauralMode(true)
      setActiveBinauralType(type)
    }
  }

  function handleMasterVolumeChange(e: React.ChangeEvent<HTMLInputElement>) {
    audioEngine.init()
    const vol = parseFloat(e.target.value)
    setMasterVolume(vol)
    audioEngine.setMasterVolume(vol)
  }

  return (
    <div ref={trayRef} data-ambient-audio className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-3 sm:bottom-6 sm:left-6 z-[100]">
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
        className="flex min-h-11 items-center gap-2 rounded-xl border border-[#91b9ab] bg-[#132723] px-3 py-2 text-[#f4faf6] shadow-lg transition-colors hover:bg-[#25443a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c2f4df]"
      >
        {binauralMode ? (
          <Headphones className="w-4 h-4 text-[#ead9ff]" />
        ) : isAnyPlaying ? (
          <Volume2 className="w-4 h-4 text-[#c2f4df]" />
        ) : (
          <Music className="w-4 h-4" />
        )}
        <span className="text-sm font-semibold">
          {label}
        </span>
      </button>

      {expanded && (
        <div className="absolute bottom-full left-0 mb-2 w-64 max-w-[calc(100vw-1.5rem)] max-h-[min(70dvh,32rem)] overflow-y-auto p-4 bg-[#132723] border border-[#91b9ab] rounded-xl shadow-2xl">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs text-[#d6e8df]">{ambient}</p>
            <input
              type="range"
              aria-label={volumeLabel}
              min={0}
              max={1}
              step={0.01}
              value={masterVolume}
              onChange={handleMasterVolumeChange}
              className="w-20 h-1 accent-[#c2f4df] bg-[#53746b] rounded-full appearance-none cursor-pointer"
            />
          </div>
          <div className="space-y-1">
            {TRACKS.map((track, i) => (
              <button
                key={track.id}
                aria-pressed={channelStates[track.id]}
                aria-busy={loading.includes(track.id)}
                onClick={() => handleChannelToggle(track.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
                  channelStates[track.id]
                    ? "bg-[#25443a] text-[#c2f4df]"
                    : "text-[#f4faf6] hover:bg-[#203b33]"
                }`}
              >
                <span className="text-base w-6 text-center">{track.emoji}</span>
                <span className="text-xs font-medium">{trackNames[i]}</span>
                {loading.includes(track.id) && <span aria-hidden="true" className="ml-auto size-3 animate-spin rounded-full border-2 border-current border-r-transparent" />}
                {channelStates[track.id] && (
                  <span className="ml-auto text-[10px] text-[#c2f4df]">{onLabel}</span>
                )}
              </button>
            ))}
          </div>

          {/* Divider */}
          <div className="my-3 border-t border-[#53746b]" />

          {/* Binaural Section */}
          <div>
            <p className="text-xs text-[#d6e8df] mb-2">{binaural}</p>
            <div className="space-y-1">
              {BINAURAL_TYPES.map((item) => (
                <button
                  key={item.type}
                  aria-pressed={activeBinauralType === item.type}
                  onClick={() => handleBinauralToggle(item.type)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all ${
                    activeBinauralType === item.type
                      ? "bg-purple-500/15 text-[#ead9ff]"
                      : "text-[#f4faf6] hover:bg-[#203b33]"
                  }`}
                >
                  <span className="text-base w-6 text-center">{item.emoji}</span>
                  <span className="text-xs font-medium">{item.label}</span>
                  <span className="ml-auto text-[10px] text-[#d6e8df]">{item.description}</span>
                  {activeBinauralType === item.type && (
                    <span className="text-[10px] text-[#ead9ff]">{onLabel}</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
