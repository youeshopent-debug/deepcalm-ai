import type { CSSProperties } from "react"

type Phase = "inhale" | "hold" | "exhale" | "done"
const ease = (x: number) => x * x * (3 - 2 * x)

export default function BreathingFox({ phase, progress }: { phase: Phase; progress: number }) {
  const p = Math.max(0, Math.min(1, progress))
  const movement = ease(p)
  const breath = phase === "inhale" ? movement : phase === "hold" ? 1 : phase === "exhale" ? 1 - movement : 0
  const airflow = Math.min(1, p * 8, (1 - p) * 8)
  const leaf = Math.min(1, Math.max(0, (p - 0.09) / 0.86))
  const actorStyle = {
    "--fox-sx": 1 + breath * 0.06,
    "--fox-sy": 1 + breath * 0.075,
    "--fox-tilt": `${-breath * 2.2}deg`,
  } as CSSProperties
  const airStyle = { "--air-alpha": airflow, "--air-offset": -p * 0.9 } as CSSProperties
  const leafStyle = {
    "--leaf-x": `${54 + leaf * 36}%`,
    "--leaf-y": `${43 - Math.sin(leaf * Math.PI) * 9 - leaf * 2.4}%`,
    "--leaf-tilt": `${-22 + leaf * 72 + Math.sin(leaf * 11) * 13}deg`,
    "--leaf-alpha": Math.min(1, leaf * 12, (1 - leaf) * 8),
  } as CSSProperties
  const breathing = phase === "inhale" || phase === "exhale"

  return (
    <div
      data-breathing-phase={phase}
      aria-hidden="true"
      className="relative isolate aspect-[4/5] w-[min(66vw,34dvh,292px)] max-w-full overflow-hidden rounded-xl border border-[#9db496] bg-[#20372e] shadow-[0_12px_40px_rgba(1,18,12,0.38)]"
    >
      {/* One unchanging forest and one fox. Only their independent layers move. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/breathing/moonlit-forest.webp" alt="" className="pointer-events-none absolute inset-0 h-full w-full object-cover" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img data-fox-character src="/images/breathing/fox-character.webp" alt="" style={actorStyle}
        className="pointer-events-none absolute bottom-[13.5%] left-[-3%] w-[71%] max-w-none origin-[53%_94%] motion-safe:[transform:rotate(var(--fox-tilt))_scale(var(--fox-sx),var(--fox-sy))]" />

      {breathing && (
        <svg data-breath-air className="pointer-events-none absolute inset-0 h-full w-full motion-safe:[opacity:var(--air-alpha)]" style={airStyle} viewBox="0 0 100 125" fill="none">
          <defs>
            <linearGradient id="fox-wind"><stop stopColor="#f0dca4"/><stop offset="1" stopColor="#d7e6c8" stopOpacity=".82"/></linearGradient>
          </defs>
          {phase === "inhale" ? (
            <g stroke="url(#fox-wind)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M86 40 Q73 47 50 48 M54 45 L50 48 L55 50.5" />
              <path d="M88 45 Q73 52 52 52 M56 49 L52 52 L57 54" opacity=".55" />
              <path data-air-stream d="M86 40 Q73 47 50 48" pathLength="1" stroke="#ffedc0" strokeWidth="2" strokeDasharray=".10 .28" className="motion-safe:[stroke-dashoffset:var(--air-offset)]" />
            </g>
          ) : (
            <g stroke="url(#fox-wind)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M50 51 C63 52 77 41 92 42 M88 39 L92 42 L88 45.5" />
              <path d="M52 55 C65 55 81 47 94 47" opacity=".46"/>
              <path data-air-stream d="M50 51 C63 52 77 41 92 42" pathLength="1" stroke="#ffedc0" strokeWidth="2" strokeDasharray=".10 .28" className="motion-safe:[stroke-dashoffset:var(--air-offset)]" />
            </g>
          )}
        </svg>
      )}
      {phase === "hold" && <span className="absolute left-[66%] top-[46%] flex gap-1.5 rounded-full bg-[#142e27]/80 px-2.5 py-2.5"><span className="h-4 w-1 rounded-full bg-[#f5e2ac]"/><span className="h-4 w-1 rounded-full bg-[#f5e2ac]"/></span>}
      {phase === "exhale" && (
        <svg data-breath-leaf className="pointer-events-none absolute left-[77%] top-[36%] w-[10%] -translate-x-1/2 -translate-y-1/2 motion-safe:[left:var(--leaf-x)] motion-safe:[top:var(--leaf-y)] motion-safe:[opacity:var(--leaf-alpha)]"
          style={leafStyle} viewBox="0 0 40 25">
          <g className="origin-center motion-safe:[transform:rotate(var(--leaf-tilt))]">
            <path fill="#dfa557" stroke="#ffe0a0" strokeWidth="1" d="M3 20C6 6 22 2 37 4C33 16 22 23 3 20Z"/>
            <path stroke="#986227" strokeWidth="1.2" strokeLinecap="round" d="M2 21Q15 15 31 8M12 16l3-6m3 3 7 1"/>
          </g>
        </svg>
      )}
    </div>
  )
}
