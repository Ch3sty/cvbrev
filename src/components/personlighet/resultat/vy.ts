/**
 * Resultatvyn efter 50 och 120 påståenden som data
 * (docs/plan-personlighet-resultat-2026-12.md avsnitt P3).
 *
 * Ren funktion, klientsäker men körs på servern: sidan bygger vyn ur det
 * frysta resultatet och skickar bara det här till komponenterna. Det som inte
 * är upplåst finns aldrig i datan. För den som saknar Premium:
 *
 *   frågor     tre hela, två som fyra ord och antal ord (aldrig hela texten)
 *   jobb       de sex med utfall, tre namn till utan utfall
 *   delar, det som skiljer dig och arbetsstilen  utelämnade helt
 *
 * Inga tal om personen lämnar vyn utom punkternas läge för mätarna (z med
 * en decimal), som ritas och aldrig skrivs ut.
 */

import { BAND } from '@/lib/personlighet/band'
import { valjFragor, type FragaVisning } from '@/lib/personlighet/fragor'
import { ANDRA_SIDAN_SOM_DE_FLESTA, ANTAL_YRKESOMRADEN, DELAR, FARGER, FRAGOR, MITTEMELLAN, NIVAER, SKILJER_KORT, TVA_FARGER, VISA_YRKESLOFTE } from '@/lib/personlighet/innehall'
import { jamforelseKalla, omTestetJamforelse } from '@/lib/personlighet/jamforelse'
import { ALLA_DELAR, faktorForDel } from '@/lib/personlighet/norm'
import { iAbsZOrdning } from '@/lib/personlighet/sticker-ut'
import { konsekvensOrd } from '@/lib/personlighet/svarsstil'
import { allaYrken, gratisYrken, suddadeYrkesnamn, type YrkeUtfall } from '@/lib/personlighet/yrken'
import { LIKA_ORDNING, type Facet, type Farg, type FargTyp, type Faktor, type Niva3, type Niva5, type NivaStil, type PersonlighetResultat, type Riktning } from '@/lib/personlighet/typer'
import { COPY, delNamn, polordFor, sidaAv } from './resultat-copy'

import type { DelatInnehall, OrdVal } from '@/lib/personlighet/delning'

export type Behorighet = 'gratis' | 'premium'

export interface VyDrag {
  faktor: Faktor
  namn: string
  undertext: string
  nivaOrd: string
  /** En decimal, bara för mätarens punkt. */
  z: number
  polord: { mindre: string; mer: string }
  stickerUt: boolean
  nara: boolean
  /** Sidan personen ligger åt, för bildparet i ljus och skugga. */
  sida: 'mindre' | 'somDeFlesta' | 'mer'
  avgjort: string | null
  iJobbet: string
  styrkan: string
  baksidan: string
  andraSidan: string
}

export interface VyTre {
  faktor: Faktor
  ord: string
  kort: string
  /** Fyllda staplar av fem (skissen A4): tydligt 5, något 4. */
  steg: 4 | 5
}

export interface VyFraga {
  /** Personlighetsdraget frågan hör till (rapportens grupper). */
  faktor: Faktor
  varfor: string
  text: string
  lyssnarEfter: string
  /** Bara Premium. */
  exempelRedo?: string
  /** Bara Premium (rapportens "Varför frågan kommer"): frågebankens förklaring. */
  forklaring?: string
  skiljer?: boolean
}

export interface VyLastFraga {
  varfor: string
  borjan: string
  antalOrd: number
}

export interface VyYrke {
  namn: string
  bruka: string
  typ: 'styrka' | 'svarRedo'
  chip: string
  /** Bara Premium efter 120. */
  skal?: string
  /** Bara Premium efter 120 (rapporten): källan för kraven, ur innehållet. */
  kalla?: string
  /** Bara Premium efter 120 (rapportens fem rutor): krav som möts (g), inte möts (o) eller inget krav (null). */
  rutor?: Record<Faktor, 'g' | 'o' | null>
}

export interface VySkillnad {
  rubrik: string
  text: string
  zDrag: number
  zDel: number
  dragNamn: string
  delNamn: string
}

export interface VyDelarDrag {
  faktor: Faktor
  namn: string
  undertext: string
  z: number
  polord: { mindre: string; mer: string }
  nivaOrd: string
  delar: Array<{ del: Facet; namn: string; undertext: string; niva: Niva3; mot: boolean }>
}

export interface VyArbetsstil {
  titel: string
  text: string
  spektra: Array<{ vanster: string; hoger: string; band: 1 | 2 | 3 | 4 | 5 }>
  energi: string[]
}

export interface VyFarg {
  nyckel: Farg | 'mittemellan'
  typ: FargTyp
  inslag: Farg | null
  /** Text för avsnittet Din färg (E1 till E3). */
  rubrik: string
  typnamn: string
  djur: string
  beskrivning: string
  iJobbet: string
  baksidan: string
  /** "Du ligger nära gränsen mellan gul och röd …" (E2). */
  naraRad: string | null
  /** Bara efter 50: raden till det fördjupade testet. */
  naraFordjupat: boolean
  /** B3: färgen bytte sedan snabbtestet. */
  byttRad: string | null
  /** Mittemellan: raden sist (E3). */
  avslut: string | null
  /** Planets punkt, en decimal, och bandets radie. */
  zE: number
  zA: number
  band: number
  /** Det här visar inte färgen och djuret. */
  ovriga: Array<{ namn: string; kort: string }>
}

export interface VyLofte4 {
  text: string
  /** Bandet efter 50 och 120 på det personlighetsdrag som ligger närmast en gräns. */
  etikett: string
  z: number
}

export interface VyPremiumkort {
  /** Premium efter 50: ingång utan pris och utan mätning. */
  medPris: boolean
  lastaFragor: VyLastFraga[]
  suddadeYrken: string[]
  visaYrkeslofte: boolean
  antalYrken: number
  lofte4: VyLofte4 | null
}

export interface ResultatVyData {
  testType: 'personlighet-grund' | 'personlighet-avancerad'
  antal: 50 | 120
  behorighet: Behorighet
  titel: string
  under: string
  rubrik: string
  hubHref: string
  band: number
  farg: VyFarg
  tre: VyTre[]
  drag: VyDrag[]
  rekryterare: { rader: Array<{ faktor: Faktor; namn: string; text: string }>; somDeFlesta: string | null }
  fragor: { oppna: VyFraga[]; lasta: VyLastFraga[] }
  svarsstil: { holl: NivaStil; ytter: NivaStil; konsekvens: 'ja' | 'delvis' | 'nej'; normOk: boolean }
  yrken: { lista: VyYrke[]; suddade: string[]; antalTotalt: number }
  omTestet: { jamforelse: string }
  premiumkort: VyPremiumkort | null
  skiljer: VySkillnad[] | null
  delar: VyDelarDrag[] | null
  arbetsstil: VyArbetsstil | null
  matning: { version: string; fargTyp: FargTyp; naraGrans: number }
  /** Bara Premium efter 120: rapporten som PDF (P5). Sätts av resultatsidan, som vet sessionen. */
  rapportHref?: string
  /** Delningen (P6): personens polord att välja bland och färgen. Sätts av resultatsidan, som vet sessionen. */
  delning?: VyDelning
}

export interface VyDelning {
  sessionId: string
  ord: OrdVal[]
  farg: DelatInnehall
}

/** Det arbetsstilen behöver, redan härlett ur workStyle.ts (inga råpoäng). */
export interface ArbetsstilIndata {
  titel: string
  text: string
  spektra: Array<{ vanster: string; hoger: string; band: 1 | 2 | 3 | 4 | 5 }>
  energi: string[]
}

export interface ByggIndata {
  resultat: PersonlighetResultat
  testType: 'personlighet-grund' | 'personlighet-avancerad'
  completedAt: string | null
  /** Kontot har Premium (tests_above_base) nu. */
  premium: boolean
  /** Bara Premium efter 120. */
  arbetsstil?: ArbetsstilIndata | null
  dag?: string | null
}

const en = (v: number) => Math.round(v * 10) / 10

function rubrikFor(r: PersonlighetResultat): string {
  return COPY.rubrik(r.stickerUt.map((f) => polordFor(f, r.drag[f].niva)))
}

function nivaKort(niva: Niva5): string {
  return niva === 'somDeFlesta' ? 'Som de flesta' : COPY.tre.kort(niva)
}

function fargVy(r: PersonlighetResultat, band: number): VyFarg {
  const f = r.farg
  const nyckel: Farg | 'mittemellan' = f.typ === 'mittemellan' || !f.farg ? 'mittemellan' : f.farg
  const ovriga = (['conscientiousness', 'openness', 'stability'] as const).map((k) => ({
    namn: NIVAER[k].namn,
    kort: NIVAER[k].nivaer[r.drag[k].niva].rubrik,
  }))
  const g = COPY.farg.gemenNamn
  const byttRad =
    r.antal === 50 && r.fargFranSnabbtest ? COPY.topp.fargBytt(nyckel === 'mittemellan' ? null : g[nyckel]) : null
  const gemensamt = { zE: en(f.zE), zA: en(f.zA), band, ovriga, byttRad, typ: f.typ, inslag: f.inslag }

  if (nyckel === 'mittemellan') {
    return {
      ...gemensamt,
      nyckel,
      inslag: null,
      rubrik: MITTEMELLAN.namn,
      typnamn: MITTEMELLAN.typnamn,
      djur: MITTEMELLAN.djur,
      beskrivning: MITTEMELLAN.beskrivning,
      iJobbet: MITTEMELLAN.iJobbet,
      baksidan: MITTEMELLAN.baksidan,
      naraRad: null,
      naraFordjupat: false,
      avslut: MITTEMELLAN.avslut,
    }
  }
  const t = FARGER[nyckel]
  let beskrivning = t.beskrivning
  let naraRad: string | null = null
  if (f.typ === 'tva' && f.inslag) {
    const tva = TVA_FARGER[nyckel]?.[f.inslag]
    if (tva) {
      // Första meningen byts och inslaget läggs sist (innehall-farg-och-delar.md 2).
      const i = t.beskrivning.indexOf('. ')
      const resten = i >= 0 ? t.beskrivning.slice(i + 2) : ''
      beskrivning = [tva.forsta, resten, tva.inslag].filter(Boolean).join(' ')
    }
    naraRad = COPY.farg.naraGrans(g[nyckel], g[f.inslag])
  }
  return {
    ...gemensamt,
    nyckel,
    rubrik: t.namn,
    typnamn: t.typnamn,
    djur: t.djur,
    beskrivning,
    iJobbet: t.iJobbet,
    baksidan: t.baksidan,
    naraRad,
    naraFordjupat: naraRad !== null && r.antal === 50,
    avslut: null,
  }
}

function fragaVy(v: FragaVisning, r: PersonlighetResultat, premium: boolean): VyFraga | VyLastFraga | null {
  let varfor: string
  if (v.del) {
    const kort = SKILJER_KORT[v.del]?.[v.sida as Riktning]
    varfor = kort ? COPY.fragor.varforSkiljer(kort.rubrik) : COPY.fragor.varfor(v.faktor, r.drag[v.faktor].niva)
  } else {
    varfor = COPY.fragor.varfor(v.faktor, r.drag[v.faktor].niva)
  }
  if (v.last) return { varfor, borjan: v.borjan, antalOrd: v.antalOrd }
  return {
    faktor: v.faktor,
    varfor,
    text: v.fraga.text,
    lyssnarEfter: v.fraga.lyssnarEfter,
    ...(premium ? { exempelRedo: v.fraga.exempelRedo, forklaring: v.fraga.varfor } : {}),
    ...(v.del ? { skiljer: true } : {}),
  }
}

/** Premium: under varje personlighetsdrag nr 1, nr 2 och frågan om det som skiljer dig (innehall-fragebank.md 1). */
function premiumOrdning(oppna: FragaVisning[], ordning: readonly Faktor[]): FragaVisning[] {
  const ut: FragaVisning[] = []
  for (const f of ordning) {
    ut.push(...oppna.filter((v) => v.faktor === f && !v.del))
    ut.push(...oppna.filter((v) => v.faktor === f && v.del))
  }
  return ut
}

function yrkeVy(u: YrkeUtfall, r: PersonlighetResultat, medSkal: boolean): VyYrke {
  const chip = u.typ === 'styrka' ? COPY.jobb.styrka : COPY.jobb.svarRedo(u.svarRedoFras ?? '')
  const ut: VyYrke = { namn: u.omrade.namn, bruka: COPY.jobb.bruka(u.omrade.bruka), typ: u.typ, chip }
  if (!medSkal) return ut
  ut.kalla = u.omrade.kalla
  const rutor = { conscientiousness: null, extraversion: null, stability: null, agreeableness: null, openness: null } as Record<Faktor, 'g' | 'o' | null>
  for (const k of u.uppfyllda) rutor[k.faktor] = 'g'
  // Ett delkrav som inte möts färgar sitt personlighetsdrag orange, så att rutan stämmer med utfallet.
  for (const k of u.ouppfyllda) rutor[k.faktor ?? faktorForDel(k.del)] = 'o'
  ut.rutor = rutor
  if (u.typ === 'styrka') {
    // De tyngsta kraven först: tydligt mer, sedan hög nivå. Högst två, och
    // som de flesta lyfts bara fram när inget annat finns.
    const tunga = [...u.uppfyllda].sort((a, b) => {
      const v = (x: typeof a) => (x.personensNiva === 'tydligtMer' ? 0 : x.personensNiva === 'nagotMer' ? 1 : 2)
      return v(a) - v(b) || (a.niva === 'hog' ? 0 : 1) - (b.niva === 'hog' ? 0 : 1)
    })
    const lyfta = tunga.filter((k) => k.personensNiva !== 'somDeFlesta')
    const valda = (lyfta.length ? lyfta : tunga).slice(0, 2)
    ut.skal = COPY.skal.styrka(valda.map((k) => COPY.skal.uppfyllt(k.faktor, k.personensNiva)))
  } else {
    const forsta = u.ouppfyllda[0]
    if (forsta?.del) ut.skal = COPY.skal.del(delNamn(forsta.del))
    else if (forsta?.faktor) ut.skal = COPY.skal.svarRedo(forsta.faktor, r.drag[forsta.faktor].niva)
  }
  return ut
}

function skillnadVy(s: { del: Facet; faktor: Faktor; riktning: Riktning }, r: PersonlighetResultat): VySkillnad | null {
  const zDel = r.delar?.[s.del]?.z
  if (typeof zDel !== 'number') return null
  const drag = r.drag[s.faktor]
  const d = DELAR[s.del]
  const kort = SKILJER_KORT[s.del]?.[s.riktning]
  let rubrik: string
  let text: string
  if (kort) {
    rubrik = kort.rubrik
    text = kort.forklaring
  } else {
    const delFras = s.riktning === 'mindre' ? d.lagFras : d.hogFras
    if (!delFras) return null
    const polord = polordFor(s.faktor, drag.niva)
    const styrka = drag.niva === 'tydligtMer' || drag.niva === 'tydligtMindre' ? 'tydligt' : 'något'
    rubrik = COPY.skiljer.mallRubrik(polord, delFras)
    text = COPY.skiljer.mallText(styrka, polord, d.namn, delFras)
  }
  return { rubrik, text, zDrag: en(drag.z), zDel: en(zDel), dragNamn: NIVAER[s.faktor].polord.mer, delNamn: d.namn }
}

function delarVy(r: PersonlighetResultat, ordning: readonly Faktor[]): VyDelarDrag[] | null {
  if (!r.delar) return null
  const mot = new Set((r.skiljer ?? []).map((s) => s.del))
  // Först personlighetsdraget med den första skillnaden, sedan |z|-ordningen.
  const forst = r.skiljer?.[0]?.faktor
  const fOrdning = forst ? [forst, ...ordning.filter((f) => f !== forst)] : [...ordning]
  return fOrdning.map((f) => ({
    faktor: f,
    namn: NIVAER[f].namn,
    undertext: NIVAER[f].undertext,
    z: en(r.drag[f].z),
    polord: NIVAER[f].polord,
    nivaOrd: COPY.nivaOrd(f, r.drag[f].niva),
    delar: ALLA_DELAR.filter((d) => faktorForDel(d) === f && r.delar?.[d]).map((d) => ({
      del: d,
      namn: DELAR[d].namn,
      undertext: DELAR[d].undertext,
      niva: r.delar![d]!.niva,
      mot: mot.has(d),
    })),
  }))
}

function lofte4(r: PersonlighetResultat, drag: readonly VyDrag[]): VyLofte4 | null {
  if (r.antal !== 50) return null
  // Namnen i samma ordning som dragen visas.
  const nara = drag.filter((d) => r.narGrans.includes(d.faktor))
  const g = COPY.farg.gemenNamn
  const fargNara = r.farg.nara && r.farg.farg && r.farg.inslag ? { egen: g[r.farg.farg], granne: g[r.farg.inslag] } : null
  if (nara.length === 0 && !fargNara) return null
  const delarText: string[] = []
  if (nara.length) delarText.push(COPY.premium.lofte4.drag(nara.map((d) => d.namn)))
  if (fargNara) delarText.push(nara.length ? COPY.premium.lofte4.fargOcksa(fargNara.egen, fargNara.granne) : COPY.premium.lofte4.fargEnsam(fargNara.egen, fargNara.granne))
  // Bilden: personlighetsdraget närmast en gräns, annars färgens närmaste axel.
  const narmast = r.narGrans[0]
  const bild = narmast
    ? { etikett: NIVAER[narmast].namn, z: r.drag[narmast].z }
    : Math.abs(r.farg.zE) <= Math.abs(r.farg.zA)
      ? { etikett: NIVAER.extraversion.namn, z: r.drag.extraversion.z }
      : { etikett: NIVAER.agreeableness.namn, z: r.drag.agreeableness.z }
  return { text: delarText.join(' '), etikett: bild.etikett, z: en(bild.z) }
}

export function byggResultatVy(inn: ByggIndata): ResultatVyData {
  const r = inn.resultat
  const antal = r.antal
  const premium = inn.premium
  const fullt = antal === 120 && premium
  const behorighet: Behorighet = fullt ? 'premium' : 'gratis'
  const band = antal === 120 ? BAND.fordjupat : BAND.grund
  const z = Object.fromEntries(Object.entries(r.drag).map(([f, d]) => [f, d.z])) as Record<Faktor, number>
  const ordning = iAbsZOrdning(z)
  // Visningen: de som sticker ut först (störst först), sedan resten i den
  // fasta ordningen, så att små skillnader nära mitten inte kastar om
  // listan (skissen C1: Öppenhet före Stabilitet).
  const visning = [...r.stickerUt, ...LIKA_ORDNING.filter((f) => !r.stickerUt.includes(f))]

  const drag: VyDrag[] = visning.map((f) => {
    const d = r.drag[f]
    const n = NIVAER[f]
    const t = n.nivaer[d.niva]
    const s = sidaAv(d.niva)
    const avgjortNiva = r.avgjort?.[f]
    return {
      faktor: f,
      namn: n.namn,
      undertext: n.undertext,
      nivaOrd: COPY.nivaOrd(f, d.niva),
      z: en(d.z),
      polord: n.polord,
      stickerUt: r.stickerUt.includes(f),
      nara: antal === 50 && r.narGrans.includes(f),
      sida: s,
      avgjort: antal === 120 && avgjortNiva ? COPY.drag.avgjort(COPY.nivaOrd(f, avgjortNiva)) : null,
      iJobbet: t.iJobbet,
      styrkan: t.styrkan,
      baksidan: t.baksidan,
      // Den andra sidan: nyckeln är sidan personen ligger på.
      andraSidan: s === 'somDeFlesta' ? ANDRA_SIDAN_SOM_DE_FLESTA : n.andraSidan[s],
    }
  })

  const tre: VyTre[] = r.stickerUt.map((f) => ({
    faktor: f,
    ord: polordFor(f, r.drag[f].niva),
    kort: nivaKort(r.drag[f].niva),
    steg: r.drag[f].niva === 'tydligtMer' || r.drag[f].niva === 'tydligtMindre' ? 5 : 4,
  }))

  const somDeFlesta = visning.filter((f) => r.drag[f].niva === 'somDeFlesta').map((f) => NIVAER[f].namn)
  const rekryterare = {
    rader: r.stickerUt.map((f) => ({ faktor: f, namn: NIVAER[f].namn, text: COPY.rekryterare.rad(f, r.drag[f].niva) })),
    somDeFlesta: somDeFlesta.length ? COPY.rekryterare.somDeFlesta(somDeFlesta) : null,
  }

  const urval = valjFragor({ drag: r.drag, stickerUt: r.stickerUt, skiljer: fullt ? r.skiljer : undefined }, fullt ? 'premium' : 'gratis', FRAGOR)
  const oppnaRa = fullt ? premiumOrdning(urval.oppna, ordning) : urval.oppna
  const fragor = {
    oppna: oppnaRa.map((v) => fragaVy(v, r, fullt)).filter((v): v is VyFraga => v !== null && 'text' in v),
    lasta: urval.lasta.map((v) => fragaVy(v, r, false)).filter((v): v is VyLastFraga => v !== null && 'borjan' in v),
  }

  const yrkesIndata = { drag: r.drag, delar: fullt ? r.delar : undefined }
  const lista = fullt ? allaYrken(yrkesIndata) : gratisYrken(yrkesIndata)
  const suddade = fullt ? [] : suddadeYrkesnamn({ drag: r.drag })
  const yrken = { lista: lista.map((u) => yrkeVy(u, r, fullt)), suddade, antalTotalt: ANTAL_YRKESOMRADEN }

  const farg = fargVy(r, band)

  const premiumkort: VyPremiumkort | null = fullt
    ? null
    : {
        medPris: !premium,
        lastaFragor: fragor.lasta,
        suddadeYrken: suddade,
        visaYrkeslofte: VISA_YRKESLOFTE,
        antalYrken: ANTAL_YRKESOMRADEN,
        lofte4: lofte4(r, drag),
      }

  const skiljer = fullt
    ? (r.skiljer ?? []).map((s) => skillnadVy(s, r)).filter((s): s is VySkillnad => s !== null)
    : null

  return {
    testType: inn.testType,
    antal,
    behorighet,
    titel: COPY.titel[antal],
    under: COPY.under(antal, inn.dag ?? null),
    rubrik: rubrikFor(r),
    hubHref: inn.testType === 'personlighet-avancerad' ? '/dashboard/tester/personlighet-avancerad' : '/dashboard/tester/personlighet-grund',
    band,
    farg,
    tre,
    drag,
    rekryterare,
    fragor,
    svarsstil: { holl: r.svarsstil.holl, ytter: r.svarsstil.ytter, konsekvens: konsekvensOrd(r.svarsstil.konsekventa), normOk: r.svarsstil.normOk },
    yrken,
    omTestet: { jamforelse: omTestetJamforelse(jamforelseKalla(r.normVersion)) },
    premiumkort,
    skiljer,
    delar: fullt ? delarVy(r, ordning) : null,
    arbetsstil: fullt ? (inn.arbetsstil ?? null) : null,
    matning: { version: r.testVersion, fargTyp: r.farg.typ, naraGrans: antal === 50 ? r.narGrans.length : 0 },
  }
}
