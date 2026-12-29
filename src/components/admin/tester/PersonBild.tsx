/** Personerna efter hur många dagar de kom, en figur var. Server component. */

import { figurLayout, type DagGrupper } from './berakning'

export default function PersonBild({ g }: { g: DagGrupper }) {
  const grupper = [
    { n: g.en, text: 'kom en enda dag', kort: 'en dag', farg: 'var(--vagg-mjuk)', opacitet: 0.55, tal: 'text-vagg-ink' },
    { n: g.nagra, text: 'kom två eller tre dagar', kort: 'två till tre', farg: 'var(--vagg-ink)', opacitet: 0.8, tal: 'text-vagg-ink' },
    { n: g.manga, text: 'kom fyra dagar eller fler', kort: 'fyra eller fler', farg: 'var(--koppar)', opacitet: 1, tal: 'text-koppar-ljus' },
  ]
  const { rader, bredd, per } = figurLayout(grupper.map((x) => x.n))
  return (
    <>
      <ul className="mt-6 hidden flex-wrap items-end gap-x-10 gap-y-6 lg:flex">
        {grupper.map((x) => (
          <li key={x.text} className="min-w-[170px]">
            <div aria-hidden="true" className="grid grid-flow-col justify-start" style={{ gridTemplateRows: `repeat(${rader}, auto)`, gridAutoColumns: bredd }}>
              {Array.from({ length: Math.ceil(x.n / per) }, (_, i) => (
                <svg key={i} viewBox="0 0 28 35" width={bredd * 0.68} style={{ fill: x.farg, fillOpacity: x.opacitet, marginBottom: bredd * 0.24 }}>
                  <circle cx="14" cy="8" r="8" />
                  <path d="M0 35c0-9 6-15 14-15s14 6 14 15z" />
                </svg>
              ))}
            </div>
            <p className={`mt-3 font-display text-[40px] font-extrabold leading-[46px] tracking-[-.03em] ${x.tal}`}>{x.n}</p>
            <p className="text-[15px] text-vagg-ink">{x.text}</p>
          </li>
        ))}
      </ul>
      {per > 1 ? <p className="mt-3 hidden text-sm text-vagg-mjuk lg:block">Varje figur är upp till {per} personer.</p> : null}

      <div className="mt-4 lg:hidden">
        <div aria-hidden="true" className="flex h-[26px] gap-[3px] overflow-hidden rounded-md">
          {grupper
            .filter((x) => x.n)
            .map((x) => (
              <span key={x.text} style={{ flexGrow: x.n, background: x.farg, opacity: x.opacitet }} />
            ))}
        </div>
        <ul className="mt-2.5 flex justify-between gap-2 text-[13px] leading-[18px] text-vagg-ink">
          {grupper.map((x) => (
            <li key={x.kort}>
              {x.n} {x.kort}
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
