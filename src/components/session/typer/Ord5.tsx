'use client'

/**
 * Ordförrådet från bankversion 5: frågan i fyra former och lösningen.
 *
 *   Synonym       ordet på kortet, välj ordet som betyder ungefär detsamma
 *   Motsatsord    ordet på kortet, välj ordet som betyder tvärtom
 *   Ord i mening  meningen med en tom ruta
 *   Ordpar        två ord som hör ihop, välj det ord som hör ihop med det tredje
 *
 * Efter svaret står betydelsen under varje svar (OrdBetydelse), och lösningen
 * (OrdLosning) visar orden bredvid varandra: samma betydelse delar ruta,
 * motsatserna har var sin. Därefter det egna svaret, ordet i en mening och
 * minnesknepet när det finns ett.
 */

import type { ReactNode } from 'react'

export type OrdTyp5 = 'synonym' | 'antonym' | 'ordmening' | 'ordpar'

export interface OrdData5 {
  typ: OrdTyp5
  ord: string
  options: string[]
  rattVisat: number
  misstag: string[]
  exempel: string
  mening?: string
  par?: [string, string, string]
  v5: { ordBetyder: string; betyder: string[]; minne: string }
}

export function arOrd5(g: unknown): g is OrdData5 {
  return !!(g as OrdData5 | null)?.v5 && Array.isArray((g as OrdData5).options)
}

const stor = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const punkt = (s: string) => (/[.!?]$/.test(s) ? s : `${s}.`)
const mening = (s: string) => punkt(stor(s.trim()))

export const ORD_FRAGA: Record<OrdTyp5, string> = {
  synonym: 'Vilket ord betyder ungefär samma sak?',
  antonym: 'Vilket ord betyder motsatsen?',
  ordmening: 'Vilket ord passar bäst i den tomma rutan?',
  ordpar: '',
}
export const ORD_NAMN: Record<OrdTyp5, string> = { synonym: 'Synonym', antonym: 'Motsatsord', ordmening: 'Ord i mening', ordpar: 'Ordpar' }

const LIKA = 'M7 9h22M7 19h22'
const PILAR = 'M5 14h26M11 7l-7 7 7 7M25 7l7 7-7 7'
const PIL = 'M4 14h26M22 6l9 8-9 8'

function Tecken({ d, namn }: { d: string; namn?: string }) {
  return (
    <svg viewBox="0 0 36 28" width="30" height="23" fill="none" stroke="currentColor" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" className="o5-tecken" aria-hidden={namn ? undefined : true} role={namn ? 'img' : undefined} aria-label={namn}>
      <path d={d} />
    </svg>
  )
}

/** Teckenbrickan ovanför frågan i de två nya formerna. */
export function OrdChipTecken({ typ }: { typ: 'ordmening' | 'ordpar' }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {typ === 'ordmening' ? <path d="M3 7h18M3 17h4M17 17h4M10 13.5h4a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1z" /> : <path d="M3 7h5M16 7h5M11 7h2M3 17h5M16 17h5M11 17h2" />}
    </svg>
  )
}

/** Meningen med luckan, tom före svaret och ifylld efteråt. */
export function OrdMening({ text, ifyllt }: { text: string; ifyllt?: string | null }) {
  const [fore, efter = ''] = text.split('___')
  return (
    <>
      {fore}
      {ifyllt ? <b className="o5-ifylld">{ifyllt}</b> : <span className="o5-lucka" role="img" aria-label="tom ruta" />}
      {efter}
    </>
  )
}

/** Ordparen på två rader: a hör till b, c hör till frågetecknet eller svaret. */
export function OrdPar({ par, svar }: { par: readonly [string, string, string]; svar?: string | null }) {
  return (
    <span className="o5-parrader" style={{ ['--l' as string]: Math.max(8, ...par.map((o) => o.length), svar?.length ?? 0) }}>
      <span>
        <b>{par[0]}</b>
        <Tecken d={PIL} namn="hör ihop med" />
        <b>{par[1]}</b>
      </span>
      <span>
        <b>{par[2]}</b>
        <Tecken d={PIL} namn="hör ihop med" />
        {svar ? <b data-ratt="">{svar}</b> : <b data-tom="" aria-label="det ord du ska välja">?</b>}
      </span>
    </span>
  )
}

/** Uppgiften i några ord, till listornas miniatyr. */
export function ordKort(v: { typ: OrdTyp5; ord: string; par?: readonly string[] }): string {
  if (v.typ === 'ordmening') return 'Ord i mening'
  return v.typ === 'ordpar' && v.par ? `${v.par[0]}, ${v.par[1]}` : v.ord
}

/** Vad ett svar betyder, under svaret efter facit. */
export function OrdBetydelse({ data, i }: { data: unknown; i: number }) {
  if (!arOrd5(data)) return null
  // Ordparens fel svar har en förklaring i stället för en betydelse, den står i lösningen.
  const t = data.typ === 'ordpar' ? '' : data.v5.betyder[i] || (data.misstag[i] ?? '')
  return t ? <span className="o5-betyder">{mening(t)}</span> : null
}

/** Starka böjningar som inte börjar som ordet. */
const BOJT: Record<string, string> = { erbjuda: 'erbjöd', anfalla: 'anföll', begripa: 'begrep', stjäla: 'stal', gripa: 'grep', stiga: 'steg', vinna: 'vann', frysa: 'frös', bifalla: 'biföll' }

/** Ordet i fetstil i exemplet, också böjt. */
function MedOrd({ text, ord }: { text: string; ord: string }) {
  const stam = BOJT[ord] ?? ord.toLowerCase().slice(0, Math.max(3, ord.length - (ord.length > 5 ? 2 : 1)))
  const fran = text.toLowerCase().indexOf(stam)
  if (fran < 0) return <>{text}</>
  let till = fran
  while (till < text.length && /[a-zåäöé]/i.test(text[till])) till++
  return (
    <>
      {text.slice(0, fran)}
      <b>{text.slice(fran, till)}</b>
      {text.slice(till)}
    </>
  )
}

function Rad({ namn, fel, children }: { namn: string; fel?: boolean; children: ReactNode }) {
  return (
    <div className="o5-rad" data-fel={fel ? '' : undefined}>
      <p>{namn}</p>
      <p>{children}</p>
    </div>
  )
}

export function OrdLosning({ data: g, valt }: { data: OrdData5; valt: number | null }) {
  const ratt = g.options[g.rattVisat]
  const { ordBetyder, betyder, minne } = g.v5
  const fel = valt !== null && valt !== g.rattVisat && g.options[valt] ? valt : null
  const langst = Math.max(g.ord.length, ratt.length)
  // Ordparens förklaring är två meningar med samma byggnad, en per rad.
  const [a, b] = ordBetyder.split(/(?<=\.)\s+(?=[A-ZÅÄÖ])/)
  return (
    <div className="o5" data-ordlosning={g.typ}>
      {g.typ === 'ordpar' && g.par ? (
        <div className="o5-topp" data-form="par" style={{ ['--l' as string]: Math.max(g.par[0].length + g.par[1].length, g.par[2].length + ratt.length) }}>
          <div>
            <p className="o5-ord">
              <b>{g.par[0]}</b>
              <Tecken d={PIL} namn="hör ihop med" />
              <b>{g.par[1]}</b>
            </p>
            <p>{a}</p>
          </div>
          <div>
            <p className="o5-ord">
              <b>{g.par[2]}</b>
              <Tecken d={PIL} namn="hör ihop med" />
              <b data-ratt="">{ratt}</b>
            </p>
            <p>{b}</p>
          </div>
        </div>
      ) : g.typ === 'ordmening' && g.mening ? (
        <div className="o5-topp" data-form="mening">
          <p className="o5-ord">
            <b data-ratt="">{ratt}</b>
          </p>
          <p className="o5-delad">
            <small>Betyder</small>
            {mening(ordBetyder)}
          </p>
        </div>
      ) : (
        <div className="o5-topp" data-form={g.typ} data-lang={langst > 14 ? '' : undefined} style={{ ['--l' as string]: Math.max(langst, 7) }}>
          <div className="o5-tva">
            <div>
              <b>{g.ord}</b>
              {g.typ === 'antonym' ? <p>{mening(ordBetyder)}</p> : null}
            </div>
            <Tecken d={g.typ === 'antonym' ? PILAR : LIKA} namn={g.typ === 'antonym' ? 'är motsatsen till' : 'betyder ungefär samma sak som'} />
            <div data-ratt="">
              <b>{ratt}</b>
              {g.typ === 'antonym' ? <p>{mening(betyder[g.rattVisat] || '')}</p> : null}
            </div>
          </div>
          {g.typ === 'synonym' ? (
            <p className="o5-delad">
              <small>Båda orden betyder ungefär</small>
              {punkt(ordBetyder)}
            </p>
          ) : null}
        </div>
      )}
      {fel !== null ? (
        <Rad namn={`Du valde ${g.options[fel]}`} fel>
          {g.misstag[fel]}
        </Rad>
      ) : null}
      {g.exempel ? (
        <Rad namn="I en mening">
          <MedOrd text={punkt(g.exempel)} ord={g.ord} />
        </Rad>
      ) : null}
      {minne ? <Rad namn="Minns det så här">{punkt(minne)}</Rad> : null}
    </div>
  )
}
