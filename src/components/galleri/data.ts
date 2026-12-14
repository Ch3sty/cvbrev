/**
 * Gallerisystemets data (skissen docs/design/skiss-gallerisystem-2026-12-14.html).
 * Allt som korten, branschraderna och sökfältet behöver, läst ur
 * exempeldatan, aldrig skrivet för hand: yrkena ur galleri-data, branscherna
 * ur exempel-data och lappens text och sökvolym ur yrkeskort-data.json, som
 * scripts/galleri/yrkeskort-bilder.ts skriver tillsammans med bilderna.
 *
 * Ren data, klientsäker.
 */
import { CV_GALLERI, BREV_GALLERI } from '@/app/(public)/exempel/components/galleri-data'
import { KATEGORIER, type Kategori, type KategoriSlug } from '@/app/(public)/exempel/components/exempel-data'
import { YRKES_IKONER, type BranschIkon } from './ikon-data'
import KORTDATA from './yrkeskort-data.json'

export type DokTyp = 'cv' | 'brev'

/**
 * Yrkessidor som slås ihop med 301 i svepet (SEO-avstämningen 2026-12-14,
 * avsnitt 5.1): de syns inte i gallerierna, deras namn blir synonymer på
 * kortet för sidan de går till.
 */
export const SAMMANSLAGNA: Record<string, { till: string; namn: string }> = {
  hemtjanst: { till: 'hemtjanstpersonal', namn: 'hemtjänst' },
  kundtjanst: { till: 'kundtjanstmedarbetare', namn: 'kundtjänst' },
  stadare: { till: 'lokalvardare', namn: 'städare' },
}

/** Branschens korta namn på chippen och kortets märke (skissen). */
export const BRANSCH_KORT: Record<KategoriSlug, string> = {
  vard: 'Vård',
  service: 'Service',
  logistik: 'Lager',
  utbildning: 'Utbildning',
  ekonomi: 'Ekonomi',
  'offentlig-sektor': 'Offentlig',
  tech: 'IT',
  industri: 'Industri',
  hantverk: 'Hantverk',
  student: 'Student',
}

export function branschIkon(kategori: string): BranschIkon {
  if (kategori === 'offentlig-sektor') return 'offentlig'
  if (kategori === 'teknik') return 'tech'
  return kategori as BranschIkon
}

/** Galleridatan skriver 'teknik' där kategorierna heter 'tech'. */
export function normaliseraKategori(input: string): KategoriSlug {
  return (input === 'teknik' ? 'tech' : input) as KategoriSlug
}

const IKON_ALIAS: Record<string, string> = {
  'servitris-restaurangbitrade': 'servitris',
  kundtjanstmedarbetare: 'kundtjanst',
}

/** Yrkets egen illustration, eller null när yrket får branschens ikon. */
export function yrkesIkon(slug: string): string | null {
  const k = IKON_ALIAS[slug] ?? slug
  return YRKES_IKONER[k] ? k : null
}

type KortRad = {
  kategori: string
  cv?: { namn: string; titel: string; mening: string; sokvolym: number }
  brev?: { namn: string; roll: string; mening: string; sokvolym: number }
}
const KORT = KORTDATA as Record<string, KortRad>

/** "undersköterska", men "IT-konsult" och "HR-specialist" behåller versalerna. */
export function liten(namn: string): string {
  return /[A-ZÅÄÖ]/.test(namn.slice(1)) ? namn : namn.charAt(0).toLowerCase() + namn.slice(1)
}

/** Ankartexten på kortet och i textlänkarna: "CV för undersköterska", "Personligt brev för undersköterska". */
export function ankartext(typ: DokTyp, namn: string): string {
  return `${typ === 'cv' ? 'CV för' : 'Personligt brev för'} ${liten(namn)}`
}

/** Bildens alt (avsnitt 2.2 punkt 8): "CV-exempel undersköterska", "Personligt brev exempel undersköterska". */
export function bildAlt(typ: DokTyp, namn: string): string {
  return `${typ === 'cv' ? 'CV-exempel' : 'Personligt brev exempel'} ${liten(namn)}`
}

export function exempelBas(typ: DokTyp): string {
  return typ === 'cv' ? '/cv-exempel' : '/personligt-brev-exempel'
}
export function yrkesHref(typ: DokTyp, slug: string): string {
  return `${exempelBas(typ)}/${slug}`
}
export function kategoriHref(typ: DokTyp, kategori: KategoriSlug): string {
  return `${exempelBas(typ)}/kategori/${kategori}`
}
/** Yrkeskortets bild, 800 × 500 webp. */
export function kortBild(typ: DokTyp, slug: string): string {
  return `/images/exempel/kort/${typ}/${slug}.webp`
}
export const KORT_BILD_BREDD = 800
export const KORT_BILD_HOJD = 500

/**
 * "Använd mallen" går rakt in i flödet med yrket valt (skissen, kortets
 * andra väg): byggaren för CV, startflödet för brev. Båda adresserna är
 * noindex och förblir det (avsnitt 2.2 punkt 13).
 */
export function anvandHref(typ: DokTyp, slug: string, mall = 'linne'): string {
  return typ === 'cv'
    ? `/verktyg/skapa-cv/start?mall=${encodeURIComponent(mall)}&yrke=${encodeURIComponent(slug)}`
    : `/skapa-brev/start?mall=${encodeURIComponent(mall)}&yrke=${encodeURIComponent(slug)}`
}

/** Synonymerna på kortet (avsnitt 2.2 punkt 9): bara ord utan egen sida. */
const SYNONYMER: Record<string, string[]> = {
  'personlig-assistent': ['assistent enligt LSS'],
  kock: ['souschef', 'restaurangkock'],
  'servitris-restaurangbitrade': ['servitör'],
  lagerarbetare: ['plocklagerarbetare', 'lagermedarbetare'],
  chauffor: ['distributionschaufför', 'lastbilschaufför'],
  kassorska: ['kassapersonal', 'kassör'],
  larare: ['ämneslärare'],
  systemutvecklare: ['utvecklare', 'programmerare'],
  ekonomiassistent: ['redovisningsassistent'],
  elektriker: ['installationselektriker'],
  snickare: ['byggnadssnickare'],
}

export interface GalleriYrkeKort {
  slug: string
  namn: string
  kategori: KategoriSlug
  intro: string
  synonymer: string[]
  /** Finns både CV och brev för samma person. */
  bada: boolean
  sokvolym: number
  /** Namnet och titeln på lappen, för sökförslagen. */
  person?: string
}

const ALLA_SLUGS = new Set([...CV_GALLERI, ...BREV_GALLERI].map((y) => y.slug))
const ord = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

function synonymerFor(slug: string): string[] {
  const egna = (SYNONYMER[slug] ?? []).filter((s) => !ALLA_SLUGS.has(ord(s)))
  const sammanslagna = Object.values(SAMMANSLAGNA)
    .filter((s) => s.till === slug)
    .map((s) => s.namn)
  return [...sammanslagna, ...egna]
}

/** Yrkena i ett galleri, utan de sammanslagna, mest sökta först. */
export function galleriYrken(typ: DokTyp): GalleriYrkeKort[] {
  const lista = typ === 'cv' ? CV_GALLERI : BREV_GALLERI
  const andra = new Set((typ === 'cv' ? BREV_GALLERI : CV_GALLERI).map((y) => y.slug))
  return lista
    .filter((y) => !SAMMANSLAGNA[y.slug])
    .map((y) => {
      const k = KORT[y.slug]
      const d = typ === 'cv' ? k?.cv : k?.brev
      return {
        slug: y.slug,
        namn: y.namn,
        kategori: normaliseraKategori(y.kategori),
        intro: y.intro,
        synonymer: synonymerFor(y.slug),
        bada: andra.has(y.slug),
        sokvolym: d?.sokvolym ?? 0,
        person: d?.namn,
      }
    })
    .sort((a, b) => b.sokvolym - a.sokvolym || a.namn.localeCompare(b.namn, 'sv'))
}

export interface Bransch {
  kategori: Kategori
  kort: string
  ikon: BranschIkon
  yrken: GalleriYrkeKort[]
  /** Summan av yrkenas sökvolym, för ordningen på hubben. */
  volym: number
}

/** Branscherna med sina yrken, mest sökta bransch först. */
export function branscher(typ: DokTyp): Bransch[] {
  const yrken = galleriYrken(typ)
  return KATEGORIER.map((kategori) => {
    const egna = yrken.filter((y) => y.kategori === kategori.slug)
    return {
      kategori,
      kort: BRANSCH_KORT[kategori.slug],
      ikon: branschIkon(kategori.slug),
      yrken: egna,
      volym: egna.reduce((s, y) => s + y.sokvolym, 0),
    }
  })
    .filter((b) => b.yrken.length > 0)
    .sort((a, b) => b.volym - a.volym)
}

export function bransch(typ: DokTyp, slug: string): Bransch | undefined {
  return branscher(typ).find((b) => b.kategori.slug === slug)
}

/** Sökfältets lista: det som redan står som länkar i serverns HTML. */
export interface SokPost {
  slug: string
  namn: string
  bransch: string
  ikon: string
  href: string
  ord: string
  bada: boolean
}
export function sokPoster(typ: DokTyp): SokPost[] {
  return galleriYrken(typ).map((y) => {
    const kat = KATEGORIER.find((k) => k.slug === y.kategori)
    return {
      slug: y.slug,
      namn: y.namn,
      bransch: kat?.namn ?? '',
      ikon: yrkesIkon(y.slug) ?? branschIkon(y.kategori),
      href: yrkesHref(typ, y.slug),
      ord: [y.namn, y.slug, ...y.synonymer, kat?.namn ?? ''].join(' ').toLowerCase(),
      bada: y.bada,
    }
  })
}
