/**
 * /cv-exempel i gallerisystemet (skissen docs/design/skiss-gallerisystem-2026-12-14.html,
 * del D, och SEO-avstämningen 2026-12-14, spår A punkt 5). Serverkomponent.
 *
 *  - Sökfältet i hjälten filtrerar bara listan i serverns HTML; formuläret
 *    pekar på #yrken, så inga ?q=-adresser uppstår.
 *  - Branscherna som H2 med antal ur datan: de tre mest sökta med yrkeskort,
 *    de övriga som rader. Alla yrken står som länkar med ankartexten
 *    "CV för {yrke}" i serverns HTML, varje bild har alt.
 *  - Rådet per bransch ur artikeln cv-exempel-yrken (301 hit) står under
 *    branschens rubrik och i sin helhet på kategorisidan.
 *  - "Ett helt CV att läsa, med kommentarer" och guiden om att använda ett
 *    exempel, också ur cv-exempel-yrken.
 *  - Frågorna om mallar och avsnittet "Så använder du ett CV-exempel som mall"
 *    har flyttat till /cv-mallar.
 */
import Link from 'next/link'
import { Sida, Faq, O, Knapp, TextLank } from '@/components/publikt/v3'
import {
  BranschChips,
  BranschGrupp,
  BranschRader,
  GalleriHjalte,
  SmaIkon,
  YrkesSok,
  anvandHref,
  branscher,
  galleriYrken,
  sokPoster,
} from '@/components/galleri'
import type { FaqItem } from '@/app/(public)/exempel/components/galleri-faq'
import { CV_BRANSCHRAD } from './cv-branschrad'
import '@/components/galleri/hubb.css'

/** Branscherna med kort (skissen: tre öppna, mest sökta först). */
const OPPNA = 3

/** Rekryterarens kommentarer till exemplet (skissen del E, NOTER.cv). */
const KOMMENTARER = [
  ['Yrke, år och inriktning i första meningen', 'Rekryteraren ser på tre sekunder vem hon är och var hon har jobbat.'],
  ['Resultat i siffror', '15 procent färre akuta inläggningar säger mer än "uppmärksam".'],
  ['Ansvar utöver det egna passet', 'Mentorskapet visar att hon kan lära upp andra, något enhetschefer letar efter.'],
  [
    'Delegeringar med namn och årtal',
    'Insulin, PEG och subkutana injektioner står uttryckligen, så att de hittas vid sökning i rekryteringssystemet.',
  ],
] as const

function Nr({ n }: { n: number }) {
  return (
    <span className="cve-nr" aria-label={`Kommentar ${n}`}>
      {n}
    </span>
  )
}

function rad(kategori: string) {
  const r = CV_BRANSCHRAD.filter((x) => x.kategori === kategori)
  return r.length ? r.map((x) => x.svar).join(' ') : undefined
}

export default function CvExempelNav({ faqItems }: { faqItems: FaqItem[] }) {
  const alla = branscher('cv')
  const antal = galleriYrken('cv').length
  const ingresser = Object.fromEntries(alla.map((b) => [b.kategori.slug, rad(b.kategori.slug)]))

  return (
    <Sida farg="cv">
      <GalleriHjalte
        id="hjalte"
        brodsmulor={[
          { namn: 'Hem', href: '/' },
          { namn: 'CV-exempel', href: '/cv-exempel' },
        ]}
        h1={`CV-exempel för ${antal} yrken`}
        under={
          <>
            Färdiga CV med rekryterarens kommentarer. <b>Varje yrke har också ett personligt brev</b>, skrivet av samma person.
          </>
        }
      >
        <YrkesSok poster={sokPoster('cv')} listaId="yrken" tomId="yrken-tom" etikett="Vilket yrke söker du?" mork />
      </GalleriHjalte>

      <div className="gk-bredd" style={{ paddingTop: 18 }}>
        <BranschChips typ="cv" branscher={alla} />
      </div>

      <div className="gk-bredd" id="yrken" style={{ paddingBottom: 10, scrollMarginTop: 80 }}>
        {alla.slice(0, OPPNA).map((b, i) => (
          <BranschGrupp key={b.kategori.slug} typ="cv" bransch={b} prioritet={i === 0} ingress={ingresser[b.kategori.slug]} />
        ))}
        <BranschRader typ="cv" branscher={alla.slice(OPPNA)} ingresser={ingresser} />
      </div>
      <div className="gk-bredd">
        <p id="yrken-tom" className="gk-sok-tom" hidden>
          Inga yrken matchar sökningen. Prova ett närliggande yrke eller välj en bransch ovan.
        </p>
      </div>

      {/* Ett helt CV att läsa (skissen del D, planens 4B punkt 4). */}
      <section className="gk-sekt" id="helt-cv">
        <div className="gk-bredd">
          <p className="gk-ey">Så ser ett bra CV ut</p>
          <h2 className="gk-h2">Ett helt CV att läsa, med kommentarer</h2>
          <p className="gk-varde">
            Lisa Andersson är undersköterska med fem års erfarenhet från äldreboende och hemtjänst. Siffrorna pekar på det en rekryterare i vården
            läser först.
          </p>
          <div className="cve-helt">
            <article className="cve-ark" aria-label="CV-exempel för undersköterska, Lisa Andersson">
              <header>
                <p className="cve-ark-namn">Lisa Andersson</p>
                <p className="cve-ark-titel">Undersköterska med specialisering i geriatrisk vård</p>
                <p className="cve-ark-kontakt">Stockholm · 070-123 45 67 · lisa.andersson@email.se</p>
              </header>
              <h3>Profil</h3>
              <p>
                <Nr n={1} />
                <mark>Erfaren undersköterska med 5+ års erfarenhet av personcentrerad vård inom geriatrik och hemtjänst.</mark> Gedigen kompetens i
                ADL-stöd, demensvård och medicinsk delegering (insulin, PEG, subkutana injektioner). Stresstålig lagspelare som skapar trygghet för
                patienter genom empati, kommunikation och evidensbaserad omvårdnad.
              </p>
              <h3>Erfarenhet</h3>
              <p>
                <b>Undersköterska</b>, Stockholms Äldreboende, 2019 till i dag
              </p>
              <ul>
                <li>Ansvarig för personcentrerad omvårdnad av 25-30 patienter dagligen inom geriatrisk avdelning</li>
                <li>
                  <Nr n={2} />
                  <mark>Uppmärksammade tidiga sjukdomstecken (UVI, dehydrering) vilket minskade akuta inläggningar med 15% på avdelningen</mark>
                </li>
                <li>
                  <Nr n={3} />
                  <mark>Mentor för 6 nya undersköterskor under introduktionsperiod</mark>
                </li>
              </ul>
              <p>
                <b>Undersköterska, Hemtjänst</b>, Stockholms stad, Hemtjänsten Södermalm, 2017 till 2019
              </p>
              <ul>
                <li>Självständigt hembesök hos 12-15 brukare dagligen med ADL-stöd, matlagning och medicinhantering</li>
                <li>Implementerade fallpreventionsåtgärder som reducerade antalet fall med 20% i mitt distrikt</li>
              </ul>
              <h3>Utbildning</h3>
              <p>
                <b>Vård- och omsorgsprogrammet, Undersköterska</b>, Norra Real Gymnasium, 2014 till 2017
              </p>
              <h3>Kompetenser</h3>
              <p>ADL-stöd, demensvård och BPSD, palliativ omvårdnad, såromläggning och PVK, Cosmic och Procapita</p>
              <h3>Certifieringar</h3>
              <p>
                <Nr n={4} />
                <mark>Medicinsk delegering: insulin, PEG, subkutana injektioner (2023)</mark>. Akta Ryggen (2022). HLR, förnyad 2024.
              </p>
              <h3>Språk</h3>
              <p>Svenska, modersmål. Engelska, flytande i tal och skrift.</p>
            </article>
            <ol className="cve-kommentarer">
              {KOMMENTARER.map(([rubrik, text], i) => (
                <li key={rubrik}>
                  <span className="cve-nr" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <b>{rubrik}</b>
                    <p>{text}</p>
                  </div>
                </li>
              ))}
              <li className="cve-kommentar-fot">
                <Link className="gk-tlank" href="/cv-exempel/underskoterska">
                  Hela exemplet: CV för undersköterska
                  <SmaIkon namn="pil" bredd={2.6} />
                </Link>
                <a className="gk-knapp gk-knapp-liten" href={anvandHref('cv', 'underskoterska')} rel="nofollow">
                  Använd exemplet
                </a>
              </li>
            </ol>
          </div>
        </div>
      </section>

      {/* Guiden ur cv-exempel-yrken: varför CV:t anpassas efter yrket och hur exemplet blir ditt. */}
      <section className="gk-sekt gk-sekt-papper" id="anvanda-exemplet">
        <div className="gk-bredd">
          <p className="gk-ey">Guide till exemplen</p>
          <h2 className="gk-h2">Så gör du exemplet till ditt eget CV</h2>
          <div className="gk-text">
            <p>
              Ett CV som skickas till alla tjänster imponerar sällan. Arbetsgivaren vill se att du förstår kraven i deras bransch och att din
              erfarenhet matchar just dem. Att läsa ett CV-exempel för ditt eget yrke är därför ett av de snabbaste sätten att förstå vad som ska stå
              i ditt CV, och hur det ska formuleras.
            </p>
            <h3>Varför ska CV:t anpassas efter yrket?</h3>
            <p>
              Både människan och systemet som läser CV:t letar efter yrkets signaler. En rekryterare lägger i snitt 7,4 sekunder på den första
              genomläsningen, enligt Ladders ögonrörelsestudie (2018). På den tiden hinner ingen läsa varje rad. Rekryteraren skummar efter rätt
              titlar, rätt system och rätt nyckelord, och saknas de hamnar CV:t i fel hög.
            </p>
            <p>
              Innan en människa ser ditt CV kan det dessutom ha hamnat i ett rekryteringssystem, och en del sådana system sorterar eller söker på
              nyckelord. Ett CV med yrkets termer blir lättare att hitta. Ett CV som beskriver dig brett och allmänt tappar i båda leden.
            </p>
            <h3>Fem principer som gäller alla yrken</h3>
            <ul>
              <li>
                <b>Läs jobbannonsen först.</b> Vilka kompetenser, ansvarsområden och nyckelord nämns? Använd samma ord i ditt CV.
              </li>
              <li>
                <b>Skriv på yrkets språk.</b> Skriv ut de system, metoder och förkortningar som är vanliga i ditt yrke. Det visar att du kan språket och
                hjälper systemet att hitta rätt.
              </li>
              <li>
                <b>Visa resultat, inte arbetsuppgifter.</b> Lyft det du har åstadkommit och sätt siffror på det när du kan: antal, hur ofta eller hur
                mycket något förändrades.
              </li>
              <li>
                <b>Prioritera rätt kompetenser.</b> Lista de hårda i ett eget avsnitt och väv in de mjuka i beskrivningen av det du har gjort.
              </li>
              <li>
                <b>Skriv profiltexten för tjänsten.</b> De första raderna ska direkt visa att du passar för just den roll du söker.
              </li>
            </ul>
            <h3>Från exempel till eget CV i fem steg</h3>
            <ol>
              <li>
                <b>Välj rätt exempel.</b> Hitta ditt yrke eller en närliggande roll i listan ovan. Det ger dig rätt struktur och nivå.
              </li>
              <li>
                <b>Plocka ut nyckelorden ur annonsen.</b> Stryk under kompetenser, system och ansvar som efterfrågas. Det är de orden ditt CV ska
                matcha.
              </li>
              <li>
                <b>Skriv om profiltexten.</b> Anpassa exemplets profil till din titel, dina år och dina nyckelord. Håll den till tre till fem rader.
              </li>
              <li>
                <b>Beskriv det du har gjort med resultat.</b> Byt ut exemplets uppgifter mot dina egna och formulera dem med aktiva verb.
              </li>
              <li>
                <b>Granska matchningen.</b> Jämför mot annonsen en sista gång, lägg till nyckelord som saknas och korrekturläs noga.
              </li>
            </ol>
            <p>
              Har du ett utkast kan <Link href="/verktyg/cv-analys">CV-analysen</Link> granska det. Du får en läsbarhetspoäng och ser var siffror och
              andra uppgifter saknas. Formen väljer du bland våra <Link href="/cv-mallar">CV-mallar</Link>, och hela grunden finns i guiden om{' '}
              <Link href="/artiklar/hur-skriver-man-cv">hur man skriver ett CV</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="gk-sekt" id="fragor">
        <div className="gk-bredd">
          <Faq
            etikett="Vanliga frågor om CV-exempel"
            rubrik="Det du undrar om CV-exemplen"
            ingress={
              <>
                Hittar du inte svaret? <a href="mailto:support@jobbcoach.ai">Hör av dig</a>.
              </>
            }
            fragor={faqItems}
          />
        </div>
      </section>

      <section className="gk-sekt" style={{ paddingTop: 0 }}>
        <div className="gk-bredd">
          <O
            farg="brev"
            rubrikNiva="h2"
            rubrik="Behöver du även ett personligt brev?"
            varde={`En hel ansökan behöver båda. Vi har ${galleriYrken('brev').length} exempel på personligt brev för samma yrken och samma personer.`}
            knappar={
              <>
                <Knapp href="/personligt-brev-exempel" variant="vit">
                  Se exemplen på personligt brev
                </Knapp>
                <TextLank href="/cv-mallar">CV-mallarna</TextLank>
              </>
            }
          />
        </div>
      </section>
    </Sida>
  )
}
