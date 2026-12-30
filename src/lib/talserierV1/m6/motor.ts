/* eslint-disable @typescript-eslint/no-explicit-any */
// src/lib/talserierV1/m6/motor.ts
// =============================================================================
// Talseriernas regler, bankversion 6: raden ur regeln, förklaringen i tre steg
// och de typiska felen. Bara serverkod (och skript): regeln är facit.
// Banken (bank6.json) har bara fråga, svar och regel. Texterna räknas fram
// här och är kontrollerade av scripts/talserier6/kontroll.cjs.
// =============================================================================

import { hela, luckor, m, type Facit6, type Form6 } from './rita';

type Op = [string, number];

const par = (x: any) => (x < 0 ? `(${m(x)})` : m(x));
const opT = ([o, v]: any) => (o === '+' ? (v < 0 ? '−' + -v : '+' + v) : o === '*' ? '×' + m(v) : '÷' + v);
const gor = (a: any, [o, v]: any) => (o === '+' ? a + v : o === '*' ? a * v : a / v);
const inv = ([o, v]: any) => (o === '+' ? ['+', -v] : o === '*' ? ['/', v] : ['*', v]);
const rakna = (a: any, op: any) => `${m(a)} ${op[0] === '+' ? (op[1] < 0 ? '−' : '+') : op[0] === '*' ? '×' : '÷'} ${op[0] === '+' ? Math.abs(op[1]) : m(op[1])} = ${m(gor(a, op))}`;
const lista = (a: any, o = 'och') => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ` ${o} ` + a[a.length - 1]);
const ord = ([o, v]: any) => (o === '+' ? (v < 0 ? `minus ${-v}` : `plus ${v}`) : o === '*' ? `gånger ${v}` : `delat med ${v}`);

/** Steget från tal i till tal i+1. Gäller alla sorter utom serier, summa, skillnad och potens. */
function op(r: any, i: any) {
  if (r.t === 'steg') return ['+', r.d];
  if (r.t === 'ganger') return r.op;
  if (r.t === 'vaxer') return ['+', r.d + i * r.s];
  if (r.t === 'turas') return r.ops[i % r.ops.length];
  if (r.t === 'trappa') return ['+', r.d + (i >> 1) * r.s];
  if (r.t === 'varannan') return i % 2 === r.f ? r.fast : ['+', r.d + (i >> 1) * r.s];
  if (r.t === 'stegsumma') { let [a, b] = r.d; for (let k = 0; k < i; k++) [a, b] = [b, a + b]; return ['+', a]; }
  if (r.t === 'vaxer3') return ['+', r.d + i * r.s + (r.u * i * (i - 1)) / 2];
  if (r.byt) return ['+', r.d * (-r.k) ** i];
  if (r.t === 'dubblas') return ['+', r.ned ? r.d / r.k ** i : r.d * r.k ** i];
  if (r.t === 'hall') return ['+', (i % 2 ? -1 : 1) * r.v * (r.d + i * r.s)];
  if (r.t === 'faktor') return [r.op, r.k + i * r.s];
}
/** Två serier: räknesättet in i tal i. I serien r.vx ändras steget med r.s varje gång. */
function serOp(r: any, i: any) { const o = [r.a, r.b][i % 2]; return r.s && i % 2 === r.vx ? ['+', o[1] + ((i >> 1) - 1) * r.s] : o; }
/** Hur serien u går, i ord. */
const serOrd = (r: any, u: any) => (r.s && u === r.vx ? `${lista([0, 1, 2].map((k) => ord(serOp(r, 2 + u + 2 * k))), 'sedan').replace(/ sedan /, ', ')} och så vidare` : `${ord([r.a, r.b][u])} varje gång`);
function rad(r: any, start: any, n: any) {
  const x: any[] = [];
  for (let i = 0; i < n; i++) {
    if (r.t === 'potens') x.push((r.n0 + i * r.v) ** r.p + r.c);
    else if (r.t === 'serier') x.push(i < 2 ? start[i] : gor(x[i - 2], serOp(r, i)));
    else if (r.t === 'skillnad') x.push(i < 2 ? start[i] : x[i - 2] - x[i - 1]);
    else if (r.t === 'summa') x.push(i < r.n ? start[i] : x.slice(i - r.n, i).reduce((a, b) => a + b, r.c));
    else x.push(i ? gor(x[i - 1], op(r, i - 1)) : start[0]);
  }
  return x;
}

/** Bågarna: från, till, text. u = rör en tom ruta och visas först när regeln är klar. */
function bagar(q: any, x: any) {
  const r = q.regel, n = x.length, tom = (i: any) => q.rad[i] === null, ut = [];
  if (r.t === 'potens') return x.map((_: any, i: any) => ({ f: [i], t: i, x: `${r.n0 + i * r.v}${r.p === 2 ? '²' : '³'}${r.c ? (r.c > 0 ? ' + ' : ' − ') + Math.abs(r.c) : ''}`, u: tom(i) }));
  if (r.t === 'serier') { for (let i = 2; i < n; i++) ut.push({ f: [i - 2], t: i, x: opT(serOp(r, i)), s: i % 2, u: tom(i) || tom(i - 2) }); return ut; }
  if (r.t === 'summa') { for (let i = r.n; i < n; i++) { const f = Array.from({ length: r.n }, (_, k) => i - r.n + k); ut.push({ f, t: i, x: f.map((k, j) => (j ? par(x[k]) : m(x[k]))).join(' + ') + (r.c ? (r.c > 0 ? ' + ' : ' − ') + Math.abs(r.c) : ''), u: tom(i) || f.some(tom) }); } return ut; }
  if (r.t === 'skillnad') { for (let i = 2; i < n; i++) ut.push({ f: [i - 2, i - 1], t: i, x: `${m(x[i - 2])} − ${par(x[i - 1])}`, u: tom(i) || tom(i - 1) || tom(i - 2) }); return ut; }
  for (let i = 1; i < n; i++) ut.push({ f: [i - 1], t: i, x: opT(op(r, i - 1)), u: tom(i) || tom(i - 1) });
  return ut;
}
/** Andra raden bågar: hur stegen själva ändras. */
function andra(q: any) {
  const r = q.regel, n = q.rad.length - 2;
  if (r.t === 'vaxer') return Array.from({ length: n }, () => opT(['+', r.s]));
  if (r.t === 'vaxer3') return Array.from({ length: n }, (_, i) => opT(['+', r.s + i * r.u]));
  if (r.byt) return null;
  if (r.t === 'dubblas') return Array.from({ length: n }, () => (r.ned ? '÷' : '×') + r.k);
  if (r.t === 'faktor') return Array.from({ length: n }, () => opT(['+', r.s]));
  return null;
}

function regeltext(r: any, n = 7) {
  switch (r.t) {
    case 'steg': return `Varje tal är ${Math.abs(r.d)} ${r.d > 0 ? 'större' : 'mindre'} än talet före.`;
    case 'ganger': return r.op[0] === '*' ? `Varje tal är talet före gånger ${r.op[1]}.` : `Varje tal är talet före delat med ${r.op[1]}.`;
    case 'vaxer': { const st = Array.from({ length: n - 1 }, (_, i) => r.d + i * r.s); if (st.every((v) => v > 0)) return `Ökningen blir ${Math.abs(r.s)} ${r.s > 0 ? 'större' : 'mindre'} för varje tal.`; if (st.every((v) => v < 0)) return `Minskningen blir ${Math.abs(r.s)} ${r.s < 0 ? 'större' : 'mindre'} för varje tal.`; return `Steget ändras med ${opT(['+', r.s])} varje gång.`; }
    case 'turas': return r.ops.length === 3 ? `Tre steg turas om: ${lista(r.ops.map(opT))}. Sedan börjar de om.` : r.ops.every((o: any) => o[0] === '+') ? `Två steg turas om: ${lista(r.ops.map(opT))}.` : `Två räknesätt turas om: ${lista(r.ops.map(ord))}.`;
    case 'trappa': return `Samma steg kommer två gånger i rad. Sedan blir ${r.d > 0 ? 'ökningen' : 'minskningen'} ${Math.abs(r.s)} ${r.s > 0 === r.d > 0 ? 'större' : 'mindre'}.`;
    case 'varannan': return `Vartannat steg är ${r.fast[0] === '+' ? opT(r.fast) : ord(r.fast)}. Stegen däremellan är ${[0, 1, 2].map((k) => opT(['+', r.d + k * r.s])).join(', ')} och så vidare.`;
    case 'skillnad': return 'Titta på de två talen före. Det första minus det andra blir nästa tal.';
    case 'stegsumma': return 'Varje steg är summan av de två stegen före.';
    case 'vaxer3': return `Steget ändras med ${[0, 1, 2].map((k) => opT(['+', r.s + k * r.u])).join(', sedan ')} och så vidare.`;
    case 'dubblas': if (r.byt) return 'Steget dubblas varje gång, och plus och minus turas om.'; return r.ned ? (r.k === 2 ? 'Steget halveras för varje tal.' : `Steget delas med ${r.k} för varje tal.`) : r.k === 2 ? 'Steget dubblas för varje tal.' : `Steget blir ${r.k} gånger så stort för varje tal.`;
    case 'serier': return `Två serier turas om i raden. I den första är det ${serOrd(r, 0)}, i den andra ${serOrd(r, 1).replace(/ varje gång$/, '')}.`;
    case 'summa': return `Varje tal är summan av de ${r.n === 2 ? 'två' : 'tre'} talen före${r.c ? `, ${r.c > 0 ? 'plus' : 'minus'} ${Math.abs(r.c)}` : ''}.`;
    case 'hall': return `Plus och minus turas om, och steget blir ${r.s} större varje gång.`;
    case 'faktor': return `Talet man ${r.op === '*' ? 'multiplicerar' : 'delar'} med blir ${Math.abs(r.s)} ${r.s > 0 ? 'större' : 'mindre'} för varje steg.`;
    case 'potens': return `Talen är ${r.p === 2 ? 'kvadrattal: ett tal gånger sig självt' : 'kubiktal: samma tal tre gånger, som 2 × 2 × 2'}${r.c ? `, ${r.c > 0 ? 'plus' : 'minus'} ${Math.abs(r.c)}` : ''}.`;
  }
}
/** Uträkningen av talet på plats g, och vad det bygger på. */
function utr(r: any, x: any, g: any) {
  if (r.t === 'potens') { const b = r.n0 + g * r.v; return `${Array(r.p).fill(b).join(' × ')}${r.c ? (r.c > 0 ? ' + ' : ' − ') + Math.abs(r.c) : ''} = ${m(x[g])}`; }
  if (r.t === 'serier') return rakna(x[g - 2], serOp(r, g));
  if (r.t === 'skillnad') return `${m(x[g - 2])} − ${par(x[g - 1])} = ${m(x[g])}`;
  if (r.t === 'summa') return `${x.slice(g - r.n, g).map((v: any, j: any) => (j ? par(v) : m(v))).join(' + ')}${r.c ? (r.c > 0 ? ' + ' : ' − ') + Math.abs(r.c) : ''} = ${m(x[g])}`;
  return rakna(x[g - 1], op(r, g - 1));
}

/** Tre steg, alltid samma ordning: titta, hitta regeln, räkna ut. */
function forklara(q: any) {
  const r = q.regel, x = hela(q), L = luckor(q), g = L[0], mitt = q.form === 'mitt', B = bagar(q, x), ut = [];
  const ks = B.filter((b: any) => !b.u).map((b: any) => b.x), fore = B.filter((b: any) => !b.u && b.t < g).map((b: any) => b.x), efter = B.filter((b: any) => !b.u && b.t > g).map((b: any) => b.x);
  if (r.t === 'serier') {
    const rd = (u: any) => q.rad.filter((_: any, i: any) => i % 2 === u).map((v: any) => (v === null ? '?' : m(v))).join(', ');
    ut.push(['Läs vartannat tal för sig', `Första serien: ${rd(0)}. Andra serien: ${rd(1)}.`]);
    ut.push(['Hitta regeln', `I första serien är det ${serOrd(r, 0)}. I andra serien är det ${serOrd(r, 1)}.`]);
  } else if (r.t === 'skillnad') {
    const e = B.filter((b: any) => !b.u).slice(0, 2);
    ut.push(['Ta ett tal minus talet efter', `${e.map((b: any) => `${b.x} = ${m(x[b.t])}`).join(' och ')}. Båda svaren står i raden.`]);
    ut.push(['Hitta regeln', regeltext(r, q.rad.length)]);
  } else if (r.t === 'summa') {
    const e = B.filter((b: any) => !b.u).slice(0, 2);
    ut.push(['Lägg ihop talen före', `${e.map((b: any) => `${b.x} = ${m(x[b.t])}`).join(' och ')}. Båda svaren står i raden.`]);
    ut.push(['Hitta regeln', regeltext(r, q.rad.length)]);
  } else if (r.t === 'potens') {
    ut.push(['Känn igen talen', `${B.filter((b: any) => !b.u).slice(0, 3).map((b: any) => `${m(x[b.t])} är ${b.x}`).join(', ')}.`]);
    ut.push(['Hitta regeln', regeltext(r, q.rad.length)]);
  } else {
    ut.push(['Se vad som händer mellan talen', mitt && fore.length && efter.length ? `Före den tomma rutan: ${lista(fore)}. Efter den: ${lista(efter)}.` : mitt ? `Mellan talen du ser: ${lista(ks)}.` : `Från tal till tal: ${lista(ks)}.`]);
    ut.push(['Hitta regeln', regeltext(r, q.rad.length)]);
  }
  let t;
  if (L.length === 2) t = `Ruta 1: ${utr(r, x, g)}. Ruta 2: ${utr(r, x, L[1])}.`;
  else {
    t = `${utr(r, x, g)}.`;
    const nasta = r.t === 'serier' ? g + 2 : r.t === 'potens' ? -1 : g + 1;
    if (mitt && nasta > 0 && nasta < x.length) t += ` Kontroll: ${utr(r, x, nasta)}, och ${m(x[nasta])} står i raden.`;
  }
  ut.push([L.length === 2 ? 'Räkna ut båda talen' : 'Räkna ut talet', t]);
  return { steg: ut, regel: regeltext(r, q.rad.length) };
}
const TIPS: Record<string, string> = {
  trappa: 'Skriv ner stegen mellan talen. Kommer samma steg två gånger i rad?', varannan: 'Skriv ner stegen mellan talen. Titta på vartannat steg för sig.',
  rakna3: 'Prova både plus och gånger. Titta sedan på vartannat steg för sig.', skillnad: 'Ta ett tal minus talet efter. Jämför med nästa tal i raden.',
  stegsumma: 'Skriv ner stegen mellan talen. Lägg ihop två steg som kommer efter varandra.', vaxer3: 'Skriv ner stegen mellan talen. Skriv sedan ner hur mycket stegen ändras.',
  serier: 'Talen hoppar fram och tillbaka. Prova att läsa vartannat tal för sig.', summa: 'Lägg ihop två tal som står bredvid varandra. Jämför med talet efter.',
  potens: 'Vilket tal gånger sig självt ligger nära varje tal i raden?', turas3: 'Skriv ner vad som händer mellan talen. Leta efter tre steg som kommer igen i samma ordning.',
  rakna2: 'Prova både plus och gånger. Det är inte samma räknesätt varje gång.', faktor: 'Dela varje tal med talet bredvid. Vad händer med svaren?',
  ganger: 'Dela varje tal med talet bredvid. Får du samma svar?', hall: 'Skriv ner stegen mellan talen, med plus och minus. Titta på hur stora de är.',
};
const tips = (q: any) => TIPS[q.sort] || 'Skriv ner skillnaden mellan talen. Vad händer med skillnaderna?';

// ------------------------------------------------------------ de typiska felen
const FEL = {
  samma: 'Samma steg en gång till', tur: 'Fel steg i turordningen', hall: 'Åt fel håll', langt: 'Ett tal för långt', slarv: 'Räknefel', mitten: 'Mitt emellan grannarna',
  serie: 'Fel serie', halv: 'Bara halva regeln', raknesatt: 'Fel räknesätt', mycket: 'Regeln för många gånger',
};
/** Alla typiska fel för platsen g: värde, sort, och vad man i så fall har gjort. x är hela raden. */
function felFor(r: any, x: any, g: any, form: any) {
  const ut = [], P = x[g - 1], F = x[g], add = (v: any, typ: any, text: any) => { if (Number.isInteger(v) && v !== F) ut.push({ v, typ, text: `${m(v)} får du om du ${text}` }); };
  const sist: any = g >= 2 ? P - x[g - 2] : null, gr = (a: any, o: any) => rakna(a, o).split(' = ')[0];
  if (r.t === 'serier') {
    const o = serOp(r, g), an = serOp(r, g + 1), Q = x[g - 2], vx = r.s && g % 2 === r.vx;
    if (vx && g >= 4) add(gor(Q, serOp(r, g - 2)), 'samma', `tar steget ${opT(serOp(r, g - 2))} en gång till. Steget i den här serien ändras: nu är det ${opT(o)}.`);
    add(gor(P, an), 'serie', `fortsätter från ${m(P)}, talet precis före. Det hör till den andra serien.`);
    add(gor(Q, an), 'serie', `räknar ${gr(Q, an)}. Så går den andra serien, inte den här.`);
    add(gor(P, o), 'serie', `räknar ${gr(P, o)}. Rätt regel, men ${m(P)} hör till den andra serien.`);
    if (g >= 4 && o[0] !== '+') add(Q + (Q - x[g - 4]), 'raknesatt', `räknar ${Q - x[g - 4] < 0 ? 'minus' : 'plus'} i stället för ${o[0] === '*' ? 'gånger' : 'delat'}: ${m(Q)} ${Q - x[g - 4] < 0 ? '−' : '+'} ${Math.abs(Q - x[g - 4])}.`);
    add(gor(gor(Q, o), serOp(r, g + 2)), 'langt', `räknar regeln två gånger från ${m(Q)}. Då hoppar du över ett tal i serien.`);
    if (o[0] === '+') add(Q - o[1], 'hall', `går åt fel håll från ${m(Q)}. I den serien är det ${vx ? 'nu ' : ''}${ord(o)}.`);
    add(P + sist, 'samma', `upprepar skillnaden mellan de två senaste talen. De hör till olika serier.`);
    slarv(Q, o);
  } else if (r.t === 'skillnad') {
    add(P + x[g - 2], 'raknesatt', `lägger ihop ${m(x[g - 2])} och ${m(P)}. Här ska det vara minus.`);
    add(P - x[g - 2], 'hall', `räknar åt fel håll: ${m(P)} − ${par(x[g - 2])}. Det första talet ska stå först.`);
    if (g >= 3) add(x[g - 3] - P, 'serie', `räknar ${m(x[g - 3])} − ${par(P)}. Det ska vara de två talen precis före.`);
    if (g >= 3) add(P + 2 * sist - (x[g - 2] - x[g - 3]), 'halv', `tittar på stegen och låter dem ändras lika mycket som sist. Här räknar du med själva talen i stället.`);
    if (P > 5 && F > P * 0.3 && F < P * 0.75) add(P / 2, 'raknesatt', `halverar ${m(P)}. Talen blir ungefär hälften så stora, men inte exakt.`);
    if (form !== 'mitt') add(P - F, 'langt', `räknar ut talet efter. Då hoppar du över ett tal i raden.`);
    slarv2();
  } else if (r.t === 'summa') {
    add(P + x[g - 3], 'serie', `lägger ihop ${m(x[g - 3])} och ${m(P)}. Det ska vara talen precis före.`);
    add(2 * P, 'samma', `dubblar ${m(P)}. Talen närmast före ska läggas ihop.`);
    add(P + sist, 'samma', `lägger till skillnaden mellan de två senaste talen en gång till.`);
    if (r.c) add(F - r.c, 'halv', `glömmer att det är ${r.c > 0 ? 'plus' : 'minus'} ${Math.abs(r.c)} efter summan.`);
    if (r.n === 3) add(P + x[g - 2], 'halv', `bara lägger ihop två tal. Här är det tre.`);
    else if (g >= 3) add(P + x[g - 2] + x[g - 3], 'mycket', `lägger ihop tre tal. Här är det två.`);
    if (form !== 'mitt') add(F + P + (r.n === 3 ? x[g - 2] : 0) + r.c, 'langt', `räknar ut talet efter. Då hoppar du över ett tal i raden.`);
    slarv2();
  } else if (r.t === 'potens') {
    const b = r.n0 + g * r.v;
    add(P + sist, 'samma', `tar steget ${m(sist)} en gång till. Steget ändras för varje tal.`);
    if (r.c) add(b ** r.p, 'halv', `glömmer ${r.c > 0 ? 'plus' : 'minus'} ${Math.abs(r.c)} efteråt.`);
    add((b + r.v) ** r.p + r.c, 'langt', `räknar med ${b + r.v} i stället för ${b}. Då hoppar du över ett tal i raden.`);
    if (r.p === 3) add(b * b + r.c, 'raknesatt', `räknar ${b} × ${b}. Här är det tre lika tal som multipliceras.`);
    slarv2(); for (const d of [2, -2, 5]) ut.push({ v: F + d, typ: 'slarv', text: `${m(F + d)} är nära, men räkna igen: ${utr(r, x, g)}.` });
  } else {
    const o = op(r, g - 1), forra = g >= 2 ? op(r, g - 2) : null, nasta = op(r, g);
    const samma = forra && forra.join() !== o.join();
    if (r.t === 'steg') {
      add(P + 2 * r.d, 'langt', `tar steget ${opT(o)} två gånger. Då hoppar du över ett tal i raden.`);
      add(P + r.d + Math.sign(r.d), 'slarv', `tar steget ${opT(['+', r.d + Math.sign(r.d)])}. Steget är ${opT(o)} hela vägen.`);
      add(P + r.d - Math.sign(r.d), 'slarv', `tar steget ${opT(['+', r.d - Math.sign(r.d)])}. Steget är ${opT(o)} hela vägen.`);
      for (const z of [2, -2]) add(P + r.d + z, 'slarv', `tar steget ${opT(['+', r.d + z])}. Steget är ${opT(o)} hela vägen.`);
    } else if (r.t === 'ganger') {
      add(P + sist, 'raknesatt', `tar steget ${opT(['+', sist])} en gång till. Här är det ${ord(o)}, inte plus eller minus.`);
      add(gor(gor(P, o), o), 'langt', `räknar ${ord(o)} två gånger. Då hoppar du över ett tal i raden.`);
      add(gor(P, [o[0], o[1] + 1]), 'slarv', `räknar ${ord([o[0], o[1] + 1])}. Regeln är ${ord(o)}.`);
      add(gor(P, [o[0], o[1] - 1]), 'slarv', `räknar ${ord([o[0], o[1] - 1])}. Regeln är ${ord(o)}.`);
      if (o[0] === '/') { add(P - o[1], 'raknesatt', `räknar minus ${o[1]}. Regeln är ${ord(o)}.`); add(P * 3 / 4, 'slarv', `tar bort en fjärdedel. Regeln är ${ord(o)}.`); add(P / 2 + P / 4 / 2, 'slarv', `tar för lite. Regeln är ${ord(o)}.`); }
    } else if (r.t === 'vaxer') {
      add(P + forra[1], 'samma', `tar steget ${opT(forra)} en gång till. Steget ändras: nu är det ${opT(o)}.`);
      add(P + o[1] + r.s, 'mycket', `ändrar steget två gånger, till ${opT(nasta)}. Nu är det ${opT(o)}.`);
      add(P + forra[1] - r.s, 'hall', `ändrar steget åt fel håll, till ${opT(['+', forra[1] - r.s])}. Nu är det ${opT(o)}.`);
      add(P - o[1], 'hall', `går åt fel håll. Steget är ${opT(o)}.`);
    } else if (r.t === 'turas') {
      const k = r.ops.length, n2 = r.ops[g % k];
      add(gor(P, n2), 'tur', `räknar ${gr(P, n2)}. Det steget kommer sedan. Nu är det ${opT(o)}.`);
      if (k === 3) add(gor(P, forra), 'tur', `räknar ${gr(P, forra)}. Det steget var nyss. Nu är det ${opT(o)}.`);
      const allt = r.ops.reduce((a: any, q: any) => gor(a, q), P);
      add(k === 2 ? gor(gor(P, o), n2) : allt, 'mycket', k === 2 ? `tar båda stegen på en gång. De kommer ett i taget.` : `tar alla tre stegen på en gång. De kommer ett i taget.`);
      if (o[0] === '+') add(P - o[1], 'hall', `går åt fel håll. Steget är ${opT(o)}.`);
      else add(P + (gor(x[g - 1 - k], o) - x[g - 1 - k]), 'raknesatt', `lägger till lika mycket som förra gången. Här är det ${ord(o)}.`);
      add(P + sist, 'samma', `upprepar skillnaden mellan de två senaste talen. Nu är det ${opT(o)}.`);
      if (o[0] === '*') add(P * (o[1] + 1), 'slarv', `räknar gånger ${o[1] + 1}. Regeln är gånger ${o[1]}.`);
    } else if (r.t === 'trappa') {
      const ny = (g - 1) % 2 === 0;
      if (ny) { add(gor(P, forra), 'samma', `tar steget ${opT(forra)} en gång till. Det har redan kommit två gånger. Nu är det ${opT(o)}.`); add(P + o[1] + r.s, 'mycket', `ändrar steget två gånger, till ${opT(['+', o[1] + r.s])}. Nu är det ${opT(o)}.`); }
      else { add(P + o[1] + r.s, 'mycket', `ändrar steget för tidigt, till ${opT(['+', o[1] + r.s])}. Steget ${opT(o)} ska komma en gång till.`); if (g >= 3) add(P + o[1] - r.s, 'tur', `tar steget ${opT(['+', o[1] - r.s])}. Det har redan kommit två gånger. Nu är det ${opT(o)}.`); }
      add(P - o[1], 'hall', `går åt fel håll. Steget är ${opT(o)}.`);
    } else if (r.t === 'varannan') {
      const fast = (g - 1) % 2 === r.f, f2 = g >= 3 ? op(r, g - 3) : null;
      if (!fast && f2) add(gor(P, f2), 'samma', `räknar ${gr(P, f2)}, som förra gången. Det steget ändras: nu är det ${opT(o)}.`);
      add(gor(P, nasta), 'tur', `räknar ${gr(P, nasta)}. Det steget kommer sedan. Nu är det ${opT(o)}.`);
      add(gor(P, forra), 'tur', `räknar ${gr(P, forra)}. Det steget var nyss. Nu är det ${opT(o)}.`);
      if (!fast) add(P + o[1] + r.s, 'mycket', `ändrar steget två gånger, till ${opT(['+', o[1] + r.s])}. Nu är det ${opT(o)}.`);
      if (o[0] === '+') add(P - o[1], 'hall', `går åt fel håll. Steget är ${opT(o)}.`);
      else { if (g >= 3) add(P + x[g - 2] - x[g - 3], 'raknesatt', `lägger till lika mycket som förra gången. Här är det ${ord(o)}.`); if (o[0] === '*') add(P * (o[1] + 1), 'slarv', `räknar gånger ${o[1] + 1}. Regeln är gånger ${o[1]}.`); }
      add(P + sist, 'samma', `upprepar skillnaden mellan de två senaste talen. Nu är det ${opT(o)}.`);
    } else if (r.t === 'stegsumma' || r.t === 'vaxer3') {
      const ss = r.t === 'stegsumma';
      add(gor(P, forra), 'samma', `tar steget ${opT(forra)} en gång till. Steget ändras: nu är det ${opT(o)}.`);
      if (g >= 3) { const l = ['+', 2 * forra[1] - op(r, g - 3)[1]]; add(gor(P, l), 'halv', `låter steget ändras lika mycket som sist, till ${opT(l)}. ${ss ? `De två stegen före blir tillsammans ${opT(o)}` : `Ändringen blir också större, så nu är det ${opT(o)}`}.`); }
      add(gor(P, nasta), 'mycket', `ändrar steget två gånger, till ${opT(nasta)}. Nu är det ${opT(o)}.`);
      if (ss) add(P + x[g - 2], 'halv', `lägger ihop de två talen före. Det är stegen som ska läggas ihop.`);
      add(P - o[1], 'hall', `går åt fel håll. Steget är ${opT(o)}.`);
    } else if (r.byt) {
      add(P - o[1], 'hall', `går åt fel håll. Plus och minus turas om, och nu är det ${opT(o)}.`);
      add(P - forra[1], 'samma', `byter håll men låter steget vara lika stort. Det ska också dubblas, till ${opT(o)}.`);
      add(P + forra[1], 'samma', `tar steget ${opT(forra)} en gång till. Nu är det ${opT(o)}.`);
      add(P + 2 * o[1], 'mycket', `dubblar steget två gånger, till ${opT(['+', 2 * o[1]])}. Nu är det ${opT(o)}.`);
    } else if (r.t === 'dubblas') {
      add(P + forra[1], 'samma', `tar steget ${opT(forra)} en gång till. Steget ändras: nu är det ${opT(o)}.`);
      if (g >= 3) { const ff = op(r, g - 3); add(P + 2 * forra[1] - ff[1], 'halv', `låter steget ändras lika mycket som sist, till ${opT(['+', 2 * forra[1] - ff[1]])}. Steget ${r.ned ? (r.k === 2 ? 'halveras' : `delas med ${r.k}`) : r.k === 2 ? 'dubblas' : `blir ${r.k} gånger så stort`}, så nu är det ${opT(o)}.`); }
      add(P + nasta[1], 'mycket', `ändrar steget två gånger, till ${opT(nasta)}. Nu är det ${opT(o)}.`);
      if (!r.ned) add(P * r.k, 'halv', `${r.k === 2 ? 'dubblar' : 'multiplicerar'} hela talet ${m(P)}. Det är steget som ${r.k === 2 ? 'dubblas' : `blir ${r.k} gånger så stort`}.`);
      add(P - o[1], 'hall', `går åt fel håll. Steget är ${opT(o)}.`);
    } else if (r.t === 'hall') {
      add(P - o[1], 'hall', `går åt fel håll. Steget byter håll varje gång, och nu är det ${opT(o)}.`);
      add(P - forra[1], 'samma', `byter håll men låter steget vara lika stort. Det ska också bli ${r.s} större.`);
      add(P + forra[1], 'samma', `tar steget ${opT(forra)} en gång till. Nu är det ${opT(o)}.`);
      add(P + (o[1] > 0 ? 1 : -1) * (Math.abs(o[1]) + r.s), 'mycket', `gör steget för stort. Nu är det ${opT(o)}.`);
    } else if (r.t === 'faktor') {
      add(gor(P, forra), 'samma', `räknar ${ord(forra)} en gång till. Nu är det ${ord(o)}.`);
      if (nasta[1] > 0) add(gor(P, nasta), 'mycket', `räknar ${ord(nasta)}. Nu är det ${ord(o)}.`);
      add(P + sist, 'raknesatt', `tar steget ${opT(['+', sist])} en gång till. Här är det ${ord(o)}.`);
      if (nasta[1] > 0) add(gor(gor(P, o), nasta), 'langt', `räknar ut talet efter. Då hoppar du över ett tal i raden.`);
    }
    if (form !== 'mitt' && !['steg', 'ganger', 'faktor'].includes(r.t)) add(gor(gor(P, o), nasta), 'langt', `räknar ut talet efter. Då hoppar du över ett tal i raden.`);
    slarv(P, o);
  }
  if (form === 'mitt' && r.t !== 'serier') add((P + x[g + 1]) / 2, 'mitten', `tar talet mitt emellan ${m(P)} och ${m(x[g + 1])}. Då blir stegen lika stora, och det är de inte här.`);
  if (form === 'mitt' && r.t === 'serier') { add((P + x[g + 1]) / 2, 'mitten', `tar talet mitt emellan grannarna. De hör till den andra serien.`); }
  // räknefel: tiotalet tappas bara där uträkningen faktiskt växlar, annars ett svar strax intill
  function nara(u: any) { const v = F + (F % 2 ? 2 : -2); ut.push({ v, typ: 'slarv', text: `${m(v)} är nära, men räkna igen: ${u}.` }); }
  function slarv(a: any, o: any) {
    const u = rakna(a, o), e = (y: any) => Math.abs(y) % 10;
    if (a >= 0 && F >= 0 && o[0] === '+' && o[1] > 0 && e(a) + e(o[1]) >= 10) add(F - 10, 'slarv', `tappar tiotalet när du räknar ihop. ${u}.`);
    else if (a >= 0 && F >= 0 && o[0] === '+' && o[1] < 0 && e(a) < e(o[1])) add(F + 10, 'slarv', `glömmer att du har lånat ett tiotal. ${u}.`);
    else if (a >= 0 && o[0] === '*' && e(a) * o[1] >= 10) add(F - 10, 'slarv', `tappar tiotalet när du multiplicerar. ${u}.`);
    else nara(u);
  }
  function slarv2() { const l = r.t === 'summa' ? x.slice(g - r.n, g) : []; if (r.t === 'skillnad' && F >= 0 && P >= 0 && x[g - 2] >= 0 && x[g - 2] % 10 < P % 10) add(F + 10, 'slarv', `glömmer att du har lånat ett tiotal. ${utr(r, x, g)}.`); else if (l.length && l.every((y: any) => y >= 0) && l.reduce((p: any, y: any) => p + (y % 10), 0) >= 10) add(F - 10, 'slarv', `tappar tiotalet när du räknar ihop. ${utr(r, x, g)}.`); else nara(utr(r, x, g)); }
  const sedda = new Set(); return ut.filter((e) => !sedda.has(e.v) && sedda.add(e.v));
}


/** En fråga ur bank6.json (bank.ts). */
export interface Bank6 {
  id: string;
  niva: 'grund' | 'avancerad' | 'expert';
  form: Form6;
  sort: string;
  rad: (number | null)[];
  val: number[];
  facit: number[];
  regel: any;
  start: number[];
  p_prior: number;
  /** Bankversionen frågan kom med: 6 för de nya, 1 till 4 för de gamla som fick vara kvar. */
  fran: number;
  /** Fel som inte följer av regeln men finns bland de fem talen. */
  extra?: { v: number; typ: string; text: string; plats: number }[];
}

export const ledtrad6 = (q: Bank6): string => tips(q);
export const regel6 = (q: Bank6): string => regeltext(q.regel, q.rad.length)!;

/** Allt som får lämna servern med domen. */
export function genomga6(q: Bank6): Facit6 {
  const x = hela(q), L = luckor(q), F = forklara(q);
  return {
    form: q.form, rad: q.rad, val: q.val, sort: q.sort, facit: q.facit, regel: q.regel,
    bagar: bagar(q, x) as Facit6['bagar'], andra: andra(q) ?? null, steg: F.steg as unknown as [string, string][],
    fel: L.map((g, k) => [...(q.extra ?? []).filter((e) => e.plats === k), ...felFor(q.regel, x, g, q.form)].map((e: any) => ({ v: e.v, text: e.text }))),
    utr: L.map((g) => utr(q.regel, x, g)),
  };
}
