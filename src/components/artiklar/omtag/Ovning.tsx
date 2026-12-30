/**
 * Övningskortet: en exempeluppgift i testartiklarna som en liten kopia av
 * provet (docs/rapporter/uppgiftsvisning-gemensam-plan-2026-12-29.md, saas-leads
 * byggbrief och skisserna i docs/design/skiss-uppgiftsvisning-2026-12-29/).
 * Samma bräde, lucka, klossar och dom som i provet, i en och samma ram.
 *
 * Serverkomponent. Allt innehåll står i serverns HTML: brädet, frågan,
 * alternativen som <button>, facit i luckan (aria-hidden, visas med CSS)
 * och lösningen i <details> (V2, V6). Klient-ön OvningSvar får bara
 * skalära props (V5) och sätter data-attribut när läsaren svarar.
 *
 *   <Ovning id="matrigma-x2" nr="2" av="10" niva="Lätt">lösningen</Ovning>
 *   <Ovning id="logik-u1" nr="1" av="20" steg="1" typ="tal" fraga="Vilket tal kommer härnäst?"
 *     serie="4, 9, 14, 19, ?" alternativ="21|23|24|29" ratt="C">lösningen</Ovning>
 *   <Ovning id="logik-u13" ... typ="pastaende" pastaende="..." alternativ="Sant|Falskt|Går inte att avgöra" ratt="B">
 *
 *   <Ovning id="ts-art-01">                 artikelns egen talserie ur talserier.json,
 *     med samma förklaring i tre steg som testerna (TalLosning)
 *
 *   <Ovning id="figurer-u1">                artikelns egen figurserie ur figurer6.json,
 *     ritad och förklarad som i testerna (FigurLosning). Hör inte ihop har figurerna
 *     själva som svar, med nummer i stället för bokstav
 *
 *   <Ovning id="ded-ordna">                 artikelns egen deduktiva uppgift ur deduktiv6.json,
 *     på samma bräde som i testerna (DeduktivKort)
 *
 * Figuruppgifter (id i matriser8, matriser, serier eller analogier)
 * läser figur, alternativ och facit ur datan, aldrig ur MDX (V14).
 * Textuppgifter har facit i MDX-attributet ratt, som är datan där.
 *
 * Numret ("Uppgift 2 av 10"), nivåordet och etiketten "Regeln" ritas med
 * CSS-innehåll ur data-attribut, så att kortets fraser inte blir text som
 * konkurrerar med sidans ord (V18). Inga rubriker i kortet (V10).
 */

import type { ReactNode } from 'react'
import { FigurV7, type LayeredCell } from '@/lib/logicTestV7/layered.v7'
import type { MatrisRegler } from '@/lib/logicTestV7/layered.v7'
import { hamta, uttagen } from '@/components/artiklar/MatrisUppgift'
import { MATRISER8 } from '@/lib/artikelfigurer/matriser8.server'
import { artikelFacit, artikelTalserie, talserieFraga, talserieText, tvaAvFem } from '@/lib/artikelfigurer/talserier.server'
import { m } from '@/lib/talserierV1/m6/rita'
import { artikelFigur } from '@/lib/artikelfigurer/figurer6.server'
import type { Facit6 as FigurFacit6 } from '@/lib/figurserierV1/f6/rita'
import { broStar, broText, OVNING_PROV_ANKARE, VANTETEXT_SIDOR, type OvningForm } from '@/lib/artiklar/ovning'
import OvningSvar from './OvningSvar'
import OvningRegler from './OvningRegler'
import TalLosning from './TalLosning'
import { artikelDeduktiv, type ArtikelDeduktiv } from '@/lib/artikelfigurer/deduktiv6.server'
import DeduktivKort from './DeduktivKort'
import FigurLosning from './FigurLosning'
import Fs6Figur from './Fs6Figur'

const BOKSTAV = (i: number) => String.fromCharCode(65 + i)

/** Provets fråga till figuruppgifterna (MATRIS_FRAGA i session/typer/Matris.tsx, en klientmodul). */
const FIGUR_FRAGA = 'Vilken figur passar i den tomma rutan?'

const dela = (s: string | undefined): string[] => (s ? s.split('|').map((x) => x.trim()) : [])

/** En figuruppgift ur datan, oavsett ritare. */
type Figurdata = {
  form: 'matris' | 'analogi' | 'serie' | 'udda'
  kolumner: number
  celler: ReactNode[]
  /** Index för luckan i cellerna. */
  lucka: number
  alternativ: ReactNode[]
  ratt: number
  beskrivning: string
  /** Matriserna i version 8: ett steg per regel, som spelas på brädet. */
  regler?: MatrisRegler
  /** Varför varje fel svar är fel, i svarens ordning. */
  fel?: string[]
  /** Figurserierna: frågan, förklaringen steg för steg och + och = mellan figurerna. */
  fraga?: string
  hjalp?: string | null
  facit6?: FigurFacit6
  ihop?: boolean
}

function figurdata(id: string): Figurdata | null {
  const f = artikelFigur(id)
  if (f) {
    return {
      form: f.udda ? 'udda' : 'serie',
      kolumner: f.celler.length,
      celler: f.celler.map((c, i) => (c ? <Fs6Figur key={i} c={c} /> : null)),
      lucka: f.celler.findIndex((c) => !c),
      alternativ: f.alternativ.map((c, i) => <Fs6Figur key={i} c={c} />),
      ratt: f.ratt,
      beskrivning: f.beskrivning,
      fel: f.fel,
      fraga: f.fraga,
      hjalp: f.hjalp,
      facit6: f.facit,
      ihop: f.ihop,
    }
  }
  let u: ReturnType<typeof hamta>
  try {
    u = hamta(id)
  } catch {
    return null
  }
  const fig = (c: LayeredCell | null, i: number) => (c ? <FigurV7 key={i} cell={c} /> : null)
  return {
    form: u.serie ? 'serie' : u.kolumner === 2 ? 'analogi' : 'matris',
    kolumner: u.kolumner,
    celler: u.celler.map(fig),
    lucka: u.celler.findIndex((c) => !c),
    alternativ: u.options.map((o, i) => <FigurV7 key={i} cell={o} />),
    ratt: u.correctAnswer,
    beskrivning: u.beskrivning,
    regler: MATRISER8.get(id)?.regler,
    fel: MATRISER8.get(id)?.fel,
  }
}

const NIVA_STEG: Record<string, number> = { Lätt: 1, Medel: 2, Svår: 3 }

function Topp({ nr, av, niva, steg }: { nr?: string; av?: string; niva?: string; steg?: string }) {
  const n = niva ? NIVA_STEG[niva] ?? 0 : Number(steg) || 0
  if (!nr && !n) return null
  return (
    <div className="ov-topp">
      {nr ? <span className="ov-nr" data-nr={nr} data-av={av} /> : <span />}
      {n ? (
        <span className="ov-niva" data-niva={niva || undefined}>
          <span className="ov-pips" aria-hidden="true">
            {[1, 2, 3].map((i) => (
              <i key={i} data-pa={i <= n ? '' : undefined} />
            ))}
          </span>
        </span>
      ) : null}
    </div>
  )
}

function Chevron() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M6 9.5l6 6 6-6" />
    </svg>
  )
}

function PilUpp() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M12 19V5M6 11l6-6 6 6" />
    </svg>
  )
}

/** Lösningsknappens summary: texten först (V6, "Visa lösning" exakt), chevronen ritas före med CSS-ordning. */
export function LosningSummary({ text = 'Visa lösning' }: { text?: string }) {
  return (
    <summary className="ov-knapp">
      {text}
      <Chevron />
    </summary>
  )
}

/** Brädet: figurerna, talserien eller påståendet. */
function Brade({ id, form, fig, serie, pastaende, facitText }: { id: string; form: OvningForm; fig: Figurdata | null; serie?: string; pastaende?: string; facitText?: string | string[] }) {
  if (fig) {
    // Figurerna är svaren: de står bland alternativen.
    if (!fig.celler.length) return null
    const tecken = (i: number) => (fig.ihop ? ['+', '=', undefined][i % 3] : undefined)
    return (
      <div className="sess-brade ov-brade" data-kol={form === 'serie' ? 'serie' : String(fig.kolumner)} data-n={fig.facit6 ? fig.celler.length : undefined} data-ihop={fig.ihop ? '' : undefined} data-matris-nyckel={fig.regler ? id : undefined} aria-hidden="true">
        {fig.celler.map((c, i) =>
          i === fig.lucka ? (
            <div key={i} className="sess-lucka ov-lucka" data-tecken={tecken(i)}>
              <span className="ov-fragetecken">?</span>
              <span className="ov-facit sess-fig-ruta">{fig.alternativ[fig.ratt]}</span>
            </div>
          ) : (
            <div key={i} className="sess-brade-ruta sess-fig-ruta ov-ruta" data-tecken={tecken(i)}>
              {c}
            </div>
          )
        )}
      </div>
    )
  }
  if (form === 'tal' && serie) {
    // Talserien som text med kommatecken (V3): "4, 9, 14, 19, ?".
    const tal = serie.split(',').map((t) => t.trim())
    let lucka = 0
    return (
      <ol className="sess-brade ov-brade ov-talbrade" data-n={tal.length}>
        {tal.map((t, i) =>
          t === '?' ? (
            <li key={i} className="sess-lucka ov-lucka ov-tallucka">
              <span className="ov-fragetecken">?</span>
              <span className="ov-facit" aria-hidden="true">
                {Array.isArray(facitText) ? facitText[lucka++] : facitText}
              </span>
            </li>
          ) : (
            <li key={i} className="ov-talruta">
              {t}
              {i < tal.length - 1 ? <span className="sr-only">, </span> : null}
            </li>
          )
        )}
      </ol>
    )
  }
  if (form === 'pastaende' && pastaende) {
    return (
      <div className="sess-brade ov-pastaende">
        <p className="ov-ey">
          Påstående<span className="sr-only">: </span>
        </p>
        <p className="ov-pastaende-text">{pastaende}</p>
      </div>
    )
  }
  return null
}

/** Svarsalternativens utseende: figur, tal, tre fasta eller rader. */
function altForm(form: OvningForm, texter: string[]): 'fig' | 'tal' | 'tre' | 'rad' {
  if (form === 'matris' || form === 'analogi' || form === 'serie' || form === 'udda') return 'fig'
  if (form === 'pastaende') return 'tre'
  if (texter.every((t) => t.length <= 10)) return 'tal'
  return 'rad'
}

export interface OvningProps {
  id: string
  nr?: string
  av?: string
  /** Nivåordet ur MDX (Lätt, Medel, Svår), visas med piparna. Bara där MDX redan anger nivån (V16). */
  niva?: string
  /** Bara piparna, 1 till 3, där nivån redan står i den kursiva raden ovanför. */
  steg?: string
  typ?: string
  fraga?: string
  serie?: string
  pastaende?: string
  alternativ?: string
  ratt?: string
  children?: ReactNode
  /** Sätts av artikelsidan, inte i MDX. */
  slug?: string
  /** Provets typ när provrutan står ovanför kortet (markeraProvOvanfor). */
  provovanfor?: string
  /** Talserierna: bron till provet står bara där artikeln ber om den (bro="ja"). */
  bro?: string
}

/** Uppgiften på brädet i deduktivt: egen ö, för svaret läggs ut och är inte en kloss. */
function DeduktivOvning({ p, d }: { p: OvningProps; d: ArtikelDeduktiv }) {
  return (
    <figure className="not-prose prov-rum ov" data-ovning={p.id} data-form="deduktiv">
      <Topp nr={p.nr} av={p.av} niva={p.niva} steg={p.steg} />
      <div className="ov-kropp">
        <DeduktivKort u={d.u} slug={p.slug ?? ''}>
          <LosningSummary />
          <div className="ov-los-kropp">
            <ol className="ov-ded-steg">
              {d.steg.map((s, i) => (
                <li key={i}>
                  {s.nr.length ? <strong>Villkor {s.nr.join(' och ')}. </strong> : null}
                  {s.text}
                </li>
              ))}
            </ol>
            {p.children}
          </div>
        </DeduktivKort>
      </div>
    </figure>
  )
}

/** Kortet. Används direkt i MDX och av UttagenOvning. */
export function Ovning(p: OvningProps & { figur?: Figurdata | null }) {
  const ded = artikelDeduktiv(p.id)
  if (ded) return <DeduktivOvning p={p} d={ded} />
  const fig = p.figur !== undefined ? p.figur : figurdata(p.id)
  const tal = fig ? undefined : artikelTalserie(p.id)
  const facit = tal ? artikelFacit(p.id) : null
  // Uppgifter med svaren i MDX (logik-u1) får bara spelaren ur datan.
  const egen = tal && (tal.alternativ || tal.val) ? tal : undefined
  const texter = egen ? (egen.val ? egen.val.map((v) => m(v)) : egen.alternativ!.map((o) => o.map(m).join(' och '))) : dela(p.alternativ)
  const form: OvningForm = fig ? fig.form : egen ? 'tal' : p.typ === 'tal' || p.typ === 'pastaende' ? p.typ : 'text'
  if (!fig && texter.length === 0) throw new Error(`Ovning: ${p.id} saknar både figurdata och alternativ`)
  const tva = egen?.val ? egen.facit.map((v) => egen.val!.indexOf(v)) : undefined
  const ratt = fig ? fig.ratt : egen ? (tva ? tva[0] : egen.ratt!) : (p.ratt ?? '').trim().toUpperCase().charCodeAt(0) - 65
  const antal = fig ? fig.alternativ.length : texter.length
  if (!(ratt >= 0 && ratt < antal)) throw new Error(`Ovning: ${p.id} har inget giltigt facit`)
  const alt = egen ? 'tal' : altForm(form, texter)
  const fraga = p.fraga ?? (fig ? (fig.fraga ?? FIGUR_FRAGA) : egen ? talserieFraga(egen) : undefined)
  const sida = form === 'matris' || form === 'analogi'
  const slug = p.slug ?? ''
  const etikett = (i: number) => (form === 'udda' ? String(i + 1) : BOKSTAV(i))
  const bro = broStar(form, p.provovanfor) && (!egen || p.bro) ? p.provovanfor : null

  return (
    <figure className="not-prose prov-rum ov" data-ovning={p.id} data-form={form} data-vanta={VANTETEXT_SIDOR.has(slug) ? '' : undefined}>
      <Topp nr={p.nr} av={p.av} niva={p.niva} steg={p.steg} />
      <div className="ov-kropp" data-sida={sida ? '' : undefined}>
        <Brade id={p.id} form={form} fig={fig} serie={egen ? egen.rad.map((v) => (v === null ? '?' : m(v))).join(', ') : p.serie} pastaende={p.pastaende} facitText={egen ? egen.facit.map(m) : texter[ratt]} />
        {fraga ? <p className="ov-fraga">{fraga}</p> : null}
        {fig?.hjalp ? <p className="ov-hjalp">{fig.hjalp}</p> : null}
        <div className={`ov-alt${alt === 'fig' ? ' sess-fig' : ''}${fig?.regler || fig?.facit6 ? ' sess-alt-matris' : ''}`} data-alt={alt} data-n={antal} data-par={egen && !tva && egen.facit.length === 2 ? '' : undefined} role="group" aria-label="Svarsalternativ">
          {Array.from({ length: antal }, (_, i) => (
            <button
              key={i}
              type="button"
              className="sess-kloss ov-kloss"
              data-ov-alt=""
              data-svar={BOKSTAV(i)}
              data-ratt={(tva ? tva.includes(i) : i === ratt) ? '' : undefined}
              data-tillstand="neutral"
              aria-pressed="false"
              aria-label={alt === 'fig' ? (form === 'udda' ? `Figur ${i + 1}` : `Alternativ ${BOKSTAV(i)}`) : undefined}
            >
              <span className="sess-tangent ov-tangent" data-tangent="neutral" aria-hidden={alt === 'fig' ? 'true' : undefined}>
                {etikett(i)}
                {alt === 'fig' ? null : <span className="sr-only">. </span>}
              </span>
              {alt === 'fig' ? <span className="ov-fig">{fig!.alternativ[i]}</span> : <span className="ov-text">{texter[i]}</span>}
            </button>
          ))}
        </div>
        <OvningSvar uppgiftId={p.id} ratt={ratt} form={form} slug={slug} fel={egen?.fel ?? (fig?.facit6 ? fig.fel : undefined)} tva={tva} tvaFel={tva ? tvaAvFem(egen!) : undefined} />
        <details className="ov-losning" data-losning="">
          <LosningSummary />
          <div className="ov-los-kropp">
            {fig?.regler ? <OvningRegler nyckel={p.id} regler={fig.regler} slug={slug} /> : null}
            {facit ? <TalLosning g={facit} /> : null}
            {fig?.facit6 ? (
              <FigurLosning id={p.id}>
                {fig.facit6.steg.map((s, i) => (
                  <li key={i}>
                    <strong>{s.rubrik}.</strong> {s.text}
                  </li>
                ))}
              </FigurLosning>
            ) : null}
            {p.children}
            {form !== 'udda' && fig?.fel?.some(Boolean) ? (
              <>
                <p>
                  <strong>Därför är de andra fel</strong>
                </p>
                <ul>
                  {fig.fel.map((t, i) =>
                    t ? (
                      <li key={i}>
                        {BOKSTAV(i)}. {t}
                      </li>
                    ) : null
                  )}
                </ul>
              </>
            ) : null}
            {bro ? (
              <a className="ov-bro" href={`#${OVNING_PROV_ANKARE}`}>
                <PilUpp />
                <span>{broText(bro)}</span>
              </a>
            ) : null}
          </div>
        </details>
      </div>
      {fig || egen ? <figcaption className="sr-only">{fig ? fig.beskrivning : talserieText(egen!)}</figcaption> : null}
    </figure>
  )
}

/**
 * D4 på matrigma-test: uppgiften som är tagen ur banken (UTTAGNA_MED_FACIT),
 * som övningskort. Facit och regeltexten kommer ur uttagsdatan (V17a).
 *
 *   <UttagenUppgift id="v7g-q25-poly-rotate-walk" />
 */
export function UttagenOvning({ id, slug, provovanfor }: { id: string; slug?: string; provovanfor?: string }) {
  const u = uttagen(id)
  if (!u) throw new Error(`UttagenUppgift: ${id} står inte i UTTAGNA_MED_FACIT`)
  const figur: Figurdata = {
    form: 'matris',
    kolumner: u.kolumner,
    celler: u.celler.map((c, i) => (c ? <FigurV7 key={i} cell={c} /> : null)),
    lucka: u.celler.findIndex((c) => !c),
    alternativ: u.options.map((o, i) => <FigurV7 key={i} cell={o} />),
    ratt: u.correctAnswer,
    beskrivning: u.beskrivning,
  }
  return (
    <Ovning id={id} figur={figur} slug={slug} provovanfor={provovanfor}>
      <p>
        <strong>Rätt svar: {BOKSTAV(u.correctAnswer)}.</strong> {u.regel}
      </p>
    </Ovning>
  )
}
