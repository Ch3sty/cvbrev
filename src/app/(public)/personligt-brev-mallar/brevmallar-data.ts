/**
 * Talen, titeln och frågorna på /personligt-brev-mallar. Talen och namnen
 * läses ur brevets katalog, aldrig skrivna för hand.
 *
 * Frågorna är brevskissens nio (version 4) och frågorna ur artikeln
 * personligt-brev-mall-gratis (301 hit i SEO-svepet december 2026),
 * hopslagna där de svarar på samma sak. Svaren säger det som gäller efter
 * svepet (samma formulering som /priser och paketcopyn): ett brev per konto
 * laddas ner gratis i Linne eller Björk, fler nedladdningar ingår i Premium.
 * Två frågor flyttar till artiklar (BREVMALLAR_FAQ_FLYTTAS).
 */
import { brevMallKatalog } from '@/lib/letters/brevmall/katalog'
import { BREV_GALLERI } from '@/app/(public)/exempel/components/galleri-data'
import { SAMMANSLAGNA_SLUGS } from '@/app/(public)/exempel/components/exempel-data'
import { paketKort } from '@/lib/plans/plans'

const KATALOG = brevMallKatalog()

const lista = (n: readonly string[]) => (n.length < 2 ? n.join('') : `${n.slice(0, -1).join(', ')} och ${n[n.length - 1]}`)

export const ANTAL = KATALOG.length
export const GRATIS = KATALOG.filter((k) => k.niva === 'gratis')
export const GRATIS_NAMN = lista(GRATIS.map((k) => k.namn))
export const PREMIUM_ANTAL = ANTAL - GRATIS.length
export const WORD_ANTAL = KATALOG.filter((k) => k.word).length
export const BARA_PDF = ANTAL - WORD_ANTAL
export const EXEMPEL_ANTAL = BREV_GALLERI.filter((y) => !SAMMANSLAGNA_SLUGS.includes(y.slug)).length

export const FAMILJ_NAMN: Record<string, string> = {
  'en-spalt': 'En spalt',
  sidospalt: 'Sidospalt',
  marginal: 'Rubriker i marginalen',
  konstnarlig: 'Konstnärlig',
}

/** Title högst 60 tecken, description 110 till 158 (on-page-standarden). */
export const TITEL = `Personligt brev mall: ${ANTAL} mallar att fylla i, ${GRATIS.length} gratis`
export const BESKRIVNING = `${ANTAL} mallar för personligt brev i samma design som CV-mallarna. ${GRATIS_NAMN} är gratis. Se strukturen i fyra delar och ett brev per yrke.`

export const BREVMALLAR_FAQ = [
  {
    q: 'Är mallarna för personligt brev gratis?',
    a: `${GRATIS_NAMN} är gratis att skriva och spara brev i, och ett brev per konto laddar du ner gratis i dem, som PDF eller Word och utan kortuppgift. Fler nedladdningar och de övriga ${PREMIUM_ANTAL} mallarna ingår i ${paketKort()}. Du provar varje mall med ditt eget brev innan du bestämmer dig.`,
  },
  {
    q: 'Kan jag få mallen som Word-fil?',
    a: `${WORD_ANTAL} av de ${ANTAL} mallarna finns som Word, och alla finns som PDF. De ${BARA_PDF} mallarna med konstnärlig layout finns bara som PDF.`,
  },
  {
    q: 'Finns CV:t i samma design?',
    a: `Ja. Alla ${ANTAL} brevmallar finns som CV i samma design och med samma namn: samma namnhuvud, typsnitt och färg. CV:t och brevet är två egna dokument. Brevet har aldrig foto, även när CV:t har plats för ett.`,
  },
  {
    q: 'Vad ska en bra mall för personligt brev innehålla?',
    a: 'Fyra delar: kontaktuppgifter och hälsningsfras, en inledning som visar varför du söker just det här jobbet, en huvuddel som kopplar din erfarenhet till annonsens viktigaste krav med konkreta exempel, och en avslutning som gör nästa steg lätt. Hela brevet ryms på en A4-sida.',
  },
  {
    q: 'Vilken mall ska jag välja?',
    a: 'Välj samma design som ditt CV, så hänger ansökan ihop. Söker du till en traditionell bransch passar en mall i en spalt, som Linne eller Antikva. Den konstnärliga familjen passar bäst där formen får synas.',
  },
  {
    q: 'Kan jag byta mall när brevet är skrivet?',
    a: 'Ja, du byter mall när du vill. Texten ligger kvar, bara formen ändras.',
  },
  {
    q: 'Vad ska stå överst i brevet?',
    a: 'Ditt namn, mejl och telefon, och datumet. Skriv "Hej" och namnet om du vet vem som läser, annars "Hej rekryterande chef". Undvik "Bästa N.N." och andra ålderdomliga former.',
  },
  {
    q: 'Hur långt ska ett personligt brev vara?',
    a: 'En sida, ungefär 250 till 400 ord. Kortare än så känns ointresserat, längre läses sällan i sin helhet. Ett krav från annonsen per stycke och ett exempel per krav, ungefär 80 till 120 ord per stycke.',
  },
  {
    q: 'Ska jag skicka brevet som PDF eller Word?',
    a: 'PDF, om inte annonsen ber om något annat. Då ser brevet likadant ut hos rekryteraren som hos dig. Döp filen efter dig och företaget, inte "dokument1.pdf".',
  },
  {
    q: 'Passar mallarna alla yrken?',
    a: `Ja. Mallarna är namngivna efter stil, inte yrke, och passar alla yrken. Det som skiljer mellan branscher är tonen: vården och offentlig sektor väntar sig en formell och omsorgsfull ton, bank och juridik en strikt formell, och tech och service tål en mer personlig. Vill du se hur brevet låter i ditt yrke finns ${EXEMPEL_ANTAL} exempel på personligt brev.`,
  },
  {
    q: 'Får jag använda samma mall för flera jobb?',
    a: 'Formen ja, innehållet nej. Layouten, hälsningsfrasen och avslutningens form kan du återanvända. Inledningen, motivationen och kopplingen till annonsens krav skriver du på nytt för varje ansökan. Ett brev som går till tio företag känns igen direkt.',
  },
  {
    q: 'Vad är skillnaden mellan en mall och ett exempel för personligt brev?',
    a: `En mall är formen du fyller: namnhuvud, typsnitt och färg. Ett exempel är ett ifyllt brev för ett visst yrke, där du ser hur någon annan har formulerat sig. Använd båda: exemplet för formuleringarna, mallen för formen. Vi har ${EXEMPEL_ANTAL} exempel, gratis att läsa.`,
  },
  {
    q: 'Vad är problemet med gratismallar med hakparenteser?',
    a: 'En mall med "[Beskriv din erfarenhet här]" ger dig en formaterad ram men inget innehåll. Du sitter kvar med samma tomma sida som innan. Det som hjälper är ett exempel för ditt yrke, eller ett förslag skrivet på din annons som du sedan ändrar.',
  },
] as const

/**
 * Artikelns frågor som inte handlar om mallar. De flyttar till artiklarna
 * som äger ämnet (spår C), texten ordagrant ur personligt-brev-mall-gratis.
 */
export const BREVMALLAR_FAQ_FLYTTAS = [
  {
    till: '/artiklar/skriva-personligt-brev-guide',
    q: 'Funkar AI-genererade brev, eller känns de igen?',
    a: "AI-skrivna brev har mönster som rekryterare lärt sig känna igen: jämn meningslängd, generiska fraser som 'jag är passionerad', för perfekt grammatik. Använd AI som utgångspunkt, men skriv om i din egen ton innan du skickar. Vi har en separat artikel om hur du undviker AI-fällan.",
  },
  {
    till: '/artiklar/skriva-personligt-brev-guide',
    q: 'Vad ska jag göra om jag byter karriär och inte har direkt erfarenhet?',
    a: 'Fokusera på överförbara färdigheter och konkreta projekt från ditt tidigare yrke. En lärare som söker HR-roll kan lyfta erfarenhet av svåra samtal, konflikthantering och facklig roll. En egenföretagare som söker anställning kan lyfta budgetansvar, projektledning och kundkontakt. Mallen är samma, men huvuddelen formuleras med fokus på vad du kan bidra med, inte på det yrke du lämnar.',
  },
] as const
