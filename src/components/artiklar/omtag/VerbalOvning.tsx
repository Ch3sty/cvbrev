/**
 * Verbal övning i artiklarna: en hel text i stycken och flera påståenden om
 * den, som i testerna. Serverkomponent: texten, påståendena, svaren som
 * <button> och lösningen i tre steg står i serverns HTML. Meningen som avgör
 * ligger i ett eget element i texten och får färg med CSS när lösningen till
 * just det påståendet öppnas (.ov-mening i globals.css).
 *
 *   <VerbalOvning id="verb-replokal" />
 */
import { ARTIKELVERBAL, type ArtikelVerbal } from '@/lib/artikelfigurer/verbala5.server'
import { LosningSummary } from './Ovning'
import OvningSvar from './OvningSvar'

const SVAR = ['Sant', 'Falskt', 'Går inte att avgöra']
const plats = (svar: string) => SVAR.findIndex((s) => s.toLowerCase() === svar)

function Stycke({ text, v }: { text: string; v: ArtikelVerbal }) {
  const traffar = v.pastaenden
    .map((p, i) => ({ i, m: p.mening, fran: text.indexOf(p.mening) }))
    .filter((t) => t.fran >= 0)
    .sort((a, b) => a.fran - b.fran)
  let slut = 0
  return (
    <p>
      {traffar.flatMap((t) => {
        const fore = text.slice(slut, t.fran)
        slut = t.fran + t.m.length
        return [
          fore,
          <span key={t.i} className="ov-mening" data-nr={t.i + 1}>
            {t.m}
          </span>,
        ]
      })}
      {text.slice(slut)}
    </p>
  )
}

export default function VerbalOvning({ id, slug = '' }: { id: string; slug?: string }) {
  const v = ARTIKELVERBAL[id]
  if (!v) throw new Error(`VerbalOvning: ${id} finns inte`)
  return (
    <figure className="not-prose prov-rum ov" data-ovning={id} data-form="verbal">
      <div className="ov-kropp">
        <div className="ov-lastext">
          <p className="ov-lasrubrik">{v.titel}</p>
          {v.stycken.map((t, i) => (
            <Stycke key={i} text={t} v={v} />
          ))}
        </div>
        {v.pastaenden.map((p, n) => {
          const ratt = plats(p.svar)
          return (
            <div key={n} className="ov-del" data-ov-del={n + 1}>
              <div className="sess-brade ov-pastaende">
                <p className="ov-ey">
                  Påstående {n + 1}
                  <span className="sr-only">: </span>
                </p>
                <p className="ov-pastaende-text">{p.text}</p>
              </div>
              <div className="ov-alt" data-alt="tre" data-n={3} role="group" aria-label="Svarsalternativ">
                {SVAR.map((s, i) => (
                  <button key={s} type="button" className="sess-kloss ov-kloss" data-ov-alt="" data-svar={'ABC'[i]} data-ratt={i === ratt ? '' : undefined} data-tillstand="neutral" aria-pressed="false">
                    <span className="sess-tangent ov-tangent" data-tangent="neutral">
                      {'ABC'[i]}
                      <span className="sr-only">. </span>
                    </span>
                    <span className="ov-text">{s}</span>
                  </button>
                ))}
              </div>
              <OvningSvar uppgiftId={`${id}-${n + 1}`} ratt={ratt} form="pastaende" slug={slug} />
              <details className="ov-losning" data-losning="">
                <LosningSummary />
                <div className="ov-los-kropp">
                  <ol>
                    <li>
                      <b>Hitta stället</b>
                      <span>{p.saknas ? `Ingen mening i texten säger något om ${p.saknas}. Närmast kommer den här, som är markerad i texten:` : 'Den här meningen avgör. Den är markerad i texten:'}</span>
                      <q>{p.mening}</q>
                    </li>
                    <li>
                      <b>Jämför orden</b>
                      <span className="ov-jamfor">
                        <span>
                          <small>Texten säger </small>”{p.iTexten}”
                        </span>
                        <span>
                          <small>Påståendet säger </small>”{p.iPastaendet}”
                        </span>
                      </span>
                    </li>
                    <li>
                      <b>Svaret: {SVAR[ratt]}</b>
                      <span>{p.varfor}</span>
                    </li>
                  </ol>
                </div>
              </details>
            </div>
          )
        })}
      </div>
    </figure>
  )
}
