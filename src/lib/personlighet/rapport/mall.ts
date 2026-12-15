/**
 * Personlighetsrapporten som html (docs/plan-personlighet-resultat-2026-12.md P5,
 * skissen F1 till F3, textfacit F1 till F3).
 *
 * En mall för båda: PDF:en efter Personlighetstest Fördjupat och den publika
 * exempelrapporten (Sara). Ren funktion som bygger text, utan react-dom/server,
 * så att den fungerar i PDF-rutten, på exempelsidan, i skripten och i vitest.
 *
 * Formen är skissens: rubriker i serif (Source Serif 4), brödtext i Inter,
 * kicker med kapitelnummer i koppar, löpande sidhuvud och sidfot med
 * sidnummer, ett diagram per sida. Alla mått i cqw (procent av sidans
 * bredd), så att samma sida blir A4 i PDF:en och skalas fritt i visningen.
 * All css ligger under klassen .rpt och läcker aldrig ut på sajten.
 *
 * Inga tal om personen, inga procent, inget "av 100". Exempelrapporten bär
 * bandet "Exempel. Sara är påhittad." på varje sida, och omslaget säger det
 * i klartext. Inga skrivfält.
 */

import type { VyFraga, VyYrke } from '@/components/personlighet/resultat/vy'
import { COPY } from '@/components/personlighet/resultat/resultat-copy'
import { NIVAER } from '../innehall'
import type { Faktor } from '../typer'
import { byggRapportData, type RapportData, type RapportIndata } from './data'
import { AVSNITT, avsnittSida, rapportSidor, type Avsnitt, type RapportSida } from './sidor'
import { DJUR_SVG, DRAG_IKON_SVG } from './svg.data'

/* ------------------------------------------------------------- hjälp */

export function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

const EXEMPEL_BAND = 'Exempel. Sara är påhittad.'
const EXEMPEL_OMSLAG = 'Det här är ett exempel. Sara finns inte, och allt i rapporten är påhittat för att visa hur din rapport ser ut.'

/** Färgernas toner (skissen E och F). */
const FARG_TON: Record<string, { mjuk: string; ink: string }> = {
  gron: { mjuk: '#E3F2E9', ink: '#1E5C3D' },
  gul: { mjuk: '#FBEFCB', ink: '#7A5608' },
  bla: { mjuk: '#DAE5F6', ink: '#23447A' },
  rod: { mjuk: '#FADCD5', ink: '#8E2B1A' },
  mittemellan: { mjuk: '#EEF0F9', ink: '#3B4790' },
}

/** Personlighetsdragens förkortningar i källraderna (innehall-yrkesomraden.md 2). */
const FORKORTNINGAR = 'S Samvetsgrannhet, U Utåtriktning, Ö Öppenhet, A Vänlighet, St Stabilitet'

const RUTORDNING: readonly Faktor[] = ['agreeableness', 'extraversion', 'conscientiousness', 'openness', 'stability']

/* ------------------------------------------------------------- diagram */

const X0 = -2.6
const X1 = 2.6
const phi = (z: number) => Math.exp((-z * z) / 2)
const kl = (z: number, g = 2.5) => Math.max(-g, Math.min(g, z))

function kurva(sx: (v: number) => number, bas: number, topp: number): string {
  let d = `M${sx(X0)} ${bas}`
  for (let i = 0; i <= 52; i++) {
    const v = X0 + i * 0.1
    d += ` L${sx(v).toFixed(1)} ${(bas - phi(v) * (bas - topp)).toFixed(1)}`
  }
  return `${d} L${sx(X1)} ${bas} Z`
}

/** Mätaren (skissens .matare, liten): kurvan för hur jobbsökare brukar svara, bandet och punkten. */
export function matareSvg(z: number, band: number, etikett: string): string {
  const W = 320
  const H = 30
  const bas = 22
  const topp = 4
  const sx = (v: number) => 8 + ((v - X0) / (X1 - X0)) * (W - 16)
  const zz = kl(z)
  const a = Math.max(X0, zz - band)
  const b = Math.min(X1, zz + band)
  const linjer = [-1.25, -0.25, 0.25, 1.25].map((g) => `<line x1="${sx(g)}" x2="${sx(g)}" y1="${topp + 4}" y2="${bas}" stroke="#FFFFFF" stroke-width="2"/>`).join('')
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(etikett)}"><path d="${kurva(sx, bas, topp)}" fill="#E4E7F4"/>${linjer}<line x1="${sx(X0)}" x2="${sx(X1)}" y1="${bas}" y2="${bas}" stroke="#C9C6BF" stroke-width="2" stroke-linecap="round"/><rect x="${sx(a).toFixed(1)}" y="${bas - 3.5}" width="${(sx(b) - sx(a)).toFixed(1)}" height="7" rx="3.5" fill="rgba(224,122,47,.3)"/><circle cx="${sx(zz).toFixed(1)}" cy="${bas}" r="5" fill="#E07A2F" stroke="#FFFFFF" stroke-width="2"/></svg>`
}

/** Det som skiljer dig (skissens .skillnad, liten): personlighetsdraget som punkt, delen som ring. */
export function skillnadHtml(zDrag: number, zDel: number, dragNamn: string, delNamn: string): string {
  const W = 320
  const H = 40
  const bas = 30
  const topp = 3
  const sx = (v: number) => 8 + ((kl(v, X1) - X0) / (X1 - X0)) * (W - 16)
  const a = Math.min(zDrag, zDel)
  const b = Math.max(zDrag, zDel)
  const et = (typ: 'drag' | 'del', ey: string, namn: string, hoger: boolean) =>
    `<span class="sk-et${hoger ? ' h' : ''}"><small><i class="sk-mark ${typ}"></i>${esc(ey)}</small><b>${esc(namn)}</b></span>`
  const drag = et('drag', COPY.skiljer.dragEtikett, dragNamn, zDrag > zDel)
  const del = et('del', COPY.skiljer.delEtikett, delNamn, zDel > zDrag)
  const svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(COPY.skiljer.aria(dragNamn, delNamn, zDrag > 0, zDel > 0))}"><path d="${kurva(sx, bas, topp)}" fill="#E4E7F4"/>${[-0.5, 0.5]
    .map((g) => `<line x1="${sx(g)}" x2="${sx(g)}" y1="${topp + 4}" y2="${bas}" stroke="#FFFFFF" stroke-width="2"/>`)
    .join('')}<line x1="${sx(X0)}" x2="${sx(X1)}" y1="${bas}" y2="${bas}" stroke="#C9C6BF" stroke-width="2" stroke-linecap="round"/><rect x="${sx(a).toFixed(1)}" y="${bas - 4}" width="${Math.max(0, sx(b) - sx(a)).toFixed(1)}" height="8" rx="4" fill="rgba(224,122,47,.3)"/><circle cx="${sx(zDel).toFixed(1)}" cy="${bas}" r="5" fill="#FFFFFF" stroke="#E07A2F" stroke-width="2.5"/><circle cx="${sx(zDrag).toFixed(1)}" cy="${bas}" r="6" fill="#E07A2F" stroke="#FFFFFF" stroke-width="2"/></svg>`
  const skala = `<div class="sk-skala">${COPY.skiljer.skala.map((s) => `<span>${esc(s)}</span>`).join('')}</div>`
  return `<div class="skillnad"><div class="sk-etik">${zDrag < zDel ? drag + del : del + drag}</div>${svg}${skala}</div>`
}

/** Färgplanet (skissens sida 7): utåtriktning vågrätt, omtanke lodrätt. */
export function fargplanSvg(zE: number, zA: number, band: number): string {
  const c = 110
  const k = 40
  const mx = c + kl(zE, 2.3) * k
  const my = c - kl(zA, 2.3) * k
  const A = COPY.farg.planAxlar
  return `<svg viewBox="0 0 220 224" role="img" aria-label="${esc(COPY.farg.planAria)}"><rect x="10" y="10" width="100" height="100" fill="#D5EEDF"/><rect x="110" y="10" width="100" height="100" fill="#FBEFCB"/><rect x="10" y="110" width="100" height="100" fill="#DAE5F6"/><rect x="110" y="110" width="100" height="100" fill="#FADCD5"/><g font-family="Rapport Sans, sans-serif" font-weight="600" font-size="11"><text x="18" y="26" fill="#1E5C3D">Grön</text><text x="202" y="26" fill="#7A5608" text-anchor="end">Gul</text><text x="18" y="202" fill="#23447A">Blå</text><text x="202" y="202" fill="#8E2B1A" text-anchor="end">Röd</text></g><path d="M10 110H210M110 10V210" stroke="#C9C6BF" stroke-width="1.2"/><circle cx="110" cy="110" r="20" fill="#fff" fill-opacity=".6" stroke="#8A8994" stroke-dasharray="3 3"/><circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="${(band * k).toFixed(1)}" fill="rgba(224,122,47,.28)"/><circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="6" fill="#E07A2F" stroke="#fff" stroke-width="2"/><g font-family="Rapport Sans, sans-serif" font-size="8" fill="#6E6E78"><text x="110" y="7" text-anchor="middle">${esc(A.upp)}</text><text x="110" y="221" text-anchor="middle">${esc(A.ner)}</text></g></svg>`
}

/* Jämförelsekurvans mått. Etiketterna står i en rad strax ovanför punkterna,
   punkterna på axeln och klammern med "de flesta jobbsökare" under mittfältet. */
const JF = {
  bredd: 420,
  hojd: 166,
  vanster: 10,
  hoger: 410,
  /** Etikettradens baslinje; räcker inte en rad staplas fler uppåt. */
  etikettY: 88,
  radSteg: 16,
  /** Axeln och kurvans topp. */
  axel: 130,
  topp: 20,
  /** Punkternas radie. */
  r: 7,
  /** Uppskattad teckenbredd för Rapport Sans 10/600 (med marginal). */
  tecken: 6.2,
  lucka: 10,
} as const

const jfX = (z: number) => 210 + kl(z, 2.2) * 87

export interface JamforLayout {
  punkter: Array<{ ord: string; tydligt: boolean; x: number; y: number }>
  etiketter: Array<{ ord: string; x: number; y: number; bredd: number; tillX: number; tillY: number }>
  rader: number
}

/**
 * Placeringen i jämförelsekurvan, ren och testbar. Punkter som hamnar på
 * varandra staplas uppåt (en punkt per nivå), så att varje punkt syns.
 * Etiketterna står i x-ordning i en rad ovanför kurvan och knuffas isär tills
 * ingen överlappar; en tunn ledlinje går från etiketten till dess punkt. Får
 * de inte plats i en rad delas de på fler rader, varannan etikett per rad.
 */
export function jamforLayout(indata: ReadonlyArray<{ ord: string; z: number; tydligt: boolean }>): JamforLayout {
  const sorterade = [...indata].sort((a, b) => a.z - b.z)
  // Punkterna på axeln, i ordning. Punkter som skulle överlappa flyttas isär
  // precis så mycket att varje punkt syns hel (högst några pixlar, ordningen
  // står kvar), först åt höger och sedan tillbaka från högerkanten.
  const xs = sorterade.map((p) => jfX(p.z))
  const steg = JF.r * 2 + 2
  for (let i = 1; i < xs.length; i++) if (xs[i] < xs[i - 1] + steg) xs[i] = xs[i - 1] + steg
  const maxX = JF.hoger - JF.r
  for (let i = xs.length - 1; i >= 0; i--) {
    const max = i === xs.length - 1 ? maxX : xs[i + 1] - steg
    if (xs[i] > max) xs[i] = max
  }
  const punkter = sorterade.map((p, i) => ({ ord: p.ord, tydligt: p.tydligt, x: xs[i], y: JF.axel as number }))

  const bredder = punkter.map((p) => p.ord.length * JF.tecken)
  const tillgangligt = JF.hoger - JF.vanster
  let rader = 1
  while (rader < punkter.length) {
    const storsta = Math.max(...Array.from({ length: rader }, (_, r) => bredder.filter((_, i) => i % rader === r).reduce((s, b) => s + b + JF.lucka, 0)))
    if (storsta <= tillgangligt) break
    rader++
  }

  const etiketter: JamforLayout['etiketter'] = new Array(punkter.length)
  for (let rad = 0; rad < rader; rad++) {
    const index = punkter.map((_, i) => i).filter((i) => i % rader === rad)
    // Etiketter som skulle överlappa slås ihop till en grupp som packas tätt
    // och centreras över sina punkter, så att varje etikett står så nära sin
    // punkt som går. Gruppen hålls inom ramen.
    type Grupp = { forsta: number; antal: number; bredd: number; onskat: number; start: number }
    const placera = (g: Grupp) => {
      const start = g.onskat / g.antal - g.bredd / 2
      g.start = Math.min(JF.hoger - g.bredd, Math.max(JF.vanster, start))
    }
    const grupper: Grupp[] = []
    index.forEach((i, k) => {
      const g: Grupp = { forsta: k, antal: 1, bredd: bredder[i], onskat: punkter[i].x, start: 0 }
      placera(g)
      grupper.push(g)
      // Slå ihop bakåt så länge den nya gruppen krockar med den före.
      while (grupper.length > 1) {
        const b = grupper[grupper.length - 1]
        const a = grupper[grupper.length - 2]
        if (a.start + a.bredd + JF.lucka <= b.start) break
        a.antal += b.antal
        a.bredd += JF.lucka + b.bredd
        a.onskat += b.onskat
        grupper.pop()
        placera(a)
      }
    })
    const mitt: number[] = new Array(index.length)
    for (const g of grupper) {
      let x = g.start
      for (let k = g.forsta; k < g.forsta + g.antal; k++) {
        const b = bredder[index[k]]
        mitt[k] = x + b / 2
        x += b + JF.lucka
      }
    }
    index.forEach((i, k) => {
      const y = JF.etikettY - rad * JF.radSteg
      etiketter[i] = { ord: punkter[i].ord, x: mitt[k], y, bredd: bredder[i], tillX: punkter[i].x, tillY: punkter[i].y - JF.r - 1 }
    })
  }
  return { punkter, etiketter, rader }
}

/** Jämförelsekurvan (skissens sida 8): de som sticker ut som punkter mot hur jobbsökare brukar svara. */
export function jamforSvg(indata: ReadonlyArray<{ ord: string; z: number; tydligt: boolean }>): string {
  const { punkter, etiketter, rader } = jamforLayout(indata)
  // Ledlinjen: rakt ned till den nedersta etikettradens nivå, snett mot punkten och sista biten lodrätt.
  const linjeStart = JF.etikettY + 4
  const linjer = etiketter
    .map((e) => `<path d="M${e.x.toFixed(1)} ${(e.y + 4).toFixed(1)}V${linjeStart}L${e.tillX.toFixed(1)} ${(e.tillY - 12).toFixed(1)}V${e.tillY.toFixed(1)}"/>`)
    .join('')
  const text = etiketter.map((e) => `<text x="${e.x.toFixed(1)}" y="${e.y}" text-anchor="middle">${esc(e.ord)}</text>`).join('')
  const prickar = punkter
    .map((p) => `<circle cx="${p.x.toFixed(1)}" cy="${p.y}" r="${JF.r}" fill="${p.tydligt ? '#B4561B' : '#E07A2F'}" stroke="#fff" stroke-width="2"/>`)
    .join('')
  const { axel: A, topp: T, vanster: V, hoger: H } = JF
  const kurva = `M${V} ${A} C100 ${A} 140 ${T} 210 ${T} C280 ${T} 320 ${A} ${H} ${A} Z`
  // Klammern under mittfältet med etiketten i rapportens kicker-stil.
  const klammer = `<path d="M150 ${A + 9}V${A + 14}H270V${A + 9}M210 ${A + 14}V${A + 18}" fill="none" stroke="#3B4790" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><text x="210" y="${A + 33}" text-anchor="middle" font-family="Rapport Sans, sans-serif" font-size="8.5" font-weight="600" letter-spacing="1.3" fill="#3B4790">${esc('de flesta jobbsökare'.toLocaleUpperCase('sv-SE'))}</text>`
  return `<svg viewBox="0 0 ${JF.bredd} ${JF.hojd}" role="img" aria-label="Dina tydligaste personlighetsdrag mot hur jobbsökare brukar svara"><path d="${kurva}" fill="#EEF0F9"/><path d="M150 ${A}V${T + 26}M270 ${A}V${T + 26}" stroke="#fff" stroke-width="2"/><path d="M${V} ${A}H${H}" stroke="#C9C6BF" stroke-width="1.5"/>${klammer}<g fill="none" stroke="#8A8994" stroke-width=".8">${linjer}</g>${prickar}<g font-family="Rapport Sans, sans-serif" font-size="10" font-weight="600" fill="#14141A">${text}</g></svg>`
}

/** En dels läge som tre prickar (skissens sida 5). */
function delPrick(niva: 'mindre' | 'somDeFlesta' | 'mer', mot: boolean): string {
  const pos = { mindre: 20, somDeFlesta: 60, mer: 100 }[niva]
  const farg = mot ? '#B4561B' : '#3B4790'
  const pr = [20, 60, 100].map((x) => (x === pos ? `<circle cx="${x}" cy="6" r="5" fill="${farg}"/>` : `<circle cx="${x}" cy="6" r="2" fill="#C9C6BF"/>`)).join('')
  return `<svg viewBox="0 0 120 12" aria-hidden="true"><path d="M4 6H116" stroke="#E6E3DD" stroke-width="2"/>${pr}</svg>`
}

/** Omslagets bild: de fem personlighetsdragen som band, utan tal. */
function omslagSvg(data: RapportData): string {
  const sx = (z: number) => 120 + ((kl(z) + 2.5) / 5) * 280
  const rad = data.vy.drag
    .map((d, i) => {
      const y = 18 + i * 40
      const forst = i === 0 && d.stickerUt
      const farg = forst ? '#E07A2F' : i < 3 && d.stickerUt ? '#F4B98A' : '#93A0EC'
      const x = sx(d.z)
      return `<text x="0" y="${y + 4}">${esc(d.namn.toUpperCase())}</text><path d="M120 ${y} H400" stroke="#2E3873" stroke-width="2"/><rect x="${(x - 28).toFixed(1)}" y="${y - 6}" width="56" height="12" rx="6" fill="${farg}" opacity=".35"/><circle cx="${x.toFixed(1)}" cy="${y}" r="${forst ? 7 : 6}" fill="${farg}"/>`
    })
    .join('')
  return `<svg viewBox="0 0 400 210" aria-hidden="true"><path d="M120 0 V200 M176 0 V200 M232 0 V200 M288 0 V200 M344 0 V200 M400 0 V200" stroke="#232B5C" stroke-width="1"/><g font-family="Rapport Sans, sans-serif" font-size="9" fill="#8F97C9" font-weight="600" letter-spacing="1">${rad}</g></svg>`
}

const INFO_SVG = '<svg width="10" height="10" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M12 11v6M12 7.5v.5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>'

/* ------------------------------------------------------------- sidor */

interface Ram {
  data: RapportData
  sidor: readonly RapportSida[]
  nr: number
}

function huvudNamn(data: RapportData): string {
  return data.namn ? `Personlighetsrapport · ${esc(data.namn)}` : 'Personlighetsrapport'
}

function avsnittNr(typ: Avsnitt): number {
  return AVSNITT.findIndex((a) => a.typ === typ) + 1
}

function avsnittRubrik(typ: Avsnitt): string {
  return AVSNITT.find((a) => a.typ === typ)?.rubrik ?? ''
}

function sida(ram: Ram, inne: string, opts: { klass?: string; avsnitt?: Avsnitt; omslag?: boolean } = {}): string {
  const { data, sidor, nr } = ram
  const klass = ['rp', opts.omslag ? 'omslag' : '', data.exempel ? 'ex' : '', opts.klass ?? ''].filter(Boolean).join(' ')
  const band = data.exempel ? `<div class="rp-exband">${INFO_SVG}${EXEMPEL_BAND}</div>` : ''
  const huvud = opts.omslag
    ? '<div class="rp-huvud"><span>jobbcoach.ai</span><span>Personligt dokument</span></div>'
    : `<div class="rp-huvud"><span>${huvudNamn(data)}</span><span>${esc(opts.avsnitt ? (AVSNITT.find((a) => a.typ === opts.avsnitt)?.kort ?? avsnittRubrik(opts.avsnitt)) : 'Innehåll')}</span></div>`
  const fot = opts.omslag
    ? `<div class="rp-fot"><span><b>jobbcoach.ai</b></span><span>${esc(fargNamn(data))}</span></div>`
    : `<div class="rp-fot"><span>jobbcoach.ai · Personligt dokument</span><span><b>${nr}</b> / ${sidor.length}</span></div>`
  return `<section class="${klass}" data-sida="${nr}">${band}<div class="rp-inre">${huvud}${inne}${fot}</div></section>`
}

function kicker(typ: Avsnitt): string {
  return `<div class="rp-kicker"><span>${avsnittNr(typ)}</span>${esc(avsnittRubrik(typ))}</div>`
}

function fargNamn(data: RapportData): string {
  const f = data.vy.farg
  return f.nyckel === 'mittemellan' ? f.rubrik : `${f.rubrik}, ${f.typnamn}`
}

function omslag(ram: Ram): string {
  const { data } = ram
  const f = data.vy.farg
  const ton = FARG_TON[f.nyckel]
  const namn = data.namn ? `<span class="om-namn${data.namn.length > 16 ? ' lang' : ''}">${esc(data.namn)}</span>` : ''
  const ex = data.exempel ? `<span class="rp-exomslag">${EXEMPEL_OMSLAG}</span>` : ''
  const datum = data.datumText ? `<span>120 påståenden · ${esc(data.datumText)}</span>` : '<span>120 påståenden</span>'
  const galler = data.galler ? `<span>Gäller ungefär till ${esc(data.galler)}</span>` : ''
  const inne = `<div class="om-topp"><span class="om-ey">Personlighetsrapport</span>${namn}<span class="om-rubrik">${esc(data.vy.rubrik)}</span>${ex}</div><div class="om-bild">${omslagSvg(data)}</div><div class="om-fot"><div class="om-meta"><span class="om-test">Personlighetstest Fördjupat</span>${datum}${galler}</div><span class="om-djur" style="background:${ton.mjuk}">${DJUR_SVG[f.nyckel]}</span></div>`
  return sida(ram, inne, { omslag: true })
}

function innehall(ram: Ram): string {
  const rader = AVSNITT.map((a, i) => {
    const s = avsnittSida(ram.sidor, a.typ)
    if (s === null) return ''
    return `<li><em>${i + 1}</em><span><b>${esc(a.rubrik)}</b><small>${esc(a.under)}</small></span><span>${s}</span></li>`
  }).join('')
  const exDrag = ram.data.vy.drag[0]
  const inne = `<h5 class="rp-forst">Innehåll</h5><ol class="rp-innehall">${rader}</ol><div class="rp-ruta ton"><h6>Så läser du rapporten</h6><div class="rp-lasgrid"><div class="rp-stack"><p><b>Orden för var du ligger</b> går från tydligt mindre till tydligt mer än de flesta. De visar hur du beskrev dig, jämfört med hur jobbsökare brukar svara.</p><p><b>Det orange bandet</b> visar var du troligen ligger. Ju smalare band, desto säkrare svar. Med 120 påståenden är det smalt.</p></div>${
    exDrag ? `<div class="rp-lasbild">${matareSvg(exDrag.z, ram.data.vy.band, COPY.drag.matare(exDrag.namn))}<div class="rp-lasaxel"><span>Tydligt mindre</span><span>Som de flesta</span><span>Tydligt mer</span></div><p class="rp-liten">Den ljusa kurvan visar hur jobbsökare brukar svara, punkten var du ligger.</p></div>` : ''
  }</div></div>`
  return sida(ram, inne)
}

function sammanfattning(ram: Ram): string {
  const { data } = ram
  const v = data.vy
  const tre = v.tre.length
    ? `<div class="rp-tre">${v.tre.map((t) => `<div><b>${esc(t.ord)}</b><span>${esc(t.kort)}</span></div>`).join('')}</div>`
    : ''
  const matrader = v.drag
    .map((d) => `<div class="rp-matrad"><span><span class="rm-namn">${esc(d.namn)}</span><br><span class="rm-niva">${esc(NIVAER[d.faktor].nivaer[data.nivaer[d.faktor]].rubrik)}</span></span>${matareSvg(d.z, v.band, COPY.drag.matare(d.namn))}</div>`)
    .join('')
  const f = v.farg
  const ton = FARG_TON[f.nyckel]
  const fargSida = avsnittSida(ram.sidor, 'farg')
  const exempel = data.sammanfattning.exempel.length
    ? `<div class="rp-ruta"><span class="rp-etikett">Ha de här exemplen redo</span><ol class="rp-lista">${data.sammanfattning.exempel.map((e) => `<li>${esc(e)}</li>`).join('')}</ol></div>`
    : ''
  const inne = `${kicker('sammanfattning')}<h5>${esc(v.rubrik)}</h5><p class="ingress">${esc(data.sammanfattning.ingress)}</p>${tre}<div><span class="rp-etikett">Profilen i korthet</span>${matrader}</div><div class="rp-tva"><div class="rp-ruta rp-fargruta" style="background:${ton.mjuk}"><span class="rp-djur">${DJUR_SVG[f.nyckel]}</span><div><span class="rp-etikett" style="color:${ton.ink}">Din färg och ditt djur</span><h6 style="color:${ton.ink}">${esc(fargNamn(data))}</h6><p class="rp-liten">${esc(f.djur.charAt(0).toUpperCase() + f.djur.slice(1))}.${fargSida ? ` Sida ${fargSida}.` : ''}</p></div></div>${exempel}</div>`
  return sida(ram, inne, { avsnitt: 'sammanfattning' })
}

function drag(ram: Ram): string {
  const v = ram.data.vy
  const skala = '<div class="rp-skalrad"><span></span><span><span>Tydligt mindre</span><span>Något mindre</span><span>Som de flesta</span><span>Något mer</span><span>Tydligt mer</span></span></div>'
  const rader = v.drag
    .map((d) => {
      const niva = ram.data.nivaer[d.faktor]
      const t = NIVAER[d.faktor].nivaer[niva]
      return `<div class="rp-drag"><div class="rd-topp"><span><span class="rm-namn">${esc(d.namn)}</span><br><span class="rm-niva">${esc(niva === 'somDeFlesta' ? 'Som de flesta' : t.rubrik)}</span></span>${matareSvg(d.z, v.band, COPY.drag.matare(d.namn))}</div><div class="rd-text"><span>${esc(t.iJobbetRapport)}</span><span><b>Styrka:</b> ${esc(gemenForsta(t.styrkan))} <b>Baksida:</b> ${esc(gemenForsta(t.baksidan))}</span></div></div>`
    })
    .join('')
  const inne = `${kicker('drag')}<h5>Så beskrev du dig, ett personlighetsdrag i taget</h5><p>De fem personlighetsdrag som rekryteringstest mäter: hur du är mot andra, var du får energi, hur du tar dig an uppgifter, hur du ser på nytt och hur du tar press.</p>${skala}<div>${rader}</div>`
  return sida(ram, inne, { avsnitt: 'drag' })
}

function gemenForsta(s: string): string {
  return s.charAt(0).toLowerCase() + s.slice(1)
}

function delLista(d: NonNullable<RapportData['vy']['delar']>[number]): string {
  const rader = d.delar
    .map((x) => `<li><span><b>${esc(x.namn)}</b><small>${esc(x.undertext)}</small></span>${delPrick(x.niva, x.mot)}</li>`)
    .join('')
  return `<ul class="rp-facett">${rader}</ul>`
}

const DEL_AXEL = `<div class="rp-delaxel"><span></span><span>${COPY.delar.lagen.map((s) => `<span>${esc(s)}</span>`).join('')}</span></div>`

function skiljerSida(ram: Ram): string {
  const v = ram.data.vy
  const sk = v.skiljer ?? []
  const lista = sk.length
    ? `<div class="rp-splista">${sk.map((s) => `<div class="rp-sp">${skillnadHtml(s.zDrag, s.zDel, s.dragNamn, s.delNamn)}<b>${esc(s.rubrik)}</b><p>${esc(s.text)}</p></div>`).join('')}</div>`
    : `<p class="ingress">${esc(COPY.skiljer.ingen)}</p>`
  const forsta = v.delar?.[0]
  const delar = forsta
    ? `<div class="rp-delgrid"><div><span class="rp-etikett">${esc(forsta.namn)}, sex delar</span>${delLista(forsta)}${DEL_AXEL}</div><div class="rp-ruta ton"><h6>Så läser du delarna</h6><p>Varje del visas i tre lägen. Fyra påståenden per del räcker inte till fler.</p><p>Orange visar en del som drar åt andra hållet än resten av personlighetsdraget.</p>${v.delar && v.delar.length > 1 ? '<p>Nästa sida har de andra fyra personlighetsdragens delar.</p>' : ''}</div></div>`
    : ''
  const rubrik = sk.length ? COPY.skiljer.rubrik(sk.length) : 'Delarna följer dina personlighetsdrag'
  const inne = `${kicker('skiljer')}<h5>${esc(rubrik)}</h5><p>${esc(COPY.skiljer.text)}</p>${lista}${delar}`
  return sida(ram, inne, { avsnitt: 'skiljer', klass: 'p5' })
}

function delarSida(ram: Ram): string {
  const ovriga = (ram.data.vy.delar ?? []).slice(1)
  const block = ovriga.map((d) => `<div><span class="rp-etikett">${esc(d.namn)}, sex delar</span>${delLista(d)}</div>`).join('')
  const stab = ovriga.some((d) => d.faktor === 'stability') ? `<p class="rp-liten">${esc(COPY.delar.stabilitet)}</p>` : ''
  const inne = `<h5 class="rp-forst">De andra fyra personlighetsdragens delar</h5><p>${esc(COPY.delar.liten)} Lägena är mindre än de flesta, som de flesta och mer än de flesta.</p><div class="rp-delar4">${block}</div>${DEL_AXEL.replace('rp-delaxel', 'rp-delaxel rp-delaxel-bred')}${stab}`
  return sida(ram, inne, { avsnitt: 'skiljer', klass: 'p5' })
}

/**
 * Färgsidans täthet. Texten ändras aldrig; blir den lång (lång beskrivning,
 * raden om gränsen, avslutet, många rader i Det färgen inte visar) krymper
 * sidan det som inte är text: färgkortets luft och djur, och färgplanet.
 * Uppskattningen räknar rader i cqw per textblock (kalibrerad mot
 * scripts/personlighet/rapport-sidor.ts); ett steg för tät, ett för tätast.
 */
export function fargTathet([beskrivning, naraRad, visarInte, avslut, iJobbet, baksidan]: ReadonlyArray<string | null | undefined>): string {
  const rader = (t: string | null | undefined, perRad: number) => (t ? Math.ceil(t.length / perRad) : 0)
  // Ingressen över hela bredden, de små raderna över hela bredden, rutorna i halva.
  const hojd =
    rader(beskrivning, 58) * 3.62 +
    (rader(naraRad, 115) + rader(avslut, 115)) * 2.5 +
    (rader(visarInte, 34) + rader(iJobbet, 34) + rader(baksidan, 34)) * 2.56
  return hojd > 40 ? 'farg-tatast' : hojd > 34 ? 'farg-tat' : ''
}

function fargSida(ram: Ram): string {
  const f = ram.data.vy.farg
  const ton = FARG_TON[f.nyckel]
  const ovriga = f.ovriga.filter((o) => o.kort)
  const visarInte = ovriga.length ? ovriga.map((o) => `${o.namn}: ${gemenForsta(o.kort)}.`).join(' ') : ''
  const inslag = f.naraRad ? `<p class="rp-liten">${esc(f.naraRad)}</p>` : ''
  const avslut = f.avslut ? `<p class="rp-liten">${esc(f.avslut)}</p>` : ''
  const inne = `${kicker('farg')}<div class="rp-fargtopp" style="background:${ton.mjuk}"><div><span class="rp-etikett" style="color:${ton.ink}">Din färg</span><span class="ft-farg" style="color:${ton.ink}">${esc(f.rubrik)}</span><span class="ft-typ" style="color:${ton.ink}">${esc(f.typnamn)}</span><span class="ft-djur">Ditt djur: <b>${esc(f.djur)}</b></span></div><span class="ft-bild">${DJUR_SVG[f.nyckel]}</span></div><p class="ingress">${esc(f.beskrivning)}</p>${inslag}<div class="rp-tva"><div><span class="rp-etikett">Var du ligger</span>${fargplanSvg(f.zE, f.zA, f.band)}<p class="rp-liten">${esc(COPY.farg.alla.axlar)}</p></div><div class="rp-stack"><div class="rp-ruta" style="background:${ton.mjuk}"><h6 style="color:${ton.ink}">I jobbet</h6><p>${esc(f.iJobbet)}</p></div><div class="rp-ruta"><h6>Baksidan</h6><p>${esc(f.baksidan)}</p></div>${
    visarInte ? `<div class="rp-ruta"><h6>Det färgen inte visar</h6><p>${esc(visarInte)}</p></div>` : ''
  }</div></div>${avslut}<p class="rp-liten">${esc(COPY.farg.arlig)}</p>`
  return sida(ram, inne, { avsnitt: 'farg', klass: fargTathet([f.beskrivning, f.naraRad, visarInte, f.avslut, f.iJobbet, f.baksidan]) })
}

function rekrytSida(ram: Ram): string {
  const d = ram.data
  const rader = d.rekryt.map((r) => `<div class="rp-rad"><h6>${esc(r.namn)}</h6><p>${esc(r.text)}</p></div>`).join('')
  const flesta = d.rekrytSomDeFlesta ? `<div class="rp-rad"><h6>${esc(d.rekrytSomDeFlesta)}</h6><p>Som hos de flesta. Väcker sällan följdfrågor.</p></div>` : ''
  const inne = `${kicker('rekryt')}<h5>Testet jämför dig med andra, inte med ett facit</h5><p class="ingress">Ett rekryteringstest lägger dina svar bredvid svaren från en stor grupp. Rekryteraren ser alltså inte vem du är, utan var du skiljer dig från de flesta.</p>${jamforSvg(d.kurva)}<div>${rader}${flesta}</div><div class="rp-ruta mork"><h6>Inför ett riktigt test</h6><p>Svara som du är en vanlig tisdag på jobbet. Svarar du det du tror att arbetsgivaren vill höra hamnar allt högt, och det syns. Svar som hänger ihop och är ärliga ger en bättre bild.</p></div>`
  return sida(ram, inne, { avsnitt: 'rekryt' })
}

function arbetsstilSida(ram: Ram): string {
  const a = ram.data.vy.arbetsstil
  if (!a) return ''
  const spektra = a.spektra
    .map(
      (s) =>
        `<div class="rp-spektrum"><div class="rs-skala">${[1, 2, 3, 4, 5].map((i) => `<i${i === s.band ? ' class="pa"' : ''}></i>`).join('')}</div><div class="rs-poler"><span>${esc(s.vanster)}</span><span>${esc(s.hoger)}</span></div></div>`
    )
    .join('')
  const energi = a.energi.map((e) => `<li>${esc(e)}</li>`).join('')
  const inne = `${kicker('arbetsstil')}<h5>${esc(a.titel)}</h5><p class="ingress">${esc(a.text)}</p>${
    spektra ? `<div class="rp-ruta"><span class="rp-etikett">${esc(COPY.arbetsstil.saJobbar)}</span>${spektra}</div>` : ''
  }${energi ? `<div class="rp-ruta ton"><h6>${esc(COPY.arbetsstil.energiEy)}</h6><ul class="rp-energi">${energi}</ul></div>` : ''}<p class="rp-liten">Arbetsstilen bygger på samma svar som resten av rapporten, läst som hur du brukar ta dig an jobbet. Den är din, och den delas aldrig.</p>`
  return sida(ram, inne, { avsnitt: 'arbetsstil' })
}

function fragaHtml(f: VyFraga): string {
  return `<div class="rp-fraga"><q>${esc(f.text)}</q><div class="rf-tre"><p><span class="rp-etikett">Varför frågan kommer</span>${esc(f.forklaring ?? '')}</p><p><span class="rp-etikett">Rekryteraren lyssnar efter</span>${esc(f.lyssnarEfter)}</p><p><span class="rp-etikett">Exempel att ha redo</span>${esc(f.exempelRedo ?? '')}</p></div></div>`
}

function fragorSida(ram: Ram, s: Extract<RapportSida, { typ: 'fragor' }>): string {
  const v = ram.data.vy
  let forra: Faktor | null = null
  let html = ''
  for (const f of s.fragor) {
    if (f.faktor !== forra) {
      const d = v.drag.find((x) => x.faktor === f.faktor)
      html += `<div class="rp-grupp"><i>${DRAG_IKON_SVG[f.faktor]}</i><b>${esc(NIVAER[f.faktor].namn)}</b><span>${esc(d?.nivaOrd ?? '')}</span></div>`
      forra = f.faktor
    }
    if (f.skiljer) html += `<span class="rp-skiljer-et">${esc(COPY.fragor.skiljer)}</span>`
    html += fragaHtml(f)
  }
  const topp = s.forsta
    ? `${kicker('fragor')}<h5>Frågorna din profil sannolikt väcker</h5><p>Rekryterare följer ofta upp det som skiljer en profil från andras. Här är frågorna din profil sannolikt väcker, varför de kommer, vad rekryteraren lyssnar efter och vilket exempel du bör ha redo.</p>`
    : ''
  const rad = s.sista
    ? '<div class="rp-ruta ton rp-botten"><h6>Ett råd för alla frågor</h6><p>Ha ett konkret exempel per fråga: vad som hände, vad du gjorde och hur det slutade. Ett verkligt exempel väger tyngre än en beskrivning av hur du brukar vara.</p></div>'
    : ''
  return sida(ram, `${topp}<div class="rp-fragelista${s.forsta ? '' : ' rp-fortsatt'}">${html}</div>${rad}`, { avsnitt: 'fragor' })
}

function yrkeHtml(y: VyYrke): string {
  const rutor = RUTORDNING.map((f) => {
    const r = y.rutor?.[f] ?? null
    return `<i${r ? ` class="${r}"` : ''}></i>`
  }).join('')
  const kalla = y.kalla ? ` <span class="ry-kalla">Underlag: ${esc(y.kalla)}.</span>` : ''
  return `<div class="rp-yrke"><div><div class="ry-namn"><b>${esc(y.namn)}</b><span class="ry-utfall ${y.typ === 'styrka' ? 'g' : 'o'}">${esc(y.chip)}</span></div><span class="ry-text">${esc(y.bruka)}.</span><span class="ry-skal">${y.skal ? esc(y.skal) : ''}${kalla}</span></div><span class="ry-prick" aria-hidden="true">${rutor}</span></div>`
}

const RUT_HUVUD = `<div class="ry-huvud"><span></span><span class="ry-prick">${RUTORDNING.map((f) => `<span>${esc(NIVAER[f].namn)}</span>`).join('')}</span></div>`

function yrkenSida(ram: Ram, s: Extract<RapportSida, { typ: 'yrken' }>): string {
  const topp = s.forsta
    ? `${kicker('yrken')}<h5>Där din profil är en styrka</h5><p class="ingress">Vi har läst din profil mot vad olika yrken brukar kräva, enligt forskning om personlighet i arbetslivet. Yrkesområdena är Arbetsförmedlingens och står sorterade efter din profil.</p><div class="rp-tva rp-forkl"><div class="rp-teckenrad"><span><i class="g"></i>${esc(COPY.jobb.gront)}</span><span><i class="o"></i>${esc(COPY.jobb.orange)}</span></div><div class="rp-ruta ton"><span class="rp-etikett">Rutorna till höger</span><span class="rp-liten">En ruta per personlighetsdrag: Vänlighet, Utåtriktning, Samvetsgrannhet, Öppenhet och Stabilitet. En tom ruta betyder att yrket sällan ställer krav där.</span></div></div>`
    : ''
  const fot = s.sista
    ? `<p class="rp-liten rp-botten">${esc(COPY.jobb.fotPremium)} Underlaget är främst Wilmot och Ones (2021), en sammanställning av hur personlighetsdragen hänger ihop med hur det går i jobbet i olika yrkesgrupper. Förkortningarna: ${FORKORTNINGAR}. Talen visar hur starkt sambandet är i forskningen, inget om dig.</p>`
    : ''
  return sida(ram, `${topp}${RUT_HUVUD}<div class="rp-yrken">${s.yrken.map(yrkeHtml).join('')}</div>${fot}`, { avsnitt: 'yrken', klass: 'tat' })
}

function omTestetSida(ram: Ram): string {
  const d = ram.data
  const rader: Array<[string, string]> = [
    ['Modell', 'Femfaktormodellen, som forskare kallar Big Five. Den mest utforskade modellen för personlighet, och den som riktiga rekryteringstest bygger på.'],
    ['Påståenden', '120, byggda på IPIP-NEO, en fri samling påståenden som forskare tagit fram för modellen.'],
    ['Jämförelse', `${d.omTestet.jamforelse} Version ${d.omTestet.version}.`],
    ['Lägen', 'Fem lägen per personlighetsdrag och tre per del. Det orange bandet visar var du troligen ligger.'],
    ['Yrkesområden', 'Arbetsförmedlingens yrkesområden, lästa mot forskning om vilka personlighetsdrag som hänger ihop med hur det går i jobbet. Bara områden med ett underlag i forskningen är med.'],
    ['Giltighet', `Personlighet ändras långsamt. Resultatet håller ungefär ett till två år${d.galler ? `, till omkring ${esc(d.galler)}` : ''}.`],
  ]
  const kallor = [
    'Goldberg, L. R. m.fl. (2006). The International Personality Item Pool and the future of public-domain personality measures. <i>Journal of Research in Personality</i>, 40.',
    'Kajonius, P. J. (2017). Cross-cultural personality differences between East Asia and Northern Europe in IPIP-NEO. <i>International Journal of Personality Psychology</i>, 3(1).',
    'Kajonius, P. J. och Johnson, J. A. (2019). Assessing the structure of the Five Factor Model of Personality (IPIP-NEO-120) in the public domain. <i>Europe’s Journal of Psychology</i>, 15(2).',
    'Birkeland, S. A. m.fl. (2006). A meta-analytic investigation of job applicant faking on personality measures. <i>International Journal of Selection and Assessment</i>, 14.',
    'Wilmot, M. P. och Ones, D. S. (2021). Occupational characteristics moderate personality-performance relations in major occupational groups. <i>Journal of Vocational Behavior</i>, 131.',
  ]
  const inne = `${kicker('omtestet')}<h5>Om testet</h5><p class="ingress">Det här är din egen beskrivning av dig själv. Inget certifierat urvalstest, ingen diagnos, ett underlag av flera.</p><div>${rader
    .map(([h, t]) => `<div class="rp-rad"><h6>${esc(h)}</h6><p>${t.includes('<') ? t : esc(t)}</p></div>`)
    .join('')}</div><div class="rp-ruta"><h6>Källor</h6><div class="rp-kalla">${kallor.map((k) => `<span>${k}</span>`).join('')}</div></div>`
  return sida(ram, inne, { avsnitt: 'omtestet' })
}

/* ------------------------------------------------------------- css */

/** Typsnittsfilerna i public/fonts/rapport. */
export const RAPPORT_TYPSNITT: ReadonlyArray<{ familj: string; vikt: number; stil: 'normal' | 'italic'; fil: string }> = [
  { familj: 'Rapport Serif', vikt: 400, stil: 'normal', fil: 'source-serif-4-latin-400-normal.woff2' },
  { familj: 'Rapport Serif', vikt: 400, stil: 'italic', fil: 'source-serif-4-latin-400-italic.woff2' },
  { familj: 'Rapport Serif', vikt: 600, stil: 'normal', fil: 'source-serif-4-latin-600-normal.woff2' },
  { familj: 'Rapport Serif', vikt: 700, stil: 'normal', fil: 'source-serif-4-latin-700-normal.woff2' },
  { familj: 'Rapport Sans', vikt: 400, stil: 'normal', fil: 'inter-latin-400-normal.woff2' },
  { familj: 'Rapport Sans', vikt: 500, stil: 'normal', fil: 'inter-latin-500-normal.woff2' },
  { familj: 'Rapport Sans', vikt: 600, stil: 'normal', fil: 'inter-latin-600-normal.woff2' },
]

export const RAPPORT_TYPSNITT_URL = '/fonts/rapport/'

export function rapportFontFace(url: (fil: string) => string = (fil) => `${RAPPORT_TYPSNITT_URL}${fil}`): string {
  return RAPPORT_TYPSNITT.map(
    (t) => `@font-face{font-family:'${t.familj}';font-style:${t.stil};font-weight:${t.vikt};font-display:block;src:url(${url(t.fil)}) format('woff2')}`
  ).join('\n')
}

const SERIF = "'Rapport Serif', Georgia, serif"
const SANS = "'Rapport Sans', Arial, sans-serif"

export const RAPPORT_CSS = `
.rpt{--serif:${SERIF};--sans:${SANS};display:grid;gap:24px;font-family:var(--sans);color:#1A1A1F;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.rpt *{box-sizing:border-box;margin:0;padding:0}
.rpt ol,.rpt ul{list-style:none}
.rpt .rp{width:100%;aspect-ratio:210/297;background:#FFFFFF;color:#1A1A1F;position:relative;overflow:hidden;container-type:inline-size;font-kerning:normal}
.rpt .rp-inre{position:absolute;inset:0;padding:9cqw 8.5cqw 6.5cqw;display:flex;flex-direction:column;gap:2.2cqw;font-family:var(--sans);font-size:1.95cqw;line-height:1.55;color:#3E3E48}
.rpt .rp-huvud{display:flex;justify-content:space-between;gap:3cqw;font-size:1.45cqw;letter-spacing:.12em;text-transform:uppercase;color:#8A8994;font-weight:600;padding-bottom:1.6cqw;border-bottom:.2cqw solid #1A1A1F}
.rpt .rp-huvud span:last-child{text-align:right;flex:none}
.rpt .rp-huvud span:first-child{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.rpt .rp-fot{margin-top:auto;display:flex;justify-content:space-between;font-size:1.45cqw;color:#8A8994;padding-top:1.6cqw;border-top:.15cqw solid #E6E3DD}
.rpt .rp-fot b{color:#1A1A1F;font-weight:600}
.rpt .rp-kicker{display:flex;align-items:baseline;gap:1.6cqw;font-size:1.6cqw;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#B4561B;margin-top:1.4cqw}
.rpt .rp-kicker span{font-family:var(--serif);font-size:3.4cqw;letter-spacing:0;font-weight:600;color:#B4561B}
.rpt h5{font-family:var(--serif);font-weight:600;font-size:5cqw;line-height:1.08;letter-spacing:-.015em;color:#14141A;text-wrap:balance}
.rpt h5.rp-forst{margin-top:1.4cqw}
.rpt h6{font-family:var(--sans);font-weight:600;font-size:2.2cqw;line-height:1.25;color:#14141A}
.rpt p{text-wrap:pretty}
.rpt b{font-weight:600;color:#14141A}
.rpt .ingress{font-family:var(--serif);font-size:2.55cqw;line-height:1.42;color:#2A2A33}
.rpt .rp-etikett{display:block;font-size:1.4cqw;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:#8A8994}
.rpt .rp-liten{font-size:1.6cqw;color:#6E6E78;line-height:1.5}
.rpt .rp-tva{display:grid;grid-template-columns:1fr 1fr;gap:3cqw}
.rpt .rp-stack{display:grid;gap:2cqw;align-content:start}
.rpt .rp-ruta{border-radius:1.4cqw;background:#F5F4F0;padding:2.6cqw;display:grid;gap:1cqw;align-content:start}
.rpt .rp-ruta.ton{background:#EEF0F9}
.rpt .rp-ruta.mork{background:#1B2246;color:#C9CEEA}
.rpt .rp-ruta.mork h6{color:#FFFFFF}
.rpt svg{display:block}
.rpt .rp-matrad{display:grid;grid-template-columns:27cqw 1fr;gap:2.4cqw;align-items:center;padding:.8cqw 0;border-bottom:.15cqw solid #EFEDE8}
.rpt .rp-matrad:last-child{border-bottom:0}
.rpt .rm-namn{font-size:1.45cqw;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:#8A8994}
.rpt .rm-niva{font-family:var(--sans);font-weight:600;font-size:1.95cqw;color:#14141A;line-height:1.25}
.rpt .rp-matrad svg,.rpt .rd-topp svg,.rpt .rp-lasbild svg{width:100%;height:auto}
.rpt .rp-skalrad{display:grid;grid-template-columns:27cqw 1fr;gap:2.4cqw;font-size:1.3cqw;color:#8A8994}
.rpt .rp-skalrad>span:last-child{display:grid;grid-template-columns:repeat(5,1fr);text-align:center;line-height:1.2}
.rpt .rp-tre{display:grid;grid-template-columns:repeat(3,1fr);gap:2cqw}
.rpt .rp-tre div{border-top:.5cqw solid #B4561B;padding-top:1.4cqw;display:grid;gap:.4cqw}
.rpt .rp-tre b{font-family:var(--serif);font-size:3cqw;font-weight:600;color:#14141A;line-height:1.1}
.rpt .rp-tre span{font-size:1.65cqw;color:#6E6E78}
.rpt .rp-lista{display:grid;gap:.7cqw;counter-reset:r;font-size:1.52cqw;line-height:1.42}
.rpt .rp-lista li{display:grid;grid-template-columns:3cqw 1fr;gap:1.2cqw;counter-increment:r;align-items:baseline}
.rpt .rp-lista li::before{content:counter(r);font-family:var(--serif);font-weight:600;font-size:2.3cqw;color:#B4561B}
.rpt .rp-fargruta{grid-template-columns:10cqw 1fr;align-items:center;gap:1.6cqw}
.rpt .rp-djur svg{width:10cqw;height:10cqw}
.rpt .rp-fargruta h6{font-size:2.4cqw}
.rpt .rp-fargruta .rp-etikett{letter-spacing:.08em}
.rpt .rp-innehall li{display:grid;grid-template-columns:6cqw 1fr auto;gap:2cqw;align-items:baseline;padding:.85cqw 0;border-bottom:.15cqw solid #EFEDE8}
.rpt .rp-innehall li em{font-style:normal;font-family:var(--serif);font-size:3cqw;font-weight:600;color:#B4561B}
.rpt .rp-innehall li b{display:block;font-family:var(--sans);font-size:2.2cqw;color:#14141A}
.rpt .rp-innehall li small{display:block;font-size:1.6cqw;color:#8A8994;margin-top:.3cqw}
.rpt .rp-innehall li>span:last-child{font-family:var(--serif);font-size:2.3cqw;color:#14141A}
.rpt .rp-lasgrid{display:grid;grid-template-columns:1fr 34cqw;gap:3cqw;align-items:center;font-size:1.75cqw}
.rpt .rp-lasbild{padding:1.4cqw 1.6cqw 1.2cqw;background:#FFFFFF;border-radius:1cqw;display:grid;gap:.6cqw}
.rpt .rp-lasaxel{display:grid;grid-template-columns:repeat(3,1fr);font-size:1.3cqw;color:#8A8994}
.rpt .rp-lasaxel span:nth-child(2){text-align:center}.rpt .rp-lasaxel span:last-child{text-align:right}
.rpt .rp-drag{display:grid;gap:.6cqw;padding:1.3cqw 0;border-bottom:.15cqw solid #EFEDE8}
.rpt .rp-drag:last-child{border-bottom:0}
.rpt .rd-topp{display:grid;grid-template-columns:27cqw 1fr;gap:2.4cqw;align-items:center}
.rpt .rd-text{display:grid;grid-template-columns:27cqw 1fr;gap:2.4cqw;font-size:1.6cqw;line-height:1.45}
.rpt .rp-splista{display:grid;gap:1.4cqw}
.rpt .rp-sp{display:grid;grid-template-columns:1fr 36cqw;column-gap:3.4cqw;row-gap:.4cqw;align-items:center;padding:1.5cqw 2.4cqw;border-radius:1.6cqw;background:#F7F5F1}
.rpt .rp-sp>b,.rpt .rp-sp>p{grid-column:1}
.rpt .rp-sp>b{font-family:var(--serif);font-weight:600;font-size:2.2cqw;color:#14141A;line-height:1.2}
.rpt .rp-sp>p{font-size:1.5cqw;color:#4A4A55;line-height:1.45}
.rpt .rp-sp .skillnad{grid-column:2;grid-row:1/span 2}
.rpt .skillnad svg{width:100%;height:auto}
.rpt .sk-etik{display:grid;grid-template-columns:1fr 1fr;gap:1.6cqw;align-items:end}
.rpt .sk-et{display:grid;gap:.2cqw;min-width:0}
.rpt .sk-et.h{text-align:right;justify-items:end}
.rpt .sk-et small{display:inline-flex;align-items:center;gap:.7cqw;font-size:1.25cqw;font-weight:600;color:#8A8994;line-height:1.3}
.rpt .sk-et b{font-weight:600;font-size:1.55cqw;color:#14141A;line-height:1.25}
.rpt .sk-mark{display:block;width:1.3cqw;height:1.3cqw;border-radius:50%;flex:none}
.rpt .sk-mark.drag{background:#E07A2F}
.rpt .sk-mark.del{background:#FFFFFF;border:.3cqw solid #E07A2F}
.rpt .sk-skala{display:grid;grid-template-columns:1fr auto 1fr;gap:.6cqw;font-size:1.2cqw;color:#8A8994}
.rpt .sk-skala span:nth-child(2){text-align:center}.rpt .sk-skala span:last-child{text-align:right}
.rpt .rp-delgrid{display:grid;grid-template-columns:1fr 32cqw;gap:3cqw;align-items:start}
.rpt .rp-delgrid .rp-ruta p{font-size:1.65cqw}
.rpt .rp-facett{display:grid;margin-top:.8cqw}
.rpt .rp-facett li{display:grid;grid-template-columns:1fr 18cqw;gap:1.6cqw;align-items:center;padding:.25cqw 0;border-bottom:.15cqw solid #F1EFEA;font-size:1.65cqw;line-height:1.35}
.rpt .rp-facett li b{font-weight:600}
.rpt .rp-facett li small{display:block;font-size:1.35cqw;color:#8A8994}
.rpt .rp-facett li svg{width:100%;height:auto}
.rpt .rp-delaxel{display:grid;grid-template-columns:1fr 18cqw;gap:1.6cqw;font-size:1.15cqw;color:#8A8994;margin-top:.5cqw}
.rpt .rp-delaxel>span:last-child{display:grid;grid-template-columns:repeat(3,1fr);text-align:center;line-height:1.2}
.rpt .rp-delar4{display:grid;grid-template-columns:1fr 1fr;gap:2.4cqw 3.4cqw}
.rpt .rp-delaxel-bred{grid-template-columns:1fr 18cqw 3.4cqw 1fr 18cqw}
.rpt .rp-delaxel-bred>span:first-child{grid-column:1}
.rpt .rp-delaxel-bred>span:last-child{grid-column:2}
.rpt .rp-fargtopp{display:grid;grid-template-columns:1fr 22cqw;gap:3cqw;align-items:center;border-radius:2cqw;padding:2.6cqw 4cqw}
.rpt .rp-fargtopp>div{display:grid;gap:1cqw}
.rpt .ft-farg{font-family:var(--serif);font-weight:600;font-size:7cqw;line-height:1}
.rpt .ft-typ{font-family:var(--sans);font-weight:600;font-size:3cqw}
.rpt .ft-djur{font-size:1.8cqw;color:#1A1A1F}
.rpt .ft-bild svg{width:22cqw;height:22cqw}
.rpt .farg-tat .rp-fargtopp,.rpt .farg-tatast .rp-fargtopp{grid-template-columns:1fr 15cqw;padding:1.8cqw 4cqw}
.rpt .farg-tat .ft-bild svg{width:15cqw;height:15cqw}
.rpt .farg-tat .ft-farg{font-size:6cqw}
.rpt .farg-tat .rp-tva svg[viewBox="0 0 220 224"]{width:86%}
.rpt .farg-tatast .rp-fargtopp{grid-template-columns:1fr 12cqw;padding:1.4cqw 3.4cqw}
.rpt .farg-tatast .ft-bild svg{width:12cqw;height:12cqw}
.rpt .farg-tatast .ft-farg{font-size:5.2cqw}
.rpt .farg-tatast .rp-tva svg[viewBox="0 0 220 224"]{width:74%}
.rpt .farg-tatast .rp-inre{gap:1.6cqw}
.rpt .rp-tva svg[viewBox="0 0 220 224"]{width:100%;height:auto;margin-top:1cqw}
.rpt .rp-rad{display:grid;grid-template-columns:22cqw 1fr;gap:2.4cqw;padding:1.1cqw 0;border-bottom:.15cqw solid #EFEDE8}
.rpt .rp-rad:last-child{border-bottom:0}
.rpt .rp-rad p{font-size:1.7cqw;line-height:1.5}
.rpt svg[viewBox="0 0 420 150"]{width:100%;height:auto}
.rpt .rp-spektrum{display:grid;gap:.6cqw;margin-top:1cqw}
.rpt .rs-skala{display:grid;grid-template-columns:repeat(5,1fr);gap:.8cqw}
.rpt .rs-skala i{display:block;height:2cqw;border-radius:1cqw;background:#E6E3DD}
.rpt .rs-skala i.pa{background:#E07A2F}
.rpt .rs-poler{display:flex;justify-content:space-between;font-size:1.6cqw;color:#3E3E48;font-weight:500}
.rpt .rp-energi{display:grid;gap:1cqw;font-size:1.75cqw}
.rpt .rp-energi li{padding-left:2.6cqw;position:relative}
.rpt .rp-energi li::before{content:'';position:absolute;left:0;top:.75cqw;width:1.3cqw;height:1.3cqw;border-radius:.3cqw;background:#3B4790}
.rpt .rp-fragelista{display:grid}
.rpt .rp-fortsatt{margin-top:1cqw}
.rpt .rp-grupp{display:flex;align-items:center;gap:1.6cqw;margin-top:1cqw}
.rpt .rp-grupp:first-child{margin-top:0}
.rpt .rp-grupp i{width:4.4cqw;height:4.4cqw;border-radius:1.2cqw;background:#EEF0F9;display:grid;place-items:center;flex:none}
.rpt .rp-grupp i svg{width:3cqw;height:3cqw}
.rpt .rp-grupp b{font-family:var(--sans);font-size:2.2cqw;color:#14141A}
.rpt .rp-grupp span{font-size:1.7cqw;color:#6E6E78}
.rpt .rp-skiljer-et{display:block;margin-top:.9cqw;font-size:1.35cqw;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:#B4561B}
.rpt .rp-fraga{display:grid;gap:.9cqw;padding:1.35cqw 0;border-bottom:.15cqw solid #EFEDE8}
.rpt .rp-fraga:last-child{border-bottom:0}
.rpt .rp-fraga q{quotes:"\\201D" "\\201D";font-family:var(--serif);font-size:2.3cqw;line-height:1.28;color:#14141A;font-weight:600}
.rpt .rf-tre{display:grid;grid-template-columns:1fr 1fr 1fr;gap:2.2cqw;font-size:1.48cqw;line-height:1.4}
.rpt .rf-tre .rp-etikett{font-size:1.2cqw;letter-spacing:.08em;margin-bottom:.4cqw;white-space:nowrap}
.rpt .rf-tre p:last-child{background:#FBF3E9;border-radius:1cqw;padding:.9cqw 1.2cqw;margin:-.9cqw 0 0}
.rpt .rp-forkl{align-items:center;gap:2cqw}
.rpt .rp-teckenrad{display:grid;gap:.8cqw;font-size:1.55cqw}
.rpt .rp-teckenrad span{display:flex;gap:1.2cqw;align-items:baseline}
.rpt .rp-teckenrad i{width:1.8cqw;height:1.8cqw;border-radius:.5cqw;flex:none;display:block}
.rpt .rp-teckenrad i.g{background:#2F7D5B}.rpt .rp-teckenrad i.o{background:#E07A2F}
.rpt .rp-yrken{display:grid}
.rpt .rp-yrke{display:grid;grid-template-columns:1fr 15cqw;gap:2.4cqw;align-items:center;padding:.7cqw 0;border-bottom:.15cqw solid #EFEDE8}
.rpt .rp-yrke:last-child{border-bottom:0}
.rpt .rp-yrke b{font-family:var(--sans);font-weight:600;font-size:1.8cqw;color:#14141A}
.rpt .ry-namn{display:flex;flex-wrap:wrap;align-items:center;gap:.4cqw 1.4cqw}
.rpt .ry-text{display:block;font-size:1.45cqw;line-height:1.4;color:#3E3E48;margin-top:.2cqw}
.rpt .ry-skal{display:block;font-size:1.3cqw;line-height:1.4;color:#6E6E78;margin-top:.15cqw}
.rpt .ry-kalla{color:#8A8994}
.rpt .ry-utfall{display:inline-block;font-size:1.35cqw;font-weight:600;padding:.25cqw 1.2cqw;border-radius:9cqw;line-height:1.4}
.rpt .ry-utfall.g{background:#DCEFE5;color:#1F6B4A}.rpt .ry-utfall.o{background:#FBE3D0;color:#8A3A12}
.rpt .ry-prick{display:grid;grid-template-columns:repeat(5,1fr);gap:.7cqw}
.rpt .ry-prick i{aspect-ratio:1;border-radius:.9cqw;background:#F1EFEA;display:block}
.rpt .ry-prick i.g{background:#2F7D5B}.rpt .ry-prick i.o{background:#E07A2F}
.rpt .ry-huvud{display:grid;grid-template-columns:1fr 15cqw;gap:2.4cqw;align-items:end;font-size:1.2cqw;color:#8A8994;font-weight:600;letter-spacing:.04em;text-transform:uppercase}
.rpt .ry-huvud .ry-prick{font-size:1.02cqw}
.rpt .ry-huvud .ry-prick span{writing-mode:vertical-rl;transform:rotate(180deg);text-align:left;height:10.5cqw;line-height:1;justify-self:center}
.rpt .rp-kalla{font-size:1.38cqw;color:#6E6E78;display:grid;gap:.8cqw;line-height:1.45}
.rpt .rp-kalla i{font-family:var(--serif);font-style:italic}
.rpt .rp.omslag{background:#1B2246}
.rpt .rp.omslag .rp-inre{color:#AEB4DA}
.rpt .rp.omslag .rp-huvud{color:#8F97C9;border-color:rgba(255,255,255,.25)}
.rpt .rp.omslag .rp-fot{color:#8F97C9;border-color:rgba(255,255,255,.15)}
.rpt .rp.omslag .rp-fot b{color:#F5F6FC}
.rpt .om-topp{margin-top:10cqw;display:grid;gap:2.4cqw}
.rpt .om-ey{font-size:1.6cqw;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:#F4B98A}
.rpt .om-namn{font-family:var(--serif);font-weight:600;font-size:9.5cqw;line-height:1;color:#F5F6FC;letter-spacing:-.02em;text-wrap:balance}
.rpt .om-namn.lang{font-size:6.4cqw;line-height:1.08}
.rpt .om-rubrik{font-family:var(--serif);font-size:3.4cqw;color:#C9CEEA;line-height:1.35;max-width:60cqw}
.rpt .om-bild{margin-top:auto}
.rpt .om-bild svg{width:100%;height:auto}
.rpt .om-fot{display:grid;grid-template-columns:1fr auto;gap:3cqw;align-items:end;margin-top:5cqw}
.rpt .om-meta{display:grid;gap:.6cqw;font-size:1.75cqw}
.rpt .om-test{color:#F5F6FC;font-weight:600}
.rpt .om-djur{width:15cqw;height:15cqw;border-radius:4cqw;display:grid;place-items:center}
.rpt .om-djur svg{width:12cqw;height:12cqw}
.rpt .rp-exband{display:none}
.rpt .rp.ex .rp-exband{display:flex;position:absolute;left:0;right:0;top:0;z-index:3;height:4.4cqw;align-items:center;justify-content:center;gap:1.4cqw;background:#FFF1C9;color:#6B4E0A;font-size:1.75cqw;font-weight:600;letter-spacing:.04em;border-bottom:.2cqw solid #EBD48A}
.rpt .rp.ex .rp-inre{padding-top:7.4cqw}
.rpt .rp.omslag.ex .rp-exband{background:#F4B98A;color:#1A1206;border-color:#E07A2F}
.rpt .rp-exomslag{display:block;margin-top:2cqw;padding:2cqw 2.4cqw;border-radius:1.4cqw;background:rgba(244,185,138,.16);border:.2cqw solid rgba(244,185,138,.5);color:#F4D7BE;font-size:2cqw;line-height:1.45;max-width:66cqw}
.rpt .rp.p5 .rp-inre{gap:1.5cqw}
.rpt .rp.p5 h5{font-size:4.4cqw}
.rpt .rp.p5 .rp-inre>p{font-size:1.7cqw;line-height:1.45}
`

/** Utskriften: varje sida ett A4-ark, inga marginaler. */
const UTSKRIFT_CSS = `
@page{size:A4;margin:0}
html,body{margin:0;padding:0;background:#FFFFFF}
.rpt{gap:0}
.rpt .rp{width:210mm;height:297mm;aspect-ratio:auto;break-after:page;page-break-after:always}
.rpt .rp:last-child{break-after:auto;page-break-after:auto}
`

/* ------------------------------------------------------------- ut */

export interface RapportHtml {
  data: RapportData
  sidor: RapportSida[]
  /** Varje sida som html (section.rp), utan css. */
  html: string[]
}

/** Alla sidor som html, i ordning. */
export function rapportSidorHtml(inn: RapportIndata): RapportHtml {
  const data = byggRapportData(inn)
  const sidor = rapportSidor(data)
  const html = sidor.map((s, i) => {
    const ram: Ram = { data, sidor, nr: i + 1 }
    switch (s.typ) {
      case 'omslag':
        return omslag(ram)
      case 'innehall':
        return innehall(ram)
      case 'sammanfattning':
        return sammanfattning(ram)
      case 'drag':
        return drag(ram)
      case 'skiljer':
        return skiljerSida(ram)
      case 'delar':
        return delarSida(ram)
      case 'farg':
        return fargSida(ram)
      case 'rekryt':
        return rekrytSida(ram)
      case 'arbetsstil':
        return arbetsstilSida(ram)
      case 'fragor':
        return fragorSida(ram, s)
      case 'yrken':
        return yrkenSida(ram, s)
      case 'omtestet':
        return omTestetSida(ram)
    }
  })
  return { data, sidor, html }
}

/**
 * Hela rapporten som ett html-dokument för PDF:en. Typsnitten pekar på
 * /fonts/rapport; PDF-rutten byter dem mot data-url (typsnitt.server.ts)
 * innan dokumentet laddas, så att inget hämtas över nätet.
 */
export function rapportHtml(inn: RapportIndata, opts: { fontFace?: string } = {}): string {
  const { html, data } = rapportSidorHtml(inn)
  const titel = data.exempel ? 'Personlighetsrapport, exempel' : 'Personlighetsrapport'
  return `<!doctype html><html lang="sv"><head><meta charset="utf-8"><title>${titel}</title><style>${opts.fontFace ?? rapportFontFace()}\n${RAPPORT_CSS}\n${UTSKRIFT_CSS}</style></head><body><div class="rpt">${html.join('')}</div></body></html>`
}
