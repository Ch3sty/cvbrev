/**
 * Liggande staplar per kategori, som vanlig HTML. Recharts tappade namnen
 * och alla staplar utom den första i det här läget, och här behövs ingen
 * axel: talet står vid varje stapel.
 */

import type { AdminChartProps, AdminSerieRoll } from './AdminChart'

const FARG: Record<AdminSerieRoll, string> = {
  primar: 'var(--ink-1)',
  sekundar: 'var(--kant-stark)',
  mellan: 'var(--ink-3)',
  framhavd: 'var(--accent)',
  positiv: 'var(--positiv)',
  varning: 'var(--varning)',
  fel: 'var(--fel)',
  cv: 'var(--diagram-cv)',
  test: 'var(--diagram-test)',
  allt: 'var(--ink-1)',
}

type Props = Pick<
  AdminChartProps,
  'data' | 'xNyckel' | 'serier' | 'fargNyckel' | 'formateraX' | 'formateraY' | 'enhet' | 'yDoman' | 'className'
>

export default function LiggandeStaplar({
  data,
  xNyckel,
  serier,
  fargNyckel,
  formateraX,
  formateraY,
  enhet,
  yDoman,
  className,
}: Props) {
  const varden = data.flatMap((r) => serier.map((s) => r[s.nyckel])).filter((v): v is number => Number.isFinite(v))
  const max = yDoman?.[1] ?? Math.max(1, ...varden)
  const text = (v: number) =>
    formateraY ? formateraY(v) : `${v.toLocaleString('sv-SE')}${enhet ? ` ${enhet}` : ''}`

  return (
    <div className={className}>
      {serier.length > 1 ? (
        <ul className="mb-4 flex flex-wrap gap-x-4 gap-y-1">
          {serier.map((s) => (
            <li key={s.nyckel} className="flex items-center gap-2 text-sm text-ink-2">
              <span aria-hidden="true" className="h-3 w-3 rounded-[3px]" style={{ background: FARG[s.roll] }} />
              {s.namn}
            </li>
          ))}
        </ul>
      ) : null}
      <ul className="flex flex-col gap-3.5">
        {data.map((rad, i) => {
          const namn = rad[xNyckel]
          const egen = fargNyckel ? rad[fargNyckel] : null
          return (
            <li key={`${namn}-${i}`} className="min-w-0">
              <p className="break-words text-sm leading-5 text-ink-1">
                {formateraX && namn !== null ? formateraX(namn) : namn}
              </p>
              {serier.map((s) => {
                const v = rad[s.nyckel]
                if (typeof v !== 'number' || !Number.isFinite(v)) return null
                const roll = typeof egen === 'string' && egen in FARG ? (egen as AdminSerieRoll) : s.roll
                const andel = Math.min(100, Math.max(0, (v / max) * 100))
                return (
                  <div key={s.nyckel} className="mt-1 flex items-center gap-2.5">
                    <span aria-hidden="true" className="h-3 min-w-0 flex-1 rounded-[4px] bg-insunken">
                      <span
                        className="block h-full rounded-[4px]"
                        style={{ width: `${andel}%`, minWidth: v > 0 ? 4 : 0, background: FARG[roll] }}
                      />
                    </span>
                    <span className="w-[72px] shrink-0 text-right text-sm tabular-nums leading-5 text-ink-2">
                      {serier.length > 1 ? <span className="sr-only">{`${s.namn}: `}</span> : null}
                      {text(v)}
                    </span>
                  </div>
                )
              })}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
