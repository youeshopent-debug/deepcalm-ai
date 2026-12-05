"use client"

import type { Locale } from "@/types"
import { sanctuaryCopy } from "@/lib/sanctuary-copy"
import { BookOpen, Wind, Layers } from "lucide-react"

export default function ActionableToolCards({ locale, onStartBreathing }: {
  locale: Locale
  onStartBreathing: () => void
}) {
  const copy = sanctuaryCopy[locale]
  const cards = [
    { index: 6, Icon: BookOpen, href: `/${locale}/library/insomnia` },
    { index: 9, Icon: Wind, href: null },
    { index: 12, Icon: Layers, href: "#healing-toolbox" },
  ]
  const classes = "flex min-w-0 flex-col gap-2 rounded-2xl border border-[#c9d9d0] bg-[#f8fcf9] p-4 text-left shadow-sm hover:border-[#789588] hover:bg-[#eef7f1] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#214b3a]"
  return (
    <div data-testid="sanctuary-tool-cards" className="grid grid-cols-1 gap-3 pb-4 md:grid-cols-3">
      {cards.map(({ index, Icon, href }) => {
        const inner = <>
          <Icon aria-hidden="true" className="h-5 w-5 text-[#214b3a]" />
          <h3 className="text-sm font-semibold text-[#172a24]">{copy[index]}</h3>
          <p className="flex-1 text-sm leading-relaxed text-[#354c42]">{copy[index + 1]}</p>
          <span className="mt-1 text-sm font-semibold text-[#214b3a]">{copy[index + 2]} <span aria-hidden="true">→</span></span>
        </>
        return href
          ? <a key={index} href={href} className={classes}>{inner}</a>
          : <button key={index} type="button" onClick={onStartBreathing} className={classes}>{inner}</button>
      })}
    </div>
  )
}
