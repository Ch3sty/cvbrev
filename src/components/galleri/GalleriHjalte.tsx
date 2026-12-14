/**
 * Hjälten på gallerisidorna (skissens m-hjalte): brödsmulan, H1, en mening
 * och det som ska stå direkt under (filtren eller sökfältet). Inget mer,
 * så att galleriet syns ovanför vecket. Brödsmulans BreadcrumbList skrivs
 * här. Serverkomponent.
 */
import Link from 'next/link'
import type { ReactNode } from 'react'
import './galleri.css'

export interface GalleriBrodsmula {
  namn: string
  href: string
}

const BAS = 'https://www.jobbcoach.ai'

export function brodsmulaSchema(led: readonly GalleriBrodsmula[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: led.map((l, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: l.namn,
      item: l.href === '/' ? BAS : `${BAS}${l.href}`,
    })),
  }
}

export function GalleriHjalte({
  brodsmulor,
  h1,
  under,
  bild,
  children,
  id,
}: {
  brodsmulor: readonly GalleriBrodsmula[]
  h1: ReactNode
  under?: ReactNode
  /** Bild till höger på datorn (dekor). */
  bild?: ReactNode
  children?: ReactNode
  id?: string
}) {
  return (
    <section className="gk-hjalte" id={id}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(brodsmulaSchema(brodsmulor)) }} />
      <div className="gk-bredd">
        <nav className="gk-brod" aria-label="Brödsmulor">
          <ol>
            {brodsmulor.map((l, i) => (
              <li key={l.href}>
                {i === brodsmulor.length - 1 ? <span aria-current="page">{l.namn}</span> : <Link href={l.href}>{l.namn}</Link>}
              </li>
            ))}
          </ol>
        </nav>
        <div className={`gk-hjalte-rad ${bild ? 'gk-med-bild' : ''}`.trim()}>
          <div>
            <h1>{h1}</h1>
            {under ? <p className="gk-under">{under}</p> : null}
            {children ? <div className="gk-hjalte-extra">{children}</div> : null}
          </div>
          {bild ? <div aria-hidden="true">{bild}</div> : null}
        </div>
      </div>
    </section>
  )
}
