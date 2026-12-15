/**
 * /redaktionen: så arbetar redaktionen (docs/design/redaktionen-2026-12, planen
 * avsnitt 3 och skissen del D, godkända av ägaren 2026-12-15).
 *
 * Policytexten står ordagrant som i planen, med samma åtta h2 i samma ordning.
 * Det enda tillägget är raden om support@ för tekniska fel. Sidan ligger i det
 * publika skalet som /kontakt, utan säljknapp, och är målet för de gamla
 * författaradresserna (308 i next.config.ts).
 *
 * Datalagring, GDPR och villkor nämns inte här, med avsikt
 * (feedback_datalagring_och_juridik). Serverkomponent.
 */
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import PubliktSida from '@/components/publikt/PubliktSida'
import { Sida, Hjalte, Sektion, brodsmulorSchema } from '@/components/publikt/v3'
import GranskningsArk from '@/components/publikt/redaktionen/GranskningsArk'
import RedaktionsMarke from '@/components/publikt/innehall/RedaktionsMarke'
import Signatur from '@/components/publikt/innehall/Signatur'
import { ORGANISATION_ID, REDAKTIONEN, SAJT_URL } from '@/lib/seo/granskare'
import '@/components/publikt/redaktionen/redaktionen.css'
import './redaktionen.css'

const SIDA_URL = `${SAJT_URL}/redaktionen`
const TITEL = 'Så arbetar redaktionen på jobbcoach.ai'
const BESKRIVNING =
  'Vem som skriver artiklarna på jobbcoach.ai, vilka källor vi använder, hur vi granskar varje text och hur du når oss när något är fel.'

export const metadata: Metadata = {
  title: TITEL,
  description: BESKRIVNING,
  alternates: { canonical: SIDA_URL },
  robots: { index: true, follow: true },
  openGraph: {
    title: TITEL,
    description: BESKRIVNING,
    url: SIDA_URL,
    siteName: 'Jobbcoach.ai',
    type: 'website',
    locale: 'sv_SE',
  },
}

const SMULOR = [
  { name: 'Hem', href: '/' },
  { name: 'Om oss', href: '/om-oss' },
  { name: 'Redaktionen', href: '/redaktionen' },
] as const

const AVSNITT = [
  { id: 'vilka-vi-ar', rubrik: 'Vilka vi är' },
  { id: 'hur-vi-tar-fram-en-artikel', rubrik: 'Hur vi tar fram en artikel' },
  { id: 'kallorna-vi-anvander', rubrik: 'Källorna vi använder' },
  { id: 'sa-granskar-vi', rubrik: 'Så granskar vi' },
  { id: 'uppdateringar-och-rattelser', rubrik: 'Uppdateringar och rättelser' },
  { id: 'har-du-hittat-ett-fel', rubrik: 'Har du hittat ett fel?' },
  { id: 'vi-saljer-egna-tjanster', rubrik: 'Vi säljer egna tjänster' },
  { id: 'det-har-ar-inte-radgivning', rubrik: 'Det här är inte rådgivning' },
] as const

type AvsnittId = (typeof AVSNITT)[number]['id']

function Avsnitt({ id, children, className = '' }: { id: AvsnittId; children: ReactNode; className?: string }) {
  const rubrik = AVSNITT.find((a) => a.id === id)!.rubrik
  return (
    <section id={id} className={`rk-avsnitt ${className}`.trim()} aria-labelledby={`${id}-r`}>
      <h2 id={`${id}-r`}>{rubrik}</h2>
      {children}
    </section>
  )
}

/** Källkortens ikoner: lagen, forskningen, testerna och facket (skissens symboler). */
const KALLIKON: Record<'lag' | 'forsk' | 'test' | 'fack', ReactNode> = {
  lag: (
    <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-5 9 5" />
      <path d="M5 9v9M9.5 9v9M14.5 9v9M19 9v9M3 20h18" />
    </g>
  ),
  forsk: (
    <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 5.5A2.5 2.5 0 016.5 3H20v15H6.5A2.5 2.5 0 004 20.5z" />
      <path d="M4 20.5A2.5 2.5 0 016.5 18H20v3H6.5" />
    </g>
  ),
  test: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <path d="M14.5 17.5h6M17.5 14.5v6" strokeLinecap="round" />
    </g>
  ),
  fack: (
    <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="8" cy="8" r="3" />
      <circle cx="16.5" cy="9" r="2.5" />
      <path d="M2.5 19c.6-3.3 2.8-5 5.5-5s4.9 1.7 5.5 5M14 14.3c.8-.4 1.6-.6 2.5-.6 2.4 0 4.2 1.5 4.7 4.3" />
    </g>
  ),
}

const KALLOR: { ikon: keyof typeof KALLIKON; text: string }[] = [
  { ikon: 'lag', text: 'Myndigheter och lagtext, till exempel Arbetsförmedlingen, SCB, Skatteverket, Polisen, Integritetsskyddsmyndigheten och svensk lag.' },
  { ikon: 'forsk', text: 'Forskning, helst publicerade studier och översikter, och vi skriver vad studien faktiskt visade och inte mer.' },
  { ikon: 'test', text: 'Testleverantörernas egna uppgifter när vi skriver om rekryteringstester, alltså hur de själva beskriver sina prov.' },
  { ikon: 'fack', text: 'Fackförbund och branschorganisationer när det gäller löner, avtal och yrkeskrav.' },
]

const STEG = [
  { rubrik: 'Frågan', text: 'Det du undrar över när du söker jobb.' },
  { rubrik: 'Källorna', text: 'De som faktiskt vet svaret.' },
  { rubrik: 'Texten', text: 'Skriven utifrån källorna, med det oklara utskrivet.' },
  { rubrik: 'Granskningen', text: 'Mening för mening innan publicering.' },
] as const

export default function RedaktionenPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'Så arbetar redaktionen',
    url: SIDA_URL,
    description: BESKRIVNING,
    inLanguage: 'sv-SE',
    about: { '@id': ORGANISATION_ID },
    breadcrumb: (() => {
      const { '@context': _c, ...b } = brodsmulorSchema(SMULOR)
      return b
    })(),
  }

  return (
    <Sida>
      <PubliktSida>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <main>
          <Hjalte
            id="hjalte"
            brodsmulor={SMULOR}
            brodsmulorSchema={false}
            etikett={REDAKTIONEN.namn}
            h1="Så arbetar redaktionen"
            varde="Artiklarna på jobbcoach.ai skrivs av en liten redaktion. Här berättar vi hur en text kommer till, vilka källor vi litar på och vad du kan göra om du hittar något som inte stämmer."
            bild={<GranskningsArk kalla="Arbetsförmedlingen" lang />}
          />

          <Sektion className="rk-sekt">
            <div className="rk-pol">
              <nav className="rk-toc" aria-label="På sidan">
                <div>
                  <p>På sidan</p>
                  <ul>
                    {AVSNITT.map((a) => (
                      <li key={a.id}>
                        <a href={`#${a.id}`}>{a.rubrik}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              </nav>

              <div className="rk-text">
                <Avsnitt id="vilka-vi-ar">
                  <p>
                    Redaktionen är liten. Vi är inte rekryterare, psykologer eller jurister, och vi låtsas inte vara det. Det vi kan
                    erbjuda är noggrannhet: vi läser källorna själva, vi kontrollerar varje uppgift och vi skriver för dig som söker
                    jobb, inte för att låta klokare än vi är.
                  </p>
                  <p>
                    Därför står det &rdquo;Redaktionen på jobbcoach.ai&rdquo; över artiklarna och inget namn. Om en person med egen
                    sakkunskap granskar en text i framtiden kommer det att stå med namn, med vad personen kan och med vad den har
                    granskat.
                  </p>
                  <div className="rk-by" aria-hidden="true">
                    <RedaktionsMarke />
                    <div>
                      <b>{REDAKTIONEN.namn}</b>
                      <span>Så står det över varje artikel</span>
                    </div>
                  </div>
                </Avsnitt>

                <Avsnitt id="hur-vi-tar-fram-en-artikel">
                  <p>
                    Vi börjar med frågan du ställer när du söker jobb: hur långt ett personligt brev ska vara, hur ett logiktest är
                    uppbyggt, vad som gäller vid en bakgrundskontroll. Sedan letar vi upp de källor som faktiskt vet svaret och
                    skriver utifrån dem. Där källorna är oeniga eller underlaget är tunt säger vi det, i stället för att välja det
                    svar som låter bäst.
                  </p>
                  <ol className="rk-steg">
                    {STEG.map((s, i) => (
                      <li key={s.rubrik}>
                        <span className="rk-nr" aria-hidden="true">
                          {i + 1}
                        </span>
                        <b>{s.rubrik}</b>
                        <span>{s.text}</span>
                      </li>
                    ))}
                  </ol>
                </Avsnitt>

                <Avsnitt id="kallorna-vi-anvander">
                  <ul className="rk-kallor">
                    {KALLOR.map((k) => (
                      <li key={k.ikon}>
                        <i aria-hidden="true">
                          <svg viewBox="0 0 24 24" width="22" height="22" focusable="false">
                            {KALLIKON[k.ikon]}
                          </svg>
                        </i>
                        <span>{k.text}</span>
                      </li>
                    ))}
                  </ul>
                  <p>Källorna står i artikeln, oftast i en lista längst ned, så att du kan läsa vidare och kontrollera oss.</p>
                </Avsnitt>

                <Avsnitt id="sa-granskar-vi">
                  <p>
                    Varje artikel läses och gås igenom mening för mening av redaktionen innan den publiceras. Varje siffra, regel och
                    påstående ska gå att hitta i en källa. Det som inte går att belägga stryker vi.
                  </p>
                  <p>
                    När vi skriver om våra egna verktyg kontrollerar vi mot hur tjänsten faktiskt fungerar i dag, så att vi inte
                    lovar något den inte gör.
                  </p>
                  <p>
                    Exempel i artiklarna, som ett CV eller ett personligt brev, är påhittade för att visa hur något kan se ut.
                    Personerna i dem finns inte. Vi hittar aldrig på citat, kunder eller fallbeskrivningar och presenterar dem som
                    verkliga.
                  </p>
                </Avsnitt>

                <Avsnitt id="uppdateringar-och-rattelser">
                  <p>
                    Regler, löner och tester ändras, så vi går igenom artiklarna igen. Varje artikel visar när den publicerades, när
                    den senast ändrades och när den senast granskades.
                  </p>
                  <p>
                    Hittar vi eller du ett sakfel rättar vi det så snart vi kan. Om rättelsen ändrar vad artikeln säger skriver vi en
                    rad om det i artikeln, med datum och vad som ändrades. Stavfel och omformuleringar rättar vi utan att skriva ut
                    det.
                  </p>
                  <figure className="rk-exempel" data-p3-farg="brev">
                    <figcaption>Så ser kortet ut i slutet av en artikel som har rättats. Rättelsen här är ett påhittat exempel.</figcaption>
                    <Signatur
                      publicerad="2025-11-30"
                      publiceradText="30 november 2025"
                      uppdaterad="2026-12-02"
                      uppdateradText="2 december 2026"
                      granskad="2026-11-15"
                      granskadText="15 november 2026"
                      rattelser={[
                        {
                          datum: '2026-12-02',
                          datumText: '2 december 2026',
                          text: 'Exempel: Vi skrev tidigare att en nyexaminerad landar på 150 till 250 ord. Källorna säger 200 till 300 ord, och det står nu i texten.',
                        },
                      ]}
                    />
                  </figure>
                </Avsnitt>

                <Avsnitt id="har-du-hittat-ett-fel">
                  <p>
                    Skriv till oss på <a href="mailto:info@jobbcoach.ai">info@jobbcoach.ai</a> eller via formuläret på{' '}
                    <a href="/kontakt">kontaktsidan</a>. Berätta vilken artikel det gäller och vad som är fel, gärna med en källa. Vi
                    läser allt och svarar.
                  </p>
                  <p>
                    Gäller det ett tekniskt fel i ditt konto eller i verktygen? Skriv till{' '}
                    <a href="mailto:support@jobbcoach.ai">support@jobbcoach.ai</a>.
                  </p>
                  <div className="rd-post">
                    <a href="mailto:info@jobbcoach.ai">
                      <small>Sakfel i en artikel</small>
                      <b>info@jobbcoach.ai</b>
                      <span>Säg vilken artikel och vad som är fel, gärna med en källa.</span>
                    </a>
                    <a href="mailto:support@jobbcoach.ai">
                      <small>Tekniska fel</small>
                      <b>support@jobbcoach.ai</b>
                      <span>Kontot, inloggningen eller verktygen.</span>
                    </a>
                  </div>
                </Avsnitt>

                <Avsnitt id="vi-saljer-egna-tjanster">
                  <p>
                    jobbcoach.ai är ett företag som säljer verktyg för jobbsökare, och i artiklarna finns länkar till dem. Ingen annan
                    betalar för att synas i våra texter, och vi tar inte betalt för att nämna en arbetsgivare, en testleverantör eller
                    en tjänst.
                  </p>
                  <p>
                    Att vi säljer något får inte påverka vad vi skriver. Råden ska gälla oavsett om du använder våra verktyg eller
                    inte, och där en gratis väg räcker säger vi det.
                  </p>
                </Avsnitt>

                <Avsnitt id="det-har-ar-inte-radgivning" className="rk-ruta">
                  <p>
                    Artiklarna är allmän information. När vi skriver om lagar, avtal eller anställningsvillkor ersätter det inte råd
                    från ditt fackförbund eller en jurist som känner till ditt fall. När vi skriver om personlighetstester och
                    psykologi beskriver vi hur testerna används i rekrytering, inte hur du mår eller vem du är.
                  </p>
                </Avsnitt>
              </div>
            </div>
          </Sektion>
        </main>
      </PubliktSida>
    </Sida>
  )
}
