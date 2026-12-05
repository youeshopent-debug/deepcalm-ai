"use client"

import { useEffect, useState } from "react"

export default function CopyJournalTemplate({ text, label, done, failed }: { text: string; label: string; done: string; failed: string }) {
  const [status, setStatus] = useState("")
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setStatus(done)
    } catch {
      setStatus(failed)
    }
  }
  return (
    <>
      <button type="button" data-copy-journal disabled={!ready} onClick={copy} className="min-h-11 rounded-xl bg-[#224d3a] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#183e2c] disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">
        {label}
      </button>
      <p data-journal-copy-status role="status" className={status ? "basis-full text-sm text-[#36584a]" : "sr-only"}>{status}</p>
    </>
  )
}
