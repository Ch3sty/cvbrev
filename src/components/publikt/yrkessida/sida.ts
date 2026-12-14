/**
 * Det som sidan och dess schema behöver gemensamt, räknat på servern
 * (skissen gallerisystem vy E och avstämningen 3.3): rubrikerna, hjältens
 * mening, frågorna, branschen i brödsmulan, exemplets bild och adressen in i
 * flödet. page.tsx bygger schemat ur samma värden som sidan visar.
 */
import { fragor, type RaFraga } from '@/components/publikt/innehall/exempel/exempel-data'
import { yrkesInnehall } from '@/app/(public)/cv-mallar/yrkesmall-content-nya'
import { brevRubriker, cvRubriker, valjFragor, YRKESSIDOR_ANDRAD, type Dok, type Fraga, type Rubriker } from '@/lib/seo/yrkessida'
import { YRKES_TEXT } from '@/lib/seo/yrkessida-text'
import { titelYrke } from '@/lib/seo/cv-kluster'
import { GRANSKARE_ORGANISATION, SAJT_URL, UTGIVARE_ORGANISATION } from '@/lib/seo/granskare'
import { yrketsKategori } from './Delar'
import { CV_MALLAR_FAQ_FLYTTAS } from '@/app/(public)/cv-mallar/components/cv-mallar-faq'

import { BILD_BREDD, BILD_HOJD, bildAlt, exempelBild } from './bild'

export { BILD_BREDD, BILD_HOJD, bildAlt, exempelBild }

/** Titeln som byggaren får när exemplet används: rubrikuppsättningen följer titeln. */
const BYGGAR_TITEL: Record<string, string | null> = {
  aldreboende: 'Undersköterska',
  hemtjanstpersonal: 'Hemtjänstpersonal',
  student: null,
  sommarjobb: null,
  gymnasieelev: null,
}

/**
 * Knappen "Använd exemplet i {mall}" in i flödet (skissen F).
 *  - CV: /verktyg/skapa-cv/start, som läser yrke som titel och mall som mall
 *    (startval.ts). Rubrikerna i byggaren väljs ur titeln, samma regel som
 *    exempel-API:t (uppsattningForTitel), så ingen egen parameter behövs.
 *  - Brev: /skapa-brev/start?yrke=<slug>&mall=, som läser båda.
 * Mallen läggs till i webbläsaren (YrkesScen.anvandHref).
 */
export function anvandBas(typ: Dok, slug: string, yrke: string): string {
  if (typ === 'brev') return `/skapa-brev/start?yrke=${encodeURIComponent(slug)}`
  const titel = slug in BYGGAR_TITEL ? BYGGAR_TITEL[slug] : yrke
  return titel ? `/verktyg/skapa-cv/start?yrke=${encodeURIComponent(titel)}` : '/verktyg/skapa-cv/start?start=skriv'
}

export interface SidData {
  typ: Dok
  slug: string
  yrke: string
  /** Yrket i löptext och H2: "undersköterska", "hemtjänst". */
  y: string
  rubriker: Rubriker
  hjalte: string
  faq: Fraga[]
  kategori: { slug: string; namn: string } | null
  brodsmulor: { name: string; href: string }[]
  bild: string
  alt: string
  andrad: string
}

/* eslint-disable-next-line @typescript-eslint/no-explicit-any */
export function sidData(typ: Dok, slug: string, data: any): SidData {
  const yrke: string = data.yrke
  const y = titelYrke(slug, yrke)
  const rubriker = typ === 'cv' ? cvRubriker(slug, yrke) : brevRubriker(slug, yrke)
  const t = YRKES_TEXT[slug]
  const hjalte = (typ === 'cv' ? t?.cvHjalte : t?.brevHjalte) ?? data.intro ?? ''
  const egna = fragor(data.faq as RaFraga[] | undefined)
  // Frågor som flyttat hit från /cv-mallar (spår A) står först, även om de nämner mallar.
  const flyttade = typ === 'cv' ? CV_MALLAR_FAQ_FLYTTAS.filter((f) => f.till === `/cv-exempel/${slug}`).map(({ q, a }) => ({ q, a })) : []
  const faq = typ === 'cv'
    ? [...flyttade, ...valjFragor('cv', egna, yrkesInnehall(slug)?.faqItems ?? [])].slice(0, Math.max(4, flyttade.length))
    : valjFragor('brev', egna)
  const kategori = yrketsKategori(typ, slug)
  const bas = typ === 'cv' ? '/cv-exempel' : '/personligt-brev-exempel'
  const brodsmulor = [
    { name: 'Hem', href: '/' },
    { name: typ === 'cv' ? 'CV-exempel' : 'Personligt brev exempel', href: bas },
    ...(kategori ? [{ name: kategori.namn, href: `${bas}/kategori/${kategori.slug}` }] : []),
    { name: yrke, href: `${bas}/${slug}` },
  ]
  return {
    typ,
    slug,
    yrke,
    y,
    rubriker,
    hjalte,
    faq,
    kategori,
    brodsmulor,
    bild: exempelBild(typ, slug),
    alt: bildAlt(typ, y),
    andrad: YRKESSIDOR_ANDRAD,
  }
}

/** Article, FAQPage och BreadcrumbList (avstämningen 3.3). Inget Product, inget HowTo. */
export function yrkesSchema(s: SidData, publicerad: string, brodtext: string): object[] {
  const url = `${SAJT_URL}${s.brodsmulor[s.brodsmulor.length - 1].href}`
  const ut: object[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: s.rubriker.h1,
      description: s.rubriker.beskrivning,
      articleBody: brodtext,
      image: { '@type': 'ImageObject', url: `${SAJT_URL}${s.bild}`, width: BILD_BREDD, height: BILD_HOJD, caption: s.alt },
      author: GRANSKARE_ORGANISATION,
      publisher: UTGIVARE_ORGANISATION,
      datePublished: publicerad,
      dateModified: s.andrad,
      mainEntityOfPage: url,
      inLanguage: 'sv-SE',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: s.brodsmulor.map((b, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: b.name,
        item: `${SAJT_URL}${b.href === '/' ? '' : b.href}`,
      })),
    },
  ]
  if (s.faq.length) {
    ut.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: s.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    })
  }
  return ut
}

/** "Lisa Anderssons", men "Marcus" och "Felix" utan extra s. */
export function genitiv(namn: string): string {
  return /[sxz]$/i.test(namn) ? namn : `${namn}s`
}
