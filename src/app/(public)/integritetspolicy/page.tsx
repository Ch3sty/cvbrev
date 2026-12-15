import { Metadata } from 'next';
import PubliktSida from '@/components/publikt/PubliktSida';
import Textmall from '@/components/publikt/innehall/Textmall';
import Link from 'next/link';
import { SALD_PLAN, paketNamn } from '@/lib/plans/plans';

const PREMIUM = paketNamn(SALD_PLAN);

export const metadata: Metadata = {
  title: 'Integritetspolicy | jobbcoach.ai',
  description: 'Läs vår integritetspolicy för att förstå hur jobbcoach.ai samlar in, använder och skyddar dina personuppgifter när du använder vår tjänst.',
  alternates: {
    canonical: '/integritetspolicy',
  },
};

/** Innehållsförteckningen: sidans h2 med id. */
const RUBRIKER = [
  {
    id: "introduktion",
    text: "1. Introduktion"
  },
  {
    id: "vilka-personuppgifter-samlar-vi-in",
    text: "2. Vilka personuppgifter samlar vi in?"
  },
  {
    id: "hur-anvander-vi-dina-personuppgifter",
    text: "3. Hur använder vi dina personuppgifter?"
  },
  {
    id: "delning-av-personuppgifter",
    text: "4. Delning av personuppgifter"
  },
  {
    id: "bli-upptackt",
    text: "5. Bli upptäckt: när du väljer att synas för rekryterare"
  },
  {
    id: "cookies",
    text: "6. Cookies och liknande tekniker"
  },
  {
    id: "datasakerhet",
    text: "7. Datasäkerhet"
  },
  {
    id: "datalagring",
    text: "8. Datalagring"
  },
  {
    id: "dina-rattigheter",
    text: "9. Dina rättigheter"
  },
  {
    id: "andringar-i-denna-integritetspolicy",
    text: "10. Ändringar i denna integritetspolicy"
  },
  {
    id: "kontakta-oss",
    text: "11. Kontakta oss"
  }
];

export default function PrivacyPolicyPage() {
  const lastUpdatedDate = "2026-12-15"; // *** UPPDATERA detta datum när policyn ändras ***

  return (
    <PubliktSida>
      <Textmall titel="Integritetspolicy för jobbcoach.ai" smula="Integritetspolicy" andrad={lastUpdatedDate} rubriker={RUBRIKER}>

        {/* Introduktion */}
        <section>
          <h2 id="introduktion">1. Introduktion</h2>
          <p>
            Välkommen till jobbcoach.ai ("vi", "oss", "vår"). Vi värnar om din integritet och är måna om att skydda dina personuppgifter. Denna integritetspolicy förklarar hur vi samlar in, använder, lagrar, delar och skyddar dina personuppgifter när du besöker vår webbplats (www.jobbcoach.ai) och använder våra tjänster (Tjänsten).
          </p>
          <p>
            Genom att använda Tjänsten godkänner du insamling och användning av information i enlighet med denna policy. Om du inte godkänner villkoren i denna policy, vänligen använd inte Tjänsten.
          </p>
        </section>

        {/* Vilken data samlar vi in? */}
        <section>
          <h2 id="vilka-personuppgifter-samlar-vi-in">2. Vilka personuppgifter samlar vi in?</h2>
          <p>
            Vi kan samla in följande typer av information:
          </p>
          <ul>
            <li>
              <strong>Kontoinformation:</strong> Din e-postadress och ett hashat lösenord för att du ska kunna logga in. Namn och telefonnummer samlas endast in om du frivilligt väljer att ange detta i din profil.
            </li>
            <li>
              <strong>Betalningsrelaterad Information (för {PREMIUM}):</strong> Vi använder den externa och pålitliga betalningstjänsten Stripe.com för att hantera prenumerationer. Vi samlar <strong>inte</strong> in eller lagrar dina kortuppgifter. När en betalning är genomförd via Stripe sparar vi det kund-ID och den prenumerationsstatus (t.ex. aktiv period, om medlemskapet är avslutat) som Stripe tillhandahåller. Detta gör vi för att kunna hantera din tillgång till {PREMIUM}.
            </li>
            <li>
              <strong>CV-filer och Innehåll:</strong> När du laddar upp ett CV sparas den oredigerade originalfilen i en privat lagringshink och en textversion (som du kan redigera i tjänsten) i vår databas hos Supabase. Både databasen och fillagringen ligger i EU, se avsnitt 4.
            </li>
             <li>
              <strong>Jobbannonser och Genererade Brev:</strong> Texten från jobbannonser du klistrar in samt de personliga brev som genereras och eventuellt sparas av dig via Tjänsten.
            </li>
             <li>
              <strong>Viktigt om CV-innehåll och Personuppgifter:</strong> Vi har <strong>ingen avsikt</strong> att samla in eller behandla känsliga personuppgifter (såsom personnummer, fullständig adress, etc.) som finns i ditt CV. <strong>Innan du laddar upp ditt CV ber vi dig ta bort sådana personuppgifter.</strong> Vid uppladdningen godkänner du behandlingen med en kryssruta. Även om du tekniskt kan redigera bort uppgifter i textversionen senare, uppmanar vi dig starkt att göra detta <em>innan</em> uppladdning. Se avsnitt 3 för mer information om varför detta är viktigt.
            </li>
            <li>
              <strong>Användningsdata:</strong> Vi kan samla in information om hur du använder Tjänsten, t.ex. IP-adress, webbläsartyp, vilka sidor du besöker, för att förbättra tjänsten. Användningsstatistiken samlas in med PostHog, som lagrar i EU. Själva tjänsten drivs hos Vercel.
            </li>
            <li>
              <strong>Kommunikation:</strong> Om du kontaktar oss (t.ex. via e-post) kan vi spara korrespondensen för att kunna hjälpa dig.
            </li>
            <li>
              <strong>Erbjudanden och tips på mejl:</strong> Ibland mejlar vi om kampanjer, nya tester och sådant som gör jobbsöket lättare. Nya konton får sådana mejl bara om de kryssat i rutan för det vid registreringen. Du kan när som helst stänga av dem via länken i mejlet eller under Inställningar i din profil. Kvitton och mejl som rör ditt konto skickas oavsett.
            </li>
            <li>
              <strong>Cookies och spårningstekniker:</strong> Se avsnitt 6.
            </li>
          </ul>
        </section>

        {/* Hur använder vi din data? */}
        <section>
          <h2 id="hur-anvander-vi-dina-personuppgifter">3. Hur använder vi dina personuppgifter?</h2>
          <p>
            Vi använder den insamlade informationen för följande ändamål:
          </p>
          <ul>
            <li>
              <strong>För att tillhandahålla Tjänstens kärnfunktion:</strong> Lagra dina CV-filer (original och textversion) och sparade brev. Framför allt använder vi <strong>textinnehållet från ditt (redigerade) CV och texten från jobbannonsen för att skapa personliga brev, analysera CV:t och matcha jobb via Google (Gemini API).</strong>
            </li>
            <li>
              <strong>Viktig information om AI och CV-innehåll:</strong> För att AI:n ska kunna skapa ett relevant och användbart personligt brev, skickas textinnehållet från ditt CV (den redigerbara textversionen) samt texten från jobbannonsen du angett till Google (Gemini API). Innan text ur ditt CV skickas byter vi ut namn, e-postadress, telefonnummer, personnummer, födelsedatum, gatuadress, postnummer och länkar (till exempel till din LinkedIn-profil) mot platshållare, så att de uppgifterna inte följer med. Det gäller personliga brev, inläsningen av ditt CV, CV-analysen, förslagen i CV-byggaren, LinkedIn-optimeringen, jobbmatchningen och dokument du bifogar till Jobbcoachen. Där det färdiga dokumentet behöver uppgifterna sätter vi tillbaka dem hos oss efteråt. En inskannad PDF utan textlager läser vi av själva, på vår egen server i EU (Irland). Sidbilderna skickas aldrig till Google eller någon annan. Maskningen är automatisk: ort maskas inte, och uppgifter som är skrivna på ett ovanligt sätt kan följa med. Det du själv skriver i fritext, till exempel till Jobbcoachen eller i intervjuövningen, skickas som du skrev det. Eftersom vi inte har för avsikt att behandla eller skicka vidare känsliga personuppgifter som du kan ha i ditt CV, är det <strong>avgörande att du följer vår uppmaning och tar bort sådana uppgifter innan du laddar upp.</strong> Vi ansvarar inte för personuppgifter som du själv väljer att lämna kvar i den text som skickas till Google (Gemini API) för generering.
            </li>
            <li>För att hantera ditt konto och din eventuella prenumeration (baserat på information från Stripe).</li>
            <li>För att förbättra och optimera Tjänsten (genom analys av t.ex. användningsdata).</li>
            <li>För att kommunicera med dig (t.ex. svara på supportärenden).</li>
            <li>För att uppfylla legala krav och förhindra missbruk av Tjänsten.</li>
            <li>Vi tränar inga egna AI-modeller på ditt CV, dina brev eller dina svar.</li>
          </ul>
        </section>

        {/* Hur delar vi din data? */}
        <section>
          <h2 id="delning-av-personuppgifter">4. Delning av personuppgifter</h2>
          <p>
            Vi säljer inte dina personuppgifter. Vi kan dela dina uppgifter med noggrant utvalda tredje parter under följande omständigheter:
          </p>
          <ul>
            <li>
              <strong>Tjänsteleverantörer:</strong>
              <ul>
                  <li>
                    <strong>Supabase:</strong> Vår databas och fillagring, där din kontoinformation, CV-filer (original och text), sparade brev, testresultat och annan nödvändig data lagras. Servrarna ligger i EU.
                  </li>
                  <li>
                    <strong>Vercel:</strong> Driften av själva webbplatsen och webbappen. Våra serverfunktioner körs i EU (Irland). Det är där inskannade PDF:er läses av.
                  </li>
                  <li>
                    <strong>Stripe.com:</strong> Vår betalningspartner som säkert hanterar alla betalningstransaktioner för {PREMIUM}. Vi delar endast information som är nödvändig för att identifiera och hantera din prenumeration (t.ex. kund-ID från Stripe).
                  </li>
                  <li>
                    <strong>Google (Gemini API):</strong> Textinnehållet från ditt redigerade CV och jobbannonsen skickas till Googles Gemini API för att skapa personliga brev, CV-analysen och jobbmatchningen. Innan text ur ditt CV skickas byts namn, e-postadress, telefonnummer, personnummer, födelsedatum, gatuadress, postnummer och länkar ut mot platshållare. Inskannade PDF:er läser vi av själva, och sidbilderna skickas inte till Google.
                  </li>
                  <li>
                    <strong>Resend:</strong> Skickar våra mejl, till exempel kvitton, påminnelser och svar från supporten. Resend får din e-postadress och mejlets innehåll.
                  </li>
                  <li>
                    <strong>PostHog:</strong> Användningsstatistik, se avsnitt 6. Lagringen sker i EU.
                  </li>
              </ul>
               <p>Dessa tjänsteleverantörer har endast tillgång till den information som krävs för att utföra sina uppgifter åt oss och är bundna av sina respektive dataskyddsvillkor att skydda din information och inte använda den för andra ändamål.</p>
            </li>
             <li>
              <strong>Legala krav:</strong> Om det krävs enligt lag eller som svar på giltiga förfrågningar från myndigheter.
            </li>
            <li>
              <strong>Affärsöverlåtelse:</strong> Vid en eventuell fusion, förvärv eller försäljning av jobbcoach.ai kan dina uppgifter överföras. Vi meddelar dig i så fall innan detta sker.
            </li>
             <li>
              <strong>Med ditt samtycke:</strong> För andra ändamål endast om vi har ditt uttryckliga samtycke.
            </li>
          </ul>
          {/* Godkänd av ägaren 2026-12-15, ordagrant (personlighetstestets delning). */}
          <p>Delar du ditt resultat sparar vi bara det du valt att visa, tills du tar bort länken eller ditt konto.</p>
        </section>

        {/* Bli upptäckt. Lydelserna godkända av ägaren 2026-11-22, ordagrant. */}
        <section>
          <h2 id="bli-upptackt">5. Bli upptäckt: när du väljer att synas för rekryterare</h2>
          <p>
            Bli upptäckt är frivilligt. Slår du på synligheten visar vi en kandidatprofil för rekryterare, och det gör vi bara med ditt samtycke. Du kan ta tillbaka samtycket när som helst genom att stänga av synligheten. Då försvinner profilen ur kandidatpoolen direkt.
          </p>
          <ul>
            <li>
              <strong>Vilka som ser profilen:</strong> Rekryterare vid företag som vi har kontrollerat och godkänt innan de får tillgång till kandidatpoolen. En rekryterare kan dela profilen med en kollega via en länk som gäller i fjorton dagar. Länken visar det rekryteraren själv ser, aldrig din e-postadress.
            </li>
            <li>
              <strong>Före ditt ja:</strong> Yrkesroll och erfarenhet, titlar, utbildningens nivå och inriktning, kompetenser, språk, region, villkor, din egen presentation och dina verifierade testresultat. Placeringen på ett test visas bara när du ligger över mitten. Styrkor och arbetsstil från personlighetstestet visas bara om du har valt det.
            </li>
            <li>
              <strong>Efter att du tackat ja till en kontaktförfrågan:</strong> Ditt namn och din e-postadress, dina arbetsgivare, också den nuvarande, en kort beskrivning av varje anställning ur ditt CV, lärosäte, examensår och anställningarnas datum. Väljer du Öppen profil visas detta utom e-postadressen redan innan du tackat ja.
            </li>
            <li>
              <strong>Sökning:</strong> Rekryterare kan söka och filtrera på det som visas på profilen, till exempel roll, kompetenser, region och testresultat. Har du valt att visa styrkor och arbetsstil kan de söka på dem också.
            </li>
            <li>
              <strong>Det här visas aldrig:</strong> Ditt CV som fil, ditt foto, dina referenser, telefonnummer, adress och personnummer, testernas råpoäng, personlighetstestets värden, dina brev, analyser och chatthistorik. Ditt löneanspråk visas inte heller. Anger du ett använder vi det bara för att sålla bort förfrågningar som ligger under det.
            </li>
          </ul>
        </section>

        {/* Cookies */}
        <section>
          <h2 id="cookies">6. Cookies och liknande tekniker</h2>
          <p>
            Vi använder cookies och liknande tekniker för att Tjänsten ska fungera korrekt och för att förbättra din användarupplevelse. Detta kan inkludera:
          </p>
           <ul>
               <li><strong>Nödvändiga cookies:</strong> Krävs för grundläggande funktioner som inloggning och sessionshantering.</li>
               <li><strong>Analys (PostHog, lagring inom EU):</strong> Hjälper oss förstå hur Tjänsten används så att vi kan förbättra den, till exempel vilka sidor som besöks och hur många som startar ett test.</li>
           </ul>
           <p>
            Så styr ditt val i cookie-rutan analysen:
          </p>
           <ul>
               <li><strong>Acceptera:</strong> PostHog sparar ett id i en cookie och i din webbläsares lagring, så att vi kan se hur Tjänsten används över flera besök. När du är inloggad kopplas id:t till ditt konto och din e-postadress.</li>
               <li><strong>Innan du har valt:</strong> vi räknar sidvisningar och klick utan cookies och utan att något sparas i din webbläsare. Id:t lever bara så länge fliken är öppen.</li>
               <li><strong>Avvisa:</strong> ingen analys alls. PostHog laddas inte och ingenting om ditt besök skickas dit. Vi sparar bara ditt val, så att vi inte frågar igen.</li>
           </ul>
           <p>
            Du kan ändra ditt val genom att rensa cookies för jobbcoach.ai i din webbläsare, så visas cookie-rutan igen.
          </p>
        </section>

        {/* Datasäkerhet */}
        <section>
          <h2 id="datasakerhet">7. Datasäkerhet</h2>
          <p>
            Säkerheten för dina uppgifter är viktig för oss. Vi använder etablerade tjänsteleverantörer som Supabase och Stripe som vidtar omfattande säkerhetsåtgärder. Så här skyddar vi dina uppgifter i praktiken:
          </p>
          <ul>
            <li>All trafik mellan din webbläsare och Tjänsten går över HTTPS (TLS).</li>
            <li>Lösenord hanteras av Supabase Auth och lagras hashade. Vi ser dem aldrig i klartext.</li>
            <li>Åtkomsten till data styrs per användare med radnivåsäkerhet (Row Level Security) i databasen, så att du bara kommer åt dina egna uppgifter.</li>
            <li>Dina uppladdade CV-filer ligger i en privat lagringshink som inte går att nå utan inloggning.</li>
            <li>Betalningar hanteras av Stripe. Vi ser aldrig ditt kortnummer.</li>
          </ul>
          <p>
            Dock är ingen metod för dataöverföring eller lagring 100% säker. Vi uppmanar dig också att skydda ditt konto med ett starkt lösenord och att följa vår rekommendation om att inte inkludera känsliga personuppgifter i dina uppladdade CV-filer.
          </p>
        </section>

        {/* Datalagring */}
         <section>
          <h2 id="datalagring">8. Datalagring</h2>
          {/* Lydelserna godkända av ägaren 2026-11-22 (docs/beslut-mejl-och-radering-2026-11-22.md).
              Meningarna om appen Testklar, Google Play och RevenueCat är utelämnade tills appen är släppt. */}
          <p>
            Vi lagrar dina uppgifter så länge du har ett konto hos oss. Det gäller din kontoinformation, din prenumerationsstatus (via kund-ID från Stripe) och det du skapar och sparar i Tjänsten. När du raderar kontot tar vi bort det och allt som hör till det. Vad som då blir kvar, och varför, står längre ned i det här avsnittet.
          </p>
          <p>
            Dina uppladdade CV-filer (original och textversion) samt dina sparade personliga brev lagras hos Supabase och är kopplade till ditt konto. Du kan när som helst radera enskilda filer och brev via ditt konto.
          </p>
          <p>
            När du raderar ditt konto under Inställningar tar vi bort kontot och allt som går att knyta till dig: profilen, CV-texter och uppladdade CV-filer, personliga brev, testresultat, sökta tjänster, samtal med Jobbcoachen, sparade intervju- och personlighetssvar, bilagor, profilfoto och vår logg över mejl vi har skickat till dig, med tillhörande händelser. I användningsstatistiken hos PostHog tar vi bort dig och dina händelser. PostHog rensar händelser i omgångar, så det kan ta upp till en vecka innan de är borta. Har du en prenumeration på Jobbcoach Premium som du har köpt på webben avslutas den i samma stund, så att inget mer dras.
          </p>
          <p>
            Några uppgifter blir kvar hos våra leverantörer och i vår säkerhetslogg. Har du betalat hos oss finns ditt namn, den e-postadress du betalade med, kvitton och betalningsunderlag kvar hos vår betalleverantör Stripe. Bokföringslagen kräver att vi sparar det underlaget i sju år. Hos Resend, som skickar våra mejl, finns kopior av de mejl vi har skickat till dig, med din e-postadress och mejlets innehåll. Hos Supabase finns tekniska inloggningsloggar med e-postadress och IP-adress. Resend och Supabase sparar sina loggar under den tid som följer av deras villkor, och vi kan inte radera dem i förväg. I vår egen säkerhetslogg tar vi bort IP-adress och webbläsare. Händelsen och tidpunkten står kvar, utan koppling till ditt konto.
          </p>
          <p>
            När ett konto raderas sparar vi en rad statistik om avslutet, för att förstå varför människor slutar och kunna göra Tjänsten bättre. Raden innehåller vilket kvartal kontot raderades, hur gammalt kontot var, om det hade Jobbcoach Premium vid avslutet och om det någon gång har betalat, hur många CV, personliga brev, genomförda test och sökta tjänster som fanns, hur länge sedan kontot senast användes, om raderingen gjordes på webben eller i appen, och en anledning om du har valt en. Kontots ålder, antalen och tiden sedan senaste aktivitet anges bara i intervall, aldrig som exakta tal. Raden innehåller aldrig något id, ingen e-postadress, ingen IP-adress, inget exakt datum och ingen fritext. Att ange en anledning är frivilligt. Du väljer i så fall ett av sex färdiga alternativ, och raderingen fungerar likadant om du låter bli.
          </p>
          <p>
            Svar du skriver i intervjuprovet i våra artiklar sparas i sju dagar tillsammans med bedömningen, så att du kan hämta hela återkopplingen. Det gäller också när du skapat ett konto och svaret kopplats till det. Efter sju dagar raderas svaret automatiskt. I intervjuprovet sparar vi inte din IP-adress, bara en envägskodad version som används för att begränsa antalet prov per dygn.
          </p>
        </section>

        {/* Dina rättigheter (GDPR) */}
        <section>
          <h2 id="dina-rattigheter">9. Dina rättigheter</h2>
          <p>
            I enlighet med GDPR och annan tillämplig lagstiftning har du rättigheter gällande dina personuppgifter:
          </p>
          <ul>
            <li>Rätt till tillgång, rättelse, radering, begränsning av behandling, invändning mot behandling och dataportabilitet.</li>
            {/* Behåll de mer detaljerade punkterna från förra versionen om du föredrar det */}
          </ul>
           <p>
            Du kan hantera mycket av din information (t.ex. radera CV/brev, uppdatera profil) direkt via dina kontoinställningar. För övriga förfrågningar, vänligen kontakta oss via e-postadressen nedan. Vi kan behöva verifiera din identitet. Du har även rätt att lämna in klagomål till Integritetsskyddsmyndigheten (IMY).
          </p>
        </section>

        {/* Ändringar i policyn */}
        <section>
          <h2 id="andringar-i-denna-integritetspolicy">10. Ändringar i denna integritetspolicy</h2>
          <p>
            Vi kan uppdatera denna policy. Ändringar publiceras här med ett uppdaterat datum högst upp. Vid väsentliga ändringar kan vi även meddela dig via e-post eller via Tjänsten.
          </p>
        </section>

        {/* Kontaktinformation */}
        <section>
          <h2 id="kontakta-oss">11. Kontakta oss</h2>
          <p>
            Om du har frågor om denna integritetspolicy, vänligen kontakta oss:
          </p>
          <ul className="list-none">
            <li>Via e-post: <a href="mailto:support@jobbcoach.ai">support@jobbcoach.ai</a></li>
          </ul>
        </section>

      </Textmall>
    </PubliktSida>
  );
}
