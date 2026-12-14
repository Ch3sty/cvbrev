/**
 * Yrkeskortet (skissen del A): en komponent i alla gallerier, petrol för CV
 * och plommon för brev (färgen ärvs av sidan eller sätts med data-p3-farg).
 *
 *  - Bilden är en riktig <img>, webp 800 × 500, med alt "CV-exempel {yrke}"
 *    eller "Personligt brev exempel {yrke}" (SEO-avstämningen 2.2 punkt 8).
 *    Den ritas av scripts/galleri/yrkeskort-bilder.ts.
 *  - Rubriken är ankartexten "CV för {yrke}" eller "Personligt brev för {yrke}",
 *    och dess länk sträcks över hela kortet.
 *  - Synonymer (bara ord utan egen sida), branschens märke, märket "CV och brev"
 *    och två vägar: "Se exemplet" och "Använd mallen", som ligger ovanpå.
 *
 * Serverkomponent. Inga kapslade länkar.
 */
import Link from 'next/link'
import { IkonDisk, SmaIkon } from './GalleriIkon'
import {
  ankartext,
  anvandHref,
  bildAlt,
  branschIkon,
  BRANSCH_KORT,
  kortBild,
  KORT_BILD_BREDD,
  KORT_BILD_HOJD,
  yrkesHref,
  type DokTyp,
  type GalleriYrkeKort,
} from './data'
import './galleri.css'

export function YrkesKort({
  typ,
  yrke,
  rubrikNiva = 'h3',
  prioritet = false,
  mall,
}: {
  typ: DokTyp
  yrke: GalleriYrkeKort
  rubrikNiva?: 'h2' | 'h3' | 'h4'
  /** Kortet står över vecket: bilden laddas direkt. */
  prioritet?: boolean
  /** Mallen "Använd mallen" väljer (förval Linne). */
  mall?: string
}) {
  const R = rubrikNiva
  const href = yrkesHref(typ, yrke.slug)
  return (
    <article className="gk-yk">
      <div className="gk-yk-scen">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={kortBild(typ, yrke.slug)}
          alt={bildAlt(typ, yrke.namn)}
          width={KORT_BILD_BREDD}
          height={KORT_BILD_HOJD}
          loading={prioritet ? 'eager' : 'lazy'}
          decoding="async"
        />
      </div>
      <div className="gk-yk-text">
        <R className="gk-yk-rubrik">
          <Link href={href}>{ankartext(typ, yrke.namn)}</Link>
        </R>
        {yrke.synonymer.length ? <p className="gk-yk-syn">Även {lista(yrke.synonymer)}</p> : null}
        <div className="gk-yk-meta">
          <p className="gk-yk-bransch">
            <IkonDisk namn={branschIkon(yrke.kategori)} />
            <span>{BRANSCH_KORT[yrke.kategori]}</span>
          </p>
          {yrke.bada ? (
            <span className="gk-yk-bada" title="CV och personligt brev för samma person">
              <SmaIkon namn="cv" bredd={2} />+<SmaIkon namn="brev" bredd={2} />
              <span>CV och brev</span>
            </span>
          ) : null}
        </div>
        <p className="gk-yk-vagar">
          <Link className="gk-yk-se" href={href} tabIndex={-1} aria-hidden="true">
            Se exemplet
          </Link>
          <a className="gk-knapp gk-knapp-liten gk-yk-anv" href={anvandHref(typ, yrke.slug, mall)} rel="nofollow">
            Använd mallen
          </a>
        </p>
      </div>
    </article>
  )
}

function lista(ord: string[]): string {
  return ord.length < 2 ? ord.join('') : `${ord.slice(0, -1).join(', ')} och ${ord[ord.length - 1]}`
}
