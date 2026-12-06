"use client"

import Link from "next/link"
import { journalLocale, reminderCopy, journalRecoveryCopy } from "@/lib/journal-copy"
import { useEffect, useState, type FormEvent } from "react"

type Frequency = "off" | "daily" | "weekdays"
type Settings = { frequency: Frequency; time: string; zone: string; writtenToday: boolean }

export default function JournalReminder({ lang, settings = false }: { lang: string; settings?: boolean }) {
  const locale = journalLocale(lang)
  const copy = reminderCopy[locale]
  const recovery = journalRecoveryCopy[locale]
  const [loadFailed, setLoadFailed] = useState(false)
  const [loadAttempt, setLoadAttempt] = useState(0)
  const [zone] = useState(() => Intl.DateTimeFormat().resolvedOptions().timeZone)
  const [preferences, setPreferences] = useState<Settings | null>(null)
  const [frequency, setFrequency] = useState<Frequency>("off")
  const [time, setTime] = useState("20:00")
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState("")
  const url = "/api/journal?reminders=1&zone=" + encodeURIComponent(zone)

  useEffect(() => {
    const controller = new AbortController()
    async function refresh() {
      try {
        const response = await fetch(url, { cache: "no-store", signal: controller.signal })
        if (!response.ok) throw Error("reminder settings unavailable")
        const data: Settings = await response.json()
        setLoadFailed(false)
        setPreferences(data)
        setFrequency(data.frequency)
        setTime(data.time)
      } catch { if (!controller.signal.aborted) setLoadFailed(true) }
    }
    function refreshToday() {
      void fetch(url, { cache: "no-store", signal: controller.signal })
        .then(async response => {
          if (!response.ok) return
          const data: Settings = await response.json()
          setPreferences(previous => previous ? { ...previous, writtenToday: data.writtenToday } : null)
        }).catch(() => {})
    }
    void refresh()
    window.addEventListener("deepcalm:journal-changed", refreshToday)
    window.addEventListener("focus", refreshToday)
    return () => {
      controller.abort()
      window.removeEventListener("deepcalm:journal-changed", refreshToday)
      window.removeEventListener("focus", refreshToday)
    }
  }, [url, loadAttempt])

  async function save(event: FormEvent) {
    event.preventDefault()
    setSaving(true)
    setMessage("")
    try {
      const response = await fetch(url, {
        method: "PATCH", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ frequency, time, language: locale === "zh" ? "zh" : "en" }),
      })
      if (!response.ok) throw Error()
      setPreferences(await response.json())
      setMessage(copy.saved)
    } catch {
      setMessage(copy.failed)
    } finally {
      setSaving(false)
    }
  }

  if (!preferences) {
    if (!settings || !loadFailed) return null
    return (
      <section className="rounded-xl border border-[#719486] p-4">
        <h2 className="font-semibold">{copy.title}</h2>
        <p role="status" className="mt-1 text-sm text-[#d6e8df]">{recovery.reminderUnavailable}</p>
        <button type="button" className="min-h-11 underline" onClick={() => { setLoadFailed(false); setLoadAttempt(n => n + 1) }}>{recovery.retry}</button>
      </section>
    )
  }
  const link = settings ? "#write-entry" : "/" + lang + "/journal#write-entry"
  return (
    <>
      {!preferences.writtenToday && (
        <Link href={link} className="block rounded-xl border border-[#719486] bg-[#203a32] px-4 py-3 text-sm text-[#f4faf6]">
          {copy.prompt} <span className="font-semibold underline">{copy.write}</span>
        </Link>
      )}
      {settings && (
        <form id="reminders" onSubmit={save} className="space-y-3 rounded-xl border border-[#719486] p-4">
          <h2 className="font-semibold">{copy.title}</h2>
          <p className="text-sm text-[#d6e8df]">{copy.description}</p>
          {copy.emailLanguage && <p className="text-sm text-[#d6e8df]">{copy.emailLanguage}</p>}
          <div className="flex flex-wrap items-end gap-3">
            <label className="grid gap-1 text-sm">
              {copy.frequency}
              <select className="rounded-lg border border-[#719486] bg-[#203a32] p-2" value={frequency} disabled={saving} onChange={e => setFrequency(e.target.value as Frequency)}>
                <option value="off">{copy.off}</option>
                <option value="daily">{copy.daily}</option>
                <option value="weekdays">{copy.weekdays}</option>
              </select>
            </label>
            {frequency !== "off" && (
              <label className="grid gap-1 text-sm">
                {copy.time} ({zone})
                <input type="time" className="rounded-lg border border-[#719486] bg-[#203a32] p-2" value={time} required disabled={saving} onChange={e => setTime(e.target.value)} />
              </label>
            )}
            <button className="rounded-lg bg-[#bdebd8] px-3 py-2 text-sm font-semibold text-[#132723] disabled:opacity-50" disabled={saving}>{copy.save}</button>
          </div>
          {message && <p role="status" className="text-sm">{message}</p>}
        </form>
      )}
    </>
  )
}
