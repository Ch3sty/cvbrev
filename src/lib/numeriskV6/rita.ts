/**
 * Ritar underlaget i version 6 (tabell, staplar, linje, cirkel) som HTML, och
 * planen för lösningens rörelser. Rena funktioner, samma kod på servern, i
 * testet och i artiklarna. Byggt ur skissen Numeriskt 2026-12-30.
 */
import type { Cell6, Facit6, Tok6, Underlag6 } from './typer'

export const NB = '\u00a0'
export const esc = (s: unknown): string => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
/* Långa ord bryts bara här. */
const MJUK: Record<string, string> = { Försäljningspris: 'Försäljnings\u00adpris', Försäljning: 'Försälj\u00adning', Fackavgift: 'Fack\u00adavgift', Ansökningar: 'Ansök\u00adningar', Nedladdningar: 'Nedladd\u00adningar', Prishöjning: 'Pris\u00adhöjning', Bilförmån: 'Bil\u00adförmån', Leveranstid: 'Leverans\u00adtid', Månadsavgift: 'Månads\u00adavgift', Månadslön: 'Månads\u00adlön', Startkostnad: 'Start\u00adkostnad', Inköpspris: 'Inköps\u00adpris', Biljettpris: 'Biljett\u00adpris', Hotellnätter: 'Hotell\u00adnätter', Tillverkade: 'Tillver\u00adkade', Uteblivna: 'Ute\u00adblivna', Lönekostnad: 'Löne\u00adkostnad', Avslutade: 'Avslu\u00adtade', Medlemmar: 'Med\u00adlemmar', Utdelning: 'Utdel\u00adning', Amortering: 'Amor\u00adtering', Kopieringspapper: 'Kopierings\u00adpapper', Whiteboardpenna: 'Whiteboard\u00adpenna', Skrivbordslampa: 'Skrivbords\u00adlampa', Högtryckstvätt: 'Högtrycks\u00adtvätt', Markvibrator: 'Mark\u00advibrator', Kakelskärare: 'Kakel\u00adskärare', Barnkliniken: 'Barn\u00adkliniken', Förpackningar: 'Förpack\u00adningar', Vårdcentralen: 'Vård\u00adcentralen', Restaurangen: 'Restau\u00adrangen', Medicinkliniken: 'Medicin\u00adkliniken', Skogsbolaget: 'Skogs\u00adbolaget', Anställda: 'Anställ\u00adda', Personbilar: 'Person\u00adbilar', Äldreomsorg: 'Äldre\u00adomsorg', Uppvärmning: 'Uppvärm\u00adning', Försäkringar: 'Försäk\u00adringar', Köpcentret: 'Köp\u00adcentret', Tågbiljett: 'Tåg\u00adbiljett', Utvecklare: 'Utveck\u00adlare', Norrköping: 'Norr\u00adköping', Linköping: 'Lin\u00adköping' }
export const mjukt = (s: string): string => s.replace(/[A-Za-zÅÄÖåäö]{9,}/g, (w) => MJUK[w] || w)
export const mjuk = (s: string): string => mjukt(esc(s))
const FARG = ['#93A0EC', '#F5F6FC', '#4FC3CB', '#D3B4F7', '#B7BEDF']
const num = (c: Cell6): number => (typeof c.v === 'number' ? c.v : 0)
export const ref = (c: number, r: number, u: Underlag6): string => 'abcde'[c] + (u.rader[r].summa || /^Totalt/.test(u.rader[r].namn) ? 'T' : r + 1)
export const tabellik = (u: Pick<Underlag6, 'slag'>): boolean => !['stapel', 'grupp', 'linje', 'cirkel'].includes(u.slag)
export const tal = (v: number, d?: number): string => { const s = Math.abs(v).toFixed(d ?? (Number.isInteger(v) ? 0 : 1)); const [h, b] = s.split('.'); return (v < 0 ? '−' : '') + h.replace(/\B(?=(\d{3})+$)/g, NB) + (b ? ',' + b : '') }
export const med = (t: string, e: string): string => (e ? t + NB + e : t)
/** Hårda mellanslag i tal och före enheter. */
export const snyggt = (t: string): string => t.replace(/(\d) (?=\d{3})/g, `$1${NB}`).replace(/(\d) (?=(kr|%|kg|tkr|mkr|m²|m³|st|km|MWh|GWh|kWh|kW|GB|cm|mm)(?![a-zåäö])|%)/g, `$1${NB}`)

type Vt = (c: number, r: number) => string
export interface Val {
  /** Rubriken och inledningen över bilden. */
  intro?: boolean
  /** Det som är skrivet eller inställt i den dolda rutan. */
  varde?: string | null
  tal?: number | null
}
export interface Rorelse { s: 'las' | 'flyg' | 'visa' | 'res' | 'rang' | 'fyll'; a: number; b: number; r?: string; i?: number; k?: number; n?: number; t?: Tok6 }
export interface Plan6 { rader: { namn: string | null; tok: Tok6[]; res: string | null; ung: boolean }[]; h: Rorelse[]; tot: number; M: number[] }

/** Meningarna under bilden, med talen fetade så att de går att hitta och lysa upp. */
const fakta = (u: Underlag6): string => (u.meningar.length ? `<p class="n6-fakta">${u.meningar.map((m) => esc(m).replace(/\{(\d)\}/g, (_, n) => `<b data-ref="f${n}">${u.fakta[Number(n) - 1].t}</b>`).replace(/<\/b> (%|kr|kg|km|m²|tkr|mkr|GB|cm|kWh|kW)(?![a-zåäö])/g, `</b>${NB}$1`)).join(' ')}</p>` : '')
export function ritaUnderlag(u: Underlag6, w: number, o: Val = {}): string {
  const dolj = u.dolj
  const vt: Vt = (c, r) => (ref(c, r, u) === dolj ? (o.varde || '?') : u.rader[r].v[c].t)
  const bild = tabellik(u) ? tabell(u, vt, dolj) : u.slag === 'cirkel' ? cirkel(u, w, vt, dolj) : u.slag === 'linje' ? linje(u, w, vt) : staplar(u, w, vt, dolj, o)
  return (o.intro === false ? '' : `<p class="n6-intro">${esc(u.intro)}</p>`) + bild + fakta(u)
}
  function tabell(u: Underlag6, vt: Vt, dolj?: string): string {
    return `<table class="n6-ut k${u.kol.length}"><thead><tr>${u.kol.map((k, i) => `<th scope="col">${mjuk(k.namn)}${k.enhet && i && !k.namn.toLowerCase().startsWith(k.enhet) ? `<small>${esc(k.enhet)}</small>` : ''}</th>`).join('')}</tr></thead><tbody>${u.rader.map((r, i) => `<tr${/^Totalt/.test(r.namn) ? ' class="n6-sum"' : ''}><th scope="row">${mjuk(r.namn)}</th>${r.v.map((c, j) => `<td><span class="n6-cell${ref(j, i, u) === dolj ? ' lucka' : ''}" data-ref="${ref(j, i, u)}">${vt(j, i)}</span></td>`).join('')}</tr>`).join('')}</tbody></table>`;
  }
  const MAN = /^(januari|februari|mars|april|maj|juni|juli|augusti|september|oktober|november|december)$/i, kort = (n: string, band: number, fs: number, u: Underlag6) => (MAN.test(n) && u.rader.some((r) => MAN.test(r.namn) && r.namn.length * fs * 0.6 > band - 4) ? n.slice(0, 3) : n);
  const rada = (s: string, max: number): string[] => { if (s.length <= max || !/ /.test(s)) return [s]; const o = s.split(' '); let a = o[0], b: string[] = []; o.slice(1).forEach((x) => { if (!b.length && (a + ' ' + x).length <= max) a += ' ' + x; else b.push(x); }); return [a, b.join(' ')].filter(Boolean); };
  export function axmax(u: Pick<Underlag6, 'rader'>): number { const m = Math.max(...u.rader.flatMap((r) => r.v.map((c) => num(c)))); const p = 10 ** Math.floor(Math.log10(m)); return [1.5, 1.8, 2, 2.2, 2.5, 3, 4, 5, 6, 8, 10, 12, 15].map((x) => x * p).find((x) => x >= m * 1.18)!; }
  /** Steg för plus och minus: det största jämna talet som svaret går att nå med och som ger minst 20 lägen. */
  export function stegStorlek(M: number, facit: number): number { const p = [1000, 500, 200, 100, 50, 20, 10, 5, 2, 1, 0.5, 0.1]; return p.find((s) => M / s >= 20 && Math.abs(facit / s - Math.round(facit / s)) < 1e-9)!; }
  const lugnY = (H: number, T: number, v: number, M: number) => T + (H - T) * (1 - v / M);
  function staplar(u: Underlag6, w: number, vt: Vt, dolj: string | undefined, o: Val): string {
    const n = u.rader.length, m = u.kol.length - 1, H = w < 560 ? 172 : 250, T = 30, M = u.max ?? Math.max(...u.rader.flatMap((r) => r.v.map((c) => num(c)))), e = u.kol[1].enhet, band = w / n, bw = Math.min(m > 1 ? 66 : 86, (band * (m > 1 ? 0.92 : 0.7)) / m), fs = w < 560 ? 13.5 : 16;
    let s = '';
    u.rader.forEach((r, i) => {
      const x0 = band * (i + 0.5) - (bw * m) / 2;
      r.v.forEach((c, j) => {
        const id = ref(j, i, u), ar = id === dolj, v = ar ? o.tal ?? 0 : num(c), y = lugnY(H, T, v, M), x = x0 + j * bw + (m > 1 ? 1.5 : 0), b = bw - (m > 1 ? 3 : 0), t = vt(j, i), lw = Math.max(t.length * fs * 0.6 + 8, 20);
        s += `<g data-ref="${id}" class="n6-st s${j}${ar ? ' lucka' : ''}" data-x="${x}" data-b="${b}"><rect class="n6-pil" x="${x}" y="${y}" width="${b}" height="${Math.max(0, H - y)}" rx="${Math.min(7, b / 4)}"/>${ar ? `<rect class="n6-tag" x="${x}" y="${T}" width="${b}" height="${H - T}"/>` : ''}<rect class="n6-et" x="${x + b / 2 - lw / 2}" y="${y - 24}" width="${lw}" height="21" rx="6"/><text class="n6-ev" x="${x + b / 2}" y="${y - 8.5}" font-size="${fs}">${t}</text></g>`;
      });
      const l = rada(kort(r.namn, band, w < 560 ? 13 : 15, u), Math.floor(band / 7.4)); l.forEach((z, k) => (s += `<text class="n6-kat" x="${band * (i + 0.5)}" y="${H + 19 + k * 16}" font-size="${w < 560 ? 13 : 15}">${esc(z)}</text>`));
    });
    const tva = u.rader.some((r) => rada(r.namn, Math.floor(band / 7.4)).length > 1), HH = H + (tva ? 42 : 26);
    const leg = m > 1 ? `<p class="n6-leg">${u.kol.slice(1).map((k, j) => `<span><i class="s${j}"></i>${esc(k.namn)}</span>`).join('')}<span class="n6-en">${enh(e, u)}</span></p>` : `<p class="n6-leg"><span class="n6-en">${esc(u.kol[1].namn)}${enh(e, u) ? ', ' + enh(e, u) : ''}</span></p>`;
    return `${leg}<svg class="n6-dia" viewBox="0 0 ${w} ${HH}" width="${w}" height="${HH}" data-h="${H}" data-t="${T}" data-m="${M}" role="img" aria-label="${esc(u.rader.map((r) => r.namn + ' ' + r.v.map((c, j) => (ref(j, u.rader.indexOf(r), u) === dolj ? 'okänt' : c.t)).join(' och ')).join(', '))}"><line class="n6-bas" x1="0" x2="${w}" y1="${H}" y2="${H}"/>${s}</svg>`;
  }
  const enh = (e: string, u: Underlag6): string => (({ '-': '', st: 'antal', '%': 'i procent', tkr: 'i tusen kronor (tkr)', mkr: 'i miljoner kronor (mkr)', kr: 'i kronor', tusen: 'i tusental' }) as Record<string, string>)[e] ?? (e === u.kol[1].namn.toLowerCase() ? '' : 'i ' + e);
  function linje(u: Underlag6, w: number, vt: Vt): string {
    const n = u.rader.length, H = w < 560 ? 166 : 230, T = 34, V = u.rader.map((r) => num(r.v[0])), M = axmax(u), lo = Math.min(...V) > M * 0.45 ? Math.min(...V) * 0.6 : 0, band = w / n, X = (i: number) => band * (i + 0.5), Y = (v: number) => T + (H - T) * (1 - (v - lo) / (Math.max(...V) - lo)) * 0.9 + 4, fs = w < 560 ? 14 : 17;
    const etikett = (i: number) => rada(kort(u.rader[i].namn, band, w < 560 ? 13 : 15, u), Math.floor(band / 7.4)), HH = H + (u.rader.some((_, i) => etikett(i).length > 1) ? 42 : 26);
    const p = V.map((v, i) => `${i ? 'L' : 'M'}${X(i)} ${Y(v)}`).join('');
    return `<p class="n6-leg"><span class="n6-en">${esc(u.kol[1].namn)}${enh(u.kol[1].enhet, u) ? ', ' + enh(u.kol[1].enhet, u) : ''}</span></p><svg class="n6-dia" viewBox="0 0 ${w} ${HH}" width="${w}" height="${HH}" role="img" aria-label="${esc(u.rader.map((r) => r.namn + ' ' + r.v[0].t).join(', '))}"><line class="n6-bas" x1="0" x2="${w}" y1="${H}" y2="${H}"/><path class="n6-lin" d="${p}"/>${V.map((v, i) => { const t = vt(0, i), lw = t.length * fs * 0.6 + 8; return `<g data-ref="${ref(0, i, u)}" class="n6-pk"><line class="n6-lod" x1="${X(i)}" x2="${X(i)}" y1="${Y(v) + 8}" y2="${H}"/><circle cx="${X(i)}" cy="${Y(v)}" r="6.5"/><rect class="n6-et" x="${X(i) - lw / 2}" y="${Y(v) - 34}" width="${lw}" height="22" rx="6"/><text class="n6-ev" x="${X(i)}" y="${Y(v) - 18}" font-size="${fs}">${t}</text></g>${etikett(i).map((z, k) => `<text class="n6-kat" x="${X(i)}" y="${H + 19 + k * 16}" font-size="${w < 560 ? 13 : 15}">${esc(z)}</text>`).join('')}`; }).join('')}</svg>`;
  }
  function cirkel(u: Underlag6, w: number, vt: Vt, dolj?: string): string {
    const R = 100, r0 = 52; const kanda = u.rader.reduce((x, r) => x + num(r.v[0]), 0); let a = -Math.PI / 2, s = '';
    u.rader.forEach((r, i) => { const ar = ref(0, i, u) === dolj, v = ar ? 100 - kanda : num(r.v[0]), b = a + (v / 100) * 2 * Math.PI, id = ref(0, i, u), P = (rad: number, vin: number) => `${(rad * Math.cos(vin)).toFixed(2)} ${(rad * Math.sin(vin)).toFixed(2)}`, st = v > 50 ? 1 : 0, mi = (a + b) / 2; s += `<g data-ref="${id}" class="n6-sk${ar ? ' lucka' : ''}" data-dubb><path d="M${P(R, a)}A${R} ${R} 0 ${st} 1 ${P(R, b)}L${P(r0, b)}A${r0} ${r0} 0 ${st} 0 ${P(r0, a)}Z" style="--c:${FARG[i % 5]}"/>${v >= 9 && !ar ? `<text x="${76 * Math.cos(mi)}" y="${76 * Math.sin(mi) + 5.5}">${r.v[0].t}${w < 560 ? '' : NB + '%'}</text>` : ar ? `<text x="${76 * Math.cos(mi)}" y="${76 * Math.sin(mi) + 6}">?</text>` : ''}</g>`; a = b; });
    return `<p class="n6-leg"><span class="n6-en">${esc(u.kol[1].namn)}, i procent</span></p><div class="n6-cirk"><svg viewBox="-104 -104 208 208" aria-hidden="true">${s}</svg><ul>${u.rader.map((r, i) => `<li><i style="background:${FARG[i % 5]}"${ref(0, i, u) === dolj ? ' class="lucka"' : ''}></i><span>${mjuk(r.namn)}</span><b class="n6-cell${ref(0, i, u) === dolj ? ' lucka' : ''}" data-ref="${ref(0, i, u)}">${vt(0, i)}${NB}%</b></li>`).join('')}</ul></div>`;
  }

/** Räknestegen som rader, och när varje del ska röra sig. En enhet är ungefär en halv sekund. */
  export function plan(q: Facit6): Plan6 {
    const rader: Plan6['rader'] = [], h: Rorelse[] = []; let T = 0; const M = [0];
    const lista = q.lista ?? []; const las = q.steg ? [...(q.steg[0].lis ?? []).map((l) => l.ref), ...(q.steg[0].fakta ?? [])] : [...new Set(lista.flatMap((l) => l.refs))];
    las.forEach((r) => { h.push({ s: 'las', r, a: T, b: T + 0.6 }); T += las.length > 6 ? 0.35 : 0.6; }); T += 0.4; M.push(T);
    const S: Plan6['rader'] = q.steg ? q.steg.slice(1).map((s) => ({ namn: null, tok: s.tok ?? [], res: s.res ?? null, ung: Boolean(s.ung) })) : lista.map((l) => ({ namn: l.namn, tok: l.tok || [{ t: l.vt, ref: l.refs[0] }], res: q.enk ? null : l.vt + (q.pc ? NB + '%' : ''), ung: l.ung }));
    S.forEach((s, i) => { const d = q.lista ? 0.55 : 1; s.tok.forEach((t, k) => { const fl = t.ref || t.steg; h.push({ s: fl ? 'flyg' : 'visa', i, k, t, a: T, b: T + (fl ? 1.3 * d : 0.3) }); T += fl ? 1.3 * d : 0.3; }); if (s.res) { h.push({ s: 'res', i, a: T, b: T + 0.7 }); T += q.lista ? 0.5 : 1.1; } rader.push(s); if (!q.lista) M.push(T); });
    if (q.lista) { M.push(T); q.ordning?.forEach((r, n) => { h.push({ s: 'rang', i: r, n: n + 1, a: T, b: T + 0.6 }); T += q.form === 'w' ? 0.3 : 0.6; }); M.push((T += 0.3)); }
    if (q.dolj) { h.push({ s: 'fyll', a: T, b: T + 1.3 }); T += 1.6; M[M.length - 1] = T; }
    return { rader, h, tot: T, M };
  }

/** Meningen i underlaget som bär ett tal. */
const faktaMening = (u: Underlag6, f: string): string => { const n = f[1]; const m = u.meningar.find((x) => x.includes(`{${n}}`)) ?? ''; return snyggt(m.replace(/\{(\d)\}/g, (_, i) => u.fakta[Number(i) - 1].t)) }
/** Stegen i ord: rubriken och raderna under. */
export function ord(q: Facit6, u: Underlag6): { rubrik: string; rader: string[] }[] {
  const tk = (l: Tok6[]) => l.map((t) => t.t.replace(/ /g, NB)).join(' ').replace(/\( /g, '(').replace(/ \)/g, ')').replace(/ ([×÷+−]) /g, `${NB}$1 `)
  if (q.lista) return [
    { rubrik: 'Läs av talen', rader: [q.enk ? 'Talen står redan i underlaget. Du behöver inte räkna.' : 'Ta raderna en i taget.'] },
    { rubrik: q.enk ? 'Jämför talen' : 'Räkna ut varje rad', rader: q.lista.map((l) => `${l.namn}: ${!q.enk && l.tok ? tk(l.tok) + (l.ung ? ' ≈ ' : ' = ') : ''}${l.vt}${q.pc ? NB + '%' : ''}`) },
    { rubrik: q.form === 'w' ? 'Välj' : 'Ordna', rader: [q.form === 'w' ? `${q.facittext} har det ${q.rikt === 'min' ? 'lägsta' : 'högsta'} talet.` : q.facittext + '.'] },
  ]
  return (q.steg ?? []).map((s, i) => (i === 0 ? { rubrik: s.titel, rader: [...(s.lis ?? []).map((l) => `${l.namn}: ${l.v}`), ...(s.fakta ?? []).map((f) => faktaMening(u, f))] } : { rubrik: s.titel, rader: [`${tk(s.tok ?? [])} ${s.ung ? '≈' : '='} ${s.res}`] }))
}
/** Förklaringen som löptext, för vyer utan bild. */
export const stegText = (q: Facit6, u: Underlag6): string => ord(q, u).map((s) => `${s.rubrik}: ${s.rader.join(', ')}`).join('. ').replace(/\.\./g, '.') + (q.genvag ? ` Snabbare i huvudet: ${q.genvag}` : '')
