// Bygger skisserna för övningskortet och renderar PNG.
import fs from 'node:fs'
import path from 'node:path'
import puppeteer from 'file:///C:/Users/chris/cvbrev/node_modules/puppeteer-core/lib/esm/puppeteer/puppeteer-core.js'

const UT = 'C:/Users/chris/cvbrev/docs/design/skiss-uppgiftsvisning-2026-12-29'
const OMTAG = 'C:/Users/chris/cvbrev-omtag'
const SCRATCH = path.dirname(new URL(import.meta.url).pathname).replace(/^\/([A-Z]:)/, '$1')
const exempel = JSON.parse(fs.readFileSync(`${OMTAG}/src/lib/artikelfigurer/omtag-exempel.json`, 'utf8'))
const e1svg = JSON.parse(fs.readFileSync(`${SCRATCH}/e1.json`, 'utf8'))
const X = (id) => exempel.find((u) => u.id === id)

const wrap = (inre) => `<svg viewBox="0 0 100 100" aria-hidden="true">${inre}</svg>`
const rensa = (svg) => svg.replace(/ class="[^"]*"/, '').replace(/ style="padding:10%"/, ' style="padding:6%"')
const E1 = {
  id: 'matrigma-e1',
  grid: [e1svg.slice(0, 3), e1svg.slice(3, 6), [e1svg[6], e1svg[7], null]].map((r) => r.map((c) => (c ? rensa(c) : null))),
  options: e1svg.slice(9, 15).map(rensa),
  correctAnswer: 2,
  hel: true,
}
const fig = (u, s) => (u.hel ? s : wrap(s))
const B = (i) => String.fromCharCode(65 + i)

/* ----------------------------------------------------------------- stil */
const CSS = `
@font-face { font-family: Inter; src: url('file:///${OMTAG}/src/assets/fonts/InterVariable.woff2') format('woff2'); font-weight: 100 900; }
@font-face { font-family: Schibsted; src: url('file:///${OMTAG}/src/assets/fonts/SchibstedGrotesk-Variable.woff2') format('woff2'); font-weight: 400 900; }
:root {
  --golv: #EBEDF6; --papper: #FFFFFF; --papper-2: #F4F5FB; --kant: #D5D9EC;
  --ink-1: #1A1A1F; --ink-2: #4A4A55; --ink-3: #65656E;
  --ton: #DFE3F6; --ton-ink: #3B4790;
  --koppar: #E07A2F; --koppar-ink: #A8491A; --koppar-ljus: #F4B98A; --koppar-mjuk: #FBE3D0;
  --positiv: #2F7D5B; --fel: #B3382E;
  --sess-kant: #C8CEEC; --sess-tangent: #F4F5FB; --sess-tangent-ink: #4A4F6A;
  --sess-indigo: #3B4790; --sess-indigo-mjuk: #EEF0FB;
  --sess-ratt: #2F7D5B; --sess-ratt-ink: #1F5C42; --sess-ratt-yta: #DCEFE5; --sess-ratt-kant: #A9D5BE;
  --sess-fel: #B3382E; --sess-fel-ink: #8A2A22; --sess-fel-yta: #FBE6E3; --sess-fel-kant: #EFBDB6;
  --sess-brade: #1B2246; --sess-brade-2: #2B3470; --sess-brade-kant: #0E1330; --sess-brade-ink: #F5F6FC;
  --sess-ruta: #FFFFFF; --sess-ruta-kant: #D5D9EC; --sess-figur: #1B2246; --sess-figur-gra: #B9C0E6;
  --sess-lucka: #E07A2F; --sess-lucka-ink: #F4B98A; --sess-knapp-kant: #A8491A;
  --display: Schibsted, Inter, system-ui, sans-serif;
}
* { box-sizing: border-box; }
html, body { margin: 0; }
body { background: var(--golv); color: var(--ink-1); font-family: Inter, system-ui, sans-serif; -webkit-font-smoothing: antialiased; }

/* sajtens huvud, förenklat */
.sajt { height: 56px; background: #1B2246; display: flex; align-items: center; padding: 0 20px; gap: 10px; color: #fff; font: 800 19px/1 var(--display); letter-spacing: -.01em; }
.sajt i { width: 26px; height: 26px; border-radius: 8px; background: var(--koppar); box-shadow: inset 0 -3px 0 var(--koppar-ink); }
.sajt span b { color: #AEB4DA; font-weight: 800; }
.sajt nav { margin-left: auto; display: flex; gap: 30px; font: 600 15px/1 Inter; color: #C9CEEA; }

/* artikeln */
.art { padding: 4px 24px 40px; }
.art > p { font-size: 17px; line-height: 28px; color: #3A3A44; margin: 0 0 18px; }
.art h2 { font: 800 27px/33px var(--display); letter-spacing: -.02em; margin: 34px 0 14px; }
.art h3 { font: 800 21px/27px var(--display); letter-spacing: -.015em; margin: 30px 0 12px; }
.art .niva-rad { font-style: italic; color: var(--ink-2); margin-bottom: 8px; }

/* ===================================================== Övningskortet */
.ov { margin: 22px 0 26px; background: var(--papper); border: 2px solid var(--sess-kant); border-radius: 24px; box-shadow: 0 5px 0 var(--sess-kant); overflow: hidden; }
.ov + .ov { margin-top: 34px; }
.ov-topp { height: 44px; background: var(--ton); color: var(--ton-ink); display: flex; align-items: center; justify-content: space-between; padding: 0 16px; }
.ov-nr { font-size: 12px; line-height: 16px; font-weight: 700; letter-spacing: .07em; text-transform: uppercase; margin: 0; }
.ov-niva { display: inline-flex; align-items: center; gap: 8px; font-size: 13px; line-height: 16px; font-weight: 600; margin: 0; }
.ov-pips { display: inline-flex; gap: 3px; }
.ov-pips i { width: 14px; height: 8px; border-radius: 3px; background: var(--papper); box-shadow: inset 0 0 0 1.5px #B3BBE6; }
.ov-pips i[data-pa] { background: var(--ton-ink); box-shadow: none; }

.ov-kropp { padding: 14px; }

/* brädet: samma som provets (.sess-brade, .sess-brade-ruta, .sess-lucka) */
.brade { background: var(--sess-brade); border-radius: 20px; box-shadow: 0 5px 0 var(--sess-brade-kant); padding: 9px; display: grid; gap: 7px; }
.brade[data-kol="3"] { grid-template-columns: repeat(3, 1fr); }
.ruta { background: var(--sess-ruta); border-radius: 13px; box-shadow: inset 0 -4px 0 var(--sess-ruta-kant); aspect-ratio: 1; display: flex; align-items: center; justify-content: center; position: relative; }
.ruta svg, .kloss .fig svg { width: 82%; height: 82%; margin-top: -3px; display: block; }
.lucka { border-radius: 13px; background: var(--sess-brade-2); border: 3px dashed var(--sess-lucka); aspect-ratio: 1; display: flex; align-items: center; justify-content: center; font: 800 32px/1 var(--display); color: var(--sess-lucka-ink); position: relative; }
/* facit i luckan: står i HTML, syns efter svar eller när lösningen är öppen */
.lucka .facit { display: none; }
.ov[data-facit] .lucka, .ov:has(details[open]) .lucka { border: 0; background: var(--sess-ratt-yta); box-shadow: inset 0 -4px 0 var(--sess-ratt-kant), 0 0 0 4px var(--sess-ratt); }
.ov[data-facit] .lucka .fragetecken, .ov:has(details[open]) .lucka .fragetecken { display: none; }
.ov[data-facit] .lucka .facit, .ov:has(details[open]) .lucka .facit { display: flex; width: 100%; height: 100%; align-items: center; justify-content: center; }

/* figurerna i sajtens bläck */
.ov svg [stroke="#1C1917"], .ov svg [stroke="#020617"] { stroke: var(--sess-figur); }
.ov svg [fill="#1C1917"], .ov svg [fill="#020617"] { fill: var(--sess-figur); }
.ov svg [fill="#A8A29E"], .ov svg [fill="#CBD5E1"] { fill: var(--sess-figur-gra); }
.ov svg [stroke="#A8A29E"] { stroke: var(--sess-figur-gra); }
.ov svg [fill="#64748B"] { fill: #9AA1C8; } .ov svg [stroke="#64748B"] { stroke: #9AA1C8; }
.ov svg [stroke-width="3"] { stroke-width: 4; }
.ov svg [stroke-width="2.5"] { stroke-width: 3.2; }

.ov-fraga { font: 700 17px/22px var(--display); letter-spacing: -.015em; margin: 14px 2px 10px; }

/* klossarna: .sess-kloss med tangentbrickan */
.alt { display: grid; gap: 8px; }
.alt[data-n="6"] { grid-template-columns: repeat(3, 1fr); }
.alt[data-n="4"] { grid-template-columns: repeat(2, 1fr); }
.alt[data-n="3"] { grid-template-columns: repeat(3, 1fr); }
.kloss { appearance: none; font: inherit; color: var(--ink-1); background: var(--papper); border: 2px solid var(--sess-kant); border-radius: 16px; box-shadow: 0 4px 0 var(--sess-kant); position: relative; padding: 0; cursor: pointer; min-height: 44px; transition: border-color 120ms, box-shadow 120ms, background-color 160ms, opacity 160ms, transform 90ms; }
.kloss:active { transform: translateY(2px); box-shadow: 0 2px 0 var(--sess-kant); }
.kloss .fig { height: 68px; display: flex; align-items: center; justify-content: center; }
.kloss .fig svg { width: 54px; height: 54px; margin: 4px 0 0; }
.tangent { position: absolute; left: 6px; top: 6px; width: 24px; height: 24px; border-radius: 8px; border: 2px solid var(--sess-kant); background: var(--sess-tangent); color: var(--sess-tangent-ink); font-weight: 700; font-size: 12px; line-height: 1; display: inline-flex; align-items: center; justify-content: center; z-index: 1; }
.marke { position: absolute; right: 6px; top: 6px; width: 24px; height: 24px; display: none; z-index: 1; }
.kloss[data-t="ratt"] { background: var(--sess-ratt-yta); border-color: var(--sess-ratt); box-shadow: 0 4px 0 var(--sess-ratt); }
.kloss[data-t="fel"] { background: var(--sess-fel-yta); border-color: var(--sess-fel); box-shadow: 0 4px 0 var(--sess-fel); }
.kloss[data-t="vald"] { background: var(--sess-indigo-mjuk); border-color: var(--sess-indigo); box-shadow: 0 4px 0 var(--sess-indigo); }
.kloss[data-t="dampad"] { opacity: .45; }
.kloss[data-t="ratt"] .tangent { background: var(--sess-ratt); border-color: var(--sess-ratt); color: #fff; }
.kloss[data-t="fel"] .tangent { background: var(--sess-fel); border-color: var(--sess-fel); color: #fff; }
.kloss[data-t="ratt"] .marke[data-m="ratt"], .kloss[data-t="fel"] .marke[data-m="fel"] { display: block; }
/* lösningen öppen utan svar: rätt kloss markeras, övriga dämpas */
.ov:not([data-facit]):has(details[open]) .kloss[data-ratt] { background: var(--sess-ratt-yta); border-color: var(--sess-ratt); box-shadow: 0 4px 0 var(--sess-ratt); }
.ov:not([data-facit]):has(details[open]) .kloss:not([data-ratt]) { opacity: .45; }

/* talkloss och textkloss */
.kloss .tal { display: flex; align-items: center; justify-content: center; height: 62px; font: 800 26px/1 var(--display); letter-spacing: -.01em; padding-top: 4px; }
.kloss .ord { display: flex; align-items: center; justify-content: center; min-height: 68px; padding: 26px 6px 10px; font-size: 14px; line-height: 18px; font-weight: 600; text-align: center; }

/* domplatsen: samma höjd före och efter svar (CLS 0) */
.dom { margin-top: 14px; min-height: 58px; border-radius: 16px; border: 2px solid transparent; display: flex; align-items: center; gap: 10px; padding: 8px 12px; }
.dom[data-dom="tom"] { background: var(--papper-2); border-color: var(--papper-2); color: var(--ink-3); font-size: 14px; line-height: 18px; font-weight: 600; }
.mini-lucka { width: 26px; height: 26px; border-radius: 8px; border: 2px dashed var(--koppar); background: var(--sess-brade-2); color: var(--koppar-ljus); font: 800 15px/1 var(--display); display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; }
.dom[data-dom="fel"] { background: var(--sess-fel-yta); border-color: var(--sess-fel-kant); }
.dom[data-dom="ratt"] { background: var(--sess-ratt-yta); border-color: var(--sess-ratt-kant); }
.dom .d1 { display: block; font: 800 17px/21px var(--display); letter-spacing: -.01em; }
.dom .d2 { display: block; font-size: 13px; line-height: 17px; font-weight: 600; }
.dom[data-dom="fel"] .d2 { color: var(--sess-fel-ink); }
.dom[data-dom="ratt"] .d2 { color: var(--sess-ratt-ink); }
.dom svg { width: 30px; height: 30px; flex-shrink: 0; }

/* lösningen: details/summary, ritad knapp */
details.losning { margin-top: 10px; }
details.losning > summary { list-style: none; cursor: pointer; }
details.losning > summary::-webkit-details-marker { display: none; }
.sum-knapp { height: 48px; border-radius: 14px; background: var(--papper); border: 2px solid var(--sess-kant); box-shadow: 0 4px 0 var(--sess-kant); display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 15px; font-weight: 600; color: var(--ink-1); }
.sum-knapp svg { width: 18px; height: 18px; transition: transform 200ms ease-out; }
details[open] .sum-knapp svg { transform: rotate(180deg); }
.sum-knapp .stang { display: none; }
details[open] .sum-knapp .oppna { display: none; }
details[open] .sum-knapp .stang { display: inline; }
.los-kropp { margin-top: 14px; background: var(--papper-2); border-radius: 16px; padding: 14px 16px 6px; animation: los-in 220ms cubic-bezier(.2,.8,.2,1) both; }
@keyframes los-in { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }
.los-ey { margin: 0 0 6px; font-size: 12px; line-height: 16px; font-weight: 700; letter-spacing: .07em; text-transform: uppercase; color: var(--ton-ink); }
.los-kropp p, .los-kropp li { font-size: 15px; line-height: 23px; color: var(--ink-1); margin: 0 0 10px; }
.los-kropp ol { margin: 0 0 10px; padding-left: 20px; }
.los-kropp strong { font-weight: 700; }
.bro { display: flex; align-items: center; gap: 8px; min-height: 44px; margin: 4px -16px 0; padding: 0 16px; border-top: 1px solid var(--kant); color: var(--ton-ink); font-size: 14px; font-weight: 600; text-decoration: none; }
.bro svg { width: 16px; height: 16px; flex-shrink: 0; }

/* talserien på brädet */
.brade[data-kol="4"] { grid-template-columns: repeat(4, 1fr); }
.talruta { background: var(--sess-ruta); border-radius: 12px; box-shadow: inset 0 -4px 0 var(--sess-ruta-kant); height: 60px; display: flex; align-items: center; justify-content: center; font: 800 25px/1 var(--display); color: var(--sess-figur); padding-bottom: 3px; letter-spacing: -.01em; }
.brade .lucka.tal { aspect-ratio: auto; height: 60px; font-size: 28px; }
.ov[data-facit] .lucka.tal .facit, .ov:has(details[open]) .lucka.tal .facit { font: 800 25px/1 var(--display); color: var(--sess-ratt-ink); padding-bottom: 3px; }

/* påståendet */
.brade.pastaende { display: block; padding: 16px 18px 18px; }
.pastaende .ey { margin: 0 0 6px; font-size: 12px; line-height: 16px; font-weight: 700; letter-spacing: .07em; text-transform: uppercase; color: var(--sess-lucka-ink); }
.pastaende .text { margin: 0; color: var(--sess-brade-ink); font: 700 19px/25px var(--display); letter-spacing: -.01em; }

/* ===== dator: brädet till vänster, svaren till höger (provets data-brade-layout="sida") */
@media (min-width: 1024px) {
  .ov { border-radius: 28px; }
  .ov-topp { height: 48px; padding: 0 24px; }
  .ov-kropp { padding: 24px; display: grid; grid-template-columns: 300px 1fr; column-gap: 28px; align-items: start; }
  .ov-kropp > .brade { grid-row: 1 / span 5; }
  .ov-kropp > :not(.brade) { grid-column: 2; }
  .ov-kropp > .ov-fraga { margin: 2px 0 12px; font-size: 21px; line-height: 27px; }
  .kloss .fig { height: 78px; }
  .dom { margin-top: 14px; }
  details.losning { margin-top: 12px; }
  .los-kropp { padding: 16px 18px 6px; }
  .bro { margin: 4px -18px 0; padding: 0 18px; }
  .ov-kropp.ingen-sida { display: block; }
}

/* dator: sida */
.dator { width: 1440px; }
.dator .sajt { height: 64px; padding: 0 40px; }
.dator-ram { display: grid; grid-template-columns: 728px 300px; column-gap: 80px; padding: 0 0 60px 153px; }
.dator .art { padding: 8px 0 0; }
.dator .art > p { font-size: 17px; line-height: 29px; }
.dator .art h2 { font-size: 32px; line-height: 38px; }
.dator .art h3 { font-size: 23px; line-height: 29px; }
.toc { position: sticky; top: 24px; margin-top: 44px; align-self: start; }
.toc p { margin: 0 0 12px; font-size: 12px; line-height: 16px; font-weight: 700; letter-spacing: .07em; text-transform: uppercase; color: var(--ink-3); }
.toc ol { list-style: none; margin: 0; padding: 0; border-left: 2px solid var(--kant); }
.toc li { padding: 7px 0 7px 14px; font-size: 14px; line-height: 19px; color: var(--ink-2); margin-left: -2px; border-left: 2px solid transparent; }
.toc li[data-har] { color: var(--ink-1); font-weight: 600; border-left-color: var(--koppar); }

.anteckning { font: 600 12px/16px Inter; color: var(--koppar-ink); }
`

/* ----------------------------------------------------------------- delar */
const MARKE_RATT = `<svg class="marke" data-m="ratt" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="var(--positiv)"/><path d="M7.4 12.3l3 3 6.3-6.6" fill="none" stroke="#fff" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round"/></svg>`
const MARKE_FEL = `<svg class="marke" data-m="fel" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="var(--fel)"/><path d="M8.2 8.2l7.6 7.6M15.8 8.2l-7.6 7.6" fill="none" stroke="#fff" stroke-width="2.25" stroke-linecap="round"/></svg>`
const DOM_RATT = MARKE_RATT.replace('class="marke" data-m="ratt" ', '')
const DOM_FEL = MARKE_FEL.replace('class="marke" data-m="fel" ', '')
const CHEVRON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9.5l6 6 6-6"/></svg>`
const PIL_UPP = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>`

const NIVA = { 1: 'Lätt', 2: 'Medel', 3: 'Svår' }
function topp({ nr, av, niva, nivaOrd = true }) {
  const pips = [1, 2, 3].map((i) => `<i${i <= niva ? ' data-pa' : ''}></i>`).join('')
  return `<div class="ov-topp"><p class="ov-nr">Uppgift ${nr} av ${av}</p><p class="ov-niva" aria-label="Nivå: ${NIVA[niva].toLowerCase()}">${nivaOrd ? `<span>${NIVA[niva]}</span>` : ''}<span class="ov-pips" aria-hidden="true">${pips}</span></p></div>`
}

/** tillstånd: null (inget valt), eller { valt } efter svar */
function klossTillstand(i, ratt, svar) {
  if (!svar) return 'neutral'
  if (i === ratt) return 'ratt'
  if (i === svar.valt) return 'fel'
  return 'dampad'
}
function domHtml(svar, ratt, etikett = B) {
  if (!svar) return `<div class="dom" data-dom="tom" aria-live="polite"><span class="mini-lucka" aria-hidden="true">?</span><span>Lös först, öppna sedan.</span></div>`
  const r = svar.valt === ratt
  return `<div class="dom" data-dom="${r ? 'ratt' : 'fel'}" aria-live="polite">${r ? DOM_RATT : DOM_FEL}<span><span class="d1">${r ? 'Rätt!' : 'Inte den här'}</span><span class="d2">${r ? `Du valde ${etikett(svar.valt)}.` : `Du valde ${etikett(svar.valt)}. Rätt svar är ${etikett(ratt)}.`}</span></span></div>`
}
function losning({ text, open, bro = true, facitKloss = '' }) {
  return `<details class="losning"${open ? ' open' : ''}><summary><span class="sum-knapp">${CHEVRON}<span class="oppna">Visa lösning</span><span class="stang">Dölj lösning</span></span></summary>
  <div class="los-kropp">${facitKloss ? `<div class="los-facit">${facitKloss}</div>` : ''}<div class="los-text"><p class="los-ey">Regeln</p>${text}${bro ? `<a class="bro" href="#kan-man-ova-pa-matrigma-gratis">${PIL_UPP}<span>Gör fem nya på tid i provet ovanför</span></a>` : ''}</div></div></details>`
}

function matrisKort(u, { nr, av, niva, svar = null, open = false, text }) {
  const facit = svar || open
  const celler = u.grid.flat().map((c) =>
    c ? `<div class="ruta">${fig(u, c)}</div>` : `<div class="lucka"><span class="fragetecken" aria-hidden="true">?</span><span class="facit">${fig(u, u.options[u.correctAnswer])}</span></div>`
  ).join('')
  const alt = u.options.map((o, i) => {
    const t = klossTillstand(i, u.correctAnswer, svar)
    return `<button type="button" class="kloss" data-t="${t}"${i === u.correctAnswer ? ' data-ratt' : ''} aria-label="Alternativ ${B(i)}"><span class="tangent" aria-hidden="true">${B(i)}</span>${MARKE_RATT}${MARKE_FEL}<span class="fig">${fig(u, o)}</span></button>`
  }).join('')
  const facitKloss = `<span class="kloss" data-t="ratt"><span class="tangent">${B(u.correctAnswer)}</span>${MARKE_RATT}<span class="fig">${fig(u, u.options[u.correctAnswer])}</span></span><p>Rätt svar</p>`
  return `<figure class="ov" data-ovning="${u.id}"${svar ? ' data-facit' : ''} style="margin-left:0;margin-right:0">
  ${topp({ nr, av, niva })}
  <div class="ov-kropp">
    <div class="brade" data-kol="3" aria-hidden="true">${celler}</div>
    <p class="ov-fraga">Vilken figur passar i den tomma rutan?</p>
    <div class="alt" data-n="6" role="group" aria-label="Svarsalternativ">${alt}</div>
    ${domHtml(svar, u.correctAnswer)}
    ${losning({ text, open })}
  </div></figure>`
}

function talKort({ nr, av, niva, serie, alternativ, ratt, svar, open, text }) {
  const celler = serie.map((t) => (t == null ? `<div class="lucka tal"><span class="fragetecken" aria-hidden="true">?</span><span class="facit">${alternativ[ratt]}</span></div>` : `<div class="talruta">${t}</div>`)).join('')
  const alt = alternativ.map((t, i) => `<button type="button" class="kloss" data-t="${klossTillstand(i, ratt, svar)}"${i === ratt ? ' data-ratt' : ''}><span class="tangent" aria-hidden="true">${B(i)}</span>${MARKE_RATT}${MARKE_FEL}<span class="tal">${t}</span></button>`).join('')
  return `<figure class="ov" data-ovning="tal"${svar ? ' data-facit' : ''} style="margin-left:0;margin-right:0">
  ${topp({ nr, av, niva, nivaOrd: false })}
  <div class="ov-kropp ingen-sida">
    <ol class="brade" data-kol="4" aria-label="Talserien" style="list-style:none;margin:0">${celler.replace(/<div class="(talruta|lucka tal)"/g, '<li class="$1"').replace(/<\/div>(?=<li|$)/g, '</li>')}</ol>
    <p class="ov-fraga">Vilket tal kommer härnäst?</p>
    <div class="alt" data-n="4" role="group" aria-label="Svarsalternativ">${alt}</div>
    ${domHtml(svar, ratt)}
    ${losning({ text, open, bro: false })}
  </div></figure>`
}

function verbalKort({ nr, av, niva, pastaende, ratt, svar, open, text }) {
  const ord = ['Sant', 'Falskt', 'Går inte att avgöra']
  const alt = ord.map((t, i) => `<button type="button" class="kloss" data-t="${klossTillstand(i, ratt, svar)}"${i === ratt ? ' data-ratt' : ''}><span class="tangent" aria-hidden="true">${B(i)}</span>${MARKE_RATT}${MARKE_FEL}<span class="ord">${t}</span></button>`).join('')
  return `<figure class="ov" data-ovning="verbal"${svar ? ' data-facit' : ''} style="margin-left:0;margin-right:0">
  ${topp({ nr, av, niva, nivaOrd: false })}
  <div class="ov-kropp ingen-sida">
    <div class="brade pastaende"><p class="ey">Påstående</p><p class="text">${pastaende}</p></div>
    <div class="alt" data-n="3" role="group" aria-label="Svarsalternativ" style="margin-top:14px">${alt}</div>
    ${domHtml(svar, ratt, (i) => `${B(i)}, ${ord[i].toLowerCase()}`)}
    ${losning({ text, open, bro: false })}
  </div></figure>`
}

/* klientens förhandsvisning: klick ger dom och facit (bara i skissen) */
const JS = `<script>
document.querySelectorAll('.ov').forEach(function (ov) {
  var k = ov.querySelectorAll('.alt .kloss'); var dom = ov.querySelector('.dom');
  k.forEach(function (b, i) { b.addEventListener('click', function () {
    if (ov.hasAttribute('data-facit')) return;
    var ratt = Array.prototype.findIndex.call(k, function (x) { return x.hasAttribute('data-ratt') });
    ov.setAttribute('data-facit', '');
    k.forEach(function (x, j) { x.setAttribute('data-t', j === ratt ? 'ratt' : j === i ? 'fel' : 'dampad') });
    var L = function (n) { return String.fromCharCode(65 + n) };
    dom.setAttribute('data-dom', i === ratt ? 'ratt' : 'fel');
    dom.innerHTML = (i === ratt ? ${JSON.stringify(DOM_RATT)} : ${JSON.stringify(DOM_FEL)}) + '<span><span class="d1">' + (i === ratt ? 'Rätt!' : 'Inte den här') + '</span><span class="d2">Du valde ' + L(i) + '.' + (i === ratt ? '' : ' Rätt svar är ' + L(ratt) + '.') + '</span></span>';
  }) });
});
</script>`

const SAJT = `<header class="sajt"><i></i><span>Jobbcoach<b>.ai</b></span></header>`
const SAJT_DATOR = `<header class="sajt"><i></i><span>Jobbcoach<b>.ai</b></span><nav><span>Funktioner</span><span>Priser</span><span>Vad vi erbjuder</span><span style="color:#fff">Artiklar</span><span>Om oss</span></nav></header>`
const sida = (titel, kropp, bredd = 390) => `<!DOCTYPE html><html lang="sv"><head><meta charset="utf-8"><meta name="viewport" content="width=${bredd}"><title>${titel}</title><style>${CSS}</style></head><body>${kropp}${JS}</body></html>`

/* ----------------------------------------------------------------- texter (ordagrant ur MDX) */
const T_E1 = `<p><strong>Formen:</strong> varje rad och kolumn har en romb, en femhörning och en sexhörning. Rad tre saknar femhörningen. Det stryker B, D, E och F.</p><p><strong>Fyllningen:</strong> varje rad och kolumn har en ofylld, en grå och en svart figur. Rad tre har redan svart och grå, så den saknade är ofylld.</p><p><strong>Svar: C.</strong> A har rätt form men fel fyllning. Så är de flesta felaktiga alternativ byggda.</p>`
const T_X2 = `<p>Pilen vrids ett kvarts varv medurs för varje steg åt höger, och varje rad börjar ett kvarts varv längre fram än raden ovanför. Rad tre börjar nedåt, fortsätter åt vänster, och nästa steg är uppåt. <strong>Svar: B.</strong></p>`
const T_X3 = `<p>Varje rad och varje kolumn har en, två och tre prickar, en gång var. Rad tre har redan tre och en. <strong>Svar: C, två prickar.</strong> Kolumn tre bekräftar: där finns redan tre och en.</p>`
const T_U3 = `<p><strong>Rätt svar: D, 11.</strong></p><p>Differenserna hoppar upp och ned och ser ut som brus. Det är signalen att två serier turas om.</p><ol><li>Talen på udda platser: 3, 6, 12, 24. Varje tal dubblas.</li><li>Talen på jämna platser: 20, 17, 14. Varje tal minskar med 3.</li><li>Frågetecknet står på plats åtta, en jämn plats. 14 minus 3 är 11.</li></ol><p>Alternativ C, 48, är fällan. Det är nästa tal i den udda serien, men frågetecknet tillhör den jämna.</p><p><em>Regeltyp:</em> sammanflätade serier. Känns igen på att talen växlar mellan stora och små och att differenserna inte bildar något mönster.</p>`
const T_V13 = `<p><strong>Rätt svar: B, falskt.</strong> Texten säger att mötesrum fortfarande bokas via telefon och att flytten till webben bara är planerad.</p><p><em>Regeltyp:</em> direkt motsägelse.</p>`

const x2 = X('matrigma-x2'), x3 = X('matrigma-x3')
const INTRO_H3 = `<h3>Uppgift 1 till 3: en regel i taget</h3>`

/* ----------------------------------------------------------------- sidorna */
const filer = {}
filer['01-matris-fore-svar-mobil'] = sida('Övningskortet, före svar', `${SAJT}<main class="art">${matrisKort(x2, { nr: 2, av: 10, niva: 1, text: T_X2 })}<p>Varje rad och varje kolumn har en, två och tre prickar...</p></main>`)
filer['02-matris-efter-svar-mobil'] = sida('Övningskortet, fel svar', `${SAJT}<main class="art">${matrisKort(x2, { nr: 2, av: 10, niva: 1, svar: { valt: 0 }, text: T_X2 })}</main>`)
filer['03-losning-mobil'] = sida('Övningskortet, lösningen öppen', `${SAJT}<main class="art">${matrisKort(x2, { nr: 2, av: 10, niva: 1, svar: { valt: 0 }, open: true, text: T_X2 })}${matrisKort(x3, { nr: 3, av: 10, niva: 1, text: T_X3 })}</main>`)

const u3 = { nr: 3, av: 20, niva: 3, serie: [3, 20, 6, 17, 12, 14, 24, null], alternativ: [13, 21, 48, 11], ratt: 3, text: T_U3 }
const u3kontext = `<h3>Uppgift 3</h3><p class="niva-rad">Svår. Sammanflätade serier.</p>`
filer['04-textuppgift-mobil'] = sida('Talserien före och efter svar', `${SAJT}<div style="display:grid;grid-template-columns:390px 390px;width:780px">
<main class="art">${u3kontext}${talKort({ ...u3 })}</main>
<main class="art" style="border-left:1px dashed #C8CEEC">${u3kontext}${talKort({ ...u3, svar: { valt: 2 } })}</main></div>`, 780)

const v13kontext = `<h3>Uppgift 13</h3><p class="niva-rad">Lätt. Direkt motsägelse.</p>`
filer['05-verbal-mobil'] = sida('Sant, falskt eller går inte att avgöra', `${SAJT}<main class="art"><p style="font-size:15px;line-height:24px;border-left:3px solid #C8CEEC;padding-left:14px;color:#4A4A55">Kommunens nya bokningssystem för lokaler infördes den 1 mars. Sedan dess kan föreningar boka idrottshallar dygnet runt via webben, medan mötesrum fortfarande bokas via telefon. ...</p>${v13kontext}${verbalKort({ nr: 13, av: 20, niva: 1, pastaende: 'Mötesrum kan i dag bokas via webben.', ratt: 1, text: T_V13 })}</main>`)

const TOC = `<aside class="toc"><p>Innehåll</p><ol>
<li>Matrigma test i siffror</li><li>Fem uppgifter i Matrigmas format, gratis och på tid</li><li data-har>Tio Matrigma-exempel med facit, från lätt till svår</li><li>Adaptive Matrigma: så fungerar testet på 12 minuter</li><li>Assessio test: Matrigma och MAP i samma inbjudan</li><li>Uppgiften flest missar på våra matriser</li><li>Resultatet: C-skalan från 0 till 10</li><li>Vanliga frågor om Matrigma</li></ol></aside>`
const dator = (kort, fore = '') => sida('Övningskortet, dator', `<div class="dator">${SAJT_DATOR}<div class="dator-ram"><main class="art">${fore}${kort}</main>${TOC}</div></div>`, 1440)
const DATOR_FORE = `${INTRO_H3}`
filer['06-matris-dator'] = dator(matrisKort(x2, { nr: 2, av: 10, niva: 1, text: T_X2 }), DATOR_FORE)
filer['07-losning-dator'] = dator(matrisKort(x2, { nr: 2, av: 10, niva: 1, svar: { valt: 0 }, open: true, text: T_X2 }), DATOR_FORE)

filer['08-rytm-mobil'] = sida('Rytmen, tre uppgifter i följd', `${SAJT}<main class="art">
<p>Vårt råd är att lösa de tre första utan klocka och resten med ungefär en minut var. Det är ett övningsråd, inte Matrigmas tid. Hitta regeln innan du tittar på alternativen, och kontrollera svaret mot både raden och kolumnen. Fällan stämmer nästan alltid i den ena riktningen men inte i den andra.</p>
${INTRO_H3}
${matrisKort(E1, { nr: 1, av: 10, niva: 1, text: T_E1 })}
${matrisKort(x2, { nr: 2, av: 10, niva: 1, svar: { valt: 1 }, text: T_X2 })}
${matrisKort(x3, { nr: 3, av: 10, niva: 1, text: T_X3 })}
<p>Lade du märke till att de tre uppgifterna har samma skelett? Varje rad och kolumn innehåller en av varje. Mönstret kallas latinsk kvadrat och är en av de vanligaste byggstenarna i matristest. Ser du tre olika värden i första raden är det den första regeln att pröva.</p>
<h3>Uppgift 4 till 7: två regler samtidigt</h3>
<p>Nu verkar två regler i samma rutnät, till exempel antal och vridning. Fällan är nästan alltid ett alternativ som stämmer med den ena regeln men inte med den andra.</p>
</main>`)

const foreBild = `file:///${UT}/fore/matrigma-test-mobil.png`
filer['09-fore-efter'] = sida('Före och efter', `<div style="display:grid;grid-template-columns:390px 390px;gap:40px;padding:28px 32px 40px;width:884px;background:#fff"><style>body{background:#fff}</style>
<p style="margin:0;font:800 20px/26px var(--display)">Nu</p><p style="margin:0;font:800 20px/26px var(--display)">Övningskortet</p>
<div style="background:var(--golv);border-radius:18px;overflow:hidden;height:820px;border:1px solid #D5D9EC"><div style="width:390px;height:1100px;background:url('${foreBild}') 0 -260px / 390px auto no-repeat"></div></div>
<div style="background:var(--golv);border-radius:18px;overflow:hidden;height:820px;border:1px solid #D5D9EC"><main class="art" style="padding-top:2px">${matrisKort(x2, { nr: 2, av: 10, niva: 1, text: T_X2 })}</main></div>
<p style="margin:0;font-size:14px;line-height:20px;color:#4A4A55">Matrigma-test i dag, uppgiften med pilarna: grått rutnät på sidbakgrunden, sex lösa kort som inte går att välja och en tom rad med webbläsarens triangel. Cirka 1,4 skärmhöjder.</p>
<p style="margin:0;font-size:14px;line-height:20px;color:#4A4A55">Samma uppgift som övningskort: provets bräde och klossar, nummer och nivå överst, svaret på ett tryck och lösningen bakom en ritad knapp. Ryms på en skärm.</p>
</div>`, 950)

/* ----------------------------------------------------------------- rendera */
for (const [namn, html] of Object.entries(filer)) fs.writeFileSync(`${UT}/${namn}.html`, html)

const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--allow-file-access-from-files'] })
const vy = {
  '01-matris-fore-svar-mobil': { w: 390, h: 844, full: false },
  '02-matris-efter-svar-mobil': { w: 390, h: 844, full: false },
  '03-losning-mobil': { w: 390, h: 844, full: true, klipp: '.ov' },
  '04-textuppgift-mobil': { w: 780, h: 844, full: true },
  '05-verbal-mobil': { w: 390, h: 844, full: true },
  '06-matris-dator': { w: 1440, h: 900, full: false },
  '07-losning-dator': { w: 1440, h: 900, full: true },
  '08-rytm-mobil': { w: 390, h: 844, full: true },
  '09-fore-efter': { w: 884, h: 900, full: true },
}
const matt = {}
for (const [namn, v] of Object.entries(vy)) {
  const page = await browser.newPage()
  await page.setViewport({ width: v.w, height: v.h, deviceScaleFactor: v.w >= 1440 ? 1 : 2 })
  await page.goto(`file:///${UT}/${namn}.html`, { waitUntil: 'load' })
  await page.evaluate(() => document.fonts.ready)
  matt[namn] = await page.evaluate(() => [...document.querySelectorAll('.ov')].map((o) => {
    const r = o.getBoundingClientRect(); const d = o.querySelector('.dom')?.getBoundingClientRect(); const s = o.querySelector('summary')?.getBoundingClientRect()
    return { top: Math.round(r.top), h: Math.round(r.height), w: Math.round(r.width), dom: d && Math.round(d.height), domTop: d && Math.round(d.top - r.top), sumTop: s && Math.round(s.top - r.top) }
  }))
  await page.screenshot({ path: `${UT}/${namn}.png`, fullPage: v.full })
  await page.close()
}
console.log(JSON.stringify(matt, null, 1))
await browser.close()
