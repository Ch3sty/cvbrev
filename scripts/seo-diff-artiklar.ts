/**
 * SEO-spärren för den visuella linjen (docs/design/analys-artiklar-2026-09-23.html,
 * avsnitt 3, punkt 9).
 *
 * Tar ett avtryck av allt Google läser på de 20 mest klickade artiklarna i
 * Search Console plus de publika ytor som ritas om (startsidan, listan,
 * verktygssidorna, Funktioner, Om oss, Priser), och jämför två avtryck.
 *
 *   npx tsx scripts/seo-diff-artiklar.ts ta --port 8300 --ut docs/qa/seo-diff/fore.json
 *   npx tsx scripts/seo-diff-artiklar.ts jamfor --fore docs/qa/seo-diff/fore.json --efter docs/qa/seo-diff/efter.json
 *   npx tsx scripts/seo-diff-artiklar.ts ta --bas https://www.jobbcoach.ai --ut docs/qa/seo-diff/publikt-v2-fore.json
 *
 * Publikt v2 (spec del A avsnitt 8): --bas tar avtrycket mot en annan värd än
 * localhost, avtrycket bär FAQ-frågorna och ordantalet i main, och sidorna i
 * PUBLIKT_V2 har den hårda regeln (rubriker med text och nivå, FAQ, ord).
 *
 * Per sida: h1, title, meta description, canonical, h2 och h3 med id, alla
 * interna länkar, alla JSON-LD-block (dateModified sätts vid bygge och
 * nollas), och första bilden i innehållet (src och alt).
 *
 * Länkarna delas i innehåll och ram. Ramen är den publika headern och
 * footern, som ritas om enligt analysen 22 september och därför får ändras;
 * deras skillnader skrivs ut men fäller inte grinden. I innehållet får inga
 * länkar försvinna. Nya länkar (ett paket i tillägg) redovisas men är
 * tillåtna.
 *
 * Rubriker i reklamkorten får försvinna ur rubrikträdet (spärrlistan punkt 3:
 * reklamkortens rubriker ska inte vara h2/h3). De listas i TILLATNA_RUBRIKER.
 *
 * Grinden: exit 1 om något utanför de tillåtna skillnaderna ändrats.
 */
import fs from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';
import matter from 'gray-matter';
import { GRANSKARE_ORGANISATION, UTGIVARE_ORGANISATION } from '../src/lib/seo/granskare';
import { KLUSTER_ETIKETT } from '../src/components/publikt/innehall/artikel-kluster';

type Rubrik = { tag: string; id: string; text: string };

interface Avtryck {
  path: string;
  status: number;
  h1: string[];
  title: string;
  description: string;
  canonical: string;
  ogImage: string;
  robots: string;
  rubriker: Rubrik[];
  lankar: string[];
  ramLankar: string[];
  jsonLd: string[];
  forstaBild: { src: string; alt: string } | null;
  /** Alla bilder i innehållet utom ramen (src och alt), för BILD_BYTT. Saknas i äldre avtryck. */
  bilder?: Array<{ src: string; alt: string }>;
  /** FAQ-frågorna: summary-texterna i innehållet och FAQPage.mainEntity[].name (publikt v2, del A 8.2). */
  faq?: string[];
  /** Antal ord i main utom ramen, efter att skript, stil och aria-hidden tagits bort (del B 4.2). */
  ord?: number;
}

/**
 * Publikt v2 (docs/design/spec-publikt-v2-del-a-2026-10-12.md, avsnitt 8):
 * på de här sidorna gäller den hårda regeln. Varje h2 och h3 ska finnas kvar
 * med samma text och nivå (ordning och id får ändras), varje FAQ-fråga ska
 * finnas kvar och ordantalet i main får inte sjunka mer än 2 procent.
 */
const PUBLIKT_V2 = new Set([
  '/',
  '/priser',
  '/funktioner',
  '/verktyg/rekryteringstester',
  '/verktyg/personligt-brev',
  '/verktyg/jobbmatchning',
  '/verktyg/cv-analys',
  '/verktyg/skapa-cv',
  '/verktyg/cv-mallar',
  '/verktyg/linkedin-optimering',
  '/verktyg/bli-upptackt',
  '/verktyg/jobbcoachen',
  '/verktyg/personlighetstest',
]);

/**
 * Publikt v2 del B (docs/design/spec-publikt-v2-del-b-2026-10-12.md, avsnitt 4):
 * innehållssidorna. Samma hårda regel som del A (rubriker med text och nivå,
 * FAQ, ord), och artiklarna dessutom med rubrikträdets ordning och id.
 */
function delB(sida: string): boolean {
  return (
    sida.startsWith('/artiklar') ||
    sida.startsWith('/cv-exempel') ||
    sida.startsWith('/personligt-brev-exempel') ||
    sida.startsWith('/rakna-ut') ||
    ['/om-oss', '/for-rekryterare', '/kontakt', '/hjalpcenter', '/integritetspolicy', '/anvandarvillkor'].includes(sida)
  );
}

/**
 * Fler sidor med den hårda regeln, ur nyckeln HARD_SIDOR i
 * scripts/seo-baslinje/*-undantag.json (publikt omgång 3, 2026-11-22: /cv-mallar
 * med yrkessidorna, /exempel, /jobbkartan med flera låg utanför). prefix: true
 * gäller sidan och allt under den. Datum och skäl krävs, som för övriga nycklar.
 */
const HARD_SIDOR: Array<{ path: string; prefix?: boolean; datum: string; skal: string }> = [];

function hard(sida: string): boolean {
  const sokvag = sida.split(/[?#]/)[0];
  const extra = HARD_SIDOR.some((h) => sokvag === h.path || (h.prefix === true && sokvag.startsWith(h.path + '/')));
  return PUBLIKT_V2.has(sida) || delB(sida) || extra;
}

/** Största tillåtna minskningen av ordantalet i main, i procent. */
const ORD_TOLERANS = 2;

/**
 * Tillåtna skillnader i JSON-LD per sida (del A 8.2 punkt 6), med datum och
 * skäl. nya: nya block får tillkomma. andrade: block av de här typerna får
 * ändra innehåll, men typerna ska vara desamma före och efter.
 */
const LD_UNDANTAG: Array<{ path: string; datum: string; skal: string; nya?: boolean; andrade?: string[]; /** Blocktyper som får tas bort helt (omtaget v3: HowTo). */ bort?: string[] }> = [
  {
    path: '/',
    datum: '2026-10-12',
    skal: 'Publikt v2 våg 2: startsidan får Organization, WebSite och FAQPage (del A 5.1). Live saknar JSON-LD.',
    nya: true,
  },
  {
    path: '/verktyg/rekryteringstester',
    datum: '2026-10-12',
    skal:
      'Ägarbeslut 1 i del A avsnitt 10: FAQ-svaren om verbalt och numeriskt läser testConfigs tal för träningspassen och nämner övningsprovet separat. Frågetexterna är oförändrade.',
    andrade: ['FAQPage', 'HowTo', 'WebApplication'],
  },
  {
    path: '/priser',
    datum: '2026-10-12',
    skal: 'SEO-granskningen våg 1–3, punkt 3: Nivåkollen skrivs som produktnamn i FAQ-svaret om att börja gratis. Frågorna oförändrade.',
    andrade: ['FAQPage'],
  },
  {
    path: '/verktyg/jobbmatchning',
    datum: '2026-10-12',
    skal: 'Publikt v2 våg 4 (del A 5.5): FAQ-svaren läser FREE_TIER_JOB_LIMIT och JOB_MATCHES_PER_RUN, och "feed" blir "lista". Frågorna oförändrade.',
    andrade: ['FAQPage'],
  },
  {
    path: '/funktioner',
    datum: '2026-10-12',
    skal: 'Ägarbeslut 8 i del A avsnitt 10: /funktioner får FAQPage ur samma fem frågor som syns på sidan.',
    nya: true,
  },
];

/**
 * Rubriker som fått ny text efter ägarbeslut. Den gamla får försvinna bara
 * om den nya finns på samma nivå i efter-avtrycket.
 */
const RUBRIK_BYTT: Array<{ path: string; fore: string; efter: string; datum: string; skal: string }> = [
  {
    path: '/verktyg/personligt-brev',
    fore: 'h2 7 mallar, en för varje bransch',
    efter: 'h2 7 mallar för personliga brev',
    datum: '2026-10-12',
    skal: 'Ägarbeslut 2026-10-12, sakfel: mallarna är inte en per bransch. Ordet mallar står kvar och rubriken bär sökordet.',
  },
  {
    path: '/for-rekryterare',
    fore: 'h2 Från sökning till anställning',
    efter: 'h2 Så funkar det, steg för steg',
    datum: '2026-10-12',
    skal: 'Ägarbeslut 4 i del B: H2 "Från sökning till anställning" stod två gånger. Den första står kvar, den andra får en egen rubrik.',
  },
  {
    path: '/for-rekryterare',
    fore: 'h3 Dela med din hiring manager',
    efter: 'h3 Dela med din rekryterande chef',
    datum: '2026-10-12',
    skal: 'Ägarbeslut 9 i del B: svenska facktermer, "hiring manager" blir "rekryterande chef".',
  },
];

/**
 * Rubriker som får försvinna utan ersättare (en dubblett), med datum och skäl.
 * Matchas som "nivå text" och tar bort en förekomst.
 */
/**
 * Nya rubriker i artiklar som godkänts (analysen 2026-11-08: logiska-tester
 * fördjupades). I artiklarna fäller annars varje ny h2/h3. Rubriken anges som
 * "h2#id text", samma form som i jämförelsen. Befintliga rubriker ska ligga
 * kvar i samma ordning.
 */
const RUBRIK_NY: Array<{ path: string; rubrik: string; datum: string; skal: string }> = [];

/**
 * Länkar som får försvinna ur en artikels innehåll, med skäl. Gäller bara
 * kortlistan Läs vidare (relaterade artiklar väljs automatiskt efter taggar
 * och datum, så nya artiklar tränger undan äldre). Analysen 2026-11-08.
 */
const LANK_BORTA: Array<{ path: string; lank: string; datum: string; skal: string }> = [];

const RUBRIK_BORTA: Array<{ path: string; rubrik: string; datum: string; skal: string }> = [
  {
    path: '/kontakt',
    rubrik: 'h2 Skicka ett meddelande',
    datum: '2026-10-12',
    skal: 'Del B 4.4 och ägarbeslut 10: formulärets H2 stod två gånger. En står kvar.',
  },
];

/** H1 som fått ny text efter ägarbeslut. */
const H1_BYTT: Array<{ path: string; fore: string; efter: string; datum: string; skal: string }> = [
  {
    path: '/kontakt',
    fore: 'Vi svarar på dina frågorKontakta oss',
    efter: 'Vi svarar på dina frågor',
    datum: '2026-10-12',
    skal: 'Del B 3.8: kickern "Kontakta oss" låg inne i h1 utan mellanrum. Den första delen står kvar som h1, kickern flyttar ut.',
  },
];

/**
 * Title och description som får bytas. Sedan 2026-11-22 (SEO:s uppföljning
 * 7.3) kräver raden texten efter bytet, `efter`, och prövar `fore` när den
 * står. En gammal rad släpper alltså inte igenom ett senare, oavsiktligt byte
 * på samma sida. En rad utan `efter` godkänner inget byte. Raderna från före
 * 2026-11-22 fick `efter` ur avtrycket mot live samma dag
 * (docs/qa/seo-diff/publikt-omgang3-efter-live-5.json).
 */
type MetaBytt = { path: string; falt: 'title' | 'description'; fore?: string; efter?: string; datum: string; skal: string };
const META_EFTER_2026_11_22: Record<string, { title: string; description: string }> = {
  '/kontakt': {
    title: 'Kontakta oss | Jobbcoach.ai',
    description: 'Har du en fråga om ditt konto, en funktion eller ett samarbete? Skicka ett meddelande här eller mejla oss, så svarar vi inom ett par vardagar.',
  },
  '/hjalpcenter': {
    title: 'Hjälpcenter | Jobbcoach.ai',
    description: 'Hjälp med Jobbcoach.ai: kom igång med kontot, skapa och redigera personliga brev, hantera betalning och prenumeration. Hittar du inte svaret, kontakta oss.',
  },
};
const META_BYTT: MetaBytt[] = (
  ['/kontakt', '/hjalpcenter'] as const
).flatMap((p) =>
  (['title', 'description'] as const).map((falt): MetaBytt => ({
    path: p,
    falt,
    efter: META_EFTER_2026_11_22[p][falt],
    datum: '2026-10-12',
    skal: 'Ägarbeslut 10 i del B: sidan ärvde startsidans title och description och får egna.',
  }))
).concat([
  {
    path: '/funktioner',
    falt: 'description',
    efter: 'Alla verktyg för jobbsöket: rekryteringstester, CV-analys, CV-mallar, personliga brev, jobbmatchning och Jobbcoachen. Byggt för svensk arbetsmarknad.',
    datum: '2026-10-12',
    skal: 'Ägarkrav korrekta termer (SEO-granskningen av del A): "Åtta verktyg" stämde inte, nu "Alla verktyg för jobbsöket:" med rekryteringstester först.',
  },
]);

const TERMER = 'ägarkrav korrekta termer';

/** FAQ-frågor som fått ny text (synligt och i FAQPage), med datum och skäl. */
const FAQ_BYTT: Array<{ path: string; fore: string; efter: string; datum: string; skal: string }> = [
  ...[
    ['Hur fungerar Karriärguiden?', 'Hur fungerar Jobbcoachen?'],
    ['Vilka källor använder Karriärguiden?', 'Vilka källor använder Jobbcoachen?'],
    ['Är det gratis att använda Karriärguiden?', 'Är det gratis att använda Jobbcoachen?'],
    ['Kan jag dela mitt CV med Karriärguiden?', 'Kan jag dela mitt CV med Jobbcoachen?'],
  ].map(([fore, efter]) => ({ path: '/verktyg/jobbcoachen', fore, efter, datum: '2026-10-12', skal: TERMER })),
  {
    path: '/verktyg/cv-mallar',
    fore: 'Är mallarna mobile-friendly när jag bygger CV:t?',
    efter: 'Är mallarna mobilanpassade när jag bygger CV:t?',
    datum: '2026-10-12',
    skal: TERMER,
  },
];

/** Interna länkar som pekats om, med datum och skäl. */
const LANK_BYTT: Array<{ path: string; fore: string; efter: string; datum: string; skal: string }> = [
  {
    path: '/funktioner',
    fore: '/dashboard/cv-mallar',
    efter: '/verktyg/cv-mallar',
    datum: '2026-10-12',
    skal: 'SEO-granskningen av del A: "Välj en mall" pekade in i det inloggade läget.',
  },
];

/** Ändrade JSON-LD-typer efter ägarkravet om termer (2026-10-12). Slås ihop med LD_UNDANTAG per sida. */
const LD_TERMER: Array<{ path: string; andrade: string[]; skal: string }> = [
  { path: '/verktyg/jobbcoachen', andrade: ['WebApplication', 'HowTo', 'FAQPage'], skal: '"Karriärguiden" blir "Jobbcoachen" i namn, steg och FAQ, och "(Källa N) inline" blir "direkt i texten".' },
  { path: '/verktyg/personligt-brev', andrade: ['HowTo'], skal: 'Steget "Välj mall och ton": "Sju mallar och sex tonlägen, från professionellt till entusiastiskt."' },
  { path: '/verktyg/cv-analys', andrade: ['WebApplication', 'HowTo'], skal: '"before/after" blir "före och efter".' },
  { path: '/verktyg/skapa-cv', andrade: ['WebApplication', 'HowTo', 'FAQPage'], skal: '"live-preview" blir "förhandsvisning", "auto-save" och "mobile-friendly" blir svenska.' },
  { path: '/verktyg/jobbmatchning', andrade: ['WebApplication', 'HowTo', 'FAQPage'], skal: '"matchnings-procent" blir "matchning i procent".' },
  { path: '/verktyg/cv-mallar', andrade: ['HowTo', 'FAQPage'], skal: 'HowTo läses ur samma data som de synliga stegen; FAQ-frågan "mobile-friendly" blir "mobilanpassade".' },
];

function ldUndantag(sida: string): { datum: string; skal: string; nya?: boolean; andrade?: string[]; bort?: string[] } | undefined {
  // Flera vågor kan ha undantag för samma sida (till exempel 2026-11-08 och
  // 2026-11-09): de slås ihop, typerna som får ändras läggs samman.
  const alla = LD_UNDANTAG.filter((u) => u.path === sida);
  const bas = alla.length <= 1
    ? alla[0]
    : {
        datum: alla.map((u) => u.datum).sort().join(' och '),
        skal: alla.map((u) => `${u.datum}: ${u.skal}`).join(' '),
        nya: alla.some((u) => u.nya),
        andrade: [...new Set(alla.flatMap((u) => u.andrade ?? []))],
        bort: [...new Set(alla.flatMap((u) => u.bort ?? []))],
      };
  const termer = LD_TERMER.find((u) => u.path === sida);
  if (!termer) return bas;
  return {
    datum: '2026-10-12',
    skal: [bas?.skal, `${TERMER}: ${termer.skal}`].filter(Boolean).join(' '),
    nya: bas?.nya,
    andrade: [...new Set([...(bas?.andrade ?? []), ...termer.andrade])],
    bort: bas?.bort,
  };
}

/**
 * Metadata som får tillkomma där den saknades (tom före, satt efter). Också ur
 * nyckeln META_TILLAGD i *-undantag.json. `efterBorjar` kräver att det nya
 * värdet (för og:image utan värd och frågesträng) börjar så.
 */
const META_TILLAGD: Array<{ path: string; falt: 'canonical' | 'ogImage'; efterBorjar?: string; datum: string; skal: string }> = [
  {
    path: '/',
    falt: 'canonical',
    datum: '2026-10-12',
    skal: 'SEO-granskningen våg 1–3, punkt 6: startsidan saknade canonical, nu https://www.jobbcoach.ai/.',
  },
];

/**
 * Artikelbilden bytt till en ny fil (docs/design/koncept-artikelbilder-2026-11-14.md,
 * avsnitt 6): bara og:image från gammal till ny src, samma byte inne i JSON-LD,
 * och första bildens src och alt får ändras. robots får få max-image-preview:large
 * (samma omgång). Allt annat jämförs som vanligt. Laddas ur
 * scripts/seo-baslinje/artikelbilder-v2-<datum>-undantag.json, nyckeln BILD_BYTT.
 */
const BILD_BYTT: Array<{ path: string; gammal: string; ny: string; datum: string; skal: string }> = [];

/**
 * Bara og:image bytt till en annan fil med samma motiv (delningsbilderna
 * 2026-11-22: WebP blev JPG i 1200 × 630, src/lib/delningsbild.ts). Gäller
 * enbart fältet ogImage, med exakt gammal och ny adress (utan värd och
 * frågesträng). Sidans bilder, första bild och JSON-LD jämförs som vanligt.
 * Nyckeln OG_BILD_BYTT i *-undantag.json.
 */
const OG_BILD_BYTT: Array<{ path: string; gammal: string; ny: string; datum: string; skal: string }> = [];

/**
 * Författarens porträtt bytt, när en omskrivning ger nya taggar och därmed en
 * annan författare ur src/lib/authors.ts. Ett undantag per sida med exakt
 * gammal och ny src; gäller bara första bilden. Laddas ur nyckeln
 * FORFATTARE_BYTT i *-undantag.json. Artikelbildens byte (BILD_BYTT) är
 * strikt: första bilden får bara bli /images/artiklar/<samma slug>-v<n>.webp
 * med frontmatterns imageAlt.
 */
const FORFATTARE_BYTT: Array<{ path: string; gammal: string; ny: string; datum: string; skal: string }> = [];

/**
 * En sida som avsiktligt blivit en permanent omdirigering (mallsatsningen
 * 2026-11-16: /cv-mallar/start 308:ar till /cv-mallar/prova). Undantaget
 * kräver att efter-avtrycket har exakt den nya statusen; resten av sidans
 * jämförelse hoppas över eftersom en omdirigering inte har något innehåll.
 * Nyckeln STATUS_BYTT i *-undantag.json.
 */
const STATUS_BYTT: Array<{ path: string; fore: number; efter: number; mal: string; datum: string; skal: string }> = [];

/**
 * Ett enda fält som får tillkomma i JSON-LD-block av en viss typ (2026-12-21:
 * citation i BlogPosting på artiklarna med granskningsruta). Fältet får inte
 * finnas i något före-block av samma typ, och tas bort ur efter-blocken innan
 * jämförelsen, så att allt annat i blocket måste vara byte-identiskt. Gäller
 * före de breda LD_UNDANTAG-typerna. citation måste vara en lista med
 * CreativeWork som har name och https-adress. Nyckeln LD_FALT_TILLAGT i
 * *-undantag.json.
 */
const LD_FALT_TILLAGT: Array<{ path: string; typ: string; falt: string; datum: string; skal: string }> = [];

/**
 * En sida som skrivits om enligt en beslutad plan (omtaget v3 2026-12-28):
 * de uppräknade fälten (rubriker, lankar, faq, forstaBild) jämförs inte
 * strikt utan redovisas, med borttagna rubrik-id:n och länkar utskrivna så
 * att granskaren kan pröva dem mot planen. title, description, h1, canonical,
 * robots och JSON-LD jämförs som vanligt (META_BYTT, H1_BYTT, LD_UNDANTAG).
 * Nyckeln OMSKRIVEN i *-undantag.json.
 */
const OMSKRIVEN: Array<{ path: string; falt: Array<'rubriker' | 'lankar' | 'faq' | 'forstaBild' | 'ord'>; datum: string; skal: string }> = [];

/**
 * Kända tekniska ändringar i JSON-LD på många sidor (teknisk SEO 2026-12-28,
 * punkt 2 och 10). Före-blocken skrivs om på exakt de sätten innan
 * jämförelsen, så att allt annat i blocken måste vara oförändrat:
 *   wordCount: BlogPosting.wordCount tas bort
 *   articleSection: BlogPosting.articleSection "Career Advice" blir klustrets
 *     svenska etikett (efter-värdet måste vara en av KLUSTER_ETIKETT)
 *   organisation: author och publisher med ORGANISATION_ID blir de nya
 *     konstanterna i src/lib/seo/granskare.ts
 * monster är ett reguljärt uttryck för sökvägen. Nyckeln LD_TEKNISK i *-undantag.json.
 */
const LD_TEKNISK: Array<{ monster: string; andringar: Array<'wordCount' | 'articleSection' | 'organisation'>; datum: string; skal: string }> = [];

function ldTeknisk(sida: string, fore: string[], efter: string[]): { block: string[]; rader: string[] } {
  const regler = LD_TEKNISK.filter((r) => new RegExp(r.monster).test(sida));
  if (!regler.length) return { block: fore, rader: [] };
  const andringar = new Set(regler.flatMap((r) => r.andringar));
  const efterBp = efter.map((b) => { try { return JSON.parse(b); } catch { return null; } }).find((d) => d?.['@type'] === 'BlogPosting');
  const etiketter = new Set(Object.values(KLUSTER_ETIKETT));
  const rader = new Set<string>();
  const block = fore.map((b) => {
    let d: Record<string, unknown>;
    try { d = JSON.parse(b); } catch { return b; }
    if (!d || d['@type'] !== 'BlogPosting') return b;
    if (andringar.has('wordCount') && 'wordCount' in d) { delete d.wordCount; rader.add('BlogPosting.wordCount borttaget'); }
    if (andringar.has('articleSection') && d.articleSection === 'Career Advice' && efterBp && etiketter.has(efterBp.articleSection)) {
      d.articleSection = efterBp.articleSection; rader.add(`BlogPosting.articleSection Career Advice → ${efterBp.articleSection}`);
    }
    if (andringar.has('organisation')) {
      const id = UTGIVARE_ORGANISATION['@id'];
      const a = d.author as Record<string, unknown> | undefined;
      const p = d.publisher as Record<string, unknown> | undefined;
      if (a?.['@id'] === id) { d.author = GRANSKARE_ORGANISATION; rader.add('author: ren referens till Organization-noden'); }
      if (p?.['@id'] === id) { d.publisher = UTGIVARE_ORGANISATION; rader.add('publisher: logo /icon.png och publishingPrinciples'); }
    }
    return JSON.stringify(stabil(d));
  });
  return { block: block.sort(), rader: [...rader].map((r) => `${r} (${regler.map((x) => x.datum).join(', ')})`) };
}

/** Är src artikelbilden i version n för sidans egen slug? */
function arArtikelbildV(sida: string, src: string | undefined): boolean {
  if (!src) return false;
  const prefix = `/images/artiklar/${sida.replace(/^\/artiklar\//, '')}-v`;
  return src.startsWith(prefix) && /^\d+\.webp$/.test(src.slice(prefix.length));
}

/** robots som bara fått max-image-preview:large (och index, follow) är samma sida för sök. */
function robotsBaraBildstorlek(fore: string, efter: string): boolean {
  const delar = (v: string) => new Set(v.split(',').map((x) => x.trim()).filter(Boolean));
  const f = delar(fore);
  const e = delar(efter);
  if (![...f].every((x) => e.has(x))) return false;
  return [...e].filter((x) => !f.has(x)).every((x) => ['index', 'follow', 'max-image-preview:large'].includes(x));
}

/**
 * Sidor vars baslinje tagits om, med skälet. Allt annat i fore.json är
 * avtrycket från orört läge 23 september.
 */
const BASLINJE_OMTAGEN: Array<{ path: string; datum: string; skal: string }> = [
  {
    path: '/verktyg/bli-upptackt',
    datum: '2026-09-23',
    skal:
      'Ägarbeslut: synligheten för rekryterare ingår i Allt, och texten ska säga det. Service-schemat (price 0, "Gratis att synas") och FAQPage-schemat fick en fråga om vad det kostar. h1, title, description och canonical oförändrade.',
  },
  {
    path: '/verktyg/linkedin-optimering',
    datum: '2026-09-23',
    skal:
      'Ägarbeslut: LinkedIn-optimeringen ingår i CV-veckan och Allt, gratisnivån har ingen optimering. WebApplication-schemats offer, HowTo-schemats estimatedCost och FAQPage-svaret om kostnaden sa "en gratis optimering i veckan". Omtagen igen 2026-09-23 (Räkna ut-omgången, del 1): WebApplication- och HowTo-schemat hade det gamla produktnamnet "Karriärguidens AI" och anglicismerna Split-view, branschkeywords, score-rapport och copy-paste, och FAQ-frågan hette "Vad är ATS-keywords på LinkedIn?". Bytt till Jobbcoach.ai och svenska facktermer (rekryteringssystem (ATS), nyckelord, delad vy). h1, title, description och canonical oförändrade.',
  },
]

/**
 * Undantag per sidtyp i egna filer, scripts/seo-baslinje/*-undantag.json, så
 * att vågorna i del B inte krockar i det här skriptet. Varje fil kan ha
 * nycklarna nedan med samma form som listorna ovan (datum och skäl krävs).
 */
function lasUndantagsfiler() {
  const dir = 'scripts/seo-baslinje'
  if (!fs.existsSync(dir)) return
  for (const fil of fs.readdirSync(dir).filter((f) => f.endsWith('-undantag.json'))) {
    const d = JSON.parse(fs.readFileSync(path.join(dir, fil), 'utf8')) as Record<string, unknown[]>
    const lagg = <T,>(mal: T[], nyckel: string) => {
      for (const post of (d[nyckel] ?? []) as T[]) mal.push(post)
    }
    lagg(LD_UNDANTAG, 'LD_UNDANTAG')
    lagg(RUBRIK_BYTT, 'RUBRIK_BYTT')
    lagg(RUBRIK_BORTA, 'RUBRIK_BORTA')
    lagg(RUBRIK_NY, 'RUBRIK_NY')
    lagg(LANK_BORTA, 'LANK_BORTA')
    lagg(H1_BYTT, 'H1_BYTT')
    lagg(META_BYTT, 'META_BYTT')
    lagg(META_TILLAGD, 'META_TILLAGD')
    lagg(FAQ_BYTT, 'FAQ_BYTT')
    lagg(LANK_BYTT, 'LANK_BYTT')
    lagg(BASLINJE_OMTAGEN, 'BASLINJE_OMTAGEN')
    lagg(BILD_BYTT, 'BILD_BYTT')
    lagg(OG_BILD_BYTT, 'OG_BILD_BYTT')
    lagg(FORFATTARE_BYTT, 'FORFATTARE_BYTT')
    lagg(STATUS_BYTT, 'STATUS_BYTT')
    lagg(LD_FALT_TILLAGT, 'LD_FALT_TILLAGT')
    lagg(HARD_SIDOR, 'HARD_SIDOR')
    lagg(OMSKRIVEN, 'OMSKRIVEN')
    lagg(LD_TEKNISK, 'LD_TEKNISK')
  }
}
lasUndantagsfiler()

function arg(namn: string, fallback?: string): string | undefined {
  const i = process.argv.indexOf('--' + namn);
  return i >= 0 ? process.argv[i + 1] : fallback;
}

/** Fast lista om GSC-urvalet saknas: topp 20 artiklar 23 september. */
const FAST_TOPP20 = [
  'logiska-tester',
  'styrkor-svagheter-intervju',
  'kompetensbaserad-intervju-star-metoden',
  'motivationsbrev-exempel',
  'kompetensbaserade-intervjufragor',
  'angest-infor-nytt-jobb',
  'hur-ofta-byta-jobb',
  'ljuga-i-cv',
  'personligt-brev-butik',
  'rotation-test-guide',
  'arbetsgivarintyg-tjanstgoringsbetyg',
  'numeriskt-test-guide',
  'personlighetstest-jobb-guide',
  'personligt-brev-kompetenser-egenskaper',
  'soka-jobb-via-mail',
  'ats-vanligt-cv',
  'personligt-brev-avslutning-exempel',
  'personligt-brev-folkhogskola',
  'cover-letter-sverige',
  'cv-exempel-student-nyexaminerad',
].map((s) => `/artiklar/${s}`);

/** Publika ytor som ritas om i samma omgång. h1, title och description får inte ändras. */
const OVRIGA = [
  '/',
  '/verktyg/personlighetstest',
  '/artiklar',
  '/artiklar?tag=cv',
  '/funktioner',
  '/om-oss',
  '/priser',
  '/verktyg/cv-analys',
  '/verktyg/cv-mallar',
  '/verktyg/skapa-cv',
  '/verktyg/personligt-brev',
  '/verktyg/jobbmatchning',
  '/verktyg/jobbcoachen',
  '/verktyg/rekryteringstester',
  '/verktyg/linkedin-optimering',
  '/verktyg/bli-upptackt',
  // Räkna ut-hubben och de nio kalkylatorerna, omritade i linjen 2026-09-23.
  '/rakna-ut',
  '/rakna-ut/felrekrytering',
  '/rakna-ut/lon-efter-skatt',
  '/rakna-ut/loneforhandling',
  '/rakna-ut/semesterersattning',
  '/rakna-ut/sourcing',
  '/rakna-ut/timlon-till-manadslon',
  '/rakna-ut/traffsakerhet',
  '/rakna-ut/uppsagningstid',
  '/rakna-ut/vad-kostar-en-anstalld',
  // Artiklar med showcase (CV-kluster), så att showcasens byte också prövas.
  '/artiklar/cv-exempel-yrken',
  '/artiklar/bra-cv-guide',
];

/**
 * Rubriker som satt i reklamkort och ramkomponenter och som enligt
 * spärrlistan punkt 3 ska ut ur rubrikträdet. Matchas som början av texten.
 */
const TILLATNA_RUBRIKER = [
  'Välj spåret du söker på',
  'Profil',
  'Hittade du inte vad du sökte?',
  'Relaterade artiklar',
  'Innehållsförteckning',
  'Mallar som ökar dina chanser',
  'Sidfot',
  // ArticleClusterCTA och ClusterFinalCTA före linjen (inline h3, slutkort h2).
  'Gör testet innan arbetsgivaren gör det',
  'Träna svaret innan du sitter i rummet',
  'Skriv ditt brev på fem minuter',
  'Bygg CV:t på en av våra mallar',
];

/**
 * h1 som satt i showcasens statiska reserv (exempelpersonens namn i ett
 * h1 inuti brödtexten). De är inte artikelns rubrik och får försvinna.
 */
const TILLATNA_H1 = ['Erik Lindberg', 'Maria Johansson'];

/** Komponenttäckning för artikelmallen (del B 4.1): howto, tabell, bild mitt i texten, showcase, karriär utan produkt. */
const DEL_B_ARTIKLAR_EXTRA = [
  // howto:
  'arbetsintervju-guide',
  'bra-cv-guide',
  'byta-karriar-jobbsokande-guide',
  'cv-bild-guide',
  // hur-skriver-man-ett-personligt-brev slogs ihop med målsidan 2026-12-03 (308), som har samma howto-del.
  'skriva-personligt-brev-guide',
  'online-cv-byggare-gratis',
  'saga-upp-sig',
  'vad-ar-ett-cv',
  'cover-letter-sverige',
  // tabell
  'bakgrundskontroll-vid-anstallning',
  'deduktivt-induktivt-test',
  'loneforhandling',
  'verbalt-test-guide',
  'europass-cv',
  // CustomImage mitt i texten
  'beratta-om-dig-sjalv-intervju',
  'kroppssprak-intervju',
  'skriva-cv-guide',
  'hur-ska-ett-cv-se-ut',
  'vanliga-misstag-personligt-brev',
  // showcase och karriär utan produkt
  'cv-innehall-struktur',
  'vaga-byta-jobb',
].map((s) => `/artiklar/${s}`);

const DEL_B_OVRIGA = [
  '/artiklar',
  '/artiklar?tag=cv',
  '/artiklar?page=2',
  '/cv-exempel',
  '/personligt-brev-exempel',
  '/cv-exempel/kategori/vard',
  '/cv-exempel/kategori/ekonomi',
  '/personligt-brev-exempel/kategori/vard',
  '/personligt-brev-exempel/kategori/service',
  '/cv-exempel/projektledare',
  '/personligt-brev-exempel/projektledare',
  '/rakna-ut',
  '/rakna-ut/felrekrytering',
  '/rakna-ut/lon-efter-skatt',
  '/rakna-ut/loneforhandling',
  '/rakna-ut/semesterersattning',
  '/rakna-ut/sourcing',
  '/rakna-ut/timlon-till-manadslon',
  '/rakna-ut/traffsakerhet',
  '/rakna-ut/uppsagningstid',
  '/rakna-ut/vad-kostar-en-anstalld',
  '/om-oss',
  '/for-rekryterare',
  '/kontakt',
  '/hjalpcenter',
  '/integritetspolicy',
  '/anvandarvillkor',
];

/**
 * Jobbkartan på yrkessidorna (2026-10-13): de 20 CV-exempel med flest klick i Search Console
 * 14 september till 11 oktober, och brevexemplen för samma yrken. Välj med --urval jobbkartan-yrken.
 */
const JOBBKARTAN_YRKEN = [
  'elevassistent', 'psykolog', 'fastighetsskotare', 'handlaggare', 'loneadministrator',
  'vardbitrade', 'servitris-restaurangbitrade', 'vardadministrator', 'barnmorska', 'koksbitrade',
  'redovisningsekonom', 'hemtjanst', 'vaktmastare', 'fritidspedagog', 'barnskotare',
  'larare', 'ingenjor', 'saljare', 'barista', 'butikssaljare',
].flatMap((s) => [`/cv-exempel/${s}`, `/personligt-brev-exempel/${s}`]);

/** Del B:s urval: GSC topp 20 per typ (scripts/.publikt-urval-b.json, 90 dagar) plus komponenttäckningen. */
function sidorDelB(): string[] {
  const fil = 'scripts/.publikt-urval-b.json';
  if (!fs.existsSync(fil)) throw new Error(`${fil} saknas. Kör npx tsx scripts/_gsc-publikt-b.ts först.`);
  const data = JSON.parse(fs.readFileSync(fil, 'utf8')) as Record<'artiklar' | 'cv' | 'brev', Array<{ path: string }>>;
  return [
    ...new Set([
      ...data.artiklar.map((r) => r.path),
      ...DEL_B_ARTIKLAR_EXTRA,
      ...data.cv.map((r) => r.path),
      ...data.brev.map((r) => r.path),
      ...DEL_B_OVRIGA,
    ]),
  ];
}

/** frontmatter.image för en artikel, för regeln om första bilden (del B 4.3 punkt 7). */
function artikelBild(sida: string): string | null {
  const slug = sida.replace(/^\/artiklar\//, '');
  const fil = path.join('content/artiklar', `${slug}.mdx`);
  if (!fs.existsSync(fil)) return null;
  const fm = matter(fs.readFileSync(fil, 'utf8')).data as { image?: string };
  return fm.image ?? null;
}

function artikelBildAlt(sida: string): string | null {
  const slug = sida.replace(/^\/artiklar\//, '');
  const fil = path.join('content/artiklar', `${slug}.mdx`);
  if (!fs.existsSync(fil)) return null;
  const fm = matter(fs.readFileSync(fil, 'utf8')).data as { imageAlt?: string };
  return fm.imageAlt ?? null;
}

function sidor(): string[] {
  const urvalFil = 'scripts/.publikt-urval.json';
  let artiklar = FAST_TOPP20;
  if (fs.existsSync(urvalFil)) {
    const data = JSON.parse(fs.readFileSync(urvalFil, 'utf8')) as {
      urval: Array<{ path: string }>;
    };
    const unika = [...new Set(data.urval.map((r) => r.path.split('#')[0]))].filter((p) =>
      p.startsWith('/artiklar/')
    );
    if (unika.length >= 20) artiklar = unika.slice(0, 20);
  }
  return [...new Set([...artiklar, ...OVRIGA])];
}

function normHref(href: string): string | null {
  if (!href) return null;
  let h = href.trim();
  if (h.startsWith('https://www.jobbcoach.ai')) h = h.slice('https://www.jobbcoach.ai'.length) || '/';
  if (h.startsWith('http') || h.startsWith('mailto:') || h.startsWith('tel:')) return null;
  if (!h.startsWith('/') && !h.startsWith('#') && !h.startsWith('?')) return null;
  // Inloggning och registrering är handlingar, inte länkmål för sökmotorer.
  if (/^\/(login|register|registrera)(\?|$)/.test(h)) return null;
  return h;
}

function normBild(src: string): string {
  if (src.startsWith('/_next/image')) {
    const u = new URL('http://x' + src);
    return decodeURIComponent(u.searchParams.get('url') ?? src);
  }
  return src;
}

/** Stabil JSON: sorterade nycklar, dateModified nollad. */
function stabil(v: unknown): unknown {
  if (Array.isArray(v)) return v.map(stabil);
  if (v && typeof v === 'object') {
    const ut: Record<string, unknown> = {};
    for (const k of Object.keys(v as object).sort()) {
      if (k === 'dateModified') continue;
      // Exempelsidorna sätter datePublished till byggets tidpunkt (new Date() i
      // page.tsx). Ett datum med klockslag annat än midnatt är byggstämpeln,
      // inte ett innehållsdatum, och nollas som dateModified (2026-10-12).
      if (k === 'datePublished') {
        const d = (v as Record<string, unknown>)[k];
        if (typeof d === 'string' && /T\d{2}:\d{2}:\d{2}/.test(d) && !/T00:00:00(\.000)?Z$/.test(d)) continue;
      }
      ut[k] = stabil((v as Record<string, unknown>)[k]);
    }
    return ut;
  }
  return v;
}

function iRam(el: Element): boolean {
  if (el.closest('[data-site-chrome]')) return true;
  // Före ombyggnaden: headern var LandingNavbar (sticky top-0 z-50) och
  // footern det sista footer-elementet med "Sidfot".
  const header = el.closest('header');
  if (header && /\bsticky\b/.test(header.className) && /\btop-0\b/.test(header.className) && /\bz-50\b/.test(header.className)) {
    return true;
  }
  const footer = el.closest('footer');
  if (footer && footer.querySelector('#footer-heading')) return true;
  return false;
}

/**
 * Ordantalet: main utom ramen, utan skript, stil och det som är aria-hidden.
 * Bara yttersta main räknas: layouten och sidan hade var sin main, och en
 * nästlad main räknades förr två gånger (rättat 2026-10-12, baslinjen
 * omräknad med samma regel ur de sparade live-sidorna, se ord-fil).
 */
function raknaOrd(doc: Document): number {
  const mains = Array.from(doc.querySelectorAll('main')).filter((m) => !m.parentElement?.closest('main'));
  const rotter = mains.length ? mains : [doc.body];
  let ord = 0;
  for (const rot of rotter) {
    const kopia = rot.cloneNode(true) as Element;
    kopia
      .querySelectorAll('script, style, noscript, template, [aria-hidden="true"], [data-site-chrome]')
      .forEach((el) => el.remove());
    const t = (kopia.textContent ?? '').replace(/\s+/g, ' ').trim();
    ord += t ? t.split(' ').filter((w) => /[\p{L}\p{N}]/u.test(w)).length : 0;
  }
  return ord;
}

function text(el: Element): string {
  return (el.textContent ?? '').replace(/\s+/g, ' ').trim();
}

async function ta(bas: string, sida: string): Promise<Avtryck> {
  const svar = await fetch(bas + sida, { redirect: 'manual' });
  const html = await svar.text();
  const doc = new JSDOM(html).window.document;
  const meta = (sel: string) => doc.querySelector(sel)?.getAttribute('content') ?? '';

  const rubriker: Rubrik[] = [];
  doc.querySelectorAll('h2, h3').forEach((h) => {
    if (iRam(h)) return;
    rubriker.push({ tag: h.tagName.toLowerCase(), id: h.id, text: text(h) });
  });

  const lankar: string[] = [];
  const ramLankar: string[] = [];
  doc.querySelectorAll('a[href]').forEach((a) => {
    const h = normHref(a.getAttribute('href') ?? '');
    if (!h) return;
    (iRam(a) ? ramLankar : lankar).push(h);
  });

  const jsonLd: string[] = [];
  doc.querySelectorAll('script[type="application/ld+json"]').forEach((s) => {
    try {
      jsonLd.push(JSON.stringify(stabil(JSON.parse(s.textContent ?? ''))));
    } catch {
      jsonLd.push('OGILTIG: ' + (s.textContent ?? '').slice(0, 80));
    }
  });

  let forstaBild: Avtryck['forstaBild'] = null;
  for (const img of Array.from(doc.querySelectorAll('img'))) {
    if (iRam(img)) continue;
    const src = img.getAttribute('src') ?? '';
    if (!src || src.startsWith('data:')) continue;
    forstaBild = { src: normBild(src), alt: img.getAttribute('alt') ?? '' };
    break;
  }
  // Alla bilder utanför ramen, för bildbytets kontroll (BILD_BYTT): den nya
  // artikelbilden ska synas med rätt alt och den gamla vara borta.
  const bilder: Array<{ src: string; alt: string }> = [];
  for (const img of Array.from(doc.querySelectorAll('img'))) {
    if (iRam(img)) continue;
    const src = img.getAttribute('src') ?? '';
    if (!src || src.startsWith('data:')) continue;
    bilder.push({ src: normBild(src), alt: img.getAttribute('alt') ?? '' });
  }

  const faq: string[] = [];
  doc.querySelectorAll('summary').forEach((sm) => {
    if (iRam(sm)) return;
    // Ikoner (+ och −) bredvid frågan räknas inte: bara frågans text.
    const kopia = sm.cloneNode(true) as Element;
    kopia.querySelectorAll('[aria-hidden="true"]').forEach((el) => el.remove());
    const t = text(kopia).replace(/[\s+−×]+$/u, '');
    if (t) faq.push(t);
  });
  doc.querySelectorAll('script[type="application/ld+json"]').forEach((s) => {
    try {
      const data = JSON.parse(s.textContent ?? '');
      const block = Array.isArray(data?.['@graph']) ? data['@graph'] : [data];
      for (const b of block) {
        if (b?.['@type'] === 'FAQPage' && Array.isArray(b.mainEntity)) {
          for (const q of b.mainEntity) if (q?.name) faq.push('ld: ' + String(q.name).replace(/\s+/g, ' ').trim());
        }
      }
    } catch {
      /* ogiltig JSON-LD syns redan i jsonLd */
    }
  });

  const ord = raknaOrd(doc);

  return {
    path: sida,
    status: svar.status,
    h1: Array.from(doc.querySelectorAll('h1')).map(text),
    title: text(doc.querySelector('title') ?? doc.createElement('title')),
    description: meta('meta[name="description"]'),
    canonical: doc.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? '',
    ogImage: meta('meta[property="og:image"]'),
    robots: meta('meta[name="robots"]'),
    rubriker,
    lankar: lankar.sort(),
    ramLankar: [...new Set(ramLankar)].sort(),
    jsonLd: jsonLd.sort(),
    forstaBild,
    bilder,
    faq,
    ord,
  };
}

function multisetSkillnad(a: string[], b: string[]): { borta: string[]; nya: string[] } {
  const rakna = (l: string[]) => l.reduce((m, x) => m.set(x, (m.get(x) ?? 0) + 1), new Map<string, number>());
  const ma = rakna(a);
  const mb = rakna(b);
  const borta: string[] = [];
  const nya: string[] = [];
  for (const [k, n] of ma) {
    const d = n - (mb.get(k) ?? 0);
    if (d > 0) borta.push(d > 1 ? `${k} (×${d})` : k);
  }
  for (const [k, n] of mb) {
    const d = n - (ma.get(k) ?? 0);
    if (d > 0) nya.push(d > 1 ? `${k} (×${d})` : k);
  }
  return { borta, nya };
}

function unikSkillnad(a: string[], b: string[]): { borta: string[]; nya: string[] } {
  const sa = new Set(a);
  const sb = new Set(b);
  return { borta: [...sa].filter((x) => !sb.has(x)), nya: [...sb].filter((x) => !sa.has(x)) };
}

function jamfor(foreRa: Avtryck[], efterRa: Avtryck[]): { rapport: string; fel: number } {
  // Samma filter som vid avtrycket, så att äldre avtryck jämförs på samma villkor.
  const rensa = (a: Avtryck): Avtryck => ({
    ...a,
    lankar: a.lankar.filter((l) => normHref(l) !== null),
    ramLankar: a.ramLankar.filter((l) => normHref(l) !== null),
    faq: a.faq?.map((q) => q.replace(/[\s+−×]+$/u, '')),
    jsonLd: a.jsonLd
      .map((s) => {
        try {
          return JSON.stringify(stabil(JSON.parse(s)));
        } catch {
          return s;
        }
      })
      .sort(),
  });
  const fore = foreRa.map(rensa);
  const efter = efterRa.map(rensa);
  const rader: string[] = [];
  let fel = 0;
  const efterMap = new Map(efter.map((e) => [e.path, e]));
  for (const f of fore) {
    const e = efterMap.get(f.path);
    const sidrader: string[] = [];
    const brott = (s: string) => {
      fel++;
      sidrader.push(`- FEL: ${s}`);
    };
    const info = (s: string) => sidrader.push(`- ok: ${s}`);
    if (!e) {
      brott('sidan saknas i efter-avtrycket');
    } else {
      const statusBytt = STATUS_BYTT.find((b) => b.path === f.path && b.fore === f.status && b.efter === e.status);
      if (statusBytt) {
        info(`status bytt (${statusBytt.datum}): ${f.status} → ${e.status}, omdirigering till ${statusBytt.mal}. ${statusBytt.skal}`);
        rader.push(`### ${f.path}`, sidrader.join('\n'), '');
        continue;
      }
      if (f.status !== e.status) brott(`status ${f.status} → ${e.status}`);
      const bildBytt = BILD_BYTT.find((b) => b.path === f.path);
      for (const falt of ['title', 'description', 'canonical', 'ogImage', 'robots'] as const) {
        // OG-bildens frågesträng är byggets hash och byts vid varje bygge.
        const norm = (v: string) => (falt === 'ogImage' ? v.split('?')[0].replace(/^https?:\/\/[^/]+/, '') : v);
        const tillagd = META_TILLAGD.find((m) => m.path === f.path && m.falt === falt);
        if (tillagd && f[falt] === '' && e[falt] && (!tillagd.efterBorjar || norm(e[falt]).startsWith(tillagd.efterBorjar))) {
          info(`${falt} tillagd (${tillagd.datum}): "${e[falt]}"`);
          continue;
        }
        if (bildBytt && falt === 'ogImage' && norm(f.ogImage) === bildBytt.gammal && norm(e.ogImage) === bildBytt.ny) {
          info(`og:image bytt (${bildBytt.datum}): ${bildBytt.gammal} → ${bildBytt.ny}. ${bildBytt.skal}`);
          continue;
        }
        const ogBytt = falt === 'ogImage' && OG_BILD_BYTT.find((b) => b.path === f.path && norm(f.ogImage) === b.gammal && norm(e.ogImage) === b.ny);
        if (ogBytt) {
          info(`og:image bytt (${ogBytt.datum}): ${ogBytt.gammal} → ${ogBytt.ny}. ${ogBytt.skal}`);
          continue;
        }
        // max-image-preview:large gäller alla artiklar (generateMetadata, 2026-11-15), också de vars bild inte byts.
        if (f.path.startsWith('/artiklar/') && falt === 'robots' && f.robots !== e.robots && robotsBaraBildstorlek(f.robots, e.robots)) {
          info(`robots: "${f.robots}" → "${e.robots}" (max-image-preview:large, 2026-11-15)`);
          continue;
        }
        if (norm(f[falt]) !== norm(e[falt]) && (falt === 'title' || falt === 'description')) {
          // Raden måste ange texten efter bytet (och texten före, om den står).
          const rader = META_BYTT.filter((m) => m.path === f.path && m.falt === falt);
          const bytt = rader.find((m) => m.efter !== undefined && m.efter === e[falt] && (m.fore === undefined || m.fore === f[falt]));
          if (bytt) {
            info(`${falt} bytt (${bytt.datum}): "${f[falt]}" → "${e[falt]}". ${bytt.skal}`);
            continue;
          }
          if (rader.length) {
            brott(`${falt}: "${f[falt]}" → "${e[falt]}" (META_BYTT finns för sidan, ${rader.map((r) => r.datum).join(', ')}, men ingen rad har den här texten som efter)`);
            continue;
          }
        }
        if (norm(f[falt]) !== norm(e[falt])) brott(`${falt}: "${f[falt]}" → "${e[falt]}"`);
      }
      const h1f = f.h1.filter((h) => !TILLATNA_H1.includes(h));
      const h1e = e.h1.filter((h) => !TILLATNA_H1.includes(h));
      if (h1f.length !== f.h1.length) info(`showcasens h1 ut: ${JSON.stringify(f.h1.filter((h) => TILLATNA_H1.includes(h)))}`);
      const h1Byte = H1_BYTT.find(
        (b) => b.path === f.path && JSON.stringify(h1f) === JSON.stringify([b.fore]) && JSON.stringify(h1e) === JSON.stringify([b.efter])
      );
      if (h1Byte) info(`h1 bytt (${h1Byte.datum}): "${h1Byte.fore}" → "${h1Byte.efter}". ${h1Byte.skal}`);
      else if (JSON.stringify(h1f) !== JSON.stringify(h1e)) {
        brott(`h1: ${JSON.stringify(f.h1)} → ${JSON.stringify(e.h1)}`);
      }
      // Rubriker: samma ordning och id, utom tillåtna reklamkortsrubriker.
      const tillaten = (r: Rubrik) =>
        TILLATNA_RUBRIKER.some((t) => (t.length <= 8 ? r.text === t : r.text.startsWith(t)));
      const nyaGodkanda = new Set(RUBRIK_NY.filter((n) => n.path === f.path).map((n) => n.rubrik));
      // En godkänd ny rubrik räknas bort på båda sidor, så att jämförelsen
      // också håller när baslinjen tagits efter att rubriken gick live.
      const fr = f.rubriker
        .filter((r) => !tillaten(r))
        .map((r) => `${r.tag}#${r.id} ${r.text}`)
        .filter((r) => !nyaGodkanda.has(r));
      const erAlla = e.rubriker.filter((r) => !tillaten(r)).map((r) => `${r.tag}#${r.id} ${r.text}`);
      const er = erAlla.filter((r) => !nyaGodkanda.has(r));
      for (const n of RUBRIK_NY.filter((n) => n.path === f.path)) {
        if (erAlla.includes(n.rubrik)) info(`ny rubrik (${n.datum}): "${n.rubrik}". ${n.skal}`);
      }
      const omskriven = OMSKRIVEN.find((o) => o.path === f.path);
      const friFalt = new Set(omskriven?.falt ?? []);
      if (omskriven && friFalt.has('rubriker') && JSON.stringify(fr) !== JSON.stringify(er)) {
        const d = multisetSkillnad(fr, er);
        info(`rubrikträdet omskrivet (${omskriven.datum}, ${omskriven.skal}). Borta: ${JSON.stringify(d.borta)} Nya: ${JSON.stringify(d.nya)}`);
      } else if (f.path.startsWith('/artiklar/')) {
        if (JSON.stringify(fr) !== JSON.stringify(er)) {
          const d = multisetSkillnad(fr, er);
          brott(
            `rubrikträdet ändrat. Borta: ${JSON.stringify(d.borta)} Nya: ${JSON.stringify(d.nya)}` +
              (d.borta.length === 0 && d.nya.length === 0 ? ' (ordningen)' : '')
          );
        }
      } else if (hard(f.path)) {
        // Publikt v2: samma text och nivå, ordning och id får ändras.
        const utanId = (l: Rubrik[]) => l.filter((r) => !tillaten(r)).map((r) => `${r.tag} ${r.text}`);
        const d = multisetSkillnad(utanId(f.rubriker), utanId(e.rubriker));
        const efterRubriker = new Set(utanId(e.rubriker));
        d.borta = d.borta.filter((r) => {
          const byte = RUBRIK_BYTT.find((b) => b.path === f.path && b.fore === r && efterRubriker.has(b.efter));
          if (byte) {
            info(`rubrik bytt (${byte.datum}): "${byte.fore}" → "${byte.efter}". ${byte.skal}`);
            return false;
          }
          const borta = RUBRIK_BORTA.find((b) => b.path === f.path && r === b.rubrik);
          if (borta) info(`dubblettrubrik borta (${borta.datum}): "${borta.rubrik}". ${borta.skal}`);
          return !borta;
        });
        if (d.borta.length) brott(`rubriker borta (text och nivå): ${JSON.stringify(d.borta)}`);
        if (d.nya.length) info(`nya rubriker: ${JSON.stringify(d.nya)}`);
      } else {
        // Omritade publika ytor: sektionsrubriker får skrivas om, men redovisas.
        const d = multisetSkillnad(fr, er);
        if (d.borta.length || d.nya.length) {
          info(`sektionsrubriker ändrade (omritad yta, tillåtet): borta ${d.borta.length}, nya ${d.nya.length}`);
        }
      }
      if (f.faq && e.faq) {
        const d = unikSkillnad(f.faq, e.faq);
        const efterFaq = new Set(e.faq);
        d.borta = d.borta.filter((q) => {
          const byte = FAQ_BYTT.find(
            (b) => b.path === f.path && (q === b.fore || q === `ld: ${b.fore}`) && efterFaq.has(q.startsWith('ld: ') ? `ld: ${b.efter}` : b.efter)
          );
          if (byte) info(`FAQ-fråga bytt (${byte.datum}, ${byte.skal}): "${q}" → "${byte.efter}"`);
          return !byte;
        });
        if (d.borta.length && friFalt.has('faq')) info(`FAQ-frågor borta (omskriven, ${omskriven!.datum}): ${JSON.stringify(d.borta)}`);
        else if (d.borta.length) brott(`FAQ-frågor borta: ${JSON.stringify(d.borta)}`);
        if (d.nya.length) info(`nya FAQ-frågor: ${JSON.stringify(d.nya)}`);
      }
      if (typeof f.ord === 'number' && typeof e.ord === 'number' && f.ord > 0) {
        const andring = ((e.ord - f.ord) / f.ord) * 100;
        const rad = `ord i main ${f.ord} → ${e.ord} (${andring >= 0 ? '+' : ''}${andring.toFixed(1)} %)`;
        if (hard(f.path) && andring < -ORD_TOLERANS && friFalt.has('ord')) info(`${rad} (omskriven, ${omskriven!.datum})`);
        else if (hard(f.path) && andring < -ORD_TOLERANS) brott(rad);
        else info(rad);
      }
      const borttagnaRubriker = f.rubriker.filter(tillaten).map((r) => r.text);
      if (borttagnaRubriker.length) {
        const kvar = e.rubriker.filter(tillaten).map((r) => r.text);
        const d = multisetSkillnad(borttagnaRubriker, kvar);
        if (d.borta.length) info(`reklamkortsrubriker ut ur rubrikträdet: ${JSON.stringify(d.borta)}`);
      }
      // Länkar i innehållet: ingen unik länk får försvinna.
      const dl = unikSkillnad(f.lankar, e.lankar);
      if (f.path.startsWith('/artiklar/') || f.path.startsWith('/artiklar')) {
        const bortaKvar = dl.borta.filter((l) => {
          const u = LANK_BORTA.find((b) => b.path === f.path && b.lank === l);
          if (u) info(`länk ur Läs vidare (${u.datum}): ${l}. ${u.skal}`);
          return !u;
        });
        if (bortaKvar.length && friFalt.has('lankar')) info(`interna länkar borta (omskriven, ${omskriven!.datum}): ${JSON.stringify(bortaKvar)}`);
        else if (bortaKvar.length) brott(`interna länkar borta ur innehållet: ${JSON.stringify(bortaKvar)}`);
      } else if (dl.borta.length) {
        // Omritade publika ytor: länkar i innehållet ska finnas kvar någonstans på sidan.
        const allaEfter = new Set([...e.lankar, ...e.ramLankar]);
        // Rena ankarlänkar (#gratis) pekar inom sidan och är inga länkmål för
        // sökmotorer. De får försvinna när sektionerna byts, men redovisas.
        const helt = dl.borta.filter((l) => {
          if (allaEfter.has(l) || l.startsWith('#')) return false;
          const byte = LANK_BYTT.find((b) => b.path === f.path && b.fore === l && allaEfter.has(b.efter));
          if (byte) info(`länk bytt (${byte.datum}): ${byte.fore} → ${byte.efter}. ${byte.skal}`);
          return !byte;
        });
        const ankare = dl.borta.filter((l) => !allaEfter.has(l) && l.startsWith('#'));
        if (helt.length) brott(`interna länkar borta från sidan: ${JSON.stringify(helt)}`);
        if (ankare.length) info(`ankarlänkar inom sidan borta: ${JSON.stringify(ankare)}`);
        const flyttade = dl.borta.filter((l) => allaEfter.has(l));
        if (flyttade.length) info(`länkar flyttade till ramen: ${JSON.stringify(flyttade)}`);
      }
      if (dl.nya.length) info(`nya interna länkar i innehållet: ${JSON.stringify(dl.nya)}`);
      const dr = unikSkillnad(f.ramLankar, e.ramLankar);
      if (dr.borta.length || dr.nya.length) {
        info(`ramen (header och footer, omritad enligt analysen): borta ${JSON.stringify(dr.borta)}, nya ${JSON.stringify(dr.nya)}`);
      }
      // Bildbytet: den nya bildens adress i JSON-LD räknas som den gamla, inget annat.
      let ldFore = bildBytt ? f.jsonLd.map((b) => b.split(bildBytt.gammal).join(bildBytt.ny)) : f.jsonLd;
      {
        const t = ldTeknisk(f.path, ldFore, e.jsonLd);
        ldFore = t.block;
        for (const r of t.rader) info(`JSON-LD tekniskt: ${r}`);
      }
      if (bildBytt && ldFore.join() !== f.jsonLd.join()) info(`JSON-LD: bildens adress ${bildBytt.gammal} → ${bildBytt.ny}`);
      // BlogPostings wordCount räknar texten i MDX, där den första CustomImage
      // bär alt-texten. Ny alt ger några ord hit eller dit; högst 40 ord godtas.
      if (bildBytt) {
        const wc = (s: string) => Number(/"wordCount":(\d+)/.exec(s)?.[1] ?? NaN);
        const fb = ldFore.find((b) => b.includes('"BlogPosting"'));
        const eb = e.jsonLd.find((b) => b.includes('"BlogPosting"'));
        if (fb && eb && wc(fb) !== wc(eb) && Math.abs(wc(fb) - wc(eb)) <= 40) {
          info(`BlogPosting wordCount ${wc(fb)} → ${wc(eb)} (alt-texten i första CustomImage)`);
          ldFore = ldFore.map((b) => (b === fb ? b.replace(/"wordCount":\d+/, `"wordCount":${wc(eb)}`) : b));
        }
      }
      // Ett tillagt fält (LD_FALT_TILLAGT) tas bort ur efter-blocken före jämförelsen.
      let ldEfter = e.jsonLd;
      const faltTillagt = LD_FALT_TILLAGT.filter((u) => u.path === f.path);
      if (faltTillagt.length) {
        const tolka = (b: string): Record<string, unknown> | null => {
          try {
            const d = JSON.parse(b);
            return d && typeof d === 'object' && !Array.isArray(d) ? d : null;
          } catch {
            return null;
          }
        };
        ldEfter = e.jsonLd.map((b) => {
          const d = tolka(b);
          if (!d) return b;
          let andrad = false;
          for (const u of faltTillagt) {
            if (d['@type'] !== u.typ || !(u.falt in d)) continue;
            if (ldFore.some((fb) => { const x = tolka(fb); return !!x && x['@type'] === u.typ && u.falt in x; })) {
              // Fältet lades till i en tidigare våg och står redan live. Får
              // sidan ändra hela typen nu (LD_UNDANTAG), jämförs det som en del av den.
              if ((ldUndantag(f.path)?.andrade ?? []).includes(u.typ)) {
                info(`JSON-LD: ${u.typ}.${u.falt} fanns före (${u.datum}), typen får ändras enligt ${ldUndantag(f.path)!.datum}`);
                continue;
              }
              brott(`JSON-LD: ${u.typ}.${u.falt} fanns redan före, undantaget ${u.datum} gäller bara tillägg`);
              continue;
            }
            const v = d[u.falt];
            if (u.falt === 'citation') {
              const poster = Array.isArray(v) ? (v as Array<Record<string, unknown>>) : [];
              const fel = !poster.length || poster.some((c) => !c || c['@type'] !== 'CreativeWork' || typeof c.name !== 'string' || !c.name || typeof c.url !== 'string' || !/^https:\/\//.test(c.url));
              if (fel) brott(`JSON-LD: ${u.typ}.citation är inte en lista med CreativeWork (name, https-url): ${JSON.stringify(v).slice(0, 300)}`);
              else info(`JSON-LD: ${u.typ}.citation tillagt (${u.datum}), ${poster.length} CreativeWork: ${poster.map((c) => c.url).join(', ')}`);
            } else {
              info(`JSON-LD: ${u.typ}.${u.falt} tillagt (${u.datum})`);
            }
            delete d[u.falt];
            andrad = true;
          }
          return andrad ? JSON.stringify(stabil(d)) : b;
        });
      }
      const dj = multisetSkillnad(ldFore, ldEfter);
      const und = ldUndantag(f.path);
      const typ = (block: string) => {
        try {
          const d = JSON.parse(block);
          return Array.isArray(d?.['@graph'])
            ? d['@graph'].map((b: { '@type'?: string }) => b['@type']).join('+')
            : String(d?.['@type']);
        } catch {
          return 'ogiltig';
        }
      };
      if (und && (dj.borta.length || dj.nya.length)) {
        const tillatTyp = (b: string) => (und.andrade ?? []).includes(typ(b));
        const bortaKvar = dj.borta.filter((b) => !tillatTyp(b) && !(und.bort ?? []).includes(typ(b)));
        const nyaKvar = dj.nya.filter((b) => !tillatTyp(b));
        const bortTyper = und.bort ?? [];
        const bortaHelt = dj.borta.filter((b) => bortTyper.includes(typ(b)) && !dj.nya.some((n) => typ(n) === typ(b)));
        for (const b of bortaHelt) info(`JSON-LD-block borttaget enligt undantaget (${und.datum}): ${typ(b)}`);
        const typerFore = dj.borta.filter((b) => tillatTyp(b) && !bortaHelt.includes(b)).map(typ).sort();
        const typerEfter = dj.nya.filter(tillatTyp).map(typ).sort();
        // Ett undantag med nya: true får också lägga till block av en typ som
        // redan får ändras (2026-11-16: Product-listan är en andra ItemList på
        // /cv-mallar), men aldrig ta bort något.
        const tillagg = (() => {
          if (!und.nya) return false
          const kvar = [...typerEfter]
          return typerFore.every((t) => {
            const i = kvar.indexOf(t)
            if (i < 0) return false
            kvar.splice(i, 1)
            return true
          })
        })()
        if (tillagg && typerEfter.length > typerFore.length) {
          info(`JSON-LD: nya block av tillåten typ (${und.datum}): ${JSON.stringify(typerFore)} → ${JSON.stringify(typerEfter)}`);
        } else if (JSON.stringify(typerFore) !== JSON.stringify(typerEfter)) {
          brott(`JSON-LD: tillåtna typer ändrade antal: ${JSON.stringify(typerFore)} → ${JSON.stringify(typerEfter)}`);
        } else if (typerFore.length) {
          info(`JSON-LD ändrad i tillåten typ (${und.datum}): ${typerFore.join(', ')}`);
        }
        if (bortaKvar.length) brott(`JSON-LD borta: ${bortaKvar.map((x) => x.slice(0, 300)).join(' | ')}`);
        if (nyaKvar.length) {
          if (und.nya) info(`nya JSON-LD-block (${und.datum}): ${nyaKvar.map(typ).join(', ')}`);
          else brott(`nya JSON-LD-block: ${nyaKvar.map((x) => x.slice(0, 300)).join(' | ')}`);
        }
      } else if (dj.borta.length || dj.nya.length) {
        brott(`JSON-LD ändrad: ${dj.borta.length} block borta, ${dj.nya.length} nya\n    före: ${dj.borta.map((s) => s.slice(0, 300)).join('\n    före: ')}\n    efter: ${dj.nya.map((s) => s.slice(0, 300)).join('\n    efter: ')}`);
      }
      if (f.path.startsWith('/artiklar/') && JSON.stringify(f.forstaBild) !== JSON.stringify(e.forstaBild)) {
        // Del B 4.3 punkt 7: där bilden stod först är src och alt desamma (bilden
        // flyttar till hjälten). Övriga får frontmatter.image som första bild.
        const fm = artikelBild(f.path);
        // Artikelbildens byte är strikt: bara till /images/artiklar/<samma slug>-v<n>.webp
        // med frontmatterns imageAlt. Författarens porträtt har ett eget undantag per sida.
        const forfattare = FORFATTARE_BYTT.find((b) => b.path === f.path && f.forstaBild?.src === b.gammal && e.forstaBild?.src === b.ny);
        const imageAlt = artikelBildAlt(f.path);
        if (
          bildBytt &&
          f.forstaBild?.src === bildBytt.gammal &&
          e.forstaBild?.src === bildBytt.ny &&
          arArtikelbildV(f.path, e.forstaBild?.src) &&
          imageAlt !== null &&
          e.forstaBild?.alt === imageAlt
        ) {
          info(`första bilden bytt (${bildBytt.datum}): ${JSON.stringify(f.forstaBild)} → ${JSON.stringify(e.forstaBild)}`);
        } else if (forfattare) {
          info(`första bilden, författarens porträtt bytt (${forfattare.datum}): ${JSON.stringify(f.forstaBild)} → ${JSON.stringify(e.forstaBild)}. ${forfattare.skal}`);
        } else if (!bildBytt && fm && e.forstaBild?.src === fm && f.forstaBild?.src !== fm) {
          // Inte för bildbytta sidor: frontmatter.image är där redan den nya bilden.
          info(`första bilden blir artikelbilden (2026-10-12, del B 4.4): ${JSON.stringify(f.forstaBild)} → ${JSON.stringify(e.forstaBild)}`);
        } else if (friFalt.has('forstaBild')) {
          info(`första bilden ändrad (omskriven, ${omskriven!.datum}): ${JSON.stringify(f.forstaBild)} → ${JSON.stringify(e.forstaBild)}`);
        } else {
          brott(`första bilden: ${JSON.stringify(f.forstaBild)} → ${JSON.stringify(e.forstaBild)}`);
        }
      }
      // Bildbytet syns på sidan: den nya bilden med frontmatterns imageAlt, den gamla borta.
      if (bildBytt) {
        if (!e.bilder) brott('efter-avtrycket saknar bilder; ta det om med det här skriptet');
        else {
          const alt = artikelBildAlt(f.path);
          const ny = e.bilder.find((b) => b.src === bildBytt.ny);
          if (!ny) brott(`artikelbilden ${bildBytt.ny} syns inte på sidan`);
          else if (alt !== null && ny.alt !== alt) brott(`artikelbildens alt "${ny.alt}" är inte imageAlt "${alt}"`);
          else info(`artikelbilden syns med imageAlt: ${bildBytt.ny}`);
          if (e.bilder.some((b) => b.src === bildBytt.gammal)) brott(`gamla bilden ${bildBytt.gammal} syns kvar på sidan`);
        }
      }
    }
    rader.push(`### ${f.path}`);
    const omtagen = BASLINJE_OMTAGEN.find((b) => b.path === f.path);
    if (omtagen) rader.push(`- baslinjen omtagen ${omtagen.datum}: ${omtagen.skal}`);
    const ldUnd = ldUndantag(f.path);
    if (ldUnd) rader.push(`- tillåten JSON-LD-skillnad ${ldUnd.datum}: ${ldUnd.skal}`);
    for (const u of LD_FALT_TILLAGT.filter((x) => x.path === f.path)) {
      rader.push(`- tillåtet tillagt JSON-LD-fält ${u.typ}.${u.falt} ${u.datum}: ${u.skal}`);
    }
    rader.push(sidrader.length ? sidrader.join('\n') : '- oförändrad');
    rader.push('');
  }
  return { rapport: rader.join('\n'), fel };
}

/**
 * Baslinjefil per sidtyp (scripts/seo-baslinje/<typ>.json): avtrycket från
 * live plus sidtypens godkända undantag, med datum och skäl. En vanlig
 * avtrycksfil (en lista) läses som förut. Undantagen läggs till listorna
 * ovan, så att varje våg håller sina undantag i sin egen fil.
 */
interface Baslinjefil {
  avtryck: Avtryck[];
  undantag?: {
    ld?: typeof LD_UNDANTAG;
    rubrikBytt?: typeof RUBRIK_BYTT;
    rubrikBorta?: typeof RUBRIK_BORTA;
    h1Bytt?: typeof H1_BYTT;
    metaBytt?: typeof META_BYTT;
    metaTillagd?: typeof META_TILLAGD;
    faqBytt?: typeof FAQ_BYTT;
    lankBytt?: typeof LANK_BYTT;
  };
}

function lasFore(fil: string): Avtryck[] {
  const data = JSON.parse(fs.readFileSync(fil, 'utf8')) as Avtryck[] | Baslinjefil;
  if (Array.isArray(data)) return data;
  const u = data.undantag ?? {};
  LD_UNDANTAG.push(...(u.ld ?? []));
  RUBRIK_BYTT.push(...(u.rubrikBytt ?? []));
  RUBRIK_BORTA.push(...(u.rubrikBorta ?? []));
  H1_BYTT.push(...(u.h1Bytt ?? []));
  META_BYTT.push(...(u.metaBytt ?? []));
  META_TILLAGD.push(...(u.metaTillagd ?? []));
  FAQ_BYTT.push(...(u.faqBytt ?? []));
  LANK_BYTT.push(...(u.lankBytt ?? []));
  return data.avtryck;
}

async function main() {
  const lage = process.argv[2];
  if (lage === 'ta') {
    const bas = arg('bas') ?? `http://localhost:${arg('port', '8300')}`;
    const ut = arg('ut', 'docs/qa/seo-diff/avtryck.json')!;
    // --sidor-fil: en sökväg per rad (omtaget v3, alla artiklar). --paus ms:
    // väntan mellan anropen, så att Vercels säkerhetskontroll inte spärrar.
    const sidorFil = arg('sidor-fil');
    const paus = Number(arg('paus', '0')) || 0;
    const lista =
      (sidorFil ? fs.readFileSync(sidorFil, 'utf8').split(/\r?\n/).map((r) => r.trim()).filter(Boolean) : undefined) ??
      arg('sidor')?.split(',') ??
      (arg('urval') === 'b' ? sidorDelB() : arg('urval') === 'jobbkartan-yrken' ? JOBBKARTAN_YRKEN : sidor());
    const avtryck: Avtryck[] = [];
    for (const [nr, s] of lista.entries()) {
      if (paus && nr > 0) await new Promise((r) => setTimeout(r, paus));
      const a = await ta(bas, s);
      avtryck.push(a);
      console.log(
        `${String(a.status).padEnd(4)} ${s.padEnd(52)} h2/h3 ${String(a.rubriker.length).padStart(3)}  länkar ${String(a.lankar.length).padStart(3)}  ram ${String(a.ramLankar.length).padStart(3)}  ld ${a.jsonLd.length}  faq ${String(a.faq?.length ?? 0).padStart(2)}  ord ${a.ord}`
      );
    }
    fs.mkdirSync(path.dirname(ut), { recursive: true });
    fs.writeFileSync(ut, JSON.stringify(avtryck, null, 2));
    console.log(`\nSparat: ${ut} (${avtryck.length} sidor)`);
    return;
  }
  if (lage === 'ord-fil') {
    // Räknar om ordantalet i ett avtryck ur sparade HTML-filer, med samma
    // regel som ta. --par /sida=fil.html,/annan=fil2.html
    const foreFil = arg('fore')!;
    const fore = JSON.parse(fs.readFileSync(foreFil, 'utf8')) as Avtryck[];
    for (const par of (arg('par') ?? '').split(',').filter(Boolean)) {
      const [sida, fil] = par.split('=');
      const i = fore.findIndex((a) => a.path === sida);
      if (i < 0) throw new Error(`${sida} saknas i ${foreFil}`);
      const doc = new JSDOM(fs.readFileSync(fil, 'utf8')).window.document;
      const h1 = Array.from(doc.querySelectorAll('h1')).map(text);
      if (JSON.stringify(h1) !== JSON.stringify(fore[i].h1)) throw new Error(`${sida}: filens h1 stämmer inte med avtrycket`);
      const fran = fore[i].ord;
      fore[i].ord = raknaOrd(doc);
      console.log(`${sida.padEnd(40)} ord ${fran} → ${fore[i].ord}`);
    }
    fs.writeFileSync(foreFil, JSON.stringify(fore, null, 2));
    return;
  }
  if (lage === 'baslinje') {
    const bas = `http://localhost:${arg('port', '8300')}`;
    const foreFil = arg('fore', 'docs/qa/seo-diff/fore.json')!;
    const fore = JSON.parse(fs.readFileSync(foreFil, 'utf8')) as Avtryck[];
    const lista = arg('sidor')?.split(',') ?? [];
    for (const s of lista) {
      const post = BASLINJE_OMTAGEN.find((b) => b.path === s);
      if (!post) throw new Error(`${s} står inte i BASLINJE_OMTAGEN. Lägg till den med skälet först.`);
      const i = fore.findIndex((a) => a.path === s);
      if (i < 0) throw new Error(`${s} saknas i ${foreFil}`);
      const ny = await ta(bas, s);
      for (const falt of ['title', 'description', 'canonical'] as const) {
        if (fore[i][falt] !== ny[falt]) throw new Error(`${s}: ${falt} har ändrats, baslinjen tas inte om`);
      }
      if (JSON.stringify(fore[i].h1) !== JSON.stringify(ny.h1)) throw new Error(`${s}: h1 har ändrats, baslinjen tas inte om`);
      fore[i] = ny;
      console.log(`Baslinjen omtagen för ${s} (${post.datum}): ${post.skal}`);
    }
    fs.writeFileSync(foreFil, JSON.stringify(fore, null, 2));
    return;
  }
  if (lage === 'jamfor') {
    const fore = lasFore(arg('fore')!);
    const efter = JSON.parse(fs.readFileSync(arg('efter')!, 'utf8')) as Avtryck[];
    const { rapport, fel } = jamfor(fore, efter);
    const ut = arg('rapport', 'docs/qa/seo-diff/diff.md')!;
    const huvud = `# SEO-diff\n\nFöre: ${arg('fore')}  \nEfter: ${arg('efter')}  \nSidor: ${fore.length}  \nFel: ${fel}\n\n`;
    fs.mkdirSync(path.dirname(ut), { recursive: true });
    fs.writeFileSync(ut, huvud + rapport);
    console.log(huvud + rapport);
    process.exit(fel ? 1 : 0);
  }
  console.log('Användning: ta --port 8300 --ut fil.json | jamfor --fore a.json --efter b.json | baslinje --port 8300 --fore fore.json --sidor /a,/b');
  process.exit(2);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
