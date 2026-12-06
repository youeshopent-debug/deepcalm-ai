"use client"

import { useState, useEffect, useRef } from "react"
import { useLanguage } from "@/context/LanguageContext"
import { Moon, Sun, Send, Sparkles, Download, X, Check, LockKeyhole, CloudMoon, CloudMoonRain, Leaf, Wind, Coffee, Smile, Droplet, Zap } from "lucide-react"
import { toPng } from "html-to-image"
import { QRCodeSVG } from "qrcode.react"
import { checkinCopy, checkinFormCopy } from "@/lib/checkin-copy"

const LOCAL_ONLY = process.env.NEXT_PUBLIC_CHECKIN_LOCAL_ONLY === "1"
const STORAGE_KEY = "deepcalm_checkins"
const MOODS = ["calm", "anxious", "tired", "happy", "sad", "energetic"] as const
const SLEEP_LEVELS = ["great", "okay", "poor"] as const
const SLEEP_ICONS = { great: Moon, okay: CloudMoon, poor: CloudMoonRain }
const MOOD_ICONS = { calm: Leaf, anxious: Wind, tired: Coffee, happy: Smile, sad: Droplet, energetic: Zap }
const plainLabel = (value: string) => value.replace(/^[\p{Extended_Pictographic}\p{Emoji_Presentation}\uFE0E\uFE0F\u200D\s]+/u, "")
const choiceClass = "relative flex min-h-[4rem] min-w-0 flex-col items-center justify-center gap-1.5 rounded-xl border px-2 py-2.5 text-center text-sm font-semibold leading-snug [overflow-wrap:anywhere] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#285a46]"

function CheckinChoice({ selected, onSelect, icon: Icon, label }: { selected: boolean; onSelect: () => void; icon: typeof Moon; label: string }) {
  return (
    <button type="button" aria-pressed={selected} onClick={onSelect}
      className={`${choiceClass} ${selected ? "border-[#245b46] bg-[#dceee2] text-[#15412f] ring-1 ring-inset ring-[#245b46]" : "border-[#c8d8cd] bg-[#fcfefd] text-[#29443a] hover:border-[#699781] hover:bg-[#f0f7f2]"}`}>
      <Icon aria-hidden="true" className="size-5 shrink-0" strokeWidth={1.7} />
      <span>{label}</span>
      {selected && <Check aria-hidden="true" className="absolute right-1 top-1 size-3.5 rounded-full bg-[#245b46] p-0.5 text-white" strokeWidth={3} />}
    </button>
  )
}

const RECOMMENDED_PRODUCTS = [
  { key: "weightedBlanket", icon: "🛏️" },
  { key: "sunLamp", icon: "💡" },
  { key: "noiseMachine", icon: "🎵" },
  { key: "meditationCushion", icon: "🧘" },
] as const

export default function DailyCheckin() {
  const { tt, locale } = useLanguage()
  const [intro, saved, reflection, storageError, subscriptionUnavailable, remove] = checkinCopy[locale]
  const [formTitle, privacyLabel, saveHint, editLabel, cancelLabel] = checkinFormCopy[locale]
  const [previous, setPrevious] = useState<{ sleep: string; mood: string } | null>(null)
  const [storageFailed, setStorageFailed] = useState(false)
  const [sleep, setSleep] = useState<string>("")
  const [mood, setMood] = useState<string>("")
  const [checkedIn, setCheckedIn] = useState(false)
  const [email, setEmail] = useState("")
  const [emailSubscribed, setEmailSubscribed] = useState(false)
  const [emailError, setEmailError] = useState(false)
  const [subscribing, setSubscribing] = useState(false)
  const [comment, setComment] = useState("")
  const [commentLoading, setCommentLoading] = useState(false)
  const [showPoster, setShowPoster] = useState(false)
  const [shareCopied, setShareCopied] = useState(false)
  const posterRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      const entry = raw ? JSON.parse(raw) : null
      if (entry?.date === new Date().toDateString() &&
          SLEEP_LEVELS.some((level) => level === entry.sleep) &&
          MOODS.some((value) => value === entry.mood)) {
        setCheckedIn(true)
        setSleep(entry.sleep)
        setMood(entry.mood)
        setComment(LOCAL_ONLY ? "" : (entry.lang === locale ? entry.comment || "" : ""))
      }
      if (!LOCAL_ONLY && localStorage.getItem("deepcalm_email")) setEmailSubscribed(true)
    } catch { /* Malformed or unavailable storage does not break the form. */ }
  }, [locale])

  const getMoodEmoji = (m: string) => {
    const map: Record<string, string> = {
      calm: "🧘", anxious: "😟", tired: "😴",
      happy: "😊", sad: "😢", energetic: "⚡",
    }
    return map[m] || ""
  }

  const getSleepLabel = (s: string) => {
    return plainLabel(tt(`dailyCheckin.sleep${s.charAt(0).toUpperCase() + s.slice(1)}` as any))
  }

  const getMoodLabel = (m: string) => {
    if (locale === "zh" && m === "anxious") return "焦虑"
    if (locale === "zh" && m === "energetic") return "有精神"
    return plainLabel(tt(`dailyCheckin.mood${m.charAt(0).toUpperCase() + m.slice(1)}` as any))
  }

  const handleCheckin = async () => {
    if (!sleep || !mood || checkedIn) return
    setStorageFailed(false)
    const data = { date: new Date().toDateString(), sleep, mood, comment: "", lang: locale }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
    } catch {
      setStorageFailed(true)
      return
    }
    setCheckedIn(true)
    setPrevious(null)
    if (LOCAL_ONLY) return
    setCommentLoading(true)

    try {
      const res = await fetch("/api/checkin-comment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sleep, mood, lang: locale }),
      })
      if (!res.ok) throw new Error("Check-in commentary unavailable")
      const json = await res.json()
      if (typeof json.comment !== "string" || !json.comment.trim()) throw new Error("Missing commentary")
      data.comment = json.comment
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
      setComment(data.comment)
    } catch {
      const fallbackKey = `dailyCheckin.aiResponse_${
        mood === "calm" || mood === "happy" || mood === "energetic"
          ? mood
          : mood === "anxious" ? "anxious"
          : mood === "tired" ? "tired"
          : "sad"
      }` as any
      setComment(tt(fallbackKey))
    } finally {
      setCommentLoading(false)
    }
  }

  const removeCheckin = () => {
    try {
      localStorage.removeItem(STORAGE_KEY)
      setSleep("")
      setMood("")
      setComment("")
      setCheckedIn(false)
      setStorageFailed(false)
    } catch {
      setStorageFailed(true)
    }
  }

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (LOCAL_ONLY) return
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!re.test(email)) {
      setEmailError(true)
      return
    }
    setEmailError(false)
    setSubscribing(true)
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, lang: locale }),
      })
      const json = await res.json()
      if (json.ok) {
        localStorage.setItem("deepcalm_email", email)
        setEmailSubscribed(true)
      } else {
        setEmailError(true)
      }
    } catch {
      setEmailError(true)
    } finally {
      setSubscribing(false)
    }
  }

  const handleSavePoster = async () => {
    if (!posterRef.current) return
    try {
      const dataUrl = await toPng(posterRef.current, { quality: 0.95, pixelRatio: 2 })
      const link = document.createElement("a")
      link.download = `deepcalm-${Date.now()}.png`
      link.href = dataUrl
      link.click()
      setShowPoster(false)
    } catch {
      const text = `${tt("healingReport.title")}\n${
        sleep === "great" ? tt("healingReport.sleepGreat")
          : sleep === "okay" ? tt("healingReport.sleepOkay")
          : tt("healingReport.sleepPoor")
      }\n\n${tt("healingReport.sharePrompt")}\n\nhttps://deepcalm-ai.com/${locale}`
      navigator.clipboard?.writeText(text)
      setShowPoster(false)
    }
  }

  if (checkedIn) {
    return (
      <section id="daily-checkin" className="py-8">
        <div className="max-w-lg mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-slate-50 rounded-2xl shadow-2xl border border-slate-200/80">
            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-3 mb-5">
                <Sparkles className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-semibold text-blue-600 uppercase tracking-widest">
                  {LOCAL_ONLY ? saved : tt("dailyCheckin.checkinDone")}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-3 mb-6">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-full">
                  {sleep === "great" ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-slate-500" />}
                  <span className="text-sm font-semibold text-slate-700">{getSleepLabel(sleep)}</span>
                </div>
                <span className="text-lg">{getMoodEmoji(mood)}</span>
                <span className="text-sm font-semibold text-slate-800">{getMoodLabel(mood)}</span>
              </div>

              {LOCAL_ONLY ? (
                <div className="rounded-xl border border-[#c9d9d0] bg-[#edf5ef] p-4 text-sm text-[#263e34]">
                  <p role="status">{reflection}</p>
                  <div className="mt-2 flex flex-wrap gap-x-5">
                    <button type="button" onClick={() => { setPrevious({sleep, mood}); setCheckedIn(false); setStorageFailed(false) }} className="min-h-11 font-semibold text-[#214b3a] underline">{editLabel}</button>
                    <button type="button" onClick={removeCheckin} className="min-h-11 font-semibold text-[#214b3a] underline">{remove}</button>
                  </div>
                  {storageFailed && <p role="alert" className="text-red-800">{storageError}</p>}
                </div>
              ) : commentLoading ? (
                <div className="p-4 bg-slate-50 rounded-xl animate-pulse">
                  <div className="h-4 bg-slate-200 rounded w-3/4 mb-2" />
                  <div className="h-4 bg-slate-200 rounded w-1/2" />
                </div>
              ) : comment ? (
                <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl">
                  <p className="text-sm text-slate-700 leading-relaxed">{comment}</p>
                </div>
              ) : null}

              {LOCAL_ONLY ? (
                <p className="mt-4 text-sm text-slate-700">{subscriptionUnavailable}</p>
              ) : !emailSubscribed ? (
                <form onSubmit={handleEmailSubmit} className="mt-6 space-y-2">
                  <p className="text-xs text-slate-600">{tt("dailyCheckin.emailPlaceholder")}</p>
                  <div className="flex gap-2">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); setEmailError(false) }}
                      placeholder={tt("dailyCheckin.emailInputPlaceholder")}
                      className="flex-1 px-4 py-2.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-800 placeholder:text-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/20 transition-colors"
                    />
                    <button
                      type="submit"
                      disabled={subscribing}
                      className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-50 text-white text-sm font-bold rounded-xl transition-colors flex items-center gap-2 shadow-lg"
                    >
                      <Send className={`w-3.5 h-3.5 ${subscribing ? "animate-pulse" : ""}`} />
                      {subscribing ? tt("dailyCheckin.subscribing") : tt("dailyCheckin.emailButton")}
                    </button>
                  </div>
                  {emailError && (
                    <p className="text-xs text-red-500">{tt("dailyCheckin.emailError")}</p>
                  )}
                </form>
              ) : (
                <div className="mt-6 p-3 bg-emerald-50 border border-emerald-200 rounded-xl">
                  <p className="text-sm font-semibold text-emerald-800">✅ {tt("dailyCheckin.emailSuccess")}</p>
                </div>
              )}

              {!LOCAL_ONLY && <>
              <div className="mt-6 p-4 bg-slate-50 border border-slate-200 rounded-xl">
                <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                  <span className="text-lg">🌙</span>
                  {tt("healingReport.title")}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {sleep === "great" ? tt("healingReport.sleepGreat")
                    : sleep === "okay" ? tt("healingReport.sleepOkay")
                    : tt("healingReport.sleepPoor")}
                </p>
                {mood && (
                  <div className="mt-3 flex items-center gap-2 px-3 py-1.5 bg-white rounded-lg">
                    <span className="text-xs font-semibold text-slate-600">{tt("healingReport.moodHeader")}: </span>
                    <span className="text-base">{getMoodEmoji(mood)}</span>
                    <span className="text-sm font-semibold text-slate-800">{getMoodLabel(mood)}</span>
                  </div>
                )}
                <div className="mt-3 flex gap-2 flex-wrap">
                  <button
                    onClick={async () => {
                      const text = `${tt("healingReport.title")}\n${
                        sleep === "great" ? tt("healingReport.sleepGreat")
                          : sleep === "okay" ? tt("healingReport.sleepOkay")
                          : tt("healingReport.sleepPoor")
                      }\n\n${tt("healingReport.sharePrompt")}\n\nhttps://deepcalm-ai.com/${locale}`
                      try {
                        if (navigator.share) {
                          await navigator.share({ title: "DeepCalm", text, url: `https://deepcalm-ai.com/${locale}` })
                          return
                        }
                      } catch { /* user cancelled */ }
                      try {
                        await navigator.clipboard.writeText(text)
                      } catch { /* clipboard blocked */ }
                      setShareCopied(true)
                      setTimeout(() => setShareCopied(false), 2500)
                    }}
                    className="px-3 py-1.5 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors shadow-sm"
                  >
                    {shareCopied ? tt("common.copied") : `📤 ${tt("common.share")}`}
                  </button>
                  <button
                    onClick={() => setShowPoster(true)}
                    className="px-3 py-1.5 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
                  >
                    🎨 {tt("common.healPoster")}
                  </button>
                  {!emailSubscribed && (
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {tt("healingReport.subscribeCta")}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6 p-4 bg-slate-50 border border-slate-200 rounded-xl">
                <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2 mb-3">
                  <span className="text-lg">🛍️</span>
                  {tt("affiliate.title")}
                </h3>
                <p className="text-xs text-slate-600 mb-3">{tt("affiliate.subtitle")}</p>
                <div className="grid grid-cols-2 gap-2">
                  {RECOMMENDED_PRODUCTS.map((p) => (
                    <div key={p.key} className="p-2.5 bg-white rounded-xl border border-slate-200 hover:border-blue-300 transition-colors">
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <span className="text-base">{p.icon}</span>
                        <span className="text-[11px] font-semibold text-slate-700 leading-tight">
                          {tt(`affiliate.recommendedProducts.${p.key}.name`)}
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-500 leading-relaxed mb-1.5 line-clamp-2">
                        {tt(`affiliate.recommendedProducts.${p.key}.description`)}
                      </p>
                      <span className="inline-block text-[9px] text-amber-600 font-medium bg-amber-50 px-1.5 py-0.5 rounded">
                        {tt("affiliate.whyWeRecommend")}: {tt(`affiliate.recommendedProducts.${p.key}.whyWeRecommendIt`)}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[9px] text-slate-500 text-center leading-relaxed">
                  {tt("affiliate.affiliateDisclaimer")}
                </p>
              </div>

              {showPoster && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                  <div className="relative max-w-sm w-full">
                    <button
                      onClick={() => setShowPoster(false)}
                      className="absolute -top-2 -right-2 z-10 w-8 h-8 bg-white border border-slate-200 rounded-full flex items-center justify-center hover:bg-slate-50 transition-colors shadow-lg"
                    >
                      <X className="w-4 h-4 text-slate-500" />
                    </button>
                    <div ref={posterRef} className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 rounded-2xl p-6 shadow-2xl border border-slate-700/30">
                      <div className="flex flex-col items-center text-center">
                        <div className="text-3xl mb-2">🌙</div>
                        <h3 className="text-lg font-bold text-white mb-1">DeepCalm AI</h3>
                        <p className="text-xs text-white/60 mb-4">{tt("dailyCheckin.checkinDone")}</p>

                        <div className="w-full p-3 bg-white/10 rounded-xl mb-3">
                          <div className="flex items-center justify-center gap-3 mb-2">
                            <div className="flex items-center gap-1.5 px-2 py-1 bg-white/15 rounded-full">
                              {sleep === "great" ? <Sun className="w-3 h-3 text-amber-400" /> : <Moon className="w-3 h-3 text-white/50" />}
                              <span className="text-xs text-white/80">{getSleepLabel(sleep)}</span>
                            </div>
                            <span className="text-lg">{getMoodEmoji(mood)}</span>
                            <span className="text-xs text-white/80">{getMoodLabel(mood)}</span>
                          </div>
                        </div>

                        {comment && (
                          <div className="w-full p-3 bg-blue-500/10 rounded-xl mb-4">
                            <p className="text-xs text-white/70 italic leading-relaxed">&ldquo;{comment}&rdquo;</p>
                          </div>
                        )}

                        <div className="bg-white p-2 rounded-xl mb-2">
                          <QRCodeSVG value={`https://deepcalm-ai.com/${locale}`} size={80} bgColor="#ffffff" fgColor="#000000" />
                        </div>
                        <p className="text-[10px] text-white/40">deepcalm-ai.com</p>

                        <button
                          onClick={handleSavePoster}
                          className="mt-4 px-5 py-2 bg-white hover:bg-slate-100 text-slate-800 text-sm font-bold rounded-xl transition-colors flex items-center gap-2 shadow-lg"
                        >
                          <Download className="w-4 h-4" />
                          {tt("common.healPosterSaved")}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              </>}
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="daily-checkin" className="px-2 py-4 sm:px-5 sm:py-7">
      <div className="mx-auto max-w-2xl overflow-hidden rounded-[1.6rem] border border-[#c8dbce] bg-white shadow-[0_14px_40px_-24px_rgba(27,69,50,.35)]">
        <header className="border-b border-[#d0e1d5] bg-gradient-to-br from-[#e4f0e7] via-[#f3f8ef] to-[#fbf6eb] px-4 py-4 sm:px-7 sm:py-5">
          <div className="flex items-start justify-between gap-3">
            <Moon aria-hidden="true" className="size-9 shrink-0 rounded-xl bg-[#234b39] p-2 text-[#e7f6eb]" />
            {LOCAL_ONLY && <p className="flex items-center gap-1.5 rounded-full border border-[#bed2c4] bg-white/75 px-2.5 py-1 text-xs font-medium text-[#294e40]">
              <LockKeyhole aria-hidden="true" className="size-3.5 shrink-0" />{privacyLabel}
            </p>}
          </div>
          <h2 className="mt-3 text-xl font-bold tracking-tight text-[#173a29] sm:text-2xl">{formTitle}</h2>
          <p className="mt-1 text-sm leading-relaxed text-[#3c5649]">{LOCAL_ONLY ? intro : tt("dailyCheckin.subtitle")}</p>
        </header>
        <div className="space-y-4 px-3 py-4 sm:space-y-5 sm:px-7 sm:py-6">
          <fieldset>
            <legend className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#214837]">
              <span aria-hidden="true" className="grid size-6 place-items-center rounded-full bg-[#e7f0e8] text-xs">1</span>{tt("dailyCheckin.sleepLabel")}
            </legend>
            <div className="grid grid-cols-3 gap-2">
              {SLEEP_LEVELS.map(s => <CheckinChoice key={s} selected={sleep === s} onSelect={() => setSleep(s)} icon={SLEEP_ICONS[s]} label={getSleepLabel(s)} />)}
            </div>
          </fieldset>
          <fieldset>
            <legend className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#214837]">
              <span aria-hidden="true" className="grid size-6 place-items-center rounded-full bg-[#e7f0e8] text-xs">2</span>{tt("dailyCheckin.moodLabel")}
            </legend>
            <div className="grid grid-cols-3 gap-2">
              {MOODS.map(m => <CheckinChoice key={m} selected={mood === m} onSelect={() => setMood(m)} icon={MOOD_ICONS[m]} label={getMoodLabel(m)} />)}
            </div>
          </fieldset>
          <div className="border-t border-[#dce8de] pt-3">
            {storageFailed && <p role="alert" className="mb-2 text-sm text-red-800">{storageError}</p>}
            {(!sleep || !mood) && <p className="mb-2.5 text-sm text-[#3c5649]">{saveHint}</p>}
            <button type="button" onClick={handleCheckin} disabled={!sleep || !mood} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#214b3a] px-3 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#285a46] disabled:bg-[#e5ece7] disabled:text-[#475e52] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#285a46]">
              <Check aria-hidden="true" className="size-4 shrink-0" />{tt("dailyCheckin.checkinButton")}
            </button>
            {previous && <button type="button" className="mt-2 min-h-11 font-semibold text-[#214b3a] underline" onClick={() => {setSleep(previous.sleep); setMood(previous.mood); setCheckedIn(true); setPrevious(null); setStorageFailed(false)}}>{cancelLabel}</button>}
          </div>
        </div>
      </div>
    </section>
  )
}
