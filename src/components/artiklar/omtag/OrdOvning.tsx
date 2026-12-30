/**
 * Ett ord att lösa i artikeln: läsaren trycker på ett svar och öppnar
 * lösningen i samma kort. Serverkomponent: ordet, svaren som <button> och
 * lösningen (artikelns egen text, children) står i serverns HTML. Ön får bara
 * id och platsen för rätt svar. Orden är artiklarnas egna och finns inte i
 * testerna (scripts/ordforrad5/kontroll.cjs vaktar det).
 *
 *   <OrdOvning id="of-art-01">
 *
 *   **Rätt svar: B, arbetsam.**
 *
 *   Flitig betyder ...
 *
 *   </OrdOvning>
 */
import type { CSSProperties, ReactNode } from 'react'
import ORD from '@/lib/artikelfigurer/ordforrad.json'
import { LosningSummary } from './Ovning'
import OvningSvar from './OvningSvar'

const FRAGA = { synonym: 'Vilket ord betyder ungefär samma sak?', antonym: 'Vilket ord betyder motsatsen?' } as const

export default function OrdOvning({ id, slug = '', children }: { id: string; slug?: string; children: ReactNode }) {
  const u = ORD.find((x) => x.id === id)
  if (!u) throw new Error(`OrdOvning: ${id} finns inte`)
  const typ = u.typ === 'antonym' ? 'antonym' : 'synonym'
  const ratt = u.options[u.correctAnswer]
  const l = Math.max(u.ord.length, ratt.length, 7)
  return (
    <figure className="not-prose prov-rum ov" data-ovning={id} data-form="ord">
      <div className="ov-kropp">
        <div className="sess-brade ov-pastaende">
          <p className="ov-ey">
            {typ === 'synonym' ? 'Synonym' : 'Motsatsord'}
            <span className="sr-only">: </span>
          </p>
          <p className="ov-ordet" style={{ '--l': u.ord.length } as CSSProperties}>{u.ord.toUpperCase()}</p>
          <p className="ov-ordfraga">{FRAGA[typ]}</p>
        </div>
        <div className="ov-alt" data-alt="rad" role="group" aria-label="Svarsalternativ">
          {u.options.map((o, i) => (
            <button key={o} type="button" className="sess-kloss ov-kloss" data-ov-alt="" data-ratt={i === u.correctAnswer ? '' : undefined} data-tillstand="neutral" aria-pressed="false">
              <span className="sess-tangent ov-tangent" data-tangent="neutral">
                {'ABCDE'[i]}
                <span className="sr-only">. </span>
              </span>
              <span className="ov-text">{o}</span>
            </button>
          ))}
        </div>
        <OvningSvar uppgiftId={id} ratt={u.correctAnswer} form="ord" slug={slug} />
        <details className="ov-losning" data-losning="">
          <LosningSummary />
          <div className="ov-los-kropp">
            <div className="ov-ordpar" aria-hidden="true" data-form={typ} data-lang={l > 14 ? '' : undefined} style={{ '--l': l } as CSSProperties}>
              <b>{u.ord}</b>
              <i />
              <b data-ratt="">{ratt}</b>
            </div>
            {children}
          </div>
        </details>
      </div>
    </figure>
  )
}
