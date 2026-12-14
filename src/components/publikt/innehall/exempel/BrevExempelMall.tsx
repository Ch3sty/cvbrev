/**
 * Brevexemplet per yrke, /personligt-brev-exempel/[yrke], i SEO-svepet
 * december 2026 (skissen docs/design/skiss-gallerisystem-2026-12-14.html,
 * vy E, och docs/seo-avstamning-2026-12-14.md, 3.3).
 *
 * Ordningen: hjälten med H1 enligt formeln, hjältens mening, knappen "Använd
 * exemplet i {mall}" och förtroenderaden; brevet i A4-ramen med mallremsan och
 * rekryterarens kommentarer; varför det fungerar; skrivtipsen; skrivguiden;
 * Jobbkartan; frågorna; hela ansökan med brevets bild; sex grannyrken.
 * Yrkesfakta om kompetenser och arbetsgivare står på CV-sidan, inte här.
 *
 * Serverkomponent. Klientkod bara i remsan och knappen (YrkesScen), mätningen
 * och den fasta knappraden. Schemat byggs i page.tsx ur samma sidData.
 */

import Link from 'next/link'
import StickyMobileCTA from '@/components/shared/StickyMobileCTA'
import ExempelKlient from '@/components/exempel-shared/ExempelKlient'
import YrkesKarta from '@/components/jobbkartan/YrkesKarta'
import { getAllPostsMeta } from '@/lib/blog'
import { Sida, Hjalte, Sektion, SektionHuvud, Nr, Faq, TextLank } from '@/components/publikt/v3'
import YrkesScen, { AnvandKnapp, anvandHref } from '@/components/publikt/yrkessida/YrkesScen'
import { Fortroenderad, Synonymer, Grannyrken, ParRad, Vaxel } from '@/components/publikt/yrkessida/Delar'
import { FORVAL, URVAL, scenMallar } from '@/components/publikt/yrkessida/scen-data'
import { BILD_BREDD, BILD_HOJD, anvandBas, genitiv, type SidData } from '@/components/publikt/yrkessida/sida'
import Rik, { inline } from './Rik'
import { tolka } from './TipsKort'
import { brevFalt } from './Papper'
import { ankarNummer, brevStycken, numrera, punkter, type Ankare } from './exempel-data'
import '@/components/publikt/publikt.css'
import './brev-exempel.css'

function antalOrd(text: string): number {
  return text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length
}

/**
 * Exempelmeningen i ett tips i egen ruta (SEO: bara om alla ord står kvar).
 * Regeln: ett stycke som slutar med ett kolon följt av en mening inom
 * citattecken. Passar regeln inte står stycket som det är.
 */
function delaCitat(text: string): { fore: string; citat: string } | null {
  const m = text.match(/^([\s\S]*?:)\s*("[^"]{12,}"[.!]?)\s*$/)
  return m ? { fore: m[1], citat: m[2] } : null
}

function TipsText({ text }: { text: string }) {
  let citatAnvant = false
  return (
    <>
      {tolka(text).map((d, j) => {
        if (d.typ === 'rub') return <p key={j} className="bx-fe-rub">{d.text}</p>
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
        const delad = !citatAnvant && d.typ === 'p' ? delaCitat(d.text) : null
        if (delad) {
          citatAnvant = true
          return (
            <div key={j}>
              <p>{inline(delad.fore)}</p>
              <p className="bx-citat">{inline(delad.citat)}</p>
            </div>
          )
        }
        return (
          <p key={j} className={d.typ === 'efterNot' ? 'bx-efter-not' : undefined}>
            {inline(d.text)}
          </p>
        )
      })}
    </>
  )
}

/** Papperet: brevet ord för ord, satt som mallen Linne, med notens siffra vid sitt stycke. */
function BrevArk({ brev, nummer }: { brev: ReturnType<typeof brevFalt>; nummer: Map<Ankare, number[]> }) {
  const { halsning, stycken, avslut } = brevStycken(brev.brevText)
  return (
    <div className="bx-a4">
      <p className="bx-a4-namn">{brev.namn}</p>
      <p className="bx-a4-kontakt">
        {[brev.adress, brev.telefon, brev.epost].filter(Boolean).map((v, i) => (
          <span key={v}>
            {i ? ' · ' : ''}
            {v}
          </span>
        ))}
      </p>
      {brev.datum ? <p className="bx-a4-datum">{brev.datum}</p> : null}
      <p className="bx-a4-mottagare">
        <b>{brev.arbetsgivare}</b>
      </p>
      {brev.roll ? <p className="bx-a4-roll">{brev.roll}</p> : null}
      {halsning ? <p className="bx-a4-stycke">{halsning}</p> : null}
      {stycken.map((s, i) => {
        const nr = nummer.get(`stycke-${i + 1}` as Ankare)
        return (
          <p key={i} className={`bx-a4-stycke ${nr?.length ? 'bx-med-nr' : ''}`.trim()}>
            {nr?.length ? (
              <span className="bx-a4-nr">
                {nr.map((n) => (
                  <span key={n} aria-label={`Not ${n}`}>
                    {n}
                  </span>
                ))}
              </span>
            ) : null}
            {s}
          </p>
        )
      })}
      {avslut ? <p className="bx-a4-stycke bx-a4-avslut">{avslut}</p> : null}
    </div>
  )
}

export default function BrevExempelMall({
  sida,
  /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
  data,
  cvPerson,
}: {
  sida: SidData
  /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
  data: any
  /** Namnet i CV:t för samma yrke, när det är samma person. */
  cvPerson?: string
}) {
  const { slug, y } = sida
  const varfor = numrera(punkter(data.varforDetFungerar))
  const nummer = ankarNummer(varfor.punkter)
  const harNummer = varfor.punkter.some((p) => p.nr)
  const tips = punkter(data.tips)

  const mallar = scenMallar('brev')
  const bas = anvandBas('brev', slug, sida.yrke)
  const forvalHref = anvandHref(bas, FORVAL)
  const brev = brevFalt(data.exempelBrev)
  const ord = Math.round(antalOrd(brevStycken(brev.brevText).stycken.join(' ')) / 10) * 10
  const samma = !!cvPerson && cvPerson === brev.namn

  // Relaterade artiklar: bara de som finns, som länkar.
  const finns = new Set(getAllPostsMeta().map((p) => p.slug))
  const artiklar = ((data.relateradeArtiklar ?? []) as { titel: string; slug: string }[]).filter(
    (a, i, alla) => finns.has(a.slug) && alla.findIndex((b) => b.slug === a.slug) === i,
  )

  return (
    <Sida farg="brev" className="bx">
      {/* 1. Hjälten */}
      <Hjalte
        id="hjalte"
        brodsmulor={sida.brodsmulor}
        brodsmulorSchema={false}
        etikett={sida.kategori?.namn ?? 'Personligt brev exempel'}
        h1={sida.rubriker.h1}
        h1Mindre
        varde={sida.hjalte}
        knappar={
          <>
            <AnvandKnapp anvandBas={bas} forval={FORVAL} mallar={mallar} />
            <TextLank href="#mallar">Se mallarna</TextLank>
          </>
        }
        bild={<Vaxel typ="brev" slug={slug} person={samma ? brev.namn : undefined} />}
      >
        <Synonymer typ="brev" slug={slug} />
        <Fortroenderad datum={sida.andrad} />
      </Hjalte>

      {/* 2. Brevet i A4-ramen, mallarna och rekryterarens kommentarer */}
      <Sektion id="exemplet" botten="golv">
        <YrkesScen
          typ="brev"
          slug={slug}
          rubrik={`Personligt brev mall för ${y}`}
          ingress={`Alla ${mallar.length} mallar passar. Klicka på en mall så byts brevet på plats.`}
          mallar={mallar}
          urval={[...URVAL]}
          forval={FORVAL}
          exempel={data.exempelBrev}
          anvandBas={bas}
          fot={
            <>
              <span>Exempelbrev</span>
              <span>A4</span>
              <span>Cirka {ord} ord</span>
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
          <div className="bx-papper">
            <BrevArk brev={brev} nummer={nummer} />
          </div>
        </YrkesScen>
        <ParRad typ="brev" slug={slug} />
      </Sektion>

      {/* 3. Varför det fungerar */}
      {varfor.punkter.length ? (
        <Sektion botten="ton">
          <SektionHuvud
            etikett="Varför det fungerar"
            rubrik={`Det här gör brevet för ${y} starkt`}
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

      {/* 4. Skrivtipsen */}
      {tips.length ? (
        <Sektion botten="golv">
          <SektionHuvud etikett="Skrivtips" rubrik={`Tips för ett personligt brev som ${y}`} varde="Råden bygger på det rekryterare letar efter i din bransch." />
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

      {/* 5. Skrivguiden */}
      {data.seoIntro ? (
        <Sektion botten="papper">
          <div className="bx-guide">
            <div className="bx-guide-text">
              <p className="p3-ey">Skrivguide</p>
              <h2 className="p3-h2">{`Så skriver du ett personligt brev som ${y}`}</h2>
              {String(data.seoIntro)
                .split('\n\n')
                .map((s: string, i: number) => (
                  <p key={i} className={i === 0 ? 'p3-varde' : 'p3-text'}>
                    {s.trim()}
                  </p>
                ))}
            </div>
            <div className="bx-delar" aria-hidden="true">
              <p className="p3-ey">Brevets tre delar</p>
              <ol>
                <li>
                  <Nr typ="vagg">1</Nr>
                  <span>
                    <b>Öppningen</b>Tjänsten du söker och varför just den.
                  </span>
                </li>
                <li>
                  <Nr typ="vagg">2</Nr>
                  <span>
                    <b>Mitten</b>Ett krav per stycke, med ett exempel och en siffra.
                  </span>
                </li>
                <li>
                  <Nr typ="vagg">3</Nr>
                  <span>
                    <b>Avslutet</b>Vad du vill ska hända härnäst.
                  </span>
                </li>
              </ol>
            </div>
          </div>
        </Sektion>
      ) : null}

      {/* 6. Jobbkartan */}
      <YrkesKarta slug={slug} page={`/personligt-brev-exempel/${slug}`} />

      {/* 7. Frågorna om yrket */}
      {sida.faq.length ? (
        <Sektion botten="golv" className="bx-faq">
          <Faq etikett="Vanliga frågor" rubrik={`Vanliga frågor om personligt brev för ${y}`} fragor={sida.faq} />
        </Sektion>
      ) : null}

      {/* 8. Hela ansökan, med brevets bild */}
      <Sektion botten="papper">
        <div className="bx-guide">
          <div className="bx-guide-text">
            <p className="p3-ey">Hela ansökan</p>
            <h2 className="p3-h2">{`CV och personligt brev för samma ${y}`}</h2>
            <p className="p3-varde">
              {samma
                ? `${genitiv(brev.namn)} personliga brev och CV, i samma design. Läs dem tillsammans så ser du hur de delar upp jobbet.`
                : 'Brevet och CV:t i samma design. Läs dem tillsammans så ser du hur de delar upp jobbet.'}
            </p>
            <p>
              <Link className="p3-lank" href={`/cv-exempel/${slug}`}>
                {`CV för ${y}`}
              </Link>
            </p>
          </div>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="ys-bild" src={sida.bild} alt={sida.alt} width={BILD_BREDD} height={BILD_HOJD} loading="lazy" decoding="async" />
          </figure>
        </div>
      </Sektion>

      {/* 9. Sex yrken i samma bransch */}
      <Grannyrken typ="brev" slug={slug} />

      {/* 10. Relaterade artiklar och verktyg */}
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

      <ExempelKlient kind="letter" slug={slug} />
      <StickyMobileCTA cluster="letter" slug={slug} label="Använd exemplet" href={forvalHref} />
    </Sida>
  )
}
