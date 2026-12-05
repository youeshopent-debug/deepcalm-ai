"use client"

import { useLanguage } from "@/context/LanguageContext"
import { audioEngine } from "@/lib/audioEngine"
import { useEffect, useState, useCallback, useRef } from "react"
import { X } from "lucide-react"
import { createPortal } from "react-dom"

const BREATHING_LABELS: Record<string, { title: string; inhale: string; hold: string; exhale: string; done: string }> = {
  zh: { title: "🧘 4-7-8 呼吸引导", inhale: "慢慢吸气", hold: "轻轻停一停", exhale: "慢慢呼气", done: "✨ 感觉如何？愿这份平静陪你入眠" },
  en: { title: "🧘 4-7-8 Breathing", inhale: "Breathe in gently", hold: "Pause gently", exhale: "Breathe out slowly", done: "✨ How do you feel? May this calm stay with you" },
  ms: { title: "🧘 Pernafasan 4-7-8", inhale: "Tarik nafas perlahan", hold: "Berhenti seketika", exhale: "Hembus nafas perlahan", done: "✨ Bagaimana perasaan anda? Semoga ketenangan ini kekal" },
  ja: { title: "🧘 4-7-8呼吸法", inhale: "ゆっくり吸う", hold: "そっとひと休み", exhale: "ゆっくり吐く", done: "✨ いかがですか？この安らぎが続きますように" },
  ko: { title: "🧘 4-7-8 호흡법", inhale: "천천히 들이마시기", hold: "잠깐 멈추기", exhale: "천천히 내쉬기", done: "✨ 기분이 어떠신가요? 이 평온이 함께하길 바랍니다" },
  th: { title: "🧘 การหายใจ 4-7-8", inhale: "ค่อย ๆ หายใจเข้า", hold: "พักสั้น ๆ", exhale: "ค่อย ๆ หายใจออก", done: "✨ รู้สึกอย่างไรบ้าง? ขอให้ความสงบนี้อยู่กับคุณ" },
  es: { title: "🧘 Respiración 4-7-8", inhale: "Inhala suavemente", hold: "Haz una pausa breve", exhale: "Exhala despacio", done: "✨ ¿Cómo te sientes? Que esta calma te acompañe" },
}

const CLOSE_COPY: Record<string, [string, string]> = {
  zh: ["关闭放松练习", "随时可以停止，按舒服的节奏呼吸。"],
  en: ["Close the wind-down", "Stop anytime. Breathe at a pace that feels comfortable."],
  ms: ["Tutup latihan relaksasi", "Berhenti bila-bila masa. Bernafas mengikut rentak yang selesa."],
  ja: ["リラックスを終了", "いつでも中止できます。楽なペースで呼吸してください。"],
  ko: ["휴식 닫기", "언제든 멈출 수 있습니다. 편한 속도로 호흡하세요."],
  th: ["ปิดแบบฝึกผ่อนคลาย", "หยุดได้ทุกเมื่อ หายใจตามจังหวะที่สบาย"],
  es: ["Cerrar la pausa", "Puedes parar cuando quieras. Respira a un ritmo cómodo."],
}

type Phase = "inhale" | "hold" | "exhale" | "done"

const TOTAL_ROUNDS = 3
const PHASE_MS = { inhale: 4000, hold: 7000, exhale: 8000 } as const

// The approved picture-book storyboard is an atlas. Crop a single frame
// with CSS so people only see the current action and the art loads once.
const ATLAS_X = { inhale: "2.92%", hold: "50.19%", exhale: "97.27%", done: "50.19%" } as const

export default function BreathingGuide({ onClose }: { onClose: () => void }) {
  const { locale } = useLanguage()
  const labels = BREATHING_LABELS[locale] || BREATHING_LABELS.en
  const [closeLabel, closeHint] = CLOSE_COPY[locale] ?? CLOSE_COPY.en

  const [phase, setPhase] = useState<Phase>("inhale")
  const [round, setRound] = useState(1)
  const [visible, setVisible] = useState(true)
  const [progress, setProgress] = useState(0)
  const animRef = useRef<number | null>(null)
  const exitRef = useRef<HTMLButtonElement>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  /** Write breathing state to audioEngine bridge for BackgroundVideo sync */
  const writeBreathingBridge = useCallback((p: Phase, prog: number) => {
    audioEngine.breathingPhase = p
    audioEngine.breathingProgress = prog
  }, [])

  const startTimer = useCallback((
    durationMs: number,
    currentPhase: Phase,
    nextPhase: Phase | "nextRound" | "close",
  ) => {
    setProgress(0)
    const startTime = performance.now()
    const tick = (now: number) => {
      const elapsed = now - startTime
      const pct = Math.min(elapsed / durationMs, 1)
      setProgress(pct)
      writeBreathingBridge(currentPhase, pct)
      if (pct >= 1) {
        if (nextPhase === "close") {
          setPhase("done")
          writeBreathingBridge("done", 1)
          closeTimer.current = setTimeout(() => {
            setVisible(false)
            closeTimer.current = setTimeout(onClose, 400)
          }, 2500)
          return
        }
        if (nextPhase === "nextRound") {
          setRound((r) => r + 1)
          setPhase("inhale")
          return
        }
        setPhase(nextPhase)
        return
      }
      animRef.current = requestAnimationFrame(tick)
    }
    animRef.current = requestAnimationFrame(tick)
  }, [onClose, writeBreathingBridge])

  useEffect(() => {
    if (phase === "inhale") startTimer(PHASE_MS.inhale, "inhale", "hold")
    else if (phase === "hold") startTimer(PHASE_MS.hold, "hold", "exhale")
    else if (phase === "exhale") {
      if (round >= TOTAL_ROUNDS) startTimer(PHASE_MS.exhale, "exhale", "close")
      else startTimer(PHASE_MS.exhale, "exhale", "nextRound")
    }
    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current)
    }
  }, [phase, round, startTimer])

  /** Clean up bridge on unmount */
  useEffect(() => {
    return () => {
      if (closeTimer.current) clearTimeout(closeTimer.current)
      audioEngine.breathingPhase = null
      audioEngine.breathingProgress = 0
    }
  }, [])

  const handleManualClose = useCallback(() => {
    if (animRef.current) cancelAnimationFrame(animRef.current)
    audioEngine.breathingPhase = null
    audioEngine.breathingProgress = 0
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setVisible(false)
    closeTimer.current = setTimeout(onClose, 400)
  }, [onClose])

  useEffect(() => {
    const previous = document.activeElement
    exitRef.current?.focus()
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault()
        handleManualClose()
      } else if (event.key === "Tab") {
        // This dialog has a single interactive control.
        event.preventDefault()
        exitRef.current?.focus()
      }
    }
    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("keydown", onKey)
      if (previous instanceof HTMLElement && previous.isConnected) previous.focus()
    }
  }, [handleManualClose])


  const remaining = phase === "done" ? 0 : Math.max(1, Math.ceil((1 - progress) * PHASE_MS[phase] / 1000))
  const countdown = new Intl.NumberFormat(locale, { style: "unit", unit: "second", unitDisplay: "short" }).format(remaining)

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={labels.title}
      className={`fixed inset-0 z-[10000] overflow-y-auto bg-[#102720] motion-safe:transition-opacity motion-safe:duration-300 ${visible ? "opacity-100" : "pointer-events-none opacity-0"}`}
    >
      <button
        ref={exitRef}
        type="button"
        onClick={handleManualClose}
        className="absolute right-4 top-4 z-10 grid size-11 place-items-center rounded-full border border-[#8fb1a0] bg-[#203b33] text-[#f4faf6] hover:bg-[#2a4b3e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c9ead6] sm:right-6 sm:top-6"
        aria-label={closeLabel}
      >
        <X aria-hidden="true" className="size-5" />
      </button>
      <div className="mx-auto flex min-h-full max-w-xl flex-col items-center justify-center px-5 pb-5 pt-14 text-center">
        <p className="mb-3 text-xs font-semibold tracking-widest text-[#bce4cd]" aria-hidden="true">
          {new Intl.NumberFormat(locale).format(round)} / {new Intl.NumberFormat(locale).format(TOTAL_ROUNDS)}
        </p>
        <div
          data-breathing-phase={phase}
          aria-hidden="true"
          className="aspect-[474/594] w-[min(66vw,31dvh,270px)] max-w-full overflow-hidden rounded-xl border border-[#9db496] bg-[#20372e] bg-no-repeat shadow-[0_12px_40px_rgba(1,18,12,0.38)]"
          style={{
            backgroundImage: "url('/images/breathing/moonlit-fox.webp')",
            backgroundSize: "324.05% auto",
            backgroundPosition: `${ATLAS_X[phase]} 40.47%`,
          }}
        />
        <p className="mt-4 text-lg font-semibold text-[#f4faf6] sm:text-2xl" aria-live="polite">
          {phase === "done" ? labels.done : labels[phase]}
        </p>
        {phase !== "done" && (
          <>
            <p data-breathing-countdown aria-hidden="true" className="mt-1 text-3xl font-light tabular-nums text-[#f2dcab]">{countdown}</p>
            <div className="mt-3 h-1 w-full max-w-[15rem] overflow-hidden rounded-full bg-[#395649]" aria-hidden="true">
              <div className="h-full origin-left rounded-full bg-[#bce4cd]" style={{ transform: `scaleX(${progress})` }} />
            </div>
          </>
        )}
        <p className="mt-4 text-xs leading-relaxed text-[#d7e6dd] sm:text-sm">{closeHint}</p>
      </div>
    </div>,
    document.body
  )
}
