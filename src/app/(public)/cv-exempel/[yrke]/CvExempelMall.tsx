/**
 * CV-exemplet per yrke, /cv-exempel/[yrke], i SEO-svepet december 2026
 * (skissen docs/design/skiss-gallerisystem-2026-12-14.html, vy E, och
 * docs/seo-avstamning-2026-12-14.md, 3.3 och 5.3).
 *
 * Ordningen: hjälten med H1 enligt formeln, hjältens mening, knappen "Använd
 * exemplet i {mall}" och förtroenderaden; exemplet i A4-ramen med mallremsan
 * och rekryterarens kommentarer; varför det fungerar; det som flyttade in från
 * /cv-mallar/{yrke}; skrivtipsen; skrivguiden; Jobbkartan; frågorna; hela
 * ansökan med exemplets bild; sex grannyrken.
 *
 * Serverkomponent. Klientkod bara i remsan och knappen (YrkesScen), mätningen
 * och den fasta knappraden. Schemat byggs i page.tsx ur samma sidData.
 */

import Link from 'next/link'
import StickyMobileCTA from '@/components/shared/StickyMobileCTA'
import ExempelKlient from '@/components/exempel-shared/ExempelKlient'
import YrkesKarta from '@/components/jobbkartan/YrkesKarta'
import { yrkesInnehall } from '@/app/(public)/cv-mallar/yrkesmall-content-nya'
import { getAllPostsMeta } from '@/lib/blog'
import { Sida, Hjalte, Sektion, SektionHuvud, Nr, Faq, TextLank } from '@/components/publikt/v3'
import Rik, { inline } from '@/components/publikt/innehall/exempel/Rik'
import { tolka } from '@/components/publikt/innehall/exempel/TipsKort'
import { CvPapper } from '@/components/publikt/innehall/exempel/Papper'
import { ankarNummer, numrera, punkter } from '@/components/publikt/innehall/exempel/exempel-data'
import YrkesScen, { AnvandKnapp, anvandHref } from '@/components/publikt/yrkessida/YrkesScen'
import { Fortroenderad, Synonymer, Grannyrken, ParRad, Vaxel, YrkesInnehall } from '@/components/publikt/yrkessida/Delar'
import { FORVAL, URVAL, scenMallar } from '@/components/publikt/yrkessida/scen-data'
import { BILD_BREDD, BILD_HOJD, anvandBas, genitiv, type SidData } from '@/components/publikt/yrkessida/sida'
import '@/components/publikt/publikt.css'
import '@/components/publikt/innehall/exempel/exempel.css'
import '@/components/publikt/innehall/exempel/brev-exempel.css'
import '../components/exempel-v3.css'

/** Tipsets text: stycken, rubriker och rutorna Före och Efter, samma tolkning som förut. */
function TipsText({ text }: { text: string }) {
  return (
    <>
      {tolka(text).map((d, j) => {
        if (d.typ === 'rub')
          return (
            <p key={j} className="bx-fe-rub">
              {d.text}
            </p>
          )
        if (d.typ === 'fe')
          return (
            <div key={j} className="bx-fe">
              {d.fore ? (
                <p className="bx-fore">
                  <small>Före</small>
                  {inline(d.fore)}
                </p>
              ) : null}
              {d.efter ? (
                <p className="bx-efter">
                  <small>Efter</small>
                  {inline(d.efter)}
                </p>
              ) : null}
            </div>
          )
        return (
          <p key={j} className={d.typ === 'efterNot' ? 'bx-efter-not' : undefined}>
            {inline(d.text)}
          </p>
        )
      })}
    </>
  )
}

export default function CvExempelMall({
  sida,
  /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
  data,
  brevPerson,
}: {
  sida: SidData
  /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
  data: any
  /** Namnet i brevet för samma yrke, när det är samma person. */
  brevPerson?: string
}) {
  const { slug, y } = sida
  const varfor = numrera(punkter(data.varforDetFungerar))
  const nummer = ankarNummer(varfor.punkter)
  const harNummer = varfor.punkter.some((p) => p.nr)
  const tips = punkter(data.tips)
  const innehall = yrkesInnehall(slug)

  const mallar = scenMallar('cv')
  const bas = anvandBas('cv', slug, sida.yrke)
  const forvalHref = anvandHref(bas, FORVAL)
  const person: string = data.exempelCV?.namn ?? ''

  // Relaterade artiklar: bara de som finns, som länkar.
  const finns = new Set(getAllPostsMeta().map((p) => p.slug))
  const artiklar = ((data.relateradeArtiklar ?? []) as { titel: string; slug: string }[]).filter(
    (a, i, alla) => finns.has(a.slug) && alla.findIndex((b) => b.slug === a.slug) === i,
  )

  return (
    <Sida farg="cv" className="bx">
      {/* 1. Hjälten */}
      <Hjalte
        id="hjalte"
        brodsmulor={sida.brodsmulor}
        brodsmulorSchema={false}
        etikett={sida.kategori?.namn ?? 'CV-exempel'}
        h1={sida.rubriker.h1}
        h1Mindre
        varde={sida.hjalte}
        knappar={
          <>
            <AnvandKnapp anvandBas={bas} forval={FORVAL} mallar={mallar} />
            <TextLank href="#mallar">Se mallarna</TextLank>
          </>
        }
        bild={<Vaxel typ="cv" slug={slug} person={brevPerson && brevPerson === person ? person : undefined} />}
      >
        <Synonymer typ="cv" slug={slug} />
        <Fortroenderad datum={sida.andrad} />
      </Hjalte>

      {/* 2. Exemplet i A4-ramen, mallarna och rekryterarens kommentarer */}
      <Sektion id="exemplet" botten="golv">
        <YrkesScen
          typ="cv"
          slug={slug}
          rubrik={`CV-mall för ${y}`}
          ingress={`Alla ${mallar.length} mallar passar ${y}. Klicka på en mall så byts CV:t på plats.`}
          mallar={mallar}
          urval={[...URVAL]}
          forval={FORVAL}
          exempel={data.exempelCV}
          anvandBas={bas}
          fot={
            <>
              <span>Exempel-CV</span>
              <span>A4</span>
              <span>Läsbart för rekryteringssystem</span>
            </>
          }
          noter={
            <aside className="bx-noter" aria-label="Rekryterarens kommentarer">
              <p className="p3-ey">Rekryterarens kommentarer</p>
              {varfor.noter.map((n, i) => (
                <div className="bx-not" key={i}>
                  {n.nr ? <Nr typ="vagg">{n.nr}</Nr> : null}
                  <div>
                    <b>{n.rubrik}</b>
                    {n.text ? <span>{n.text}</span> : null}
                  </div>
                </div>
              ))}
            </aside>
          }
        >
          <div className="ib-papper">
            <CvPapper cv={data.exempelCV} nummer={nummer} />
          </div>
        </YrkesScen>
        <ParRad typ="cv" slug={slug} />
      </Sektion>

      {/* 3. Varför det fungerar */}
      {varfor.punkter.length ? (
        <Sektion botten="ton">
          <SektionHuvud
            etikett="Varför det fungerar"
            rubrik={`Det här gör CV:t för ${y} starkt`}
            varde={`Konkreta detaljer i exemplet som rekryterare letar efter hos ${y}.`}
          />
          <ul className="bx-kort-rutnat">
            {varfor.punkter.map((p, i) => {
              const nr = p.nr ?? (harNummer ? undefined : i + 1)
              return (
                <li key={i} className="bx-kort">
                  {nr ? <Nr>{nr}</Nr> : null}
                  <div>
                    <h3 className="p3-h3">{p.titel}</h3>
                    <Rik text={p.text} />
                  </div>
                </li>
              )
            })}
          </ul>
        </Sektion>
      ) : null}

      {/* 4. Det som flyttade in från /cv-mallar/{yrke} */}
      {innehall ? <YrkesInnehall yrke={y} innehall={innehall} tipsRubriker={tips.map((t) => t.titel)} /> : null}

      {/* 5. Skrivtipsen med före och efter */}
      {tips.length ? (
        <Sektion botten="golv">
          <SektionHuvud etikett="Skrivtips" rubrik={`Tips för ett CV som ${y}`} varde="Råden bygger på det rekryterare letar efter i din bransch." />
          <ul className={`bx-kort-rutnat bx-tips ${tips.length % 2 ? 'bx-udda' : ''}`.trim()}>
            {tips.map((t, i) => (
              <li key={i} className="bx-kort bx-tips-kort">
                <div className="bx-tips-huvud">
                  <Nr>{i + 1}</Nr>
                  <h3 className="p3-h3">{t.titel}</h3>
                </div>
                <TipsText text={t.text} />
              </li>
            ))}
          </ul>
        </Sektion>
      ) : null}

      {/* 6. Skrivguiden */}
      {data.seoIntro ? (
        <Sektion botten="papper">
          <div className="bx-guide">
            <div className="bx-guide-text">
              <p className="p3-ey">Skrivguide</p>
              <h2 className="p3-h2">{`Så bygger du ett CV som ${y}`}</h2>
              {String(data.seoIntro)
                .split('\n\n')
                .map((s: string, i: number) => (
                  <p key={i} className={i === 0 ? 'p3-varde' : 'p3-text'}>
                    {s.trim()}
                  </p>
                ))}
            </div>
          </div>
        </Sektion>
      ) : null}

      {/* 7. Jobbkartan */}
      <YrkesKarta slug={slug} page={`/cv-exempel/${slug}`} />

      {/* 8. Frågorna om yrket */}
      {sida.faq.length ? (
        <Sektion botten="golv" className="bx-faq">
          <Faq etikett="Vanliga frågor" rubrik={`Vanliga frågor om CV för ${y}`} fragor={sida.faq} />
        </Sektion>
      ) : null}

      {/* 9. Hela ansökan, med exemplets bild */}
      <Sektion botten="papper">
        <div className="bx-guide">
          <div className="bx-guide-text">
            <p className="p3-ey">Hela ansökan</p>
            <h2 className="p3-h2">{`CV och personligt brev för samma ${y}`}</h2>
            <p className="p3-varde">
              {person && brevPerson === person
                ? `${genitiv(person)} CV och personliga brev, i samma design. Läs dem tillsammans så ser du hur de delar upp jobbet.`
                : 'CV:t och brevet i samma design. Läs dem tillsammans så ser du hur de delar upp jobbet.'}
            </p>
            <p>
              <Link className="p3-lank" href={`/personligt-brev-exempel/${slug}`}>
                {`Personligt brev för ${y}`}
              </Link>
            </p>
          </div>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="ys-bild" src={sida.bild} alt={sida.alt} width={BILD_BREDD} height={BILD_HOJD} loading="lazy" decoding="async" />
          </figure>
        </div>
      </Sektion>

      {/* 10. Sex yrken i samma bransch */}
      <Grannyrken typ="cv" slug={slug} />

      {/* 11. Relaterade artiklar och verktyg */}
      {artiklar.length || data.relateradeVerktyg?.length ? (
        <Sektion botten="golv">
          {artiklar.length ? (
            <div className="bx-mer">
              <p className="p3-ey">Läs mer</p>
              <h2 className="p3-h2">Mer om {y}</h2>
              <ul className="bx-lankkort">
                {artiklar.map((a) => (
                  <li key={a.slug}>
                    <Link href={`/artiklar/${a.slug}`}>
                      <h3>{a.titel}</h3>
                      <span className="p3-lank">Läs artikeln</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {data.relateradeVerktyg?.length ? (
            <div className="bx-mer">
              <p className="p3-ey">Verktyg</p>
              <h2 className="p3-h2">Verktyg som hjälper dig vidare</h2>
              <ul className="bx-lankkort">
                {(data.relateradeVerktyg as { namn: string; slug: string; beskrivning: string }[]).map((v) => (
                  <li key={v.slug}>
                    <Link href={v.slug}>
                      <h3>{v.namn}</h3>
                      <p>{v.beskrivning}</p>
                      <span className="p3-lank">Använd verktyget</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </Sektion>
      ) : null}

      <ExempelKlient kind="cv" slug={slug} />
      <StickyMobileCTA cluster="cv" slug={slug} label="Använd exemplet" href={forvalHref} />
    </Sida>
  )
}
