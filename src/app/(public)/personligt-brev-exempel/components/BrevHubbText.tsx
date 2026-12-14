/**
 * Texten på /personligt-brev-exempel efter galleriet (SEO-avstämningen
 * 2026-12-14, avsnitt 5.1 och 5.2): det allmänna brevet och de tre färdiga
 * breven är själva produkten för den som söker "personligt brev exempel".
 *
 * Innehållet kommer ur tre artiklar som slås ihop med hubben (301 i
 * src/lib/seo/redirects-svep-a.ts, spår C raderar filerna):
 *  - personligt-brev-exempel-generella: det allmänna brevet, frågorna att
 *    läsa ett exempel med, inledningar, avslutningar och misstagen.
 *  - fardiga-personliga-brev: de tre färdiga breven, vad som kan stå kvar,
 *    grundbrevet, varför en kopia märks och checklistan.
 *  - personligt-brev-jobbansokan: exempeldelen, vad som ska synas i brevet
 *    bransch för bransch.
 *
 * Inget svagt mot starkt i röda och gröna rutor (ägarens beslut): första
 * utkastet står som vanlig text och omskrivningen förklaras i ord.
 * Serverkomponent.
 */
import Link from 'next/link'
import type { ReactNode } from 'react'
import { anvandHref, SmaIkon } from '@/components/galleri'
import '@/components/galleri/hubb.css'

function Brev({ etikett, children }: { etikett?: string; children: ReactNode }) {
  return (
    <div className="gkh-brev">
      {etikett ? <p className="gkh-brev-etikett">{etikett}</p> : null}
      {children}
    </div>
  )
}

const FARDIGA = [
  {
    id: 'ekonomiassistent',
    rubrik: 'Färdigt personligt brev för ekonomiassistent',
    yrke: 'ekonomiassistent',
    namn: 'ekonomiassistent',
    person: 'Anna',
    stycken: [
      'Hej,',
      'Jag söker tjänsten som ekonomiassistent hos Lundqvist Redovisning AB. I annonsen skriver ni att ni vill ha någon som håller ordning på många kunder samtidigt utan att tappa noggrannheten. Det är så mina fyra år hos en grossist med 150 leverantörer har sett ut.',
      'Hos min nuvarande arbetsgivare sköter jag leverantörsreskontra, kundreskontra och månadsavslut i Fortnox, och jag har tidigare arbetat i Visma. Jag upprättar momsdeklarationer och arbetsgivardeklarationer varje månad och har inte missat en inlämning på fyra år. Förra våren hittade jag en felkontering av exportmoms på 120 000 kronor som hade följt med i tre månader, rättade den bakåt och lade in en kontroll så att den inte kan uppstå igen.',
      'Jag arbetar efter checklistor vid varje avslut och stämmer av reskontran varje vecka. När något inte stämmer säger jag det direkt till ekonomichefen i stället för att hoppas att det löser sig i nästa period. Det har gjort att vi stänger månaden på tre arbetsdagar.',
      'Att ni arbetar med små och medelstora företag i olika branscher är det som lockar mig mest. Jag vill arbeta nära kunderna och lära mig deras verksamheter, inte bara deras konton.',
      'Jag berättar gärna mer om hur jag lägger upp ett månadsavslut. Ni når mig på 070-123 45 67 eller anna.bergstrom@exempel.se.',
      'Med vänliga hälsningar\nAnna Bergström',
    ],
    byt: 'första stycket (annonsens formulering och din egen bakgrund), hela andra stycket (dina system, dina siffror och ditt eget exempel) och fjärde stycket (vad som lockar dig hos just den arbetsgivaren). Hälsningen, stycket om hur du arbetar och avslutningen kan stå kvar om de stämmer på dig.',
  },
  {
    id: 'underskoterska',
    rubrik: 'Färdigt personligt brev för undersköterska',
    yrke: 'underskoterska',
    namn: 'undersköterska',
    person: 'Lisa',
    stycken: [
      'Hej,',
      'Jag söker tjänsten som undersköterska på Solbackens vård- och omsorgsboende. Ni skriver att ni söker någon med erfarenhet av demensvård och ett lugn i akuta situationer. Båda sakerna har jag fått öva på varje vecka under fem år på ett äldreboende i Stockholm.',
      'På min nuvarande avdelning har jag ansvar för kontaktmannaskap för sex boende och arbetar med ADL-stöd, palliativ omvårdnad och personer med demenssjukdom. Jag har delegering för insulin och subkutana injektioner. I våras märkte jag att en boende med demens blev tystare och mer orolig än vanligt, kontaktade sjuksköterskan samma förmiddag och det visade sig vara en urinvägsinfektion som kunde behandlas innan den hann förvärras.',
      'Jag dokumenterar samma dag, alltid, och jag säger till när jag är osäker i stället för att gissa. Kollegor beskriver mig som den som håller lugnet när det blir rörigt vid ett fall eller en plötslig försämring.',
      'Det som lockar mig med Solbacken är att ni arbetar med små enheter och fasta team. Jag tror att tryggheten för den som bor hos er börjar med att samma ansikten kommer tillbaka varje dag.',
      'Jag har undersköterskeutbildning från vård- och omsorgsprogrammet och kan börja med en månads uppsägningstid. Ni når mig på 070-123 45 67 eller lisa.andersson@exempel.se.',
      'Vänliga hälsningar\nLisa Andersson',
    ],
    byt: 'första stycket (annonsens två krav och din egen erfarenhet), andra stycket (dina delegeringar, din patientgrupp och ditt eget exempel) och fjärde stycket (vad du vet om just den verksamheten). Stycket om hur du arbetar och avslutningen är skrivna för att hålla i de flesta ansökningar inom vården.',
  },
  {
    id: 'butikssaljare',
    rubrik: 'Färdigt personligt brev för butikssäljare',
    yrke: 'butikssaljare',
    namn: 'butikssäljare',
    person: 'Emma',
    stycken: [
      'Hej,',
      'Jag söker tjänsten som butikssäljare hos Modehuset Nordlund. Ni letar efter någon som gillar att sälja mer än en vara åt gången och som klarar helgtrycket utan att servicen tar stryk. Det är precis den sortens butik jag har arbetat i under fyra år, hos en modekedja i centrala Stockholm.',
      'Fjärde kvartalet 2024 nådde jag 125 procent av mitt försäljningsmål, och under året blev jag månadens säljare tre gånger. Det jag är bäst på är att ställa frågor innan jag föreslår något. En kund som kom in för en kavaj gick ut med en hel klädsel, för att jag frågade vad den skulle användas till. På Black Friday skötte jag kassan ensam i tre timmar, över 80 köp, utan en krona i kassadifferens.',
      'Jag arbetar lika gärna med skyltning och påfyllning som i kassan, och jag tar reklamationer lugnt: kunden ska gå därifrån och vilja komma tillbaka, oavsett hur ärendet började.',
      'Nordlund tilltalar mig för att ni säljer kvalitet som ska hålla i många år. Det gör det lättare att ge ärliga råd, och det är så jag vill sälja.',
      'Jag kan arbeta kvällar och helger och kan börja omgående. Ni når mig på 070-987 65 43 eller emma.karlsson@exempel.se.',
      'Med vänlig hälsning\nEmma Karlsson',
    ],
    byt: 'första stycket (annonsens ord och din egen butiksbakgrund), andra stycket (dina resultat och din egen kundhistoria) och fjärde stycket (varför just den butiken). Tredje stycket och avslutningen kan stå kvar, men kontrollera att arbetstiderna stämmer med vad annonsen begär.',
  },
] as const

function Stycken({ stycken }: { stycken: readonly string[] }) {
  return (
    <>
      {stycken.map((s, i) => (
        <p key={i}>
          {s.split('\n').map((rad, j) => (
            <span key={j}>
              {j > 0 ? <br /> : null}
              {rad}
            </span>
          ))}
        </p>
      ))}
    </>
  )
}

export function AllmantBrev() {
  return (
    <section className="gk-sekt" id="allmant-brev">
      <div className="gk-bredd">
        <p className="gk-ey">Att utgå från</p>
        <h2 className="gk-h2">Ett allmänt personligt brev att utgå från</h2>
        <div className="gk-text">
          <p>
            Hittar du inte ditt yrke, eller vill du först se hur ett brev byggs, börja här. Anna söker en tjänst som koordinator på ett mindre bolag.
            Brevet är kort, svarar på annonsens behov med en siffra och slutar med ett nästa steg. Personen och arbetsgivaren är påhittade.
          </p>
        </div>
        <Brev etikett="Personligt brev: koordinator">
          <Stycken
            stycken={[
              'Hej Maria,',
              'När jag läste att ni söker en koordinator som ska hålla ihop logistiken inför er expansion till tre nya orter kände jag igen exakt den utmaning jag löste på mitt förra jobb.',
              'Som administrativ koordinator på ett logistikbolag införde jag ett nytt bokningssystem som kortade handläggningstiden från fem dagar till ett dygn. Jag samordnade tolv leverantörer och var den som höll ihop kommunikationen när det blev fullt tryck.',
              'Det som lockar med er roll är att ni befinner er mitt i en tillväxtfas, precis den miljö där jag trivs bäst och gör störst nytta. Jag ser fram emot att berätta mer om hur jag kan stötta er expansion, och är tillgänglig för ett samtal redan nästa vecka.',
              'Med vänliga hälsningar\nAnna',
            ]}
          />
        </Brev>
        <div className="gkh-rad">
          <a className="gk-knapp" href="/skapa-brev/start" rel="nofollow" data-cta-klick="/skapa-brev/start">
            Öppna i brevverktyget
            <SmaIkon namn="pil" bredd={2.6} />
          </a>
          <Link className="gk-tlank" href="/personligt-brev-mallar">
            Välj design bland mallarna
          </Link>
        </div>
        <div className="gk-text">
          <h3>Så såg första utkastet ut</h3>
          <p>Annas första version var den sortens brev rekryterare sållar bort, inte för att det är otrevligt, utan för att vem som helst kunde ha skrivit det:</p>
          <blockquote className="gkh-citat">
            Jag heter Anna och söker tjänsten som koordinator som ni har annonserat ut. Jag är en driven och social person som gillar att ha mycket
            att göra. Jag tror att jag skulle passa bra hos er eftersom jag är noggrann och bra på att samarbeta. [...] Jag söker nu en ny utmaning
            och tror att ert företag skulle vara en bra arbetsplats för mig. Hoppas att ni hör av er.
          </blockquote>
          <p>
            Det finns inga bevis, ingen koppling till just det här företaget och ingen anledning för rekryteraren att minnas Anna. Skillnaden ligger
            inte i längden, båda versionerna är korta. Den ligger i att det färdiga brevet öppnar med arbetsgivarens behov, styrker kompetensen med
            en mätbar siffra och avslutar med ett konkret nästa steg.
          </p>
          <h3>Läs ett exempel som en redaktör</h3>
          <p>Ställ åtta frågor till varje exempel du läser, så hittar du tekniken bakom texten:</p>
          <ol>
            <li>Vilken roll söks, och hos vilken sorts arbetsgivare?</li>
            <li>Hur fångas intresset i inledningen? Vad gör att du vill läsa vidare?</li>
            <li>Vilka två eller tre kompetenser eller erfarenheter lyfts fram?</li>
            <li>Hur kopplas de till rollen? Visar skribenten med konkreta exempel varför erfarenheten är relevant?</li>
            <li>Hur uttrycks motivationen? Känns den äkta och specifik, eller allmän?</li>
            <li>Vilken ton används, och passar den jobbet?</li>
            <li>Hur avslutas brevet? Tydligt och framåt, eller passivt?</li>
            <li>Vilka verb bär texten? Notera de ord och fraser som övertygar.</li>
          </ol>
          <p>
            När du kan svara på frågorna har du lärt dig principerna, och de fungerar för vilket jobb som helst. Låna strukturen, inte meningarna.
            Ser du meningen &quot;Att öka konverteringen från 2,3 till 7,1 procent ...&quot; och själv undervisar, skriver du i stället &quot;Att få 90
            procent av eleverna att klara nationella proven när snittet var 67 ...&quot;. Samma princip, ett konkret resultat först, men din
            historia.
          </p>
          <h3>Tre inledningar och två avslutningar som fungerar</h3>
          <blockquote className="gkh-citat">
            Med min erfarenhet av att digitalisera kundtjänst och era planer på att bygga om supportflödet ser jag en tydlig matchning i rollen som
            kundansvarig.
          </blockquote>
          <p className="gkh-varfor">Visar redan i första meningen att du har läst på och kan lösa arbetsgivarens problem.</p>
          <blockquote className="gkh-citat">
            Att öka konverteringen från 2,3 till 7,1 procent på sex månader lärde mig vikten av att testa, mäta och justera. Precis det ni söker i
            er tillväxtroll.
          </blockquote>
          <p className="gkh-varfor">En siffra tidigt fångar uppmärksamheten och visar att du levererar resultat, inte bara ambitioner.</p>
          <blockquote className="gkh-citat">
            Jag har följt er lansering av hållbara förpackningar sedan 2023. Att ni nu söker en hållbarhetschef känns som chansen att kombinera mitt
            yrke med det jag brinner för.
          </blockquote>
          <p className="gkh-varfor">Äkta intresse syns. Rekryterare vill ha folk som faktiskt vill jobba just hos dem.</p>
          <blockquote className="gkh-citat">
            Jag är övertygad om att min kombination av teknisk kompetens och kundförståelse skulle göra skillnad för ert team. Jag ser fram emot att
            prata mer om hur jag kan bidra.
          </blockquote>
          <p className="gkh-varfor">Inget passivt &quot;hoppas höra från er&quot;. Du visar att du redan ser dig i rollen.</p>
          <blockquote className="gkh-citat">
            Jag är tillgänglig för ett samtal nästa vecka och kan visa exempel på kampanjer jag drivit som liknar det ni beskriver i annonsen.
          </blockquote>
          <p className="gkh-varfor">Gör det lätt för rekryteraren att agera.</p>
          <p>
            Fler varianter finns i guiderna om att <Link href="/artiklar/inleda-personligt-brev">inleda ett personligt brev</Link> och om{' '}
            <Link href="/artiklar/personligt-brev-avslutning-exempel">hur du avslutar ett personligt brev</Link>.
          </p>
        </div>
      </div>
    </section>
  )
}

export function FardigaBrev() {
  return (
    <section className="gk-sekt gk-sekt-papper" id="fardiga-brev">
      <div className="gk-bredd">
        <p className="gk-ey">Färdiga brev</p>
        <h2 className="gk-h2">Tre färdiga personliga brev att utgå från</h2>
        <div className="gk-text">
          <p>
            Breven nedan är exempel. Personerna är påhittade och arbetsgivarna finns inte. Vi har valt tre yrken med många sökande per annons, där ett
            allmänt brev drunknar snabbast. Varje brev är ungefär 200 ord, vilket ryms gott på en A4-sida. Under varje brev står vilka stycken du byter
            ut.
          </p>
        </div>
        {FARDIGA.map((b) => (
          <div key={b.id} style={{ marginTop: 36 }}>
            <h3 className="gkh-brev-rubrik">
              {b.rubrik}
            </h3>
            <Brev etikett="Påhittad sökande och påhittad arbetsgivare">
              <Stycken stycken={b.stycken} />
            </Brev>
            <p className="gkh-byt">
              <b>Det här byter du ut:</b> {b.byt} Hela brevet med rekryterarens kommentarer finns i{' '}
              <Link href={`/personligt-brev-exempel/${b.yrke}`}>personligt brev för {b.namn}</Link>
              , och samma {b.person} har ett{' '}
              <Link href={`/cv-exempel/${b.yrke}`}>CV för {b.namn}</Link>.
            </p>
            <div className="gkh-rad">
              <a className="gk-knapp gk-knapp-liten" href={anvandHref('brev', b.yrke)} rel="nofollow">
                Öppna i brevverktyget
              </a>
            </div>
          </div>
        ))}
        <div className="gk-text" style={{ marginTop: 36 }}>
          <p>
            Saknar du egna exempel ur arbetslivet, för att det är ditt första jobb eller för att du byter bana, har vi en egen guide för{' '}
            <Link href="/artiklar/personligt-brev-utan-erfarenhet">personligt brev utan erfarenhet</Link>.
          </p>
        </div>
      </div>
    </section>
  )
}

export function StaKvar() {
  return (
    <section className="gk-sekt" id="sta-kvar">
      <div className="gk-bredd">
        <p className="gk-ey">Kopiera rätt</p>
        <h2 className="gk-h2">Vad kan stå kvar och vad måste du skriva om?</h2>
        <div className="gk-text">
          <p>
            Mönstret i breven ovan gäller de flesta färdiga brev du hittar. Ungefär hälften av texten kan stå kvar. Den andra hälften måste bytas
            varje gång, annars märks det. Kommunal formulerar regeln: &quot;Även om vissa delar kan återanvändas, måste läsaren känna att brevet är
            skräddarsytt för den specifika tjänsten.&quot; Akavia är hårdare: &quot;Undvik därför att använda samma brev till flera
            ansökningar.&quot; Båda går att följa samtidigt, om du vet vilka delar som är vilka.
          </p>
        </div>
        <div className="gkh-tabell">
          <table>
            <thead>
              <tr>
                <th scope="col">Del av brevet</th>
                <th scope="col">Kan stå kvar</th>
                <th scope="col">Skriv om varje gång</th>
                <th scope="col">Varför</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Rubrik och hälsning</td>
                <td>Ja</td>
                <td>Bara tjänstens titel och eventuellt namn på kontaktperson</td>
                <td>Ingen rekryterare minns en hälsning. Men fel titel eller fel namn minns de.</td>
              </tr>
              <tr>
                <td>Inledningen</td>
                <td>Nej</td>
                <td>Hela stycket</td>
                <td>Här syns kopior först, eftersom alla andra som laddat ner brevet börjar med samma mening.</td>
              </tr>
              <tr>
                <td>Varför just det här jobbet</td>
                <td>Nej</td>
                <td>Hela stycket</td>
                <td>Unionens första fråga, varför vill jag jobba just här, går inte att svara på i förväg.</td>
              </tr>
              <tr>
                <td>Varför du, med bevis</td>
                <td>Delvis</td>
                <td>Vilka exempel du väljer</td>
                <td>Dina exempel är dina, men urvalet styrs av annonsens krav. Ett exempel som inte svarar på något krav tar plats från ett som gör det.</td>
              </tr>
              <tr>
                <td>Hur du arbetar</td>
                <td>Ja</td>
                <td>Bara om annonsen betonar något särskilt</td>
                <td>Ditt sätt att arbeta ändras inte mellan ansökningarna. Skriv stycket en gång och skriv det bra.</td>
              </tr>
              <tr>
                <td>Avslutningen</td>
                <td>Ja</td>
                <td>Startdatum och arbetstider om annonsen frågar</td>
                <td>En bra avslutning fungerar överallt.</td>
              </tr>
              <tr>
                <td>Signatur och kontaktuppgifter</td>
                <td>Ja</td>
                <td>Ingenting</td>
                <td>Kontrollera bara att de stämmer med CV:t.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="gk-text">
          <h3>Så bygger du ett grundbrev som du anpassar på en kvart</h3>
          <p>Söker du ett jobb i månaden kan du skriva varje brev från grunden. Söker du tio i veckan behöver du ett grundbrev.</p>
          <ol>
            <li>
              <b>Välj ett färdigt brev för ditt yrke som stomme.</b> Behåll hälsningen, styckeindelningen och längden, så kan du lägga tiden på
              innehållet.
            </li>
            <li>
              <b>Skriv de fasta delarna en gång.</b> Stycket om hur du arbetar och avslutningen. Läs dem högt. De ska låta som du och fungera för alla
              tjänster inom yrket.
            </li>
            <li>
              <b>Bygg ett bibliotek med fyra till sex bevisstycken.</b> Ett stycke per kompetens, tre till fyra meningar vart, med ett konkret exempel
              och en siffra eller ett resultat. Skriv dem i ett eget dokument.
            </li>
            <li>
              <b>Markera annonsens krav och välj stycken.</b> Läs annonsen med en penna och markera de tre till fem krav som återkommer. Välj de
              bevisstycken som svarar på dem. Ett stycke som inte svarar på något krav lämnar du utanför, hur stolt du än är över det.
            </li>
            <li>
              <b>Skriv inledningen ny och korrekturläs.</b> Inledningen och stycket om varför just den här arbetsgivaren skriver du från grunden, varje
              gång. Ta bort alla platshållare, kontrollera företagsnamn och kontaktperson och se att allt ryms på en A4-sida.
            </li>
          </ol>
          <p>Första gången tar metoden en kväll. Sedan tar varje ansökan tio till femton minuter, och brevet är ändå skrivet för just den tjänsten.</p>

          <h3>Varför märks ett kopierat brev?</h3>
          <p>
            Ett färdigt brev på nätet ligger öppet för alla som söker samma jobb, och de googlar samma sak som du. Rekryteraren läser sedan
            ansökningarna i en hög, ofta samma dag. Den tredje gången samma inledning dyker upp slutar den att betyda något.
          </p>
          <p>
            Åsa Pettersson, rekryteringskonsult på TNG, beskriver det så här: &quot;Vi ser ofta identiska motivationstexter, skrivna i ett generiskt
            språk.&quot; Saco säger samma sak om vad som händer sedan: &quot;Skriv inte generella brev. De blir väldigt ointressanta och rensas snabbt
            bort.&quot;
          </p>
          <p>
            Det gäller också brev skrivna med AI utan egna detaljer. I en undersökning som Kantar Sifo gjorde för Jobbland och Keeparo hösten 2024,
            bland 315 personer som arbetar med rekrytering, arbetsgivarvarumärke eller företagsledning, svarade 44 procent att de får en sämre bild av
            en kandidat om de vet att AI har använts i ansökan. Det som avslöjar är inte verktyget utan avsaknaden av egna exempel. Det rekryteraren
            letar efter är två saker som ingen mall kan ge dig: ett skäl att söka just den här tjänsten och ett exempel som visar att du har gjort det
            annonsen frågar efter.
          </p>
        </div>
      </div>
    </section>
  )
}

export function PerBransch() {
  return (
    <section className="gk-sekt gk-sekt-papper" id="per-bransch">
      <div className="gk-bredd">
        <p className="gk-ey">Bransch för bransch</p>
        <h2 className="gk-h2">Det här ska synas i brevet i din bransch</h2>
        <div className="gk-text">
          <p>Ett personligt brev för en ekonomiassistent ser annorlunda ut än ett för en undersköterska. Här är det rekryteraren letar efter i tre vanliga branscher.</p>
          <h3>Vård och omsorg</h3>
          <p>Visa empati, samarbete och att du klarar högt tryck. Ge exempel på patientkontakt och hur du har hanterat svåra situationer.</p>
          <ul>
            <li>Lyft det patientnära arbetet och omvårdnadskompetensen</li>
            <li>Nämn vårdmiljöerna du har arbetat i, till exempel geriatrik, demensvård eller akutsjukvård</li>
            <li>Visa att du förstår arbetsbelastningen och kan hantera stress</li>
            <li>Ta med utbildningar, delegeringar och certifikat som gäller tjänsten</li>
          </ul>
          <h3>Administration och ekonomi</h3>
          <p>Här väger noggrannhet, systemvana och förmågan att hantera sekretess tyngst. Var konkret om vilka system du kan.</p>
          <ul>
            <li>Skriv ut programmen, till exempel Excel och ekonomisystem som Fortnox eller Visma</li>
            <li>Ge exempel på rutiner du har förbättrat eller förenklat</li>
            <li>Visa att du förstår regelefterlevnad och sekretess</li>
            <li>Nämn erfarenhet av rapportering eller samarbete med revisorer</li>
          </ul>
          <h3>Lager och logistik</h3>
          <p>Lyft truckkort, lagersystem och att du klarar tempot. Punktlighet och noggrannhet avgör ofta.</p>
          <blockquote className="gkh-citat">
            Med tre års erfarenhet av lagerarbete på en terminal och giltigt truckkort A och B kan jag bidra från första dagen. Jag är van vid högt
            tempo, fysiskt arbete och den noggrannhet som krävs för rätt orderhantering.
          </blockquote>
          <ul>
            <li>Nämn truckkort och andra certifikat med behörighet</li>
            <li>Lyft erfarenhet av lagersystem (WMS)</li>
            <li>Visa att du kan arbeta både i lag och självständigt</li>
            <li>Ta med de fysiska krav du klarar, som att lyfta 20 kilo eller stå ett helt pass</li>
          </ul>
          <h3>Vanliga misstag när du använder ett exempel</h3>
          <p>
            <b>Du kopierar formuleringen rakt av.</b> En rekryterare som läst samma text tio gånger tappar förtroendet direkt. Skriv om idén med dina
            egna ord.
          </p>
          <p>
            <b>Du väljer ett exempel från fel bransch.</b> Ett säljbrev fullt av konverteringstal passar dåligt om du söker till vård eller skola.
            Välj ett exempel nära din egen roll, eller använd bara strukturen.
          </p>
          <p>
            <b>Du behåller exemplets resultat.</b> Skriver du &quot;ökade försäljningen med 40 procent&quot; utan att det är sant blir det pinsamt i
            intervjun. Allt i brevet ska vara ditt eget och stämma. Fler fallgropar finns i guiden om{' '}
            <Link href="/artiklar/vanliga-misstag-personligt-brev">vanliga misstag i personligt brev</Link>.
          </p>
          <h3>Checklista innan du skickar</h3>
          <ul>
            <li>Alla platshållare är borta. Sök på hakparenteser i dokumentet.</li>
            <li>Företagsnamnet stavas som i annonsen, överallt där det står.</li>
            <li>Kontaktpersonen är rätt. Står det ingen, skriv &quot;Hej&quot; och inget mer.</li>
            <li>Tjänstens titel är exakt den som står i annonsen.</li>
            <li>Annonsens tre till fem viktigaste krav har var sitt svar i brevet.</li>
            <li>Varje påstående om dig har ett exempel, och minst ett har en siffra.</li>
            <li>Brevet ryms på en A4-sida.</li>
            <li>Filformatet är det annonsen ber om, och filen heter något med ditt namn.</li>
          </ul>
          <p>
            Hela vägen från tomt dokument till färdigt brev går vi igenom i guiden{' '}
            <Link href="/artiklar/skriva-personligt-brev-guide">så skriver du ett personligt brev</Link>.
          </p>
        </div>
      </div>
    </section>
  )
}
