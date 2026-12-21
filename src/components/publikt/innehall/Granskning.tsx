/**
 * Granskningsrutan under avsändarkortet (SEO-läget 2026-12-21, förslag 1):
 * vad redaktionens granskning byggde på, vilka källor som lades till vid
 * granskningen och vad varje källa styrker, och att länkarna i artikelns
 * källrad öppnades samma dag.
 *
 * Visas bara när frontmatter har granskning. Allt läses ur frontmatter och,
 * för artiklar med vårt matrisprov, ur src/data/prov-utfall.json, så att
 * siffran följer datablocket när det räknas om. Inga rubrikelement, så att
 * rubrikträdet och innehållsförteckningen är oförändrade. Källorna går också
 * in i BlogPosting som citation (src/lib/artiklar/artikelSchema.ts).
 *
 * Inga personer, titlar eller meriter: avsändaren är redaktionen
 * (src/lib/seo/granskare.ts).
 */

import Link from 'next/link'
import { GRANSKARE_RAD, REDAKTIONEN } from '@/lib/seo/granskare'
import { PROV_UTFALL, periodText } from '@/components/artiklar/ProvUtfall'
import { Bock } from './RedaktionsMarke'

export type GranskningsKalla = {
  /** Källans slag, till exempel Certifiering, Testleverantör, Forskning. */
  typ: string
  namn: string
  url: string
  /** Vad källan styrker, en mening. */
  stod: string
}

export type GranskningData = {
  /** Vad granskningen byggde på, i löptext. */
  text: string
  /** true när artikeln visar datablocket Så gick det på provet. */
  provUtfall?: boolean
  kallor?: GranskningsKalla[]
}

/** Antalet länkar i artikelns källrad (raden som börjar med *Källor:). */
export function kallradLankar(innehall: string): number {
  const rad = innehall.split(/\r?\n/).find((r) => r.startsWith('*Källor:'))
  if (!rad) return 0
  return (rad.match(/\]\(https?:\/\/[^)]+\)/g) ?? []).length
}

const HARD = ' '

export default function Granskning({
  granskning,
  granskad,
  granskadText,
  antalIKallraden,
}: {
  granskning: GranskningData
  granskad: string
  granskadText: string
  antalIKallraden: number
}) {
  const kallor = granskning.kallor ?? []
  return (
    <aside className="ib-granskning" aria-label="Så granskade vi artikeln">
      <p className="ib-granskning-h">
        <i>
          <Bock />
        </i>
        <span>
          {GRANSKARE_RAD} <time dateTime={granskad}>{granskadText}</time>
        </span>
      </p>
      <p className="ib-granskning-text">{granskning.text}</p>
      {granskning.provUtfall ? (
        <p className="ib-granskning-text">
          Våra egna provdata kommer från matrisprovet utan konto: {PROV_UTFALL.antal.toLocaleString('sv-SE')}
          {HARD}avslutade prov mellan {periodText(PROV_UTFALL.fran, PROV_UTFALL.till)}. Fördelningen står i avsnittet Så
          gick det på provet.
        </p>
      ) : null}
      {kallor.length > 0 ? (
        <>
          <p className="ib-granskning-under">Källor vi lade till vid granskningen</p>
          <ul className="ib-kallor">
            {kallor.map((k) => (
              <li key={k.url}>
                <span className="ib-kalla-typ">{k.typ}</span>
                <a href={k.url} target="_blank" rel="noopener noreferrer">
                  {k.namn}
                </a>
                <span className="ib-kalla-stod">{k.stod}</span>
              </li>
            ))}
          </ul>
        </>
      ) : null}
      {antalIKallraden > 0 ? (
        <p className="ib-granskning-fot">
          Alla {antalIKallraden} länkar i artikelns källrad öppnades och svarade samma dag.{' '}
          <Link href={`${REDAKTIONEN.href}#kallorna-vi-anvander`}>Så väljer vi källor</Link>
        </p>
      ) : null}
    </aside>
  )
}
