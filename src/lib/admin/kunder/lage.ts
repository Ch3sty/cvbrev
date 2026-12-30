// src/lib/admin/kunder/lage.ts
//
// Kundkortets läge, resan, händelserna och rutnätet med tester. Ren modul:
// allt som avgör vad kundkortet säger går att testa utan Stripe och databas.

import { klockslag, kronor } from '@/lib/admin/tomt'
import type { Betalning, StripeKund } from './stripe.server'
import { SKAL, arTidigare, dagISverige, dagarTill, harDagspass, narDag, type KundRad } from './urval'

export type Lage = 'uppsagd' | 'betalar' | 'misslyckad' | 'dagspass' | 'bonus' | 'tidigare' | 'gratis'

export interface KundLage {
  lage: Lage
  /** Nästa dragning, sista dagen eller när det tog slut. */
  slut: string | null
}

/** Stripe går före profilen, som webhooken kan ligga några sekunder efter med. */
export function kundLage(r: KundRad, stripe: StripeKund | null, nu: number): KundLage {
  const s = stripe && !stripe.fel ? stripe.pren : null
  const status = s?.status ?? r.status
  const slut = s ? s.slut : r.periodSlut
  if (status === 'past_due' || status === 'unpaid') return { lage: 'misslyckad', slut }
  if (status === 'active' || status === 'trialing') {
    return { lage: (s ? s.uppsagd : r.uppsagd) ? 'uppsagd' : 'betalar', slut }
  }
  const utanPren = { ...r, status: status ?? null }
  if (harDagspass(utanPren, nu)) return { lage: 'dagspass', slut: r.premiumTill }
  if (r.premiumTill && Date.parse(r.premiumTill) > nu) return { lage: 'bonus', slut: r.premiumTill }
  if (r.premiumKalla === 'admin' && !r.premiumTill) return { lage: 'bonus', slut: null }
  if (status === 'canceled' || arTidigare(utanPren, nu) || (stripe?.betalningar.length ?? 0) > 0) {
    return { lage: 'tidigare', slut: slut ?? r.premiumTill }
  }
  return { lage: 'gratis', slut: null }
}

const ORD = ['noll', 'en', 'två', 'tre', 'fyra', 'fem', 'sex', 'sju', 'åtta', 'nio', 'tio', 'elva', 'tolv']
/** Tal upp till tolv som ord. */
export const antalOrd = (n: number): string => ORD[n] ?? n.toLocaleString('sv-SE')
const dagar = (n: number) => `${antalOrd(n)} ${n === 1 ? 'dag' : 'dagar'}`

const LANGA = ['januari', 'februari', 'mars', 'april', 'maj', 'juni', 'juli', 'augusti', 'september', 'oktober', 'november', 'december']
/** "14 januari", i svensk tid. */
export function datumLangt(iso: string): string {
  const [, m, d] = dagISverige(iso.length === 10 ? `${iso}T12:00:00Z` : iso).split('-').map(Number)
  return `${d} ${LANGA[m - 1]}`
}

export function lagesRubrik(l: KundLage, skal: string | null, nu: number): string {
  const n = l.slut ? dagarTill(l.slut, nu) : null
  switch (l.lage) {
    case 'uppsagd':
      if (n === null) return 'Uppsagd'
      return n <= 0 ? 'Slutar i dag' : n === 1 ? 'Slutar i morgon' : `Slutar om ${n} dagar`
    case 'betalar':
      if (!l.slut || n === null) return 'Betalar'
      return n === 0 ? 'Förnyas i dag' : n === 1 ? 'Förnyas i morgon' : `Förnyas den ${datumLangt(l.slut)}`
    case 'misslyckad':
      return 'Kortet nekades'
    case 'dagspass':
      return `Dagspasset gäller till ${narDag(l.slut as string, nu)}`
    case 'bonus':
      return l.slut ? `Har Premium till ${narDag(l.slut, nu)}` : 'Har Premium utan slutdatum'
    case 'tidigare':
      return skal ? `Slutade: ${skal.charAt(0).toLowerCase()}${skal.slice(1)}` : 'Har betalat tidigare'
    default:
      return 'Har aldrig köpt'
  }
}

const PROV: Record<string, string> = {
  matrigma: 'Matrigma-provet',
  alva: 'Alva-provet',
  shl: 'SHL-provet',
  aon: 'Aon-provet',
  iprov: 'I-provet',
  lokforare: 'Lokförarprovet',
}

/** "Matrigma-provet är den 22 januari, åtta dagar efter sista dagen." */
export function provText(provdatum: string | null, prov: string | null, l: KundLage, nu: number): string | null {
  if (!provdatum || dagarTill(provdatum, nu) < 0) return null
  const namn = (prov && PROV[prov]) || 'Provet'
  const n = dagarTill(provdatum, nu)
  const nar = n === 0 ? 'i dag' : n === 1 ? 'i morgon' : `den ${datumLangt(provdatum)}`
  if (!l.slut || l.lage === 'tidigare' || l.lage === 'betalar') return `${namn} är ${nar}.`
  const mot = n - dagarTill(l.slut, nu)
  const jamfort = mot === 0 ? 'samma dag som sista dagen' : mot > 0 ? `${dagar(mot)} efter sista dagen` : `${dagar(-mot)} före sista dagen`
  return `${namn} är ${nar}, ${jamfort}.`
}

// ---------------------------------------------------------------------------
// Resan
// ---------------------------------------------------------------------------

export interface Steg {
  namn: string
  tid: string
  /** Fylld punkt, eller ring för slutet på något. */
  ring?: boolean
  kommande: boolean
  /** Visas bara i den lodräta resan på mobil. */
  baraMobil?: boolean
}

export function byggResan(
  k: { rad: KundRad; smakprov: string | null; saUpp: string | null; prov: string | null },
  stripe: StripeKund | null,
  l: KundLage,
  nu: number
): Steg[] {
  const steg: Steg[] = []
  const lagg = (namn: string, tid: string | null | undefined, mer: Partial<Steg> = {}) => {
    if (tid && !Number.isNaN(Date.parse(tid))) steg.push({ namn, tid, kommande: Date.parse(tid) > nu, ...mer })
  }
  if (k.smakprov && (!k.rad.skapad || k.smakprov <= k.rad.skapad)) lagg('Gjorde smakprov', k.smakprov)
  lagg('Skapade konto', k.rad.skapad)
  const forsta = stripe?.betalningar[stripe.betalningar.length - 1]
  if (l.lage !== 'gratis' && l.lage !== 'bonus') {
    lagg(forsta && /dagspass/i.test(forsta.paketNamn) ? 'Köpte Dagspasset' : 'Köpte Premium', forsta?.tid ?? stripe?.pren?.start ?? k.rad.kundSedan)
  }
  if (l.lage === 'uppsagd' || l.lage === 'tidigare') lagg('Sa upp', stripe?.pren?.saUpp ?? k.saUpp, { ring: true })
  if (l.lage === 'betalar') lagg('Förnyas', l.slut, { ring: true })
  else if (l.lage === 'uppsagd' || l.lage === 'dagspass' || l.lage === 'bonus') lagg('Slutar', l.slut, { ring: true })
  else if (l.lage === 'tidigare') lagg('Slutade', l.slut, { ring: true })
  if (k.rad.provdatum && dagarTill(k.rad.provdatum, nu) >= 0) {
    lagg(((k.prov && PROV[k.prov]) || 'Provet').replace('provet', 'prov'), `${k.rad.provdatum}T12:00:00Z`, {
      ring: true,
      kommande: true,
      baraMobil: true,
    })
  }
  return steg.sort((a, b) => Number(a.kommande) - Number(b.kommande) || a.tid.localeCompare(b.tid))
}

// ---------------------------------------------------------------------------
// Tester
// ---------------------------------------------------------------------------

export interface Test {
  typ: string
  tid: string
  ratt: number | null
  antal: number | null
}

const TESTORD: ReadonlyArray<readonly [RegExp, string, string]> = [
  [/^matris/, 'matristest', 'matristest'],
  [/^figur/, 'figurserietest', 'figurserietest'],
  [/^deduktiv/, 'deduktivt test', 'deduktiva test'],
  [/^verbal/, 'verbalt test', 'verbala test'],
  [/^numer/, 'numeriskt test', 'numeriska test'],
  [/^talserie/, 'talserietest', 'talserietest'],
  [/^(spatial|rotation)/, 'spatialt test', 'spatiala test'],
  [/^ordforrad/, 'ordtest', 'ordtest'],
  [/^iprov/, 'övningsprov inför I-provet', 'övningsprov inför I-provet'],
  [/^personlighet/, 'personlighetstest', 'personlighetstest'],
]

/** "ett matristest", "tre verbala test". */
export function testOrd(typ: string, n: number): string {
  const rad = TESTORD.find(([m]) => m.test(typ))
  return n === 1 ? `ett ${rad?.[1] ?? 'test'}` : `${antalOrd(n)} ${rad?.[2] ?? 'test'}`
}

export const RUTNAT_DAGAR = 24
export const RUTNAT_RADER = 3

export interface Rutnat {
  dagar: { dag: string; antal: number }[]
  /** Rader i rutnätet: tre, eller fler upp till sex när en dag kräver det. */
  rader: number
}

/**
 * Tester per dag de senaste 24 dagarna. Har kunden inte gjort något på hela
 * tiden slutar rutnätet på den senaste testdagen, så att det inte är tomt.
 */
export function rutnat(tider: readonly string[], nu: number): Rutnat {
  const perDag = new Map<string, number>()
  for (const t of tider) {
    const d = dagISverige(t)
    perDag.set(d, (perDag.get(d) ?? 0) + 1)
  }
  const idag = dagISverige(nu)
  const flytta = (dag: string, n: number) => new Date(Date.parse(`${dag}T12:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10)
  const senaste = [...perDag.keys()].sort().pop()
  const slut = senaste && senaste <= flytta(idag, -RUTNAT_DAGAR) ? senaste : idag
  const ut = Array.from({ length: RUTNAT_DAGAR }, (_, i) => {
    const dag = flytta(slut, i - RUTNAT_DAGAR + 1)
    return { dag, antal: perDag.get(dag) ?? 0 }
  })
  return { dagar: ut, rader: Math.min(6, Math.max(RUTNAT_RADER, ...ut.map((d) => d.antal))) }
}

// ---------------------------------------------------------------------------
// Vad som har hänt
// ---------------------------------------------------------------------------

export type HandelseIkon = 'mejl' | 'kryss' | 'tester' | 'mynt' | 'kunder' | 'penna' | 'plus' | 'ater' | 'las' | 'ner'

export interface Handelse {
  id: string
  tid: string
  ikon: HandelseIkon
  rubrik: string
  detalj: string | null
}

export interface MejlRad {
  id: string
  typ: string
  amne: string | null
  tid: string
  oppnat: boolean
  klickat: boolean
}

export interface AtgardRad {
  id: string
  typ: string
  beskrivning: string | null
  status: string | null
  tid: string
}

const MEJL: ReadonlyArray<readonly [RegExp, string]> = [
  [/^veckans_uppgift/, 'Veckans uppgift'],
  [/^veckans_jobb/, 'Veckans jobb'],
  [/^forsta_uppgiften/, 'den första uppgiften'],
  [/^fore_dragningen/, 'beskedet före dragningen'],
  [/^winback_30/, 'frågan Fick du jobbet'],
  [/^weekly_digest/, 'veckomejlet'],
  [/^komigang/, 'mejlet Kom igång'],
  [/^pass_dag2/, 'genomgången av Nivåkollen'],
  [/^dagen_fore_provet/, 'mejlet dagen före provet'],
  [/^vecka_utan_datum/, 'frågan om provdatum'],
  [/^paket_fornyas/, 'beskedet om förnyelse'],
  [/^receipt/, 'kvittot'],
  [/^payment_failed/, 'beskedet om nekad betalning'],
  [/^cancel_immediate/, 'beskedet om avslutad prenumeration'],
  [/^cancel_followup/, 'uppföljningen efter uppsägningen'],
  [/^onetime_expired/, 'beskedet om att Dagspasset tagit slut'],
  [/^winback/, 'mejlet om att komma tillbaka'],
  [/^quota/, 'mejlet om nya försök'],
  [/^campaign/, 'erbjudandet'],
]

function mejlHandelse(m: MejlRad): Handelse {
  const bas = { id: `mejl-${m.id}`, tid: m.tid, ikon: 'mejl' as const }
  const last = m.klickat ? 'Klickade på länken' : m.oppnat ? 'Öppnat, ingen länk klickad' : null
  if (m.typ.startsWith('admin_')) {
    return {
      ...bas,
      rubrik: m.typ === 'admin_betalningslank' ? 'Du mejlade betalningslänken' : 'Du skickade ett mejl',
      detalj: [m.amne, last].filter(Boolean).join('. ') || null,
    }
  }
  const namn = MEJL.find(([r]) => r.test(m.typ))?.[1] ?? 'ett mejl'
  return m.oppnat || m.klickat
    ? { ...bas, rubrik: `Öppnade ${namn}`, detalj: m.klickat ? 'Klickade på länken' : 'Klickade inte' }
    : { ...bas, rubrik: `Fick ${namn}`, detalj: m.amne }
}

const ATGARD_IKON: Record<string, HandelseIkon> = {
  aterbetalning: 'mynt',
  avsluta: 'kryss',
  angra_uppsagning: 'ater',
  fler_dagar: 'plus',
  losenordslank: 'las',
  hamta_uppgifter: 'ner',
}

export function byggHandelser(d: {
  mejl: readonly MejlRad[]
  atgarder: readonly AtgardRad[]
  tester: readonly Test[]
  uppsagningar: readonly { id: string; skal: string; tid: string }[]
  brev: readonly string[]
  cv: readonly string[]
  inloggad?: readonly string[]
  skapad: string | null
  betalningar: readonly Betalning[]
}): Handelse[] {
  const ut: Handelse[] = d.mejl.map(mejlHandelse)

  for (const a of d.atgarder) {
    // Mejl och anteckningar syns redan på annan plats på kortet.
    if (a.typ === 'mejl' || a.typ === 'anteckning' || !a.beskrivning) continue
    ut.push({
      id: `atgard-${a.id}`,
      tid: a.tid,
      ikon: ATGARD_IKON[a.typ] ?? 'penna',
      rubrik: `Du ${a.beskrivning.charAt(0).toLowerCase()}${a.beskrivning.slice(1)}`,
      detalj: a.status === 'misslyckad' ? 'Gick inte igenom' : a.status === 'paborjad' ? 'Oklart om det blev klart' : null,
    })
  }

  // En rad per dag och sorts test.
  const grupper = new Map<string, Test[]>()
  for (const t of d.tester) {
    const sort = TESTORD.findIndex(([m]) => m.test(t.typ))
    const nyckel = `${dagISverige(t.tid)}-${sort}`
    grupper.set(nyckel, [...(grupper.get(nyckel) ?? []), t])
  }
  for (const [nyckel, lista] of grupper) {
    const med = lista.filter((t) => t.ratt !== null && t.antal !== null && t.antal > 0 && t.ratt <= t.antal)
    const bast = [...med].sort((a, b) => (b.ratt as number) / (b.antal as number) - (a.ratt as number) / (a.antal as number))[0]
    ut.push({
      id: `test-${nyckel}`,
      tid: lista.map((t) => t.tid).sort().pop() as string,
      ikon: 'tester',
      rubrik: `Gjorde ${testOrd(lista[0].typ, lista.length)}`,
      detalj: bast ? `${lista.length > 1 ? 'Bäst: ' : ''}${bast.ratt} av ${bast.antal} rätt` : null,
    })
  }

  // Den som går igenom uppsägningen två gånger samma dag har sagt upp en gång.
  const sagtUpp = new Set<string>()
  for (const u of d.uppsagningar) {
    const nyckel = `${u.tid.slice(0, 10)}|${u.skal}`
    if (sagtUpp.has(nyckel)) continue
    sagtUpp.add(nyckel)
    ut.push({ id: `upp-${u.id}`, tid: u.tid, ikon: 'kryss', rubrik: 'Sa upp', detalj: `Skäl: ${(SKAL[u.skal] ?? u.skal).toLowerCase()}` })
  }
  for (const b of d.betalningar) {
    ut.push({
      id: `kop-${b.id}`,
      tid: b.tid,
      ikon: 'mynt',
      rubrik: `Betalade ${kronor(b.belopp)}`,
      detalj: [b.paketNamn, b.betalsatt?.toLowerCase()].filter(Boolean).join(', '),
    })
  }
  d.brev.forEach((tid, i) => ut.push({ id: `brev-${i}`, tid, ikon: 'penna', rubrik: 'Skrev ett personligt brev', detalj: null }))
  d.cv.forEach((tid, i) => ut.push({ id: `cv-${i}`, tid, ikon: 'penna', rubrik: 'Lade in ett CV', detalj: null }))
  // En rad per dag, med den senaste inloggningen.
  const inne = new Set<string>()
  for (const tid of d.inloggad ?? []) {
    const dag = dagISverige(tid)
    if (inne.has(dag)) continue
    inne.add(dag)
    ut.push({ id: `inlogg-${dag}`, tid, ikon: 'las', rubrik: 'Loggade in', detalj: `Klockan ${klockslag(tid)}` })
  }
  if (d.skapad) ut.push({ id: 'konto', tid: d.skapad, ikon: 'kunder', rubrik: 'Skapade konto', detalj: `Klockan ${klockslag(d.skapad)}` })

  return ut.sort((a, b) => Date.parse(b.tid) - Date.parse(a.tid))
}

/** Hela månader som kund, minst en. */
export function manaderSomKund(fran: string | null, till: string | null, nu: number): number | null {
  if (!fran) return null
  const slut = Math.min(till ? Date.parse(till) : nu, nu)
  return Math.max(1, Math.ceil((slut - Date.parse(fran)) / (30.44 * 86_400_000)))
}

