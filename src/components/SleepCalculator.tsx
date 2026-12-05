'use client'

import { useState, useMemo } from 'react'
import { Moon, Clock } from 'lucide-react'
import { useLanguage } from '@/context/LanguageContext'
import { calculateBedtimes } from '@/lib/sleep'

const MINUTE_STEPS = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]

export default function SleepCalculator() {
  const { tt } = useLanguage()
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
          <span className="text-sm font-medium text-slate-100">{tt('sleepCalculator.wake_label')}</span>
        </div>

        <div className="grid max-w-xs grid-cols-2 gap-3">
          <select
            aria-describedby="sleep-estimate-note"
            aria-label={`${tt('sleepCalculator.wake_label')} · HH`}
            value={wakeHour}
            onChange={(event) => setWakeHour(Number(event.target.value))}
            className="min-h-12 rounded-xl border border-[#91b1a2] bg-white px-3 text-center text-xl font-semibold text-[#214b3a]"
          >
            {Array.from({ length: 24 }, (_, hour) => (
              <option key={hour} value={hour}>{String(hour).padStart(2, '0')}</option>
            ))}
          </select>
          <select
            aria-describedby="sleep-estimate-note"
            aria-label={`${tt('sleepCalculator.wake_label')} · MM`}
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
