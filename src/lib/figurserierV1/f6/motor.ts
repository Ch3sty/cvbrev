// @ts-nocheck
/* eslint-disable */
// src/lib/figurserierV1/f6/motor.ts
// Reglerna och texterna till figurserierna i bankversion 6. Skriven av
// scripts/figurserier6/dela.cjs ur motor.cjs, ändra där och inte här.
// Bara serverkod: här finns reglerna. Genomgången byggs i genomgang.ts.

import { mod, PERM, FORMNAMN, FORMBEST, FYLL, VRIDNAMN, PLUR, cyk, lin, kat, fyllkat } from './ritare'

/** Vad varje del heter och vilka värden den kan ha. */
const V = {
  brade: {
    namn: 'Spelbrädet', del: (k, v) => k[0] === 'p' ? cyk(v.N === 4 ? 12 : 8, { slag: 'flytt', subj: FORMBEST[v.former[+k[1]]], plats: 'längs kanten' }) : fyllkat({ subj: FORMBEST[v.mitt] + ' i mitten' }),
  },
  vrid: {
    namn: 'Vriden figur', del: (k, v) => k === 'g' ? cyk(8, { slag: 'vrid', subj: VRIDNAMN[v.form] }) : k === 'f' ? fyllkat({ subj: VRIDNAMN[v.form] }) : k === 'z' ? lin(1, 3, { slag: 'storlek', subj: VRIDNAMN[v.form] }) : kat(['rättvänd', 'spegelvänd'], { slag: 'kat', spegel: 1, subj: VRIDNAMN[v.form] }),
  },
  lager: {
    namn: 'Form i form', del: (k, v) => k === 'y' ? kat(v.yf, { slag: 'form', subj: 'den yttre formen' }) : k === 'i' ? kat(v.inf, { slag: 'form', subj: 'den inre formen' }) : k === 'fy' ? kat(['vit', 'randig'], { slag: 'kat', subj: 'den yttre formen' }) : kat(['svart', 'vit'], { slag: 'kat', subj: 'den inre formen' }),
  },
  antal: {
    namn: 'Antal', del: (k, v) => k === 'n' ? lin(1, 9, { slag: 'antal', subj: 'antalet ' + (v.delat ? 'former' : PLUR[v.form] || 'former') }) : k === 'b' ? lin(0, 9, { slag: 'antal', subj: 'antalet svarta former' }) : k === 'o' ? kat(v.former, { slag: 'form', subj: 'formen' }) : fyllkat({ subj: 'formerna', flera: 1 }),
  },
  domino: {
    namn: 'Bricka med prickar', del: (k, v) => k === 'a' ? lin(0, 6, { slag: 'antal', subj: v.vand ? 'antalet prickar i den övre eller vänstra halvan' : 'antalet prickar i den övre halvan' }) : k === 'b' ? lin(0, 6, { slag: 'antal', subj: v.vand ? 'antalet prickar i den nedre eller högra halvan' : 'antalet prickar i den nedre halvan' }) : kat(['stående', 'liggande'], { slag: 'kat', subj: 'brickan' }),
  },
  horn: {
    namn: 'Månghörning', del: (k, v) => k === 'h' ? lin(3, 8, { slag: 'antal', subj: 'antalet hörn' }) : k === 'p' ? lin(0, 6, { slag: 'antal', subj: 'antalet prickar i mitten' }) : k === 'o' ? cyk(v.fast, { slag: 'horn', subj: 'den stora pricken' }) : fyllkat({ subj: FORMBEST[v.mitt] + ' i mitten' }),
  },
  staplar: {
    namn: 'Staplar', del: (k, v) => k === 'x' ? cyk(v.antal, { slag: 'plats', subj: 'den svarta stapeln' }) : lin(1, 5, { slag: 'hojd', subj: ['den vänstra stapeln', 'den mellersta stapeln', 'den högra stapeln'][+k[1]] }),
  },
  ringar: {
    namn: 'Två ringar', del: (k, v) => k === 'y' ? cyk(8, { slag: 'vrid', subj: 'öppningen i den yttre ringen' }) : k === 'i' ? cyk(8, { slag: 'vrid', subj: 'öppningen i den inre ringen' }) : kat(['svart', 'vit'], { slag: 'kat', subj: 'pricken i mitten' }),
  },
  klocka: {
    namn: 'Klockan', del: (k) => k === 'v' ? cyk(8, { slag: 'vrid', subj: 'den långa visaren' }) : k === 'w' ? cyk(8, { slag: 'vrid', subj: 'den korta visaren' }) : kat(['svart', 'vit'], { slag: 'kat', subj: 'pricken i mitten' }),
  },
  fyra: {
    namn: 'Fyra hörn', del: (k, v) => k === 'r' ? cyk(4, { slag: 'rund', subj: 'de fyra formerna' }) : k === 'x' ? cyk(4, { slag: 'hornplats', subj: 'den svarta fyllningen' }) : kat(v.mitt, { slag: 'form', subj: 'formen i mitten' }),
  },
  orm: {
    namn: 'Ormen', del: (k, v) => k === 'p' ? cyk(12, { slag: 'flytt', subj: 'ormens huvud', plats: 'längs kanten' }) : k === 'l' ? lin(2, 8, { slag: 'langd', subj: 'ormen' }) : fyllkat({ subj: FORMBEST[v.mitt] + ' i mitten' }),
  },
  rander: {
    namn: 'Ränder', del: (k, v) => k === 'n' ? lin(1, 7, { slag: 'antal', subj: 'antalet ränder' }) : k === 'g' ? cyk(4, { slag: 'rand', subj: 'ränderna' }) : kat(v.ram, { slag: 'form', subj: 'ramen' }),
  },
  slack: {
    namn: 'Band som korsas', del: (k) => k === 'k' ? cyk(5, { slag: 'band', subj: 'det lodräta bandet', dir: ['åt höger', 'åt vänster'] }) : k === 'r' ? cyk(5, { slag: 'band', subj: 'det vågräta bandet', dir: ['nedåt', 'uppåt'] }) : kat(['en prick', 'ingen prick'], { slag: 'kat', har: 1, subj: 'rutan där banden korsas' }),
  },
  tarta: {
    namn: 'Delad cirkel', del: (k, v) => k === 'a' ? cyk(v.N, { slag: 'flytt', subj: 'det svarta fältet' }) : k === 'b' ? cyk(v.N, { slag: 'flytt', subj: 'det randiga fältet' }) : k === 'n' ? lin(1, v.N - 1, { slag: 'antal', subj: 'antalet svarta fält' }) : fyllkat({ subj: 'cirkeln i mitten' }),
  },
  reglage: {
    namn: 'Reglage', del: (k, v) => lin(1, v.N, { slag: 'skjut', dir: ['åt höger', 'åt vänster'], subj: ['den översta knappen', 'den mellersta knappen', 'den nedersta knappen'][+k[1]] }),
  },
  sol: {
    namn: 'Sol', del: (k, v) => k === 'n' ? lin(3, 8, { slag: 'antal', subj: 'antalet strålar' }) : k === 'l' ? kat(['kort', 'lång'], { slag: 'kat', flera: 1, subj: 'strålarna' }) : k === 'o' ? kat(v.former, { slag: 'form', subj: 'formen i mitten' }) : fyllkat({ subj: FORMBEST[v.former[0]] + ' i mitten' }),
  },
  trio: {
    namn: 'Former som byter plats', del: (k, v) => { const N = v.former.length; return k === 'x' ? cyk(N, { slag: 'plats', subj: 'den svarta fyllningen' }) : kat(PERM[N].map((p) => p.map((i) => FORMNAMN[v.former[i]]).join(', ')), { slag: 'byte', perm: PERM[N], subj: 'ordningen' }); },
  },
  torn: {
    namn: 'Torn', del: (k, v) => k === 'n' ? lin(1, 6, { slag: 'antal', subj: 'antalet skivor' }) : k === 'x' ? lin(1, 6, { slag: 'skjut', dir: ['uppåt', 'nedåt'], subj: 'den svarta skivan' }) : kat(v.former, { slag: 'form', subj: 'formen överst' }),
  },
  pilar: {
    namn: 'Två pilar', del: (k) => k === 'f' ? kat(['svart', 'vit'], { slag: 'kat', flera: 1, subj: 'pilarna' }) : cyk(4, { slag: 'vrid', grad: 90, subj: k === 'a' ? 'den övre pilen' : 'den nedre pilen' }),
  },
  hornet: {
    namn: 'Kvadrat med svart hörn', del: (k, v) => k === 'g' ? cyk(4, { slag: 'hornplats', subj: 'det svarta hörnet' }) : k === 'p' ? cyk(4, { slag: 'hornplats', subj: 'den vita ringen' }) : fyllkat({ subj: FORMBEST[v.mitt] + ' i mitten' }),
  },
  bagar: {
    namn: 'Bågar', del: (k) => k === 'n' ? lin(1, 5, { slag: 'antal', subj: 'antalet bågar' }) : k === 'g' ? cyk(8, { slag: 'vrid', subj: 'figuren' }) : kat(['svart', 'vit'], { slag: 'kat', subj: 'cirkeln vid bågarna' }),
  },
  sicksack: {
    namn: 'Sicksack', del: (k, v) => k === 'n' ? lin(2, 7, { slag: 'antal', subj: 'antalet streck i sicksacklinjen' }) : k === 'a' ? kat(v.af, { slag: 'form', subj: 'formen till vänster' }) : kat(v.bf, { slag: 'form', subj: 'formen till höger' }),
  },
  kvist: {
    namn: 'Kvist med blad', del: (k, v) => k === 'v' ? lin(0, 4, { slag: 'antal', subj: 'antalet blad till vänster' }) : k === 'h' ? lin(0, 4, { slag: 'antal', subj: 'antalet blad till höger' }) : kat(['svart', 'vit'], { slag: 'kat', subj: FORMBEST[v.topp] + ' överst' }),
  },
  rutor: {
    namn: 'Rutor som läggs ihop', del: () => ({ typ: 'mangd', slag: 'mangd', subj: 'de svarta rutorna' }),
  },
  streck: {
    namn: 'Streck som läggs ihop', del: () => ({ typ: 'mangd', slag: 'mangd', subj: 'strecken' }),
  },
};
// ---------------------------------------------------------------- regler
/** Delens värde i figur i (0 är den första). */
function varde(m, d, i) {
  const [t, a, b] = d.r, s = d.s; let x;
  if (t === 'folj') return b[mod(varde(m.kalla.m, m.kalla.d, i), 2)];
  if (t === 'byte') { let p = [...m.perm[s]]; for (let j = 0; j < i; j++) { const [u, w] = a[j % a.length]; [p[u], p[w]] = [p[w], p[u]]; } return m.perm.findIndex((z) => z.join() === p.join()); }
  if (t === 'fibo') { let p = s, q = d.s2; for (let j = 0; j < i; j++) [p, q] = [q, p + q]; return p; }
  if (t === 'tre') { x = s; for (let j = 0; j < i; j++) x += a[j % 3]; return m.typ === 'cyk' ? mod(x, m.n) : x; }
  if (t === 'fast') x = s; else if (t === 'steg') x = s + a * i; else if (t === 'vaxla') x = s + a * Math.ceil(i / 2) + b * Math.floor(i / 2); else if (t === 'vaxa') x = s + a * i + (b * i * (i - 1)) / 2;
  else if (t === 'tva') x = i % 2 ? d.s2 + b * ((i - 1) / 2) : s + a * (i / 2); else if (t === 'period') x = a[i % a.length];
  else if (t === 'studs') { const h = m.max - m.min, p = mod(a > 0 ? s - m.min + i : 2 * h - (s - m.min) + i, 2 * h); x = m.min + (p <= h ? p : 2 * h - p); }
  return m.typ === 'cyk' ? mod(x, m.n) : x;
}
// Dominobrickan heter övre/nedre eller vänstra/högra när den ligger likadant i alla figurer.
const meta = (q, d) => { const m = V[q.varld].del(d.k, q.val), l = q.varld === 'domino' && q.val.vand && q.delar && q.delar.find((x) => x.k === 'l'); if (l && l.r[0] === 'fast' && m.slag === 'antal') m.subj = m.subj.replace(/(övre|nedre) eller (vänstra|högra)/, l.s ? '$2' : '$1'); if (d.r && d.r[0] === 'folj') { const k = q.delar.find((x) => x.k === d.r[1]); m.kalla = { m: meta(q, k), d: k, varld: q.varld }; } return m; };
const lage = (q, i) => q.op ? [q.mang[i]] : q.delar.map((d) => varde(meta(q, d), d, i));
// ---------------------------------------------------------------- texter
const St = (t) => t[0].toUpperCase() + t.slice(1), TAL = ['noll', 'ett', 'två', 'tre', 'fyra', 'fem', 'sex', 'sju', 'åtta', 'nio', 'tio', 'elva', 'tolv', 'tretton', 'fjorton', 'femton', 'sexton'];
const lista = (a) => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' och ' + a[a.length - 1];
const kort = (m, k) => { if (m.typ === 'cyk') { const n = m.n; k = mod(k, n); if (k > n / 2) k -= n; } return k; };
const HALL = (m, k) => m.dir ? m.dir[k > 0 ? 0 : 1] : m.slag === 'plats' ? (k > 0 ? 'åt höger' : 'åt vänster') : k > 0 ? 'medurs' : 'moturs';
const stegtext = (m, k0) => {
  const k = kort(m, k0), a = Math.abs(k); if (!k) return ['antal', 'hojd', 'langd', 'storlek'].includes(m.slag) ? 'ändras inte' : 'står still';
  switch (m.slag) {
    case 'vrid': return a === m.n / 2 ? 'vrids ett halvt varv' : `vrids ${a * (m.grad || 45)} grader ${HALL(m, k)}`;
    case 'rand': return a === 2 ? 'vrids 90 grader' : `vrids ${a * 45} grader ${HALL(m, k)}`;
    case 'rund': return a === 2 ? 'byter till motsatt hörn' : `går ${a === 1 ? 'ett hörn' : a + ' hörn'} ${HALL(m, k)}`;
    case 'hornplats': case 'horn': return m.n === 4 && a === 2 ? 'byter till motsatt hörn' : `går ${TAL[a]} hörn ${HALL(m, k)}`;
    case 'plats': return `flyttar ${a === 1 ? 'en plats' : TAL[a] + ' platser'} ${HALL(m, k)}`;
    case 'band': case 'skjut': return `flyttar ${TAL[a]} steg ${HALL(m, k)}`;
    case 'antal': return `${k > 0 ? 'ökar' : 'minskar'} med ${TAL[a]}`;
    case 'hojd': return `blir ${TAL[a]} steg ${k > 0 ? 'högre' : 'lägre'}`;
    case 'langd': return `blir ${TAL[a]} ruta${a > 1 ? '' : ''} ${k > 0 ? 'längre' : 'kortare'}`.replace('ett ruta', 'en ruta').replace(/(två|tre) ruta/, '$1 rutor');
    case 'storlek': return `blir ${k > 0 ? 'större' : 'mindre'}`;
    default: return m.n === 8 && a === 4 && m.slag === 'flytt' ? 'går fyra steg, till motsatt sida' : `går ${TAL[a] || a} steg ${HALL(m, k)}`;
  }
};
/** Regelns eget steg från figur i till nästa figur i samma serie, med tecken. Växande steg kortas aldrig, inte ens förbi ett helt varv. */
function steget(m, d, i) {
  const [t, a, b] = d.r, n = m.n, nara = (k) => m.typ === 'cyk' && Math.abs(k) > n / 2 ? kort(m, k) : k;
  if (t === 'fast' || m.typ === 'kat') return 0; if (t === 'steg') return nara(a); if (t === 'vaxla' || t === 'tva') return nara(i % 2 ? b : a); if (t === 'tre') return nara(a[i % 3]); if (t === 'vaxa') return a + b * i;
  return nara(varde(m, d, i + 1) - varde(m, d, i));
}
/** Rörelsen för del j: varje förflyttning med steg, text och bubbla. Allt kommer ur regeln, så text, bubbla och bild går åt samma håll. */
function rorelse(q, j) {
  const d = q.delar[j], m = meta(q, d), slut = (q.rad ? 9 : q.n) - 1, tva = d.r[0] === 'tva', ut = [];
  const par = tva ? [0, 2, 4, 1, 3, 5].map((i) => [i, i + 2]) : Array.from({ length: slut }, (_, i) => [i, i + 1]);
  for (const [i, k] of par) {
    const a = varde(m, d, i), b = varde(m, d, k), dx = steget(m, d, i); let text, bubbla;
    if (m.typ === 'kat') { text = m.perm && d.r[0] === 'byte' ? bytestext(m, d.r[1][i % d.r[1].length]) + ' byter plats' : a === b ? 'ingen ändring' : m.spegel ? 'byter till spegelbilden' : (m.har ? 'får ' : 'blir ') + vdtext(m, b); bubbla = a === b ? '=' : 'byter'; }
    else {
      const L = Math.abs(dx), H = m.typ === 'cyk' ? HALL(m, dx) : ''; text = stegtext(m, dx);
      if (d.r[0] === 'vaxa' && m.typ === 'cyk') { const vr = m.slag === 'vrid', rest = L - m.n; text = (vr ? `vrids ${L * 45} grader ${H}` : `går ${TAL[L]} steg ${H}`) + (rest === 0 ? ', ett helt varv' : rest > 0 ? `, ett helt varv och ${vr ? rest * 45 + ' grader' : TAL[rest] + ' steg'} till` : ''); }
      if ((m.slag === 'band' || m.slag === 'plats') && (a + dx < 0 || a + dx >= m.n)) text += ', förbi kanten och in från andra sidan';
      bubbla = !dx ? '=' : (dx > 0 ? '+' : '−') + (m.slag === 'vrid' || m.slag === 'rand' ? L * (m.grad || 45) + '°' : L);
    }
    ut.push({ fran: i, till: k, dx, text, bubbla: tva ? '' : bubbla });
  }
  return ut;
}
/** Vad plus och minus betyder i bubblorna. */
const tecken = (m) => m.typ === 'cyk' || m.dir ? `Plus betyder ${HALL(m, 1)}, minus betyder ${HALL(m, -1)}.` : '';
/** Kort etikett under pilen mellan två figurer. */
const etikett = (m, a, b) => { if (m.typ === 'kat') return a === b ? '=' : 'byter'; const k = kort(m, b - a); if (!k) return '='; if (m.slag === 'vrid' || m.slag === 'rand') return Math.abs(k) * 45 + '°'; return (k > 0 ? '+' : '−') + Math.abs(k); };
const NEUT = (m) => /paraplyet|glaset|plustecknet|fältet|hörnet|bandet/.test(m.subj), BOJ = (m, w) => m.flera ? ({ svart: 'svarta', vit: 'vita', randig: 'randiga', kort: 'korta', lång: 'långa' }[w] || w) : NEUT(m) ? ({ vit: 'vitt', randig: 'randigt', liten: 'litet', mellanstor: 'mellanstort', stor: 'stort', rättvänd: 'rättvänt', spegelvänd: 'spegelvänt' }[w] || w) : w;
const KATV = (m, v) => m.slag === 'form' ? (m.v[v] === 'plus' ? 'ett ' : 'en ') + FORMNAMN[m.v[v]] : BOJ(m, m.v[v]);
const PRON = (m) => m.slag === 'antal' || NEUT(m) ? 'det' : plur(m) || m.flera ? 'de' : 'den';
const plur = (m) => /formerna|ränderna|strecken|pilarna|strålarna/.test(m.subj);
const vara = (m) => plur(m) ? 'är' : 'är';
const vdtext = (m, v) => {
  if (m.typ === 'kat') return KATV(m, v);
  if (m.slag === 'antal') return String(v); if (m.slag === 'hojd') return `${TAL[v]} steg hög`; if (m.slag === 'langd') return `${TAL[v]} rutor lång`; if (m.slag === 'storlek') return BOJ(m, ['', 'liten', 'mellanstor', 'stor'][v]); return null;
};
const kap = (m) => m.slag === 'antal' ? St(m.subj) : St(m.subj);
const OMSLAG = (m) => m.slag === 'band' ? ' När bandet når kanten fortsätter det från den motsatta kanten.' : m.slag === 'plats' ? ' Efter den sista platsen börjar det om från andra sidan.' : '';
/** Steg över ett halvt varv ser ut som ett kortare steg åt andra hållet. Säg det en gång, vid det första sådana steget. */
function OVER(m, d, n) { const h = Math.floor(m.n / 2) + 1, [, a, b] = d.r; if (Math.abs(a + b * (n - 2)) < h) return ''; const r = m.n - h, A = HALL(m, a), B = HALL(m, -a); return m.slag === 'vrid' ? ` ${h * 45} grader ${A} ser likadant ut som ${r * 45} grader ${B}.` : ` ${St(TAL[h])} steg ${A} slutar på samma plats som ${TAL[r]} steg ${B}.`; }
/** Vilka två platser som byter form. */
const bytestext = (m, p) => { const N = m.perm[0].length, k = p.join(''); return (N === 3 ? { '01': 'de två vänstra formerna', 12: 'de två högra formerna', '02': 'de två yttersta formerna' } : { '01': 'de två vänstra formerna', 23: 'de två högra formerna', 12: 'de två mittersta formerna', '03': 'de två yttersta formerna', '02': 'den första och den tredje formen', 13: 'den andra och den fjärde formen' })[k]; };
/** Två lägen som en annan del kan ha, och som styr. */
const LAGEN = (k) => k.m.slag === 'antal' ? ['är jämnt', 'är udda'] : k.m.slag === 'flytt' ? ['står i ett hörn', 'står mellan två hörn'] : /öppningen/.test(k.m.subj) ? ['ligger rakt upp, rakt ned eller rakt åt sidan', 'ligger snett'] : ['pekar rakt upp, rakt ned eller rakt åt sidan', 'pekar snett'];
const foljd = (m, l) => { const T = l.map((x) => stegtext(m, x)), f = T[0].split(' ')[0]; return T.map((s, i) => { if (!i) return s; const [v, ...r] = s.split(' '); return 'sedan ' + (v === T[i - 1].split(' ')[0] ? r.join(' ') : `${v} ${PRON(m)} ${r.join(' ')}`); }).join(', '); };
function regeltext(m, d, n = 6) {
  const n0 = n, [t, a, b] = d.r, X = kap(m), AR = m.har ? 'har' : 'är';
  if (m.spegel) { if (t === 'fast') return `${X} är aldrig spegelvänd.`.replace('spegelvänd', BOJ(m, 'spegelvänd')); if (a.length === 2) return `${X} byter till sin spegelbild varje gång.`; const ud = a.filter((x) => x === 0).length === 1 ? a.indexOf(0) : a.indexOf(1); return `${X} är ${BOJ(m, 'spegelvänd')} i figur ${lista([0, 1, 2].map((x) => ud + 1 + 3 * x).filter((x) => x <= n))}, jämfört med hur ${PRON(m)} ser ut i de andra figurerna.`; }
  if (t === 'byte') { const w = a.map((p) => bytestext(m, p)); return a.length === 1 ? `${St(w[0])} byter plats varje gång.` : `${St(w[0])} byter plats, sedan ${w.slice(1).join(', sedan ')}, och ${a.length === 2 ? 'så växlar det' : 'så börjar det om'}.`; }
  if (t === 'folj') { const L = LAGEN(m.kalla), k = m.kalla.m; return `${X} ${AR} ${KATV(m, b[0])} när ${k.subj} ${L[0]}, och ${KATV(m, b[1])} när ${k.subj} ${L[1]}.`; }
  if (t === 'fibo') return `${X} är summan av antalen i de två figurerna före.`;
  if (t === 'tre') return `${X} ${foljd(m, a)}, och så börjar det om.${OMSLAG(m)}`;
  if (t === 'studs' && m.slag === 'skjut') return `${X} flyttar ett steg i taget och vänder när ${PRON(m)} når kanten.`;
  if (t === 'fast') return m.typ === 'kat' ? `${X} ${AR} ${KATV(m, d.s)} i alla figurer.` : m.slag === 'antal' ? `${X} är alltid ${d.s}.` : m.slag === 'langd' ? `${X} är alltid ${TAL[d.s]} rutor lång.` : m.slag === 'hojd' ? `${X} är alltid ${TAL[d.s]} steg hög.` : m.slag === 'storlek' ? 'Storleken är densamma i alla figurer.' : `${X} står still.`;
  if (t === 'period') { const w = a.map((v) => vdtext(m, v)); return a.length === 2 ? `${X} ${AR} växelvis ${w[0]} och ${w[1]}.` : `${X} ${AR} i tur och ordning ${lista(w)}, och sedan börjar det om.`; }
  if (t === 'steg') return `${X} ${stegtext(m, a)} varje gång.${OMSLAG(m)}`;
  if (t === 'vaxla') { const A = stegtext(m, a), B = stegtext(m, b).split(' '); return `${X} ${A}, sedan ${A.split(' ')[0] === B[0] ? B.slice(1).join(' ') : `${B[0]} ${PRON(m)} ${B.slice(1).join(' ')}`}, och så växlar det.${OMSLAG(m)}`; }
  if (t === 'vaxa') { const antalFig = n0, n = [a, a + b, a + 2 * b].map(Math.abs), dir = a > 0 ? 1 : -1; if (m.slag === 'vrid') return `${X} vrids ${HALL(m, dir)}, och vridningen växer med 45 grader varje gång: ${n.map((x) => x * 45).join(', ')} och så vidare.${OVER(m, d, antalFig)}`; if (m.slag === 'antal') return `${X} ${dir > 0 ? 'ökar' : 'minskar'}, och ändringen växer med ett varje gång: ${n.join(', ')} och så vidare.`; if (m.slag === 'hojd') return `${X} blir ${dir > 0 ? 'högre' : 'lägre'}, och ändringen växer: ${n.join(', ')} och så vidare.`; return `${X} går ${HALL(m, dir)}, och steget växer med ett varje gång: ${n.join(', ')} och så vidare.${OVER(m, d, antalFig)}`; }
  if (t === 'tva') return `Varannan figur hör ihop. I figur 1, 3, 5 och 7 ${bisats(m, a)} varje gång. I figur 2, 4, 6 och 8 ${bisats(m, b)} varje gång.`;
  if (t === 'studs') return m.slag === 'antal' ? `${X} ändras med ett i taget och vänder vid ${m.min} och ${m.max}.` : m.slag === 'storlek' ? `${X} ändrar storlek ett steg i taget och vänder när ${PRON(m)} är som minst eller störst.` : `${X} ändras ett steg i taget och vänder när den är som högst eller lägst.`;
  return '';
}
const bisats = (m, k) => { const [v, ...r] = stegtext(m, k).split(' '); return `${v} ${m.subj}${r.length ? ' ' + r.join(' ') : ''}`; };
const OPT = { U: ['läggs ihop', (a, b) => a | b], X: ['läggs ihop, men streck som finns i båda försvinner', (a, b) => a ^ b], I: ['jämförs, och bara streck som finns i båda blir kvar', (a, b) => a & b], M: ['jämförs. Strecken i figur 2 tas bort från figur 1, och resten blir kvar', (a, b) => a & ~b], N: ['jämförs. Strecken i figur 1 tas bort från figur 2, och resten blir kvar', (a, b) => b & ~a] };
/** Samma mening om svarta rutor i stället för streck. */
const RUT = (q, s) => q.varld !== 'rutor' ? s : s.replace(/Strecken/g, 'De svarta rutorna').replace(/strecken/g, 'svarta rutorna').replace(/Streck/g, 'Svarta rutor').replace(/(ett|Ett) streck/g, '$1#').replace(/streck/g, 'svarta rutor').replace(/Ett#/g, 'En svart ruta').replace(/ett#/g, 'en svart ruta');
/** Vad som är fel med värdet v på del j i figur i. Tom om det är rätt. */
function feltext(q, j, v, i) {
  if (q.op) { return ''; }
  const d = q.delar[j], m = meta(q, d), r = varde(m, d, i), X = kap(m); if (v === r) return '';
  const n = i + 1, fore = i > 0 ? varde(m, d, i - 1) : null;
  if (m.spegel) return `${X} är en spegelbild av hur ${PRON(m)} ska se ut.`;
  if (m.typ === 'kat' && m.har) return r ? `${X} ska inte ha någon prick.` : `${X} ska ha en prick.`;
  if (m.typ === 'kat') return `${X} ska ${m.har ? 'ha' : 'vara'} ${KATV(m, r)}, inte ${KATV(m, v)}.`;
  if (d.r[0] === 'fast') return m.slag === 'antal' ? `${X} ska vara ${r}, som i alla andra figurer.` : ['langd', 'hojd', 'storlek'].includes(m.slag) ? `${X} ska vara ${vdtext(m, r)}, som i alla andra figurer.` : `${X} ska stå still.`;
  const F = felslag(q, j, v, i);
  if (m.slag === 'antal') return `${X} ska vara ${r}, inte ${v}.${F === 'stannat' ? ` I figur ${n - 1} var det ${v}.` : F === 'steget' ? ` Ändringen är samma som förra gången, men ${d.r[0] === 'vaxa' ? 'varje ändring ska vara större än den förra' : 'här ska ändringen vara en annan'}.` : ''}`;
  if (m.slag === 'hojd' || m.slag === 'langd' || m.slag === 'storlek') return `${X} ska vara ${vdtext(m, r)}, inte ${vdtext(m, v)}.`;
  const sak = { stannat: `står kvar som i figur ${n - 1}`, langt: 'har gått en gång för mycket', hall: 'har gått åt fel håll', steget: m.slag === 'vrid' || m.slag === 'rand' ? `vrids precis som förra gången, men ${d.r[0] === 'vaxa' ? 'varje vridning ska vara större än den förra' : 'här ska vridningen vara en annan'}` : `tar samma steg som förra gången, men ${d.r[0] === 'vaxa' ? 'varje steg ska vara längre än det förra' : 'här ska steget vara ett annat'}`, andra: `följer regeln för figur ${i % 2 ? '1, 3, 5 och 7' : '2, 4, 6 och 8'}`, nara: 'hamnar ett steg fel', annat: 'hamnar på fel plats' }[F];
  if (['rund', 'hornplats', 'horn'].includes(m.slag) && F === 'nara') return `${X} hamnar ett hörn fel.`.replace('De fyra formerna hamnar', 'De fyra formerna har hamnat'); return `${X} ${m.slag === 'vrid' || m.slag === 'rand' ? sak.replace('har gått en gång', 'har vridits en gång').replace('har gått åt', 'har vridits åt').replace('hamnar på fel plats', 'pekar åt fel håll').replace('hamnar ett steg fel', `är ${NEUT(m) ? 'vridet' : 'vriden'} ${m.grad || 45} grader fel`) : sak}.`.replace('Ränderna är vriden', 'Ränderna är vridna');
}
function felslag(q, j, v, i) {
  const d = q.delar[j], m = meta(q, d), r = varde(m, d, i); if (v === r) return ''; if (m.typ === 'kat') return d.r[0] === 'fast' ? 'andrat' : 'vaxling'; if (d.r[0] === 'fast') return 'andrat';
  if (q.format === 'bryter' && i === 0) return Math.abs(kort(m, v - r)) === 1 ? 'nara' : 'annat'; const w = (x) => m.typ === 'cyk' ? mod(x, m.n) : x, a = i > 0 ? varde(m, d, i - 1) : null, b = varde(m, d, i + 1);
  if (a !== null && v === a) return 'stannat';
  if (i > 1 && (d.r[0] === 'vaxla' || d.r[0] === 'vaxa' || d.r[0] === 'tre') && v === w(a + (a - varde(m, d, i - 2)))) return 'steget';
  if (d.r[0] === 'tva' && i > 0 && v === w(a + (i % 2 ? d.r[1] : d.r[2]))) return 'andra';
  if (a !== null && v === w(2 * a - r)) return 'hall'; if (v === b) return 'langt'; if (Math.abs(kort(m, v - r)) === 1) return 'nara'; return 'annat';
}
// ---------------------------------------------------------------- förklaringen
const REL = {}; // fylls av relationerna nedan
function forklara(q) {
  if (q.format === 'klass') return { steg: [{ rubrik: 'Regeln', text: REL[q.rel].text(q) }, { rubrik: 'Undantaget', text: REL[q.rel].fel(q) }] };
  if (q.op) return { steg: [{ rubrik: 'Figur 1 till 3', text: RUT(q, `Strecken i figur 1 och 2 ${OPT[q.op][0]}. Resultatet är figur 3.`) }, { rubrik: 'Figur 4 till 6', text: `Samma regel för figur 4 och 5 ger figur 6.` }] };
  const st = q.delar.map((d, j) => ({ j, rubrik: '', text: regeltext(meta(q, d), d, q.n || 9), fast: d.r[0] === 'fast' })).filter((s) => !s.fast).concat(q.delar.map((d, j) => ({ j, text: regeltext(meta(q, d), d, q.n || 9), fast: d.r[0] === 'fast' })).filter((s) => s.fast));
  const om = OMSLAG({ slag: 'band' }); st.reduce((sett, s) => { if (s.text.includes(om)) { if (sett) s.text = s.text.replace(om, ''); return true; } return sett; }, false);
  st.forEach((s, i) => (s.rubrik = s.fast ? 'Det som inte ändras' : `Regel ${i + 1}`));
  if (q.format === 'bryter') { const s = lage(q, q.svar), j = q.fel[0]; const m = meta(q, q.delar[j]); st.push({ rubrik: 'Bryter mönstret', j, slut: true, text: `Figur ${q.svar + 1} följer inte ${st.filter((x) => !x.fast).length > 1 ? 'reglerna' : 'regeln'}. ${feltext(q, j, q.fel[1], q.svar).replace(/ I figur \d var det \d+\./, '')}` }); }
  return { steg: st };
}
/** Varför alternativet är fel, en mening per del. */
const varfor = (q, a) => {
  if (q.op) { const [x, y] = [q.mang[3], q.mang[4]]; const n = Object.entries(OPT).find(([k, o]) => k !== q.op && o[1](x, y) === a); if (n) return RUT(q, { U: 'Här är alla streck kvar, även de som ska bort.', X: 'Här har de gemensamma strecken försvunnit.', I: 'Här är bara de gemensamma strecken kvar.', M: 'Här är strecken i figur 5 borttagna från figur 4, men regeln är en annan.', N: 'Här är strecken i figur 4 borttagna från figur 5, men strecken i figur 5 ska tas bort från figur 4.' }[n[0]]).replace('de gemensamma svarta rutorna', 'de gemensamma rutorna'); const r = q.mang[5], sak = a & ~r, mi = r & ~a, c = (z) => z.toString(2).replace(/0/g, '').length; const G2 = x & y, U2 = x | y, ut = []; if ('MN'.includes(q.op)) { const [H, T, fr, bo] = q.op === 'M' ? [x, y, 4, 5] : [y, x, 5, 4]; if (sak & T) ut.push(`${St(antalet(c(sak & T)))} streck som finns i figur ${bo} är med, men allt som finns i figur ${bo} ska bort.`); if (sak & ~U2) ut.push(`${St(antalet(c(sak & ~U2)))} streck finns varken i figur 4 eller figur 5.`); if (mi & H) ut.push(`${St(antalet(c(mi & H)))} streck från figur ${fr} saknas.`); return RUT(q, ut.join(' ')); } if (sak & G2) ut.push(q.op === 'X' ? `${St(antalet(c(sak & G2)))} streck som finns i både figur 4 och figur 5 är kvar, men gemensamma streck ska försvinna.` : ''); if (sak & U2 & ~G2) ut.push(`${St(antalet(c(sak & U2 & ~G2)))} streck som bara finns i en av figurerna är kvar.`); if (sak & ~U2) ut.push(`${St(antalet(c(sak & ~U2)))} streck finns varken i figur 4 eller figur 5.`); if (mi & G2) ut.push(`${St(antalet(c(mi & G2)))} streck som finns i både figur 4 och figur 5 saknas.`); if (mi & x & ~G2) ut.push(`${St(antalet(c(mi & x & ~G2)))} streck från figur 4 saknas.`); if (mi & y & ~G2) ut.push(`${St(antalet(c(mi & y & ~G2)))} streck från figur 5 saknas.`); return RUT(q, ut.join(' ')); }
  return a.map((v, j) => feltext(q, j, v, q.lucka)).filter(Boolean).join(' ');
};
const antalet = (n) => TAL[n] || n;
// ---------------------------------------------------------------- "bryter": sådant som åtta av nio har gemensamt
const g = (q, s, k) => s[q.delar.findIndex((d) => d.k === k)];
const ENF = (f) => (f === 'plus' ? 'ett ' : 'en ') + FORMNAMN[f];
const M8 = (x) => mod(x, 8);
Object.assign(REL, {
  hornprick: { varld: 'horn', test: (q, s) => g(q, s, 'h') === g(q, s, 'p'), text: () => 'Figuren har lika många prickar i mitten som hörn.', fel: (q) => { const s = q.rad[q.svar]; return `Figur ${q.svar + 1} har ${g(q, s, 'h')} hörn men ${g(q, s, 'p')} prickar.`; } },
  hornett: { varld: 'horn', test: (q, s) => g(q, s, 'h') === g(q, s, 'p') + q.c, text: (q) => `Figuren har alltid ${TAL[q.c]} färre prickar i mitten än hörn.`, fel: (q) => { const s = q.rad[q.svar]; return `Figur ${q.svar + 1} har ${g(q, s, 'h')} hörn och ${g(q, s, 'p')} prickar.`; } },
  summa: { varld: 'domino', test: (q, s) => g(q, s, 'a') + g(q, s, 'b') === q.c, text: (q) => `De två halvorna har tillsammans ${q.c} prickar.`, fel: (q) => { const s = q.rad[q.svar]; return `Figur ${q.svar + 1} har ${g(q, s, 'a')} och ${g(q, s, 'b')} prickar, tillsammans ${g(q, s, 'a') + g(q, s, 'b')}.`; } },
  skillnad: { varld: 'domino', test: (q, s) => Math.abs(g(q, s, 'a') - g(q, s, 'b')) === q.c, text: (q) => `Den ena halvan har alltid ${q.c === 1 ? 'en' : TAL[q.c]} prick${q.c > 1 ? 'ar' : ''} fler än den andra.`, fel: (q) => { const s = q.rad[q.svar], x = Math.abs(g(q, s, 'a') - g(q, s, 'b')); return `I figur ${q.svar + 1} ${x ? `skiljer det ${x === 1 ? 'en' : TAL[x]} prick${x > 1 ? 'ar' : ''}` : 'är halvorna lika'}: ${g(q, s, 'a')} och ${g(q, s, 'b')}.`; } },
  oppning: { varld: 'ringar', test: (q, s) => { const x = M8(g(q, s, 'i') - g(q, s, 'y')); return x === q.c; }, text: (q) => ({ 4: 'Öppningarna i ringarna ligger mitt emot varandra.', 0: 'Öppningarna i ringarna ligger åt samma håll.', 2: 'Den inre öppningen ligger alltid ett kvarts varv medurs från den yttre.', 6: 'Den inre öppningen ligger alltid ett kvarts varv moturs från den yttre.', 3: 'Den inre öppningen ligger alltid 135 grader medurs från den yttre.', 5: 'Den inre öppningen ligger alltid 135 grader moturs från den yttre.', 1: 'Den inre öppningen ligger alltid 45 grader medurs från den yttre.', 7: 'Den inre öppningen ligger alltid 45 grader moturs från den yttre.' }[q.c]), fel: (q) => { const s = q.rad[q.svar]; const x = kort({ typ: 'cyk', n: 8 }, g(q, s, 'i') - g(q, s, 'y')); return `I figur ${q.svar + 1} ${x === 0 ? 'ligger öppningarna åt samma håll' : Math.abs(x) === 4 ? 'ligger öppningarna mitt emot varandra' : `ligger den inre öppningen ${Math.abs(x) * 45} grader ${x > 0 ? 'medurs' : 'moturs'} från den yttre`}.`; } },
  visare: { varld: 'klocka', test: (q, s) => M8(g(q, s, 'w') - g(q, s, 'v')) === q.c, text: (q) => q.c === 4 ? 'Visarna pekar alltid åt motsatta håll.' : `Den korta visaren pekar alltid ${{ 2: 90, 6: 90, 3: 135, 5: 135 }[q.c]} grader ${q.c < 4 ? 'medurs' : 'moturs'} från den långa.`, fel: (q) => { const s = q.rad[q.svar], x = kort({ typ: 'cyk', n: 8 }, g(q, s, 'w') - g(q, s, 'v')); return `I figur ${q.svar + 1} ${Math.abs(x) === 4 ? 'pekar visarna åt motsatta håll' : x === 0 ? 'pekar visarna åt samma håll' : `pekar den korta visaren ${Math.abs(x) * 45} grader ${x > 0 ? 'medurs' : 'moturs'} från den långa`}.`; } },
  avstand: { varld: 'brade', test: (q, s) => mod(g(q, s, 'p1') - g(q, s, 'p0'), q.val.N === 4 ? 12 : 8) === q.c, text: (q) => { const n = q.val.N === 4 ? 12 : 8, k = kort({ typ: 'cyk', n }, q.c), A = FORMBEST[q.val.former[0]], B = St(FORMBEST[q.val.former[1]]); return Math.abs(k) === n / 2 ? `${B} står alltid mitt emot ${A}.` : `${B} står alltid ${TAL[Math.abs(k)]} steg ${k > 0 ? 'medurs' : 'moturs'} från ${A}, räknat längs kanten.`; }, fel: (q) => { const n = q.val.N === 4 ? 12 : 8, s = q.rad[q.svar], k = kort({ typ: 'cyk', n }, g(q, s, 'p1') - g(q, s, 'p0')); return `I figur ${q.svar + 1} står ${FORMBEST[q.val.former[1]]} ${TAL[Math.abs(k)]} steg ${k > 0 ? 'medurs' : 'moturs'} från ${FORMBEST[q.val.former[0]]}.`; } },
  halften: { varld: 'antal', test: (q, s) => 2 * g(q, s, 'b') === g(q, s, 'n') + q.c, text: (q) => q.c ? `Det är alltid ${TAL[Math.abs(q.c)]} ${q.c > 0 ? 'fler' : 'färre'} svarta former än vita.` : 'Det är alltid lika många svarta former som vita.', fel: (q) => { const s = q.rad[q.svar], b = g(q, s, 'b'); return `Figur ${q.svar + 1} har ${b} svarta och ${g(q, s, 'n') - b} vita former.`; } },
  spegel: { varld: 'vrid', test: (q, s) => g(q, s, 's') === 0, text: (q) => `${St(VRIDNAMN[q.val.form])} är samma figur, bara vriden.`, fel: (q) => `Figur ${q.svar + 1} är spegelvänd. Hur du än vrider figur ${q.svar + 1} blir den inte lik de andra.` },
  stapelsumma: { varld: 'staplar', test: (q, s) => s[0] + s[1] + s[2] === q.c, text: (q) => `Staplarnas höjder är alltid ${q.c} steg tillsammans.`, fel: (q) => { const s = q.rad[q.svar]; return `I figur ${q.svar + 1} är höjderna ${s[0]} + ${s[1]} + ${s[2]} = ${s[0] + s[1] + s[2]}.`; } },
  stapelmitt: { varld: 'staplar', test: (q, s) => s[1] === s[0] + s[2], text: () => 'Den mellersta stapeln är lika hög som de två andra tillsammans.', fel: (q) => { const s = q.rad[q.svar]; return `I figur ${q.svar + 1} är den mellersta stapeln ${s[1]} steg hög, men de andra är ${s[0]} och ${s[2]}, tillsammans ${s[0] + s[2]}.`; } },
  stapelhog: { varld: 'staplar', test: (q, s) => { const h = [0, 1, 2].map((i) => s[i]); return h[g(q, s, 'x')] === Math.max(...h); }, text: () => 'Den svarta stapeln är alltid den högsta.', fel: (q) => `I figur ${q.svar + 1} är en vit stapel högre.` },
  lagerlika: { varld: 'lager', test: (q, s) => q.val.yf[g(q, s, 'y')] === q.val.inf[g(q, s, 'i')], text: () => 'Den inre formen är alltid samma form som den yttre.', fel: (q) => { const s = q.rad[q.svar]; return `Figur ${q.svar + 1} har ${ENF(q.val.inf[g(q, s, 'i')])} i ${ENF(q.val.yf[g(q, s, 'y')])}.`; } },
  lagerfyll: { varld: 'lager', test: (q, s) => (g(q, s, 'fi') === 0) === q.c.includes(g(q, s, 'i')), text: (q) => `Formen i mitten bestämmer fyllningen: ${lista(q.c.map((i) => FORMBEST[q.val.inf[i]]))} är ${q.c.length > 1 ? 'svarta' : 'svart'}, resten är vita.`, fel: (q) => { const s = q.rad[q.svar]; return `I figur ${q.svar + 1} är ${FORMBEST[q.val.inf[g(q, s, 'i')]]} ${g(q, s, 'fi') ? 'vit' : 'svart'}.`; } },
  fyrahorn: { varld: 'fyra', test: (q, s) => mod(g(q, s, 'x') - g(q, s, 'r'), 4) === q.c, text: (q) => `Det är alltid ${FORMBEST[q.val.former[q.c]]} som är svart.`, fel: (q) => { const s = q.rad[q.svar]; return `I figur ${q.svar + 1} är ${FORMBEST[q.val.former[mod(g(q, s, 'x') - g(q, s, 'r'), 4)]]} svart.`; } },
  fyramitt: { varld: 'fyra', test: (q, s) => q.val.mitt[g(q, s, 'm')] === q.val.former[mod(g(q, s, 'x') - g(q, s, 'r'), 4)], text: () => 'Formen i mitten är samma form som den svarta formen i hörnet.', fel: (q) => { const s = q.rad[q.svar]; return `I figur ${q.svar + 1} är formen i mitten ${ENF(q.val.mitt[g(q, s, 'm')])}, men ${FORMBEST[q.val.former[mod(g(q, s, 'x') - g(q, s, 'r'), 4)]]} är svart.`; } },
  ormlangd: { varld: 'orm', test: (q, s) => g(q, s, 'l') === q.c, text: (q) => `Ormen är alltid ${q.c} rutor lång.`, fel: (q) => `I figur ${q.svar + 1} är ormen ${g(q, q.rad[q.svar], 'l')} rutor lång.` },
  streckantal: { varld: 'streck', test: (q, s) => s[0].toString(2).replace(/0/g, '').length === q.c, text: (q) => `Figurerna är byggda av ${TAL[q.c]} streck, räknat från prick till prick.`, fel: (q) => `Figur ${q.svar + 1} har ${TAL[q.rad[q.svar][0].toString(2).replace(/0/g, '').length]} streck.` },
  kvistskillnad: { varld: 'kvist', test: (q, s) => Math.abs(g(q, s, 'v') - g(q, s, 'h')) === q.c, text: (q) => q.c ? `Den ena sidan har alltid ${TAL[q.c]} blad fler än den andra.` : 'Kvisten har lika många blad till vänster som till höger.', fel: (q) => { const s = q.rad[q.svar]; return `Figur ${q.svar + 1} har ${g(q, s, 'v')} blad till vänster och ${g(q, s, 'h')} till höger.`; } },
  kvistsumma: { varld: 'kvist', test: (q, s) => g(q, s, 'v') + g(q, s, 'h') === q.c, text: (q) => `Kvisten har alltid ${TAL[q.c]} blad sammanlagt.`, fel: (q) => { const s = q.rad[q.svar]; return `Figur ${q.svar + 1} har ${g(q, s, 'v')} blad till vänster och ${g(q, s, 'h')} till höger, tillsammans ${g(q, s, 'v') + g(q, s, 'h')}.`; } },
  pilhall: { varld: 'pilar', test: (q, s) => mod(g(q, s, 'b') - g(q, s, 'a'), 4) === q.c, text: (q) => ['Pilarna pekar alltid åt samma håll.', 'Den nedre pilen är alltid vriden 90 grader medurs jämfört med den övre.', 'Pilarna pekar alltid åt motsatta håll.', 'Den nedre pilen är alltid vriden 90 grader moturs jämfört med den övre.'][q.c], fel: (q) => { const s = q.rad[q.svar], x = mod(g(q, s, 'b') - g(q, s, 'a'), 4); return `I figur ${q.svar + 1} ${['pekar pilarna åt samma håll', 'är den nedre pilen vriden 90 grader medurs jämfört med den övre', 'pekar pilarna åt motsatta håll', 'är den nedre pilen vriden 90 grader moturs jämfört med den övre'][x]}.`; } },
  ringhorn: { varld: 'hornet', test: (q, s) => mod(g(q, s, 'p') - g(q, s, 'g'), 4) === q.c, text: (q) => ['Den vita ringen ligger alltid i det svarta hörnet.', 'Den vita ringen ligger alltid ett hörn medurs från det svarta hörnet.', 'Den vita ringen ligger alltid mitt emot det svarta hörnet.', 'Den vita ringen ligger alltid ett hörn moturs från det svarta hörnet.'][q.c], fel: (q) => { const s = q.rad[q.svar], x = mod(g(q, s, 'p') - g(q, s, 'g'), 4); return `I figur ${q.svar + 1} ligger ringen ${['i det svarta hörnet', 'ett hörn medurs från det svarta', 'mitt emot det svarta hörnet', 'ett hörn moturs från det svarta'][x]}.`; } },
  andlika: { varld: 'sicksack', test: (q, s) => q.val.af[g(q, s, 'a')] === q.val.bf[g(q, s, 'b')], text: () => 'Formerna i de två ändarna är av samma sort.', fel: (q) => { const s = q.rad[q.svar]; return `Figur ${q.svar + 1} har ${ENF(q.val.af[g(q, s, 'a')])} till vänster och ${ENF(q.val.bf[g(q, s, 'b')])} till höger.`; } },
  andudda: { varld: 'sicksack', test: (q, s) => (g(q, s, 'n') % 2 === 0) === (q.val.af[g(q, s, 'a')] === q.val.bf[g(q, s, 'b')]), text: () => 'Formerna i ändarna är av samma sort när antalet streck är jämnt, och av olika sort när antalet är udda.', fel: (q) => { const s = q.rad[q.svar], l = q.val.af[g(q, s, 'a')] === q.val.bf[g(q, s, 'b')]; return `Figur ${q.svar + 1} har ${TAL[g(q, s, 'n')]} streck, men formerna är av ${l ? 'samma' : 'olika'} sort.`; } },
  skivplats: { varld: 'torn', test: (q, s) => g(q, s, 'n') - g(q, s, 'x') === q.c, text: (q) => q.c ? `Det ligger alltid ${q.c === 1 ? 'en vit skiva' : TAL[q.c] + ' vita skivor'} ovanför den svarta.` : 'Den svarta skivan ligger alltid överst av skivorna.', fel: (q) => { const s = q.rad[q.svar], x = g(q, s, 'n') - g(q, s, 'x'); return `I figur ${q.svar + 1} ligger ${x ? x === 1 ? 'en vit skiva' : TAL[x] + ' vita skivor' : 'ingen vit skiva'} ovanför den svarta.`; } },
  skivmitt: { varld: 'torn', test: (q, s) => 2 * g(q, s, 'x') === g(q, s, 'n') + 1, text: () => 'Den svarta skivan ligger mitt i tornet, med lika många vita skivor över som under.', fel: (q) => { const s = q.rad[q.svar], o = g(q, s, 'n') - g(q, s, 'x'), n = g(q, s, 'x') - 1; return `I figur ${q.svar + 1} ligger ${o ? o === 1 ? 'en vit skiva' : TAL[o] + ' vita skivor' : 'ingen vit skiva'} över den svarta och ${n ? TAL[n].replace(/^ett$/, 'en') : 'ingen'} under.`; } },
  bagantal: { varld: 'bagar', test: (q, s) => g(q, s, 'n') === q.c, text: (q) => `Figuren har alltid ${TAL[q.c]} bågar.`, fel: (q) => `Figur ${q.svar + 1} har ${TAL[g(q, q.rad[q.svar], 'n')]} bågar.` },
  bagfyll: { varld: 'bagar', test: (q, s) => (g(q, s, 'g') % 2 === 0) === (g(q, s, 'f') === 0), text: () => 'Cirkeln vid bågarna är svart när figuren pekar rakt upp, rakt ned eller rakt åt sidan, och vit när figuren pekar snett.', fel: (q) => { const s = q.rad[q.svar]; return `Figur ${q.svar + 1} pekar ${g(q, s, 'g') % 2 ? 'snett' : 'rakt'} men har en ${g(q, s, 'f') ? 'vit' : 'svart'} cirkel.`; } },
  triosvart: { varld: 'trio', test: (q, s) => PERM[q.val.former.length][g(q, s, 'o')][g(q, s, 'x')] === q.c, text: (q) => `Det är alltid ${FORMBEST[q.val.former[q.c]]} som är svart.`, fel: (q) => { const s = q.rad[q.svar]; return `I figur ${q.svar + 1} är ${FORMBEST[q.val.former[PERM[q.val.former.length][g(q, s, 'o')][g(q, s, 'x')]]]} svart.`; } },
  triobredvid: { varld: 'trio', test: (q, s) => PERM[4][g(q, s, 'o')][g(q, s, 'x') - 1] === q.c, text: (q) => `Den svarta formen står alltid direkt till höger om ${FORMBEST[q.val.former[q.c]]}.`, fel: (q) => `I figur ${q.svar + 1} står den svarta formen inte direkt till höger om ${FORMBEST[q.val.former[q.c]]}.` },
  faltavstand: { varld: 'tarta', test: (q, s) => mod(g(q, s, 'b') - g(q, s, 'a'), q.val.N) === q.c, text: (q) => q.c === q.val.N / 2 ? 'Det randiga fältet ligger alltid mitt emot det svarta.' : `Det randiga fältet ligger alltid ${TAL[Math.abs(kort({ typ: 'cyk', n: q.val.N }, q.c))]} steg ${q.c < q.val.N / 2 ? 'medurs' : 'moturs'} från det svarta.`, fel: (q) => { const s = q.rad[q.svar], x = kort({ typ: 'cyk', n: q.val.N }, g(q, s, 'b') - g(q, s, 'a')); return Math.abs(x) === q.val.N / 2 ? `I figur ${q.svar + 1} ligger fälten mitt emot varandra.` : `I figur ${q.svar + 1} ligger det randiga fältet ${TAL[Math.abs(x)]} steg ${x > 0 ? 'medurs' : 'moturs'} från det svarta.`; } },
  knapplika: { varld: 'reglage', test: (q, s) => s[2] - s[0] === q.c, text: () => 'Den översta och den nedersta knappen står alltid rakt över varandra.', fel: (q) => `I figur ${q.svar + 1} står den översta och den nedersta knappen inte rakt över varandra.` },
  knappsteg: { varld: 'reglage', test: (q, s) => s[1] - s[0] === q.c, text: (q) => `Den mellersta knappen står alltid ${TAL[Math.abs(q.c)]} steg till ${q.c > 0 ? 'höger' : 'vänster'} om den översta.`, fel: (q) => { const s = q.rad[q.svar], x = s[1] - s[0]; return x ? `I figur ${q.svar + 1} står den mellersta knappen ${TAL[Math.abs(x)]} steg till ${x > 0 ? 'höger' : 'vänster'} om den översta.` : `I figur ${q.svar + 1} står den mellersta knappen rakt under den översta.`; } },
  knappmitt: { varld: 'reglage', test: (q, s) => 2 * s[1] === s[0] + s[2] && s[0] !== s[2], text: () => 'Den mellersta knappen står alltid mitt emellan de två andra, räknat i sidled.', fel: (q) => { const s = q.rad[q.svar]; return `I figur ${q.svar + 1} står den mellersta knappen på plats ${s[1]} från vänster, men de andra står på plats ${s[0]} och ${s[2]}.`; } },
  solfyll: { varld: 'sol', test: (q, s) => (g(q, s, 'n') % 2 === 0) === (g(q, s, 'f') === 0), text: (q) => `${St(FORMBEST[q.val.former[0]])} i mitten är svart när antalet strålar är jämnt, och vit när antalet är udda.`, fel: (q) => { const s = q.rad[q.svar]; return `Figur ${q.svar + 1} har ${TAL[g(q, s, 'n')]} strålar, men ${FORMBEST[q.val.former[0]]} i mitten är ${g(q, s, 'f') ? 'vit' : 'svart'}.`; } },
  randhorn: { varld: 'rander', test: (q, s) => g(q, s, 'n') === q.c[g(q, s, 'o')], text: (q) => `Ramen bestämmer antalet ränder: ${lista(q.val.ram.map((r, i) => `${FORMBEST[r]} har ${q.c[i]}`))}.`, fel: (q) => { const s = q.rad[q.svar]; return `I figur ${q.svar + 1} har ${FORMBEST[q.val.ram[g(q, s, 'o')]]} ${g(q, s, 'n')} ränder.`; } },
});
const FORMAT = {
  nast: ['Vilken figur kommer härnäst?', 'Figurerna ändras enligt en eller flera regler, från vänster till höger. Välj den figur som ska stå i den tomma rutan.'],
  saknas: ['Vilken figur saknas?', 'Figurerna ändras enligt en eller flera regler, från vänster till höger. Välj den figur som ska stå i den tomma rutan.'],
  ihop: ['Vilken figur ska stå på plats 6?', 'Figur 1 och 2 bildar tillsammans figur 3 enligt en regel. Streck kan bli kvar eller försvinna. Samma regel gör figur 4 och 5 till figur 6. Hitta regeln och välj den figur som ska stå på plats 6.'],
  bryter: ['Vilken figur bryter mönstret?', 'Åtta av de nio figurerna följer samma regler, i ordning från 1 till 9. Tryck på den figur som inte gör det.'],
  klass: ['Vilken figur hör inte ihop med de andra?', 'Åtta av de nio figurerna har något gemensamt, till exempel ett antal, en form eller en riktning. Ordningen spelar ingen roll. Tryck på den figur som skiljer sig från de andra åtta.'],
  bygg: ['Hur ser nästa figur ut?', 'Figuren här under är en kopia av den sista figuren i raden. Ändra delarna med knapparna tills figuren passar i den tomma rutan. Tryck sedan på Svara.'],
};
/** Frågan och raden under. Lägg ihop finns med streck och med svarta rutor. */
const fraga = (q) => { const [a, b] = FORMAT[q.format]; return [a, q.varld === 'rutor' ? b.replace('Streck kan', 'Svarta rutor kan') : b]; };
export { FORMAT, REL, OPT, TAL, St, HALL, varde, meta, lage, regeltext, feltext, forklara, varfor, fraga, rorelse, tecken, vdtext }
