/**
 * Artikelns hjälte (spec-publikt-v2 del B 3.1, rad 1): brödsmula, klustrets
 * etikett, h1, ingress, en knapp och "Läs guiden", författarraden och
 * artikelbilden snett till höger (under texten på mobil). Väggen i
 * klustrets rum, vågen ner mot läsningen.
 *
 * SEO: h1 är frontmatter.title. Avsändaren är redaktionen (docs/design/
 * redaktionen-2026-12, skissens variant 1): märket, namnet som länk till
 * /redaktionen och brickan med senaste granskningsdatum. Ingen rubriktagg
 * och märket är dekor, så artikelbilden är sidans första bild. Artikelbilden har samma src och alt som i MDX, mått
 * 1536 × 1024 och priority, så att den är LCP på dator som förut.
 */

import Image from 'next/image'
import Link from 'next/link'
import { REDAKTIONEN } from '@/lib/seo/granskare'
import RedaktionsMarke, { Bock } from './RedaktionsMarke'
import Rum from '../Rum'
import type { RumNamn } from '../telefon/Telefon'
import Smula from './Smula'

export default function ArtikelHjalte({
  rum,
  kategori,
  titel,
  ingress,
  primar,
  lasGuiden,
  datum,
  datumText,
  granskad,
  granskadText,
  lasminuter,
  bild,
}: {
  rum: RumNamn
  kategori: string
  titel: string
  ingress?: string
  primar: { text: string; href: string } | null
  /** Id på första rubriken i texten. */
  lasGuiden?: string
  datum: string
  datumText: string
  /** Senast granskad, åååå-mm-dd, och samma dag i löptext. */
  granskad: string
  granskadText: string
  lasminuter: number
  bild: { src: string; alt: string } | null
}) {
  return (
    <Rum rum={rum} yta="vagg" id="artikel-hjalte" vag="mark" className="ib-hjalte">
      <div className="pub-wrap ib-hjalte-g">
        <div>
          <Smula
            steg={[
              { namn: 'Hem', href: '/' },
              { namn: 'Artiklar', href: '/artiklar' },
              { namn: titel },
            ]}
          />
          <p className="pub-kick">{kategori}</p>
          <h1 className="ib-h1">{titel}</h1>
          {ingress ? <p className="pub-ingress">{ingress}</p> : null}
          {primar || lasGuiden ? (
            // data-cta-position: hjältens knapp mäts som position hero och
            // skiljs från provkortet, som pekar på samma mål (analysen 2026-11-08).
            <div className="pub-handling" data-cta-position="hero" data-cta-variant="hjalte">

              {primar ? (
                <Link className="pub-knapp" href={primar.href} data-primar="" data-cta-klick={primar.href}>
                  {primar.text}
                </Link>
              ) : null}
              {lasGuiden ? (
                <a className="pub-lank" href={`#${lasGuiden}`}>
                  Läs guiden
                </a>
              ) : null}
            </div>
          ) : null}
          <div className="ib-forf">
            <RedaktionsMarke className="ib-marke" />
            <div>
              <Link className="ib-forf-namn" href={REDAKTIONEN.href}>
                {REDAKTIONEN.namn}
              </Link>
              <ul className="ib-meta">
                <li>
                  <time dateTime={datum}>{datumText}</time>
                </li>
                <li>{lasminuter} min läsning</li>
                <li className="ib-gransk">
                  <i>
                    <Bock />
                  </i>
                  Granskad <time dateTime={granskad}>{granskadText}</time>
                </li>
              </ul>
            </div>
          </div>
        </div>
        {bild ? (
          <figure className="ib-bild-ram">
            <div className="ib-bild">
              <Image
                src={bild.src}
                alt={bild.alt}
                width={1536}
                height={1024}
                priority
                sizes="(min-width: 1120px) 470px, (min-width: 960px) 40vw, (min-width: 560px) 520px, 100vw"
              />
            </div>
          </figure>
        ) : null}
      </div>
    </Rum>
  )
}
