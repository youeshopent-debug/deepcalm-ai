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

  const displayTime = `${String(wakeHour).padStart(2, '0')}:${String(MINUTE_STEPS[wakeMinIdx]).padStart(2, '0')}`

  return (
    <div>
      <div className="p-6 bg-[#203b33] rounded-xl border border-slate-600/30 mb-8">
        <div className="flex items-center gap-2 mb-6">
          <Clock className="w-5 h-5 text-blue-400" />
          <span className="text-sm font-medium text-slate-100">{tt('sleepCalculator.wake_label')}</span>
        </div>

        <div className="text-center mb-6">
          <div className="text-4xl font-light text-white tracking-widest tabular-nums">
            {displayTime}
          </div>
          <div className="text-xs text-slate-300 mt-1">{tt('sleepCalculator.wake_time_hint')}</div>
        </div>

        <div className="mx-auto grid max-w-xs grid-cols-2 gap-3">
          <select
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
      </div>

      <div className="space-y-4">
        <h4 className="mb-3 text-base font-bold text-[#214b3a]">{tt('sleepCalculator.result_title')}</h4>
        {results.map(({ hoursInBed, bedtime }) => (
          <div key={hoursInBed} className="flex items-center justify-between gap-3 rounded-xl border border-slate-600/20 bg-[#203b33] p-4">
            <div className="flex items-center gap-3">
              <Moon aria-hidden="true" className="h-5 w-5 text-blue-400" />
              <span className="font-semibold tabular-nums text-white">{bedtime}</span>
            </div>
            <span className="text-sm text-slate-200">
              {tt('sleepCalculator.time_in_bed')} · {hoursInBed} {tt('sleepCalculator.hours')}
            </span>
          </div>
        ))}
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
