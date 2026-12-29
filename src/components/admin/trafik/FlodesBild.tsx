/**
 * Från källa till kund, från lg. Banden sträcks i sidled med sidan och
 * etiketterna är vanlig text, så att de alltid är läsbara. Server component.
 */

import { byggFlode, type Band, type KallData } from './kallor'

const bana = (b: Band) =>
  `M0 ${b.v0} C50 ${b.v0} 50 ${b.h0} 100 ${b.h0} L100 ${b.h1} C50 ${b.h1} 50 ${b.v1} 0 ${b.v1}Z`

function Block({ y, h, className }: { y: number; h: number; className: string }) {
  return <span className={`absolute left-0 w-2 rounded ${className}`} style={{ top: y, height: Math.max(h, 4) }} />
}

export default function FlodesBild({ data }: { data: KallData }) {
  const f = byggFlode(data.kallor)
  const gratis = data.konton - data.kunder
  return (
    <figure className="mt-6 hidden lg:block">
      <figcaption className="sr-only">
        Från källa till kund. {data.kallor.map((k) => `${k.namn}: ${k.konton} konton, ${k.kunder} kunder.`).join(' ')}
      </figcaption>
      <div aria-hidden="true" className="grid grid-cols-[150px_8px_minmax(0,1fr)_8px_210px] gap-x-1" style={{ height: f.hojd }}>
        <div className="relative">
          {f.vanster.map((k) => (
            <span
              key={k.nyckel}
              className="absolute right-3 whitespace-nowrap text-[15px] font-semibold leading-5 text-vagg-ink"
              style={{ top: k.y + k.h / 2 - 10 }}
            >
              {k.namn} {k.konton}
            </span>
          ))}
        </div>
        <div className="relative">
          {f.vanster.map((k) => (
            <Block key={k.nyckel} y={k.y} h={k.h} className="bg-vagg-ink" />
          ))}
        </div>
        <svg viewBox={`0 0 100 ${f.hojd}`} preserveAspectRatio="none" className="h-full w-full">
          <g className="text-vagg-mjuk" fill="currentColor" fillOpacity=".32">
            {f.gratis.map((b) => (
              <path key={b.nyckel} d={bana(b)} />
            ))}
          </g>
          <g style={{ fill: 'var(--koppar)' }}>
            {f.kunder.map((b) => (
              <path key={b.nyckel} d={bana(b)} />
            ))}
          </g>
        </svg>
        <div className="relative">
          {data.kunder ? <Block y={f.kundBlock.y} h={f.kundBlock.h} className="bg-koppar" /> : null}
          {gratis ? <Block y={f.gratisBlock.y} h={f.gratisBlock.h} className="bg-vagg-mjuk" /> : null}
        </div>
        <div className="relative text-vagg-ink">
          {[
            { n: data.kunder, text: data.kunder === 1 ? 'blev kund' : 'blev kunder', b: f.kundBlock, klass: 'text-koppar-ljus' },
            { n: gratis, text: 'har gratiskonto', b: f.gratisBlock, klass: 'text-vagg-ink' },
          ].map((r) => (
            <p key={r.text} className="absolute left-4 flex items-baseline gap-2 whitespace-nowrap" style={{ top: r.b.y + Math.max(r.b.h, 40) / 2 - 22 }}>
              <span className={`font-display text-[40px] font-extrabold leading-[44px] tracking-[-.03em] ${r.klass}`}>{r.n}</span>
              <span className="text-base">{r.text}</span>
            </p>
          ))}
        </div>
      </div>
    </figure>
  )
}
