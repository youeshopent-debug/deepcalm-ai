"use client"
import { useState } from "react"
import { ArrowRight } from "lucide-react"
import BreathingGuide from "./BreathingGuide"

export default function WindDownStart({ buttonLabel }: { buttonLabel: string }) {
  const [open, setOpen] = useState(false)
  return <>
    <button type="button" onClick={() => setOpen(true)} className="mt-5 inline-flex min-h-12 max-w-full items-center gap-3 rounded-xl bg-[#c9f0d3] px-5 py-3 text-left font-semibold text-[#132723] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c2f4df]">
      {buttonLabel}<ArrowRight aria-hidden="true" className="size-5 shrink-0"/>
    </button>
    {open && <BreathingGuide onClose={() => setOpen(false)} />}
  </>
}
