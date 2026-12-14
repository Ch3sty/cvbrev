/**
 * Branschdelarna i gallerisystemet (skissen del A och D):
 *  - BranschChips: chippen med ikon och antal, länkar till kategorisidan.
 *  - BranschGrupp: en bransch som H2 med antal, yrkeskort för de mest sökta
 *    och resten som textlänkar med ankartexten, så att alla yrken står som
 *    länkar i serverns HTML.
 *  - BranschRader: de övriga branscherna som korta rader med alla yrken som
 *    textlänkar.
 * Antalen läses ur datan. Serverkomponenter.
 */
import Link from 'next/link'
import type { ReactNode } from 'react'
import { IkonDisk } from './GalleriIkon'
import { YrkesKort } from './YrkesKort'
import { ankartext, kategoriHref, liten, yrkesHref, type Bransch, type DokTyp } from './data'
import './galleri.css'

export function BranschChips({
  typ,
  branscher,
  aktiv,
  etikett = 'Branscher',
}: {
  typ: DokTyp
  branscher: readonly Bransch[]
  aktiv?: string
  etikett?: string
}) {
  return (
    <nav className="gk-bc-rad" aria-label={etikett}>
      {branscher.map((b) => (
        <Link
          key={b.kategori.slug}
          className="gk-bc"
          href={kategoriHref(typ, b.kategori.slug)}
          aria-current={aktiv === b.kategori.slug ? 'page' : undefined}
        >
          <IkonDisk namn={b.ikon} />
          {b.kort} <b>{b.yrken.length}</b>
        </Link>
      ))}
    </nav>
  )
}

export function BranschGrupp({
  typ,
  bransch,
  kort = 4,
  rubrikNiva = 'h2',
  prioritet = false,
  ingress,
}: {
  typ: DokTyp
  bransch: Bransch
  /** En rad om branschen under rubriken (till exempel rådet ur cv-exempel-yrken). */
  ingress?: ReactNode
  /** Hur många yrken som får kort; resten står som textlänkar. */
  kort?: number
  rubrikNiva?: 'h2' | 'h3'
  prioritet?: boolean
}) {
  const R = rubrikNiva
  const forsta = bransch.yrken.slice(0, kort)
  const resten = bransch.yrken.slice(kort)
  const href = kategoriHref(typ, bransch.kategori.slug)
  return (
    <section className="gk-yg" data-grupp="" aria-labelledby={`gk-${typ}-${bransch.kategori.slug}`}>
      <div className="gk-yg-huvud">
        <IkonDisk namn={bransch.ikon} />
        <R id={`gk-${typ}-${bransch.kategori.slug}`}>
          {bransch.kategori.namn} <span>({bransch.yrken.length})</span>
        </R>
        <Link href={href}>
          Alla {bransch.yrken.length} i {liten(bransch.kort)}
        </Link>
      </div>
      {ingress ? <p className="gk-yg-ingress">{ingress}</p> : null}
      <ul className="gk-yg-rad">
        {forsta.map((y, i) => (
          <li key={y.slug} data-yrke={sokOrd(y)}>
            <YrkesKort typ={typ} yrke={y} rubrikNiva={R === 'h2' ? 'h3' : 'h4'} prioritet={prioritet && i < 2} />
          </li>
        ))}
        <li className="gk-yg-alla-li">
          <Link className="gk-yg-alla" href={href}>
            <IkonDisk namn={bransch.ikon} />
            <b>{resten.length ? `${resten.length} yrken till` : `Alla ${bransch.yrken.length} yrken`}</b>
            <span>Alla i {liten(bransch.kort)}</span>
          </Link>
        </li>
      </ul>
      {resten.length ? (
        <p className="gk-yg-lankar">
          {resten.map((y, i) => (
            <span key={y.slug} data-yrke={sokOrd(y)}>
              <Link href={yrkesHref(typ, y.slug)}>{ankartext(typ, y.namn)}</Link>
              {i < resten.length - 1 ? ', ' : null}
            </span>
          ))}
        </p>
      ) : null}
    </section>
  )
}

export function BranschRader({
  typ,
  branscher,
  rubrikNiva = 'h2',
  ingresser,
}: {
  typ: DokTyp
  branscher: readonly Bransch[]
  rubrikNiva?: 'h2' | 'h3'
  /** En rad per bransch (nyckel: kategorins slug), före länkarna. */
  ingresser?: Partial<Record<string, ReactNode>>
}) {
  const R = rubrikNiva
  return (
    <ul className="gk-yg-ovr">
      {branscher.map((b) => (
        <li key={b.kategori.slug} data-grupp="">
          <IkonDisk namn={b.ikon} />
          <div>
            <R>
              <Link href={kategoriHref(typ, b.kategori.slug)}>
                {b.kategori.namn} <span>({b.yrken.length})</span>
              </Link>
            </R>
            {ingresser?.[b.kategori.slug] ? <p className="gk-yg-ovr-ingress">{ingresser[b.kategori.slug]}</p> : null}
            <p>
              {b.yrken.map((y, i) => (
                <span key={y.slug} data-yrke={sokOrd(y)}>
                  <Link href={yrkesHref(typ, y.slug)}>{ankartext(typ, y.namn)}</Link>
                  {i < b.yrken.length - 1 ? ', ' : null}
                </span>
              ))}
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}

function sokOrd(y: { namn: string; slug: string; synonymer: string[] }) {
  return `${y.namn} ${y.slug} ${y.synonymer.join(' ')}`.toLowerCase()
}
