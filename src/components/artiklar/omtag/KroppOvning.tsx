/**
 * En kropp av kuber i artiklarna: samma bräde som i testerna, fyra svar och
 * lösningen steg för steg. Serverkomponent: frågan, svaren, kroppen i ord och
 * hela lösningen står i serverns HTML. När lösningen öppnas visar KroppSpel
 * stegen i rörelse på brädet; motorn hämtas först då.
 *
 *   <KroppOvning id="kropp-fran-framsidan" />
 */
import { ARTIKELKROPPAR } from '@/lib/artikelfigurer/kroppar8.server'
import { FRAGA, HJALP, altBild, brade, felText, steg } from '@/lib/spatialV1/kropp8/motor'
import KroppSpel from './KroppSpel'
import { LosningSummary } from './Ovning'
import OvningSvar from './OvningSvar'

/** Samma bild med relativa mått: klossarnas sidor är lika stora, så koden blir korta upprepningar och sidan flera kB lättare. */
const latt = (svg: string) =>
  svg.replace(/M(-?[\d.]+) (-?[\d.]+)((?:L-?[\d.]+ -?[\d.]+)+)Z/g, (_, x: string, y: string, resten: string) => {
    let [px, py] = [Number(x), Number(y)]
    const linjer = Array.from(resten.matchAll(/L(-?[\d.]+) (-?[\d.]+)/g), (m) => {
      const d = `l${Number((Number(m[1]) - px).toFixed(1))} ${Number((Number(m[2]) - py).toFixed(1))}`
      ;[px, py] = [Number(m[1]), Number(m[2])]
      return d
    })
    return `M${Number(Number(x).toFixed(1))} ${Number(Number(y).toFixed(1))}${linjer.join('')}z`
  })

export const KroppBild = ({ svg, className }: { svg: string; className: string }) => <span className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: latt(svg) }} />

export default function KroppOvning({ id, slug = '' }: { id: string; slug?: string }) {
  const u = ARTIKELKROPPAR[id]
  if (!u) throw new Error(`KroppOvning: ${id} finns inte`)
  const { k } = u
  const S = steg(k)
  const fel = k.alt.map((_, i) => (i === k.svar ? '' : felText(k, i)))
  return (
    <figure className="not-prose prov-rum ov" data-ovning={id} data-form="kropp">
      <div className="ov-kropp">
        <div className="sess-brade ov-kroppbrade" role="img" aria-label={u.beskrivning} data-kropp-brade="">
          <KroppBild svg={brade(k)} className="k8-bild" />
        </div>
        <p className="ov-fraga">{FRAGA[k.sort](k)}</p>
        <p className="ov-hjalp">{HJALP[k.sort](k)}</p>
        <div className="ov-alt" data-alt="fig" data-n="4" role="group" aria-label="Svarsalternativ">
          {k.alt.map((_, i) => (
            <button key={i} type="button" className="sess-kloss ov-kloss" data-ov-alt="" data-svar={'ABCD'[i]} data-ratt={i === k.svar ? '' : undefined} data-tillstand="neutral" aria-pressed="false">
              <span className="sess-tangent ov-tangent" data-tangent="neutral">
                {'ABCD'[i]}
                <span className="sr-only">: {u.svarText[i]}</span>
              </span>
              <KroppBild svg={altBild(k, i) ?? ''} className="ov-fig" />
            </button>
          ))}
        </div>
        <OvningSvar uppgiftId={id} ratt={k.svar} form="kropp" slug={slug} fel={fel} />
        <details className="ov-losning" data-losning="">
          <LosningSummary />
          <div className="ov-los-kropp">
            <KroppSpel k={k} uppgiftId={id} slug={slug} />
            <ol>
              {S.map((s, i) => (
                <li key={i}>{s.text}</li>
              ))}
            </ol>
            <p>
              <b>Därför är de andra svaren fel</b>
            </p>
            <ul className="ov-felen ov-kroppfel">
              {fel.map((t, i) => (t ? <li key={i}>{t}</li> : null))}
            </ul>
          </div>
        </details>
      </div>
    </figure>
  )
}
