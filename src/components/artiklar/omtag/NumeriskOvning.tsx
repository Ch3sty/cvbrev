/**
 * Numerisk övning i artiklarna: en tabell eller ett stapeldiagram på samma
 * mörka bräde som i testerna, fem svar och lösningen steg för steg.
 * Serverkomponent: allt står i serverns HTML. Talen som behövs får färg med
 * CSS när lösningen öppnas eller frågan är besvarad (.ov-anv i globals.css).
 *
 *   <NumeriskOvning id="num-regioner" />
 */
import { ARTIKELNUMERISK, type ArtikelNumerisk } from '@/lib/artikelfigurer/numeriska6.server'
import { LosningSummary } from './Ovning'
import OvningSvar from './OvningSvar'

const NB = '\u00a0'
const hel = (s: string) => s.replace(/(\d) (?=\d{3}|%|kr)/g, `$1${NB}`)

function Tabell({ t }: { t: NonNullable<ArtikelNumerisk['tabell']> }) {
  return (
    <table className="n6-ut">
      <thead>
        <tr>
          {t.kol.map((k) => (
            <th key={k} scope="col">
              {k}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {t.rader.map((r, i) => (
          <tr key={r[0]}>
            <th scope="row">{r[0]}</th>
            {r.slice(1).map((v, k) => (
              <td key={k}>
                <span className={`n6-cell${t.anv.includes(`${i},${k + 1}`) ? ' ov-anv' : ''}`}>{hel(v)}</span>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

function Staplar({ s }: { s: NonNullable<ArtikelNumerisk['staplar']> }) {
  const y = (v: number) => 176 - (160 * v) / s.max
  const streck = Array.from({ length: s.max / s.steg + 1 }, (_, i) => i * s.steg)
  const etikett = `Stapeldiagram. Ett streck på axeln är ${s.steg} ${s.enhet}. ${s.varden.map((d) => `${d.namn}: ${d.v / s.steg} streck`).join(', ')}.`
  return (
    <svg viewBox="0 0 326 200" className="ov-staplar" role="img" aria-label={etikett}>
      {streck.map((v) => (
        <g key={v}>
          <path d={`M36 ${y(v)}H322`} />
          <text x="29" y={y(v) + 5} textAnchor="end">
            {v}
          </text>
        </g>
      ))}
      {s.varden.map((d, i) => (
        <g key={d.namn}>
          <rect className={d.anv ? 'ov-anv' : undefined} x={47 + i * 56} y={y(d.v)} width="40" height={176 - y(d.v)} />
          <text x={67 + i * 56} y="195" textAnchor="middle">
            {d.namn}
          </text>
        </g>
      ))}
    </svg>
  )
}

export default function NumeriskOvning({ id, slug = '' }: { id: string; slug?: string }) {
  const u = ARTIKELNUMERISK[id]
  if (!u) throw new Error(`NumeriskOvning: ${id} finns inte`)
  return (
    <figure className="not-prose prov-rum ov" data-ovning={id} data-form="numerisk">
      <div className="ov-kropp">
        <div className="sess-brade n6 n6-brade">
          <p className="n6-titel">{u.titel}</p>
          <p className="n6-intro">{u.intro}</p>
          {u.tabell ? <Tabell t={u.tabell} /> : null}
          {u.staplar ? <Staplar s={u.staplar} /> : null}
        </div>
        <p className="ov-fraga">{u.fraga}</p>
        <div className="ov-alt" data-alt="svar" data-n={u.svar.length} role="group" aria-label="Svarsalternativ">
          {u.svar.map((s, i) => (
            <button key={s} type="button" className="sess-kloss ov-kloss" data-ov-alt="" data-svar={'ABCDE'[i]} data-ratt={i === u.ratt ? '' : undefined} data-tillstand="neutral" aria-pressed="false">
              <span className="sess-tangent ov-tangent" data-tangent="neutral">
                {'ABCDE'[i]}
                <span className="sr-only">. </span>
              </span>
              <span className="ov-text">{hel(s)}</span>
            </button>
          ))}
        </div>
        <OvningSvar uppgiftId={id} ratt={u.ratt} form="numerisk" slug={slug} fel={u.fel.map(hel)} />
        <details className="ov-losning" data-losning="">
          <LosningSummary />
          <div className="ov-los-kropp">
            <ol>
              {u.steg.map((s) => (
                <li key={s.rubrik}>
                  <b>{s.rubrik}</b>
                  {s.rader.map((r) => (
                    <span key={r}>{hel(r)}</span>
                  ))}
                </li>
              ))}
            </ol>
            <p>
              <b>Snabbare i huvudet:</b> {hel(u.genvag)}
            </p>
            <p>
              <b>Därför är de andra svaren fel</b>
            </p>
            <ul className="ov-felen">
              {u.svar.map((s, i) =>
                i === u.ratt ? null : (
                  <li key={s}>
                    <b>{hel(s)}</b>
                    <span>{hel(u.fel[i])}</span>
                  </li>
                )
              )}
            </ul>
          </div>
        </details>
      </div>
    </figure>
  )
}
