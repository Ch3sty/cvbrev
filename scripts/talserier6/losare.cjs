// Oberoende lösare för talserier. Känner inte till generatorn eller dess regler: den får bara
// raden och prövar hela biblioteket av enkla regler. En regel räknas när talen bestämmer den
// OCH minst ett tal till bekräftar den. Allt med samma svar är samma läsning, allt med ett
// annat svar är en konkurrent som fäller frågan.
const lika = (a, b) => Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(a), Math.abs(b));
const D = (v) => v.slice(1).map((x, i) => x - v[i]);

// Varje modell: [namn, antal tal som behövs för att bestämma regeln, (v) => nästa-funktion eller null].
// Nästa-funktionen får talen hittills och ger talet efter. Ett fjärde värde är minsta längd: varje del av
// regeln ska synas minst två gånger, annars är den inte belagd av talen.
const opar = (a, b) => [['+', b - a], ...(a !== 0 ? [['*', b / a]] : [])];
const gor = ([o, x], a) => (o === '+' ? a + x : a * x);
const PRIM = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
const siffersumma = (x) => String(Math.abs(x)).split('').reduce((s, c) => s + +c, 0);
const E = (s, i = 1) => s[s.length - i];

const MODELLER = [
  ['samma steg', 2, (v) => [(s) => E(s) + v[1] - v[0]]],
  ['steget ändras jämnt', 3, (v) => [(s) => 3 * E(s) - 3 * E(s, 2) + E(s, 3)]],
  ['stegens steg ändras jämnt', 4, (v) => [(s) => 4 * E(s) - 6 * E(s, 2) + 4 * E(s, 3) - E(s, 4)]],
  ['samma faktor', 2, (v) => (v[0] ? [(s) => (E(s) * v[1]) / v[0]] : [])],
  ['gånger och plus', 3, (v) => { const n = v[1] - v[0]; if (!n) return []; const k = (v[2] - v[1]) / n, c = v[1] - k * v[0]; return [(s) => k * E(s) + c]; }],
  ['två räknesätt i tur', 3, (v) => opar(v[0], v[1]).flatMap((a) => opar(v[1], v[2]).map((b) => (s) => gor([a, b][(s.length - 1) % 2], E(s))))],
  ['tre räknesätt i tur', 4, (v) => opar(v[0], v[1]).flatMap((a) => opar(v[1], v[2]).flatMap((b) => opar(v[2], v[3]).map((c) => (s) => gor([a, b, c][(s.length - 1) % 3], E(s))))), 7],
  ['faktorn ändras jämnt', 3, (v) => { if (!v[0] || !v[1]) return []; const r = v[1] / v[0], d = v[2] / v[1] - r; return [(s) => E(s) * (r + d * (s.length - 1))]; }],
  ['delaren ändras jämnt', 3, (v) => { if (!v[1] || !v[2]) return []; const r = v[0] / v[1], d = v[1] / v[2] - r; return [(s) => E(s) / (r + d * (s.length - 1))]; }],
  ['steget växer och byter håll', 3, (v) => { const a = v[1] - v[0], b = -(v[2] - v[1]) - a; return [(s) => { const i = s.length - 1; return E(s) + (i % 2 ? -1 : 1) * (a + b * i); }]; }],
  ['summan av två före', 2, () => [(s) => E(s) + E(s, 2)]],
  ['summan av två före och ett tal', 3, (v) => { const c = v[2] - v[1] - v[0]; return [(s) => E(s) + E(s, 2) + c]; }],
  ['två före, viktade', 4, (v) => { const det = v[1] * v[1] - v[2] * v[0]; if (!det) return []; const p = (v[2] * v[1] - v[3] * v[0]) / det, q = (v[3] * v[1] - v[2] * v[2]) / det; return [(s) => p * E(s) + q * E(s, 2)]; }],
  ['summan av tre före', 3, () => [(s) => E(s) + E(s, 2) + E(s, 3)]],
  ['förra plus det tre före', 3, () => [(s) => E(s) + E(s, 3)]],
  ['produkten av två före', 2, () => [(s) => E(s) * E(s, 2)]],
  ['vartannat steg växer, vartannat fast', 4, (v) => { const d = D(v); return [
    (s) => { const i = s.length - 1; return E(s) + (i % 2 ? d[1] : d[0] + (d[2] - d[0]) * (i / 2)); }]; }, 6],
  ['vartannat steg fast, vartannat växer', 5, (v) => { const d = D(v); return [
    (s) => { const i = s.length - 1; return E(s) + (i % 2 ? d[1] + (d[3] - d[1]) * ((i - 1) / 2) : d[0]); }]; }, 7],
  ['stegens ändring turas om', 4, (v) => { const d = D(v), e = [d[1] - d[0], d[2] - d[1]]; return [(s) => E(s) + (E(s) - E(s, 2)) + e[(s.length - 2) % 2]]; }],
  ['stegen gånger och plus', 4, (v) => { const d = D(v), n = d[1] - d[0]; if (!n) return []; const k = (d[2] - d[1]) / n, c = d[1] - k * d[0]; return [(s) => E(s) + k * (E(s) - E(s, 2)) + c]; }],
  ['stegen är summan av två steg', 3, () => [(s) => E(s) + (E(s) - E(s, 3))]],
  ['skillnaden mellan två före', 2, () => [(s) => E(s, 2) - E(s)]],
  ['skillnaden utan minustecken', 2, () => [(s) => Math.abs(E(s, 2) - E(s))]],
  // vartannat steg gånger (eller delat), vartannat ett plus eller minus som ändras jämnt, i båda ordningarna
  ['gånger, och ett plus som ändras', 5, (v) => { if (!v[0]) return []; const k = v[1] / v[0], c = v[2] - v[1], d = v[4] - v[3] - c; if (!k || !lika(v[3], k * v[2])) return []; return [(s) => { const i = s.length - 1; return i % 2 ? E(s) + c + d * ((i - 1) / 2) : k * E(s); }]; }, 7],
  ['ett plus som ändras, och gånger', 4, (v) => { if (!v[1]) return []; const c = v[1] - v[0], k = v[2] / v[1], d = v[3] - v[2] - c; if (!k) return []; return [(s) => { const i = s.length - 1; return i % 2 ? k * E(s) : E(s) + c + d * (i / 2); }]; }, 6],
  ['gånger som ändras, och samma plus', 4, (v) => { if (!v[0] || !v[2]) return []; const k = v[1] / v[0], c = v[2] - v[1], d = v[3] / v[2] - k; return [(s) => { const i = s.length - 1; return i % 2 ? E(s) + c : E(s) * (k + d * (i / 2)); }]; }, 6],
  ['samma plus, och gånger som ändras', 5, (v) => { if (!v[1] || !v[3]) return []; const c = v[1] - v[0], k = v[2] / v[1], d = v[4] / v[3] - k; if (!lika(v[3], v[2] + c)) return []; return [(s) => { const i = s.length - 1; return i % 2 ? E(s) * (k + d * ((i - 1) / 2)) : E(s) + c; }]; }, 7],
  ['plus siffersumman', 1, () => [(s) => E(s) + siffersumma(E(s))]],
];
// i en delserie räcker inte tre tal för "summan av två före": 5, 10, 15 läser ingen så
const DEL = MODELLER.filter(([n]) => ['samma steg', 'samma faktor', 'steget ändras jämnt', 'gånger och plus', 'summan av två före'].includes(n)).map((m) => (m[0] === 'summan av två före' ? [m[0], 3, m[2]] : m));

/** Alla läsningar av hela listan v som passar, med antal bekräftande tal och nästa-funktion. */
function lasningar(v, minst = 1) {
  const ut = [];
  const prova = (lista, tal, till) => {
    for (const [namn, m, bygg, langd = 0] of lista) {
      if (tal.length < m + minst || tal.length < langd) continue;
      for (const f of bygg(tal)) {
        let ok = true;
        for (let i = m; i < tal.length && ok; i++) { const x = f(tal.slice(0, i)); ok = Number.isFinite(x) && lika(x, tal[i]); }
        if (ok) till(namn, f, tal.length - m);
      }
    }
  };
  prova(MODELLER, v, (namn, f, b) => ut.push({ namn, b, nasta: f }));
  const p = v.length && PRIM.indexOf(v[0]);
  if (p >= 0 && v.length >= 3 && v.every((x, i) => x === PRIM[p + i])) ut.push({ namn: 'primtal', b: v.length - 1, nasta: (s) => PRIM[p + s.length] });
  const a = [], b = [];
  prova(DEL, v.filter((_, i) => i % 2 === 0), (n, f, k) => a.push([n, f, k]));
  prova(DEL, v.filter((_, i) => i % 2 === 1), (n, f, k) => b.push([n, f, k]));
  if (a.length && b.length) for (const x of a) for (const y of b) ut.push({ namn: `vartannat tal: ${x[0]} / ${y[0]}`, b: Math.min(x[2], y[2]), nasta: (s) => { const u = s.length % 2; return (u ? y : x)[1](s.filter((_, i) => i % 2 === u)); } });
  return ut;
}

/** Luckor sist: vad varje läsning säger att de k nästa talen är. Bara heltal kan vara svar. */
function framat(v, k) {
  return lasningar(v).map((l) => { const s = [...v]; for (let i = 0; i < k; i++) s.push(l.nasta(s)); return { namn: l.namn, b: l.b, tal: s.slice(v.length).map((x) => Math.round(x * 1e6) / 1e6) }; });
}
/** Svag läsning som en människa ändå kan komma på: en delserie med bara tre tal kan läsas både som
 *  "samma faktor" och "steget ändras jämnt". Ger det andra svaret i en lucka är frågan inte säker. */
function svaga(v, k) {
  const ut = [];
  for (let j = 0; j < k; j++) {
    const g = v.length + j, del = v.filter((_, i) => i % 2 === g % 2);
    if (del.length === 3 && !lika(del[1] - del[0], del[2] - del[1])) ut.push({ plats: j, tal: 3 * del[2] - 3 * del[1] + del[0] });
  }
  return ut;
}
/** Lucka inne i raden: pröva varje heltal i ett brett spann. En läsning ska passa hela den fyllda raden med minst två bekräftelser. */
function inuti(rad) {
  const g = rad.indexOf(null), kanda = rad.filter((x) => x !== null), lo = Math.min(...kanda), hi = Math.max(...kanda), sp = hi - lo + 30, ut = new Map();
  for (let x = Math.floor(lo - sp); x <= hi + sp; x++) {
    const v = [...rad]; v[g] = x; const l = lasningar(v, 2);
    if (l.length) ut.set(x, l.map((y) => y.namn));
  }
  return ut;
}
module.exports = { lasningar, framat, svaga, inuti };
