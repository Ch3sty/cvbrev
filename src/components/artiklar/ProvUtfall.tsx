/**
 * Datablocket "Så gick det på provet" (innehållsplanen 2026-12-03, P3;
 * ägarens beslut samma dag, utan skiss). Visar hur det gick på vårt publika
 * matrisprov: ett huvudtal (andelen med alla fem rätt) och fördelningen 0 till
 * 5 rätt som sex staplar.
 *
 * Siffrorna läses ur src/data/prov-utfall.json vid bygget och räknas om för
 * hand varje kvartal med scripts/prov-utfall-uppdatera.ts. Ingenting hämtas
 * vid sidvisning. Serverkomponent utan klientkod; staplarna har fast höjd så
 * att layouten inte flyttar sig.
 *
 * Rubriken (h2 "Så gick det på provet") står hos den som använder blocket:
 * i artikeln som ## i MDX, så att den kommer med i innehållsförteckningen, och
 * på /verktyg/rekryteringstester i sektionens huvud. Talet står aldrig i
 * rubriken, så att den tål uppdateringar.
 *
 * Metodraden är kontrollerad mot koden som skriver prov_utfall
 * (supabase/migrations/20261109120000_prov_utfall.sql, spara_prov_utfall):
 * raden har dag, antal rätt, antal frågor och bankversion, inget konto, ingen
 * IP och ingen token; ägaren och testkontona undantas. Uppgifterna väljs ur
 * grundpoolen (poolFor('grund', 3), 110 uppgifter i dag), seedat på provet
 * eller, när provet startas i en artikel, på artikeln. Alla får alltså inte
 * samma fem. Siffrorna gäller version 3; provet står på version 4 sedan
 * 2026-12-30 och får egna siffror när underlaget räknas om.
 *
 * Kortet bär .prov-rum (tokens i ljust och mörkt läge, som artikelns provruta);
 * introraden ovanför står i sidans egna färger.
 *
 * Mätning: samma article_cta_clicked som artiklarnas övriga kort (data-cta-*
 * läses av ArtikelKlient), på hubben MattLank som hubbens övriga länkar.
 */

import data from '@/data/prov-utfall.json'
import { Knapp, knappKlass } from '@/components/publikt/v3/Knapp'
import { Ikon } from '@/components/publikt/v3/Ikon'
import MattLank from '@/components/publikt/MattLank'
import { PROVA_HREF } from '@/components/publikt/innehall/artikel-kluster'
import type { CtaCluster } from '@/lib/cta/clusters'
import './prov-utfall.css'

type Fordelning = { ratt: number; prov: number }[]

export const PROV_UTFALL = data as {
  testtyp: string
  version: string
  antalFragor: number
  fran: string
  till: string
  antal: number
  fordelning: Fordelning
}

const HARD = ' '
const TAL_ORD = ['noll', 'ett', 'två', 'tre', 'fyra', 'fem']
/** Den högsta stapeln, i px. Övriga skalas mot den. */
const MAX_HOJD = 112

/** 0.256 -> "25,6 %" (en decimal, decimalkomma, hårt mellanslag). */
export function procentEnDecimal(andel: number): string {
  return `${(andel * 100).toFixed(1).replace('.', ',')}${HARD}%`
}

/** 0.256 -> "26 %". */
export function procentHel(andel: number): string {
  return `${Math.round(andel * 100)}${HARD}%`
}

const manad = new Intl.DateTimeFormat('sv-SE', { day: 'numeric', month: 'long', timeZone: 'UTC' })

/** "14 oktober till 3 december 2026" (året en gång om det är detsamma). */
export function periodText(fran: string, till: string): string {
  const f = new Date(`${fran}T00:00:00Z`)
  const t = new Date(`${till}T00:00:00Z`)
  const fy = f.getUTCFullYear()
  const ty = t.getUTCFullYear()
  return fy === ty ? `${manad.format(f)} till ${manad.format(t)} ${ty}` : `${manad.format(f)} ${fy} till ${manad.format(t)} ${ty}`
}

/** Antalet rätt som flest prov slutade på. */
export function vanligastResultat(fordelning: Fordelning): number {
  return fordelning.reduce((bast, r) => (r.prov > bast.prov ? r : bast), fordelning[0]).ratt
}

export type ProvUtfallMatning =
  | { yta: 'artikel'; slug: string; cluster?: CtaCluster }
  | { yta: 'hubb' }

export default function ProvUtfall({ matning }: { matning: ProvUtfallMatning }) {
  const { antal, fordelning, antalFragor, fran, till } = PROV_UTFALL
  const andel = (n: number) => (antal > 0 ? n / antal : 0)
  const alla = fordelning.find((r) => r.ratt === antalFragor)?.prov ?? 0
  const storst = Math.max(...fordelning.map((r) => r.prov), 1)
  const vanligast = vanligastResultat(fordelning)
  const period = periodText(fran, till)
  const knappText = 'Gör dagens prov'

  const artikelData =
    matning.yta === 'artikel'
      ? {
          'data-cta-position': 'inline',
          'data-cta-cluster': matning.cluster,
          'data-cta-variant': 'prov-utfall',
          'data-cta-slug': matning.slug,
        }
      : {}

  return (
    <div className="not-prose pu" {...artikelData}>
      <p className="pu-intro">Så många rätt hade de som gjorde den förra versionen av vårt matrisprov utan konto.</p>

      <div className="pu-kort prov-rum">
        <p className="pu-huvud">
          <b>{procentHel(andel(alla))}</b>
          <span>hade alla {TAL_ORD[antalFragor] ?? antalFragor} rätt</span>
        </p>

        <figure className="pu-fig">
          <div className="pu-staplar" aria-hidden="true">
            {fordelning.map((r) => (
              <div key={r.ratt} className={r.ratt === antalFragor ? 'pu-kol pu-alla' : 'pu-kol'}>
                <span className="pu-varde">{procentEnDecimal(andel(r.prov))}</span>
                <i style={{ height: Math.max(4, Math.round((r.prov / storst) * MAX_HOJD)) }} />
                <span className="pu-ratt">{r.ratt}</span>
              </div>
            ))}
          </div>
          <figcaption className="pu-axel" aria-hidden="true">
            Antal rätt av {TAL_ORD[antalFragor] ?? antalFragor}
          </figcaption>
          <table className="sr-only">
            <caption>Andel prov per antal rätt av {antalFragor}, {antal} avslutade prov</caption>
            <thead>
              <tr>
                <th scope="col">Antal rätt</th>
                <th scope="col">Prov</th>
                <th scope="col">Andel</th>
              </tr>
            </thead>
            <tbody>
              {fordelning.map((r) => (
                <tr key={r.ratt}>
                  <th scope="row">{r.ratt}</th>
                  <td>{r.prov}</td>
                  <td>{procentEnDecimal(andel(r.prov))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </figure>

        <p className="pu-tolkning">
          Det vanligaste resultatet är {TAL_ORD[vanligast] ?? vanligast} av {TAL_ORD[antalFragor] ?? antalFragor} rätt.
        </p>

        <div className="pu-handling">
          {matning.yta === 'hubb' ? (
            <MattLank
              className={knappKlass({})}
              href={PROVA_HREF}
              handelse="article_cta_clicked"
              egenskaper={{ cluster: 'test', position: 'inline', variant: 'hub-prov-utfall', target: PROVA_HREF }}
            >
              {knappText}
              <Ikon namn="pil" />
            </MattLank>
          ) : (
            <Knapp href={PROVA_HREF} pil data-cta-klick={PROVA_HREF}>
              {knappText}
            </Knapp>
          )}
        </div>

        <p className="pu-metod">
          Underlaget är {antal} avslutade prov från {period}. Provet är vårt eget och inte Assessios eller Alvas test:
          fem matrisuppgifter som valdes ur en bank med drygt hundra, så alla har inte fått samma fem. Uppgifterna byttes ut den 30 december 2026, och dagens prov går från lätt till svårt. Vi räknar prov och
          inte personer, eftersom samma person kan ha gjort provet flera gånger. Våra egna testkonton är inte med.
        </p>
      </div>
    </div>
  )
}
