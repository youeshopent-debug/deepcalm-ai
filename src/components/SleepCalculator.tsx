'use client'

import { useState, useMemo, useEffect } from 'react'
import { Moon, Clock } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import { calculateBedtimes } from '@/lib/sleep'
import type { Locale } from '@/types'

const MINUTE_STEPS = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]

const wakeFields: Record<Locale, readonly [string, string, string]> = {
  zh: ['计划几点起床？', '小时', '分钟'],
  en: ['When do you plan to wake up?', 'Hours', 'Minutes'],
  ms: ['Pukul berapa anda mahu bangun?', 'Jam', 'Minit'],
  ja: ['何時に起きる予定ですか？', '時', '分'],
  ko: ['몇 시에 일어날 예정인가요?', '시', '분'],
  th: ['คุณตั้งใจจะตื่นกี่โมง?', 'ชั่วโมง', 'นาที'],
  es: ['¿A qué hora piensas levantarte?', 'Horas', 'Minutos'],
}

export default function SleepCalculator() {
  const { tt, locale } = useLanguage()
  const [wakeLabel, hoursLabel, minutesLabel] = wakeFields[locale]
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const [wakeHour, setWakeHour] = useState(7)
  const [wakeMinIdx, setWakeMinIdx] = useState(0)

  const results = useMemo(() => {
    return calculateBedtimes(wakeHour, MINUTE_STEPS[wakeMinIdx])
  }, [wakeHour, wakeMinIdx])

  return (
    <div>
      <div className="mb-4 rounded-xl border border-slate-600/30 bg-[#203b33] p-3 sm:p-4">
        <div className="mb-2 flex items-center gap-2">
          <Clock className="w-5 h-5 text-blue-400" />
          <span className="text-sm font-medium text-slate-100">{wakeLabel}</span>
        </div>

        <div className="grid max-w-xs grid-cols-2 gap-3">
          <select
            disabled={!ready}
            aria-describedby="sleep-estimate-note"
            aria-label={`${wakeLabel} ${hoursLabel}`}
            value={wakeHour}
            onChange={(event) => setWakeHour(Number(event.target.value))}
            className="min-h-12 rounded-xl border border-[#91b1a2] bg-white px-3 text-center text-xl font-semibold text-[#214b3a]"
          >
            {Array.from({ length: 24 }, (_, hour) => (
              <option key={hour} value={hour}>{String(hour).padStart(2, '0')}</option>
            ))}
          </select>
          <select
            disabled={!ready}
            aria-describedby="sleep-estimate-note"
            aria-label={`${wakeLabel} ${minutesLabel}`}
            value={wakeMinIdx}
            onChange={(event) => setWakeMinIdx(Number(event.target.value))}
            className="min-h-12 rounded-xl border border-[#91b1a2] bg-white px-3 text-center text-xl font-semibold text-[#214b3a]"
          >
            {MINUTE_STEPS.map((minute, index) => (
              <option key={minute} value={index}>{String(minute).padStart(2, '0')}</option>
            ))}
          </select>
        </div>
        <p id="sleep-estimate-note" className="mt-3 text-xs leading-relaxed text-slate-200">{tt('sleepCalculator.wake_time_hint')}</p>
      </div>

      <div className="space-y-2">
        <h2 id="sleep-result-title" className="text-base font-bold text-[#214b3a]">{tt('sleepCalculator.result_title')}</h2>
        <div className="space-y-2" role="region" aria-labelledby="sleep-result-title" aria-live="polite" aria-atomic="true">
          {results.map(({ hoursInBed, bedtime }) => (
            <div key={hoursInBed} className="flex items-center justify-between gap-3 rounded-xl border border-slate-600/20 bg-[#203b33] px-3 py-2.5 sm:px-4">
              <div className="flex items-center gap-3">
                <Moon aria-hidden="true" className="h-5 w-5 text-blue-400" />
                <span className="font-semibold tabular-nums text-white">{bedtime}</span>
              </div>
              <span className="text-sm text-slate-200">
                {tt('sleepCalculator.time_in_bed')} · {hoursInBed} {tt('sleepCalculator.hours')}
              </span>
            </div>
          ))}
        </div>
        <a
          href="https://www.cdc.gov/sleep/about/index.html"
          className="inline-block text-sm font-medium text-[#214b3a] underline underline-offset-4"
        >
          {tt('sleepCalculator.source_label')}
        </a>
      </div>
    </div>
  )
}
