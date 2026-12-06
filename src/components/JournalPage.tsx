"use client"

import Link from "next/link"
import JournalReminder from "@/components/JournalReminder"
import { journalCopy, journalLocale, journalRecoveryCopy, journalPreviewCopy } from "@/lib/journal-copy"
import { useEffect, useState, type FormEvent } from "react"

type Draft = { mood: string; note: string; next_step: string }
type Entry = Draft & { id: string; created_at: string }
const empty: Draft = { mood: "", note: "", next_step: "" }
const moods = ["calm", "happy", "stressed", "anxious", "low"] as const
const field = "mt-2 w-full rounded-xl border border-[#719486] bg-[#203a32] p-3 text-white"
const button = "rounded-xl bg-[#bdebd8] px-4 py-2.5 font-semibold text-[#132723] disabled:opacity-50"

export default function JournalPage({ params, previewOnly }: { params: { lang: string }; previewOnly: boolean }) {
  const locale = journalLocale(params.lang)
  const copy = journalCopy[locale]
  const preview = journalPreviewCopy[locale]
  const recovery = journalRecoveryCopy[locale]
  const [entries, setEntries] = useState<Entry[]>([])
  const [stage, setStage] = useState<"loading" | "offline" | "email" | "code" | "journal">("loading")
  const [email, setEmail] = useState("")
  const [code, setCode] = useState("")
  const [draft, setDraft] = useState<Draft>(empty)
  const [editing, setEditing] = useState<string | null>(null)
  const [deleting, setDeleting] = useState<string | null>(null)
  const [more, setMore] = useState(false)
  const [busy, setBusy] = useState(false)
  const [notice, setNotice] = useState("")
  const [error, setError] = useState("")

  async function request(method: string, data?: object, query = "") {
    const response = await fetch("/api/journal" + query, {
      method, cache: "no-store",
      ...(data ? { headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) } : {}),
    })
    if (response.status === 401) {
      setEntries([])
      setEditing(null)
      setDeleting(null)
      setStage("email")
      throw Error("login")
    }
    if (response.status === 400 && "action" in (data || {}) && (data as { action?: string }).action === "verify") {
      const body = await response.json().catch(() => null)
      if (body?.error === "auth") throw Error("bad-code")
    }
    if (!response.ok) throw Error(response.status === 429 ? "rate" : "request")
    return response.json()
  }

  async function load(offset = 0) {
    const result = await request("GET", undefined, "?offset=" + offset)
    setEntries(previous => offset ? [...previous, ...result.entries] : result.entries)
    setMore(result.more)
    setStage("journal")
  }

  useEffect(() => {
    if (previewOnly) return
    void load().catch(e => { if (e.message !== "login") setStage("offline") })
    // Load the current session once on arrival.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [previewOnly])

  async function run(action: () => Promise<void>) {
    setBusy(true)
    setNotice("")
    setError("")
    try { await action() } catch (e) {
      const reason = e instanceof Error ? e.message : ""
      setError(reason === "login" ? copy.verifyAgain
        : reason === "bad-code" ? recovery.badCode
        : reason === "rate" ? copy.rateLimit
        : copy.actionFailed)
    } finally { setBusy(false) }
  }

  function login(event: FormEvent) {
    event.preventDefault()
    void run(async () => {
      if (stage === "email") {
        await request("POST", { action: "otp", email })
        setStage("code")
        setNotice(copy.codeSent)
      } else {
        await request("POST", { action: "verify", email, code })
        setCode("")
        await load().catch(e => { if (e.message !== "login") setStage("offline"); throw e })
      }
    })
  }

  function save(event: FormEvent) {
    event.preventDefault()
    void run(async () => {
      const result = await request(editing ? "PATCH" : "POST", draft, editing ? "?id=" + editing : "")
      const saved: Entry = result.entries[0]
      setEntries(previous => editing ? previous.map(entry => entry.id === saved.id ? saved : entry) : [saved, ...previous])
      setDraft(empty)
      setEditing(null)
      setNotice(copy.saved)
      window.dispatchEvent(new Event("deepcalm:journal-changed"))
    })
  }

  return (
    <main className="relative z-10 mx-auto max-w-3xl px-4 pb-24 pt-24">
      <section className="space-y-5 rounded-3xl border border-[#719486] bg-[#132723] p-5 text-[#f4faf6] shadow-xl sm:p-8">
        <Link href={"/" + params.lang + "/support"} className="text-sm text-[#bdebd8] underline">{copy.backChat}</Link>
        <h1 className="text-3xl font-bold">{copy.title}</h1>
        <p className="text-[#d6e8df]">{copy.description}</p>
        {notice && <p role="status">{notice}</p>}
        {error && <p role="alert" className="text-rose-200">{error}</p>}
        {previewOnly && (
          <section className="space-y-3 rounded-2xl border border-[#719486] bg-[#203a32] p-4">
            <p className="font-semibold">{preview.title}</p>
            <p className="text-sm leading-relaxed text-[#d6e8df]">{preview.description}</p>
            <div className="flex flex-wrap items-center gap-3">
              <a className={button} href={`https://deepcalm-ai.com/${locale}/journal`}>{preview.openLive}</a>
              <Link href={`/${locale}/library/journaling#tonight`} className="inline-flex min-h-11 items-center px-2 underline underline-offset-4">{copy.openTemplate}</Link>
            </div>
          </section>
        )}
        {!previewOnly && stage === "loading" && <p role="status">{copy.checking}</p>}
        {!previewOnly && stage === "offline" && (
          <section role="status" className="space-y-3 rounded-2xl border border-[#719486] bg-[#203a32] p-4">
            <p>{copy.offline}</p>
            <div className="flex flex-wrap items-center gap-3">
              <Link href={`/${locale}/library/journaling#tonight`} className={button}>{copy.openTemplate}</Link>
              <button className="underline" disabled={busy} onClick={() => void run(() => load().catch(e => { if (e.message !== "login") throw e }))}>{copy.retry}</button>
            </div>
          </section>
        )}
        {(stage === "email" || stage === "code") && (
          <form onSubmit={login} className="space-y-4">
            <label className="block">{copy.email}
              <input className={field} type="email" required readOnly={stage === "code"} autoComplete="email" maxLength={254} value={email} onChange={e => setEmail(e.target.value)} />
            </label>
            {stage === "code" && <label className="block">{copy.code}
              <input className={field} inputMode="numeric" pattern="[0-9]{8}" autoComplete="one-time-code" required maxLength={8} value={code} onChange={e => setCode(e.target.value)} />
            </label>}
            <button className={button} disabled={busy}>{stage === "email" ? copy.sendCode : copy.verify}</button>
            {stage === "code" && <button type="button" className="ml-4 underline" disabled={busy} onClick={() => { setStage("email"); setCode(""); setNotice(""); setError("") }}>{copy.backEmail}</button>}
          </form>
        )}
        {stage === "journal" && <>
          <button className="underline" disabled={busy} onClick={() => void run(async () => {
            await request("POST", { action: "logout" })
            setEntries([]); setDraft(empty); setEditing(null); setDeleting(null); setEmail(""); setStage("email")
          })}>{copy.signOut}</button>
          <JournalReminder lang={params.lang} settings />
          <form id="write-entry" onSubmit={save} className="space-y-4">
            <fieldset disabled={busy} className="space-y-4">
              <legend className="font-semibold">{editing ? copy.editEntry : copy.newEntry}</legend>
              <label className="block">{copy.mood}
                <select required className={field} value={draft.mood} onChange={e => setDraft({ ...draft, mood: e.target.value })}>
                  <option value="">{copy.chooseMood}</option>
                  {moods.map(id => <option key={id} value={id}>{copy[id]}</option>)}
                </select>
              </label>
              <label className="block">{copy.event}
                <textarea className={field} rows={4} maxLength={4000} value={draft.note} onChange={e => setDraft({ ...draft, note: e.target.value })} />
              </label>
              <label className="block">{copy.nextStep}
                <textarea className={field} rows={2} maxLength={500} value={draft.next_step} onChange={e => setDraft({ ...draft, next_step: e.target.value })} />
              </label>
              <button className={button}>{copy.save}</button>
              {editing && <button type="button" className="ml-4 underline" onClick={() => { setEditing(null); setDraft(empty) }}>{copy.cancelEdit}</button>}
            </fieldset>
          </form>
          <h2 className="text-xl font-bold">{copy.entries}</h2>
          {entries.length === 0 && <p>{copy.noEntries}</p>}
          <ul className="space-y-3">
            {entries.map(entry => {
              const mood = moods.find(id => id === entry.mood)
              return <li key={entry.id} className="space-y-2 rounded-xl border border-[#719486] p-4">
                <p className="font-semibold">{mood ? copy[mood] : ""} · {new Date(entry.created_at).toLocaleDateString(locale)}</p>
                {entry.note && <p className="whitespace-pre-wrap [overflow-wrap:anywhere]">{entry.note}</p>}
                {entry.next_step && <p className="whitespace-pre-wrap break-words text-[#d6e8df]">{entry.next_step}</p>}
                {deleting === entry.id ? <>
                  <p>{copy.askDelete}</p>
                  <button disabled={busy} className="mr-4 underline" onClick={() => void run(async () => {
                    await request("DELETE", undefined, "?id=" + entry.id)
                    setEntries(previous => previous.filter(item => item.id !== entry.id))
                    if (editing === entry.id) { setEditing(null); setDraft(empty) }
                    setDeleting(null)
                    setNotice(copy.deleted)
                    window.dispatchEvent(new Event("deepcalm:journal-changed"))
                  })}>{copy.confirmDelete}</button>
                  <button disabled={busy} className="underline" onClick={() => setDeleting(null)}>{copy.cancel}</button>
                </> : <>
                  <button disabled={busy || Boolean(draft.mood || draft.note || draft.next_step)} className="mr-4 underline disabled:opacity-50" onClick={() => { setEditing(entry.id); setDraft(entry) }}>{copy.edit}</button>
                  <button disabled={busy} className="underline" onClick={() => setDeleting(entry.id)}>{copy.delete}</button>
                </>}
              </li>
            })}
          </ul>
          {more && <button className={button} disabled={busy} onClick={() => void run(() => load(entries.length))}>{copy.loadMore}</button>}
        </>}
      </section>
    </main>
  )
}
