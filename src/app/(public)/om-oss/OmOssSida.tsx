/**
 * Om oss, redaktionen 2026-12 (skissen docs/design/redaktionen-2026-12/
 * skiss-redaktionen.html, del C, godkänd av ägaren 2026-12-15).
 *
 * Auktoritet byggd på sådant som går att kontrollera: vad tjänsten gör, hur
 * mycket som finns och används, hur redaktionen arbetar och var vi finns.
 * Ingen påhittad personal, inga kunder, citat eller medietal.
 *
 * Ordningen: hjälten med de fyra delarna, Det här gör vi, I siffror, Så
 * arbetar redaktionen, källorna och tre löften, historien från 2024 och
 * kontakten med båda adresserna och tre kanaler. Årtalen (ägaren 2026-12-15):
 * cvbrev.se startade 2023, jobbcoach.ai grundades 2024.
 *
 * Användningstalen kommer från page.tsx (src/lib/publikt/antal.ts, ägaren och
 * testkontona bortraknade, avrundade nedåt). Övriga tal läses ur koden och
 * innehållet. Serverkomponent.
 */

import type { ReactNode } from 'react'
import { Sida, Hjalte, Sektion, SektionHuvud, Dorr, Knapp, TextLank, type Farg } from '@/components/publikt/v3'
import GranskningsArk from '@/components/publikt/redaktionen/GranskningsArk'
import { BANK_PER_TYP, BANK_TYPER, BANK_MAX, BANK_VISAT, bankTal } from '@/lib/tester/bankbredd'
import { TEST_TYP_NAMN } from '@/components/illustrations/TestGlyfer'
import { ANTAL_TESTTYPER } from '@/lib/tester/antal-testtyper'
import { TESTTYPER_ORD } from '@/lib/plans/gratis-copy'
import { MALL_KATALOG } from '@/lib/cv/mallar/katalog'
import { SLUGGAR as KALKYLATORER } from '@/lib/rakna/delning'
import { FACEBOOK_URL, INSTAGRAM_URL, YOUTUBE_URL } from '@/lib/sociala-konton'
import { REDAKTIONEN } from '@/lib/seo/granskare'
import { storForst } from '@/components/publikt/talord'
import '@/components/publikt/redaktionen/redaktionen.css'
import './om-oss.css'

export type OmOssSiffror = {
  /** Avrundade nedåt, null när talet inte gick att läsa. */
  konton: number | null
  tester: number | null
  cv: number | null
  brev: number | null
  artiklar: number
  insikter: number
  /** Sidor med underlag i faktagranskningen november 2026. */
  granskade: number
}

const MALLAR = MALL_KATALOG.length
const GRATISMALLAR = MALL_KATALOG.filter((m) => m.niva === 'gratis').length
const UPPGIFTER = bankTal(BANK_VISAT)

const DELAR: { farg: Farg; rubrik: string; kort: string; text: string; tal: ReactNode; bricka: string }[] = [
  {
    farg: 'tran',
    rubrik: 'Rekryteringstester',
    kort: `${storForst(TESTTYPER_ORD)} testtyper och personlighetstestet`,
    text: 'Matrislogik, numeriskt och verbalt resonemang och fem typer till, i tre nivåer. Personlighetstestet mäter de fem drag som arbetsgivarnas personlighetstester bygger på.',
    tal: (
      <>
        <small>över</small>
        {UPPGIFTER}
        <small>uppgifter</small>
      </>
    ),
    bricka: `${ANTAL_TESTTYPER} testtyper`,
  },
  {
    farg: 'cv',
    rubrik: 'CV',
    kort: 'Byggaren, analysen och LinkedIn',
    text: 'Ladda upp ditt CV och se det i mallarna direkt. CV-analysen visar var det tappar och vad du kan göra åt det.',
    tal: (
      <>
        {MALLAR}
        <small>mallar</small>
      </>
    ),
    bricka: `${MALLAR} mallar, ${GRATISMALLAR} gratis`,
  },
  {
    farg: 'brev',
    rubrik: 'Personliga brev',
    kort: 'Fem toner, samma mallar som CV:t',
    text: 'Klistra in annonsen, välj ton och få ett brev som utgår från kravprofilen. Här började vi.',
    tal: (
      <>
        {MALLAR}
        <small>mallar</small>
      </>
    ),
    bricka: '5 toner',
  },
  {
    farg: 'jobb',
    rubrik: 'Jobbsöket',
    kort: 'Matchade jobb och Sökta tjänster',
    text: 'Matchade jobb ur annonserna, Sökta tjänster med veckans mål och Jobbcoachen när du kör fast.',
    tal: (
      <>
        0 kr
        <small>Sökta tjänster</small>
      </>
    ),
    bricka: 'Sökta tjänster gratis',
  },
]

const KALLOR = [
  'Arbetsförmedlingen',
  'SCB',
  'Skatteverket',
  'Försäkringskassan',
  'CSN',
  'Polisen',
  'Integritetsskyddsmyndigheten',
  'Svensk lag',
  'Fackförbunden',
  'Testleverantörerna',
  'Publicerad forskning',
] as const

const HISTORIA = [
  { nar: '2023', rubrik: 'Det började som cvbrev.se', text: 'En enkel idé: göra det lättare att skriva personliga brev som fungerar för svenska arbetsgivare.' },
  { nar: 'Vintern 2024', rubrik: 'cvbrev.se blev jobbcoach.ai', text: 'Användarna ville ha hjälp med mer än brevet: CV, jobbsöket och intervjun. Det nya namnet speglar det större uppdraget.' },
  { nar: '2025 och framåt', rubrik: 'Fler verktyg', text: 'CV-analysen, jobbmatchningen, Sökta tjänster, LinkedIn-profilen och Jobbcoachen kom till ett i taget.' },
  {
    nar: '2026, nu',
    rubrik: 'Rekryteringstesterna',
    text: `${storForst(TESTTYPER_ORD)} testtyper i tre nivåer och ett personlighetstest, med över ${UPPGIFTER} uppgifter att öva på.`,
    nu: true,
  },
] as const

/** Löftesikonerna: vågen, låset och EU:s stjärnor (skissens symboler). */
const LOFTES_IKON: Record<'vag' | 'las' | 'eu', ReactNode> = {
  vag: (
    <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v18M5 7h14M7 7l-3 7h6zM17 7l-3 7h6z" />
    </g>
  ),
  las: (
    <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <rect x="4.5" y="10.5" width="15" height="10" rx="2.5" />
      <path d="M8 10.5V8a4 4 0 018 0v2.5" />
    </g>
  ),
  eu: (
    <g fill="currentColor">
      {Array.from({ length: 12 }, (_, i) => {
        const v = (i * Math.PI) / 6
        return <circle key={i} cx={12 + 8 * Math.sin(v)} cy={12 - 8 * Math.cos(v)} r="1.6" />
      })}
    </g>
  ),
}

function LoftesIkon({ namn }: { namn: keyof typeof LOFTES_IKON }) {
  return (
    <i className="oo-lofte-ikon" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="22" height="22" focusable="false">
        {LOFTES_IKON[namn]}
      </svg>
    </i>
  )
}

function SocialIkon({ namn }: { namn: 'fb' | 'ig' | 'yt' }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
      {namn === 'fb' ? (
        <>
          <circle cx="12" cy="12" r="11" fill="#1877F2" />
          <path d="M13.3 19v-6h2l.3-2.4h-2.3V9.1c0-.7.2-1.1 1.2-1.1h1.2V5.9a16 16 0 00-1.8-.1c-1.8 0-3 1.1-3 3.1v1.8h-2V13h2v6z" fill="#fff" />
        </>
      ) : namn === 'ig' ? (
        <>
          <rect x="1" y="1" width="22" height="22" rx="6.5" fill="#E1306C" />
          <rect x="6" y="6" width="12" height="12" rx="3.6" fill="none" stroke="#fff" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="2.9" fill="none" stroke="#fff" strokeWidth="1.8" />
          <circle cx="15.9" cy="8.1" r="1" fill="#fff" />
        </>
      ) : (
        <>
          <rect x="1" y="4" width="22" height="16" rx="5" fill="#FF0000" />
          <path d="M10 8.6v6.8l5.8-3.4z" fill="#fff" />
        </>
      )}
    </svg>
  )
}

const tal = (n: number) => n.toLocaleString('sv-SE')

export default function OmOssSida({ siffror }: { siffror: OmOssSiffror }) {
  const stora = [
    { tal: siffror.konton, text: 'konton för att söka jobb' },
    { tal: siffror.tester, text: 'genomförda rekryteringstester' },
    { tal: siffror.cv, text: 'CV inlästa och bearbetade' },
    { tal: siffror.brev, text: 'personliga brev skrivna på riktiga annonser' },
  ].filter((s): s is { tal: number; text: string } => typeof s.tal === 'number')
  const bank = [...BANK_TYPER].sort((a, b) => BANK_PER_TYP[b] - BANK_PER_TYP[a])

  return (
    <Sida farg="tran">
      <main>
        {/* 1. Hjälten: löftet och de fyra delarna med ett tal var */}
        <Hjalte
          id="hjalte"
          brodsmulor={[
            { name: 'Hem', href: '/' },
            { name: 'Om oss', href: '/om-oss' },
          ]}
          brodsmulorSchema={false}
          etikett="Om jobbcoach.ai"
          h1="Verktygen vi själva hade velat ha när vi sökte jobb"
          varde="Rekryteringstester, CV, personliga brev och hjälp med hela jobbsöket, byggt för svensk arbetsmarknad och med svenska källor."
          knappar={
            <>
              <Knapp href="/funktioner" pil data-primar="">
                Se våra verktyg
              </Knapp>
              <TextLank href={REDAKTIONEN.href}>{REDAKTIONEN.lank}</TextLank>
            </>
          }
          bild={
            <div className="oo-fyra" role="group" aria-label="Fyra delar i samma konto">
              {DELAR.map((d) => (
                <div key={d.farg} className="oo-del" data-p3-farg={d.farg}>
                  <Dorr ikon={d.farg} />
                  <span>
                    <b>{d.rubrik}</b>
                    <span>{d.kort}</span>
                  </span>
                  <em>{d.tal}</em>
                </div>
              ))}
            </div>
          }
        >
          <p className="oo-stampel">
            <span className="oo-stampel-j" aria-hidden="true">
              J
            </span>
            <span>
              <b>Grundat 2024</b>
              <span>i Sverige, för svensk arbetsmarknad</span>
            </span>
          </p>
        </Hjalte>

        {/* 2. Det här gör vi */}
        <Sektion aria-labelledby="om-delar">
          <SektionHuvud
            etikett="Det här gör vi"
            rubrik="Fyra delar i samma konto"
            rubrikId="om-delar"
            varde="För dig som söker jobb i Sverige, oavsett om det är ditt första jobb eller ett byte mitt i karriären. Du övar på testerna arbetsgivarna använder, skriver CV och brev i samma mallar och håller ordning på jobben du söker."
          />
          <ul className="oo-delar">
            {DELAR.map((d) => (
              <li key={d.farg} className="p3-kort oo-delkort" data-p3-farg={d.farg}>
                <Dorr ikon={d.farg} />
                <h3 className="p3-h3">{d.rubrik}</h3>
                <p>{d.text}</p>
                <span className="oo-bricka">{d.bricka}</span>
              </li>
            ))}
          </ul>
        </Sektion>

        {/* 3. I siffror */}
        <Sektion luft="utan-topp" aria-labelledby="om-siffror">
          <div className="oo-o">
            <p className="p3-ey">I siffror</p>
            <h2 id="om-siffror" className="p3-h2">
              Så mycket har gjorts hos oss
            </h2>
            <p className="oo-lead">Räknat ur vår databas och vårt innehåll. Våra egna konton och testkonton är inte med.</p>
            {stora.length ? (
              <div className="oo-stora">
                {stora.map((s) => (
                  <div key={s.text} className="oo-stor">
                    <small>över</small>
                    <b>{tal(s.tal)}</b>
                    <span>{s.text}</span>
                  </div>
                ))}
              </div>
            ) : null}
            <div className="oo-bank">
              <div
                className="oo-staplar"
                role="img"
                aria-label={`Uppgifter per testtyp: ${bank.map((t) => `${TEST_TYP_NAMN[t]} ${BANK_PER_TYP[t]}`).join(', ')}`}
              >
                {bank.map((t) => (
                  <div key={t} className="oo-st">
                    <span>{storForst(TEST_TYP_NAMN[t])}</span>
                    <em style={{ width: `${((BANK_PER_TYP[t] / BANK_MAX) * 100).toFixed(1)}%` }}>
                      <b>{BANK_PER_TYP[t]}</b>
                    </em>
                  </div>
                ))}
              </div>
              <div className="oo-bank-sum">
                <small>över</small>
                <b>{UPPGIFTER}</b>
                <span>uppgifter att öva på i de {TESTTYPER_ORD} testtyperna. Stapeln visar hur många per typ.</span>
              </div>
            </div>
            <div className="oo-smatal">
              <div>
                <b>{siffror.artiklar}</b>
                <span>artiklar om jobbsök</span>
              </div>
              <div>
                <b>{siffror.insikter}</b>
                <span>insikter för rekryterare</span>
              </div>
              <div>
                <b>{MALLAR}</b>
                <span>mallar för CV och brev</span>
              </div>
              <div>
                <b>{KALKYLATORER.length}</b>
                <span>kalkylatorer för lön och skatt</span>
              </div>
            </div>
          </div>
        </Sektion>

        {/* 4. Så arbetar redaktionen */}
        <Sektion botten="ton" aria-labelledby="om-redaktionen">
          <div className="oo-r2">
            <div>
              <SektionHuvud
                etikett="Så arbetar redaktionen"
                rubrik="Artiklarna läses mening för mening"
                rubrikId="om-redaktionen"
                varde={`Artiklarna skrivs av redaktionen på jobbcoach.ai. Varje artikel läses och gås igenom mening för mening innan den publiceras, och varje siffra ska gå att hitta i en källa. I november 2026 gick vi igenom alla ${siffror.granskade} artiklar och insikter på nytt.`}
              />
              <div className="p3-knapprad">
                <TextLank href={REDAKTIONEN.href}>Läs hur vi arbetar</TextLank>
              </div>
            </div>
            <GranskningsArk kalla="SCB, lönestatistik" />
          </div>
        </Sektion>

        {/* 5. Källorna och tre löften */}
        <Sektion aria-labelledby="om-kallor">
          <SektionHuvud
            etikett="Källorna vi bygger på"
            rubrik="Svenska källor, utskrivna i texten"
            rubrikId="om-kallor"
            varde="Vi läser källorna själva och skriver ut dem i artiklarna, så att du kan läsa vidare och kontrollera oss. Där källorna är oeniga säger vi det."
          />
          <ul className="oo-brickor">
            {KALLOR.map((k) => (
              <li key={k}>
                <i aria-hidden="true" />
                {k}
              </li>
            ))}
          </ul>
          <ul className="oo-loften">
            <li className="p3-kort oo-lofte">
              <LoftesIkon namn="vag" />
              <div>
                <h3 className="p3-h3">Ingen betalar för att synas</h3>
                <p>Vi säljer egna verktyg och länkar till dem. Ingen annan betalar för att nämnas i våra texter, och där en gratis väg räcker säger vi det.</p>
              </div>
            </li>
            <li className="p3-kort oo-lofte">
              <LoftesIkon namn="las" />
              <div>
                <h3 className="p3-h3">Du behåller kontrollen</h3>
                <p>Vi loggar aldrig in på dina konton, varken LinkedIn, Arbetsförmedlingen eller någon annanstans. Du klistrar in det som behövs och kopierar tillbaka resultatet.</p>
              </div>
            </li>
            <li className="p3-kort oo-lofte">
              <LoftesIkon namn="eu" />
              <div>
                <h3 className="p3-h3">Dina uppgifter ligger i EU</h3>
                <p>
                  Både databasen och fillagringen ligger i EU. Hur vi hanterar dina uppgifter står i{' '}
                  <a href="/integritetspolicy">integritetspolicyn</a>.
                </p>
              </div>
            </li>
          </ul>
        </Sektion>

        {/* 6. Historien */}
        <Sektion botten="ton" aria-labelledby="om-berattelse">
          <SektionHuvud etikett="Vår historia" rubrik="Från cvbrev.se till Jobbcoach.ai" rubrikId="om-berattelse" />
          <ol className="oo-hist">
            {HISTORIA.map((h) => (
              <li key={h.rubrik} className={'nu' in h && h.nu ? 'oo-nu' : undefined}>
                <small>{h.nar}</small>
                <h3 className="p3-h3">{h.rubrik}</h3>
                <p>{h.text}</p>
              </li>
            ))}
          </ol>
        </Sektion>

        {/* 7. Kontakten */}
        <Sektion aria-labelledby="om-kontakt">
          <div className="oo-o oo-kontakt">
            <div>
              <p className="p3-ey">Kontakt</p>
              <h2 id="om-kontakt" className="p3-h2">
                Saknar du något, eller har du en fråga?
              </h2>
              <p className="oo-lead">
                Vi läser varje mejl och svarar inom ett par vardagar. Mycket av det som finns i verktygen i dag kom från användare som
                skrev till oss.
              </p>
              <ul className="oo-sociala">
                <li>
                  <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
                    <SocialIkon namn="fb" />
                    Facebook
                  </a>
                </li>
                <li>
                  <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
                    <SocialIkon namn="ig" />
                    Instagram
                  </a>
                </li>
                <li>
                  <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer">
                    <SocialIkon namn="yt" />
                    YouTube
                  </a>
                </li>
              </ul>
            </div>
            <div className="rd-post oo-post">
              <a href="mailto:info@jobbcoach.ai">
                <small>Frågor och fel i innehållet</small>
                <b>info@jobbcoach.ai</b>
                <span>Förslag, samarbeten, press och sakfel i artiklarna.</span>
              </a>
              <a href="mailto:support@jobbcoach.ai">
                <small>Tekniska problem</small>
                <b>support@jobbcoach.ai</b>
                <span>Inloggning, betalning, kontot och verktygen.</span>
              </a>
              <a href="/kontakt">
                <small>Formulär</small>
                <b>Kontaktsidan</b>
                <span>Skriv direkt på sajten, så hamnar det rätt.</span>
              </a>
            </div>
          </div>
        </Sektion>
      </main>
    </Sida>
  )
}
