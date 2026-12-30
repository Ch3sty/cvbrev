// src/lib/logicTestV7/m8/regler.server.ts
// =============================================================================
// Reglerna i matrisernas bankversion 8: namnen på egenskaperna och ett steg per
// regel till genomgången. Texten och märkena räknas ur rutorna, aldrig ur en
// färdig mening. Bara server: stegen pekar ut rätt svar och skickas därför
// först när hon har svarat (träning) eller när testet är klart.
// =============================================================================

import type { M8Varden } from './ritare';

interface Egenskap { subj: string; lage?: string; typ: 'nom' | 'ord' | 'cyk' | 'set'; dom?: number | number[]; v?: (x: number) => string; tal?: number; grad?: number; flytt?: string[]; kort?: number; relativ?: number; n?: number; vad?: string }

/** En regel: egenskapen (a), sorten (t) och riktningen (x: r längs raden, k längs kolumnen). */
export interface M8Regel { a: string; t: string; x?: 'r' | 'k'; d?: number; m?: string; m2?: string }

/** En uppgift som den står i bankfilen. */
export interface M8Rad {
  id: string;
  niva: 'grund' | 'avancerad' | 'expert';
  v: string;
  p: number;
  r: M8Regel[];
  c: M8Varden[];
  alt: M8Varden[];
  svar: number;
  fel: string[];
}

/** Ett steg i genomgången: en regel, ritad på rutnätet. */
export interface M8Steg {
  attr: string;
  ax: 'r' | 'k';
  /** Varannan ruta: hörnen och mitten först, sedan de andra. */
  schack: boolean;
  rubrik: string;
  regel: string;
  text: string;
  /** Tecknen mellan rutorna, till exempel + och =. */
  tecken: string[] | null;
  chip: string;
  kort: string | null;
  marken: string[][] | null;
  /** Per svar: stryks av regeln. */
  stryk: boolean[];
}

const FORM = ['cirkel', 'kvadrat', 'triangel', 'romb', 'sexhörning', 'kors', 'stjärna'];
  const ORD: Record<'r' | 'k', Record<string, string>> = { r: { linj: 'raden', varje: 'varje rad', sista: 'nedersta raden', rikt: 'åt höger', a: 'den vänstra rutan', b: 'den mellersta rutan', c: 'Den högra rutan i varje rad', tva: 'de två rutorna till vänster', mitt: 'mittraden', andra: 'den översta och den nedersta raden' }, k: { linj: 'kolumnen', varje: 'varje kolumn', sista: 'högra kolumnen', rikt: 'nedåt', a: 'den översta rutan', b: 'den mellersta rutan', c: 'Den nedersta rutan i varje kolumn', tva: 'de två rutorna ovanför', mitt: 'mittkolumnen', andra: 'den vänstra och den högra kolumnen' } };
  const UT = ['uppåt', 'snett uppåt höger', 'åt höger', 'snett nedåt höger', 'nedåt', 'snett nedåt vänster', 'åt vänster', 'snett uppåt vänster'];
  const FY = ['vit', 'grå', 'mörk'], ST = ['liten', 'mellanstor', 'stor'];
  const KANTNAMN = ['överkanten', 'övre högra hörnet', 'högerkanten', 'nedre högra hörnet', 'nederkanten', 'nedre vänstra hörnet', 'vänsterkanten', 'övre vänstra hörnet'];
  const RIKT4 = ['vågrät', 'snett nedåt höger', 'lodrät', 'snett uppåt höger'];
  const TAL = (n: number) => String(n), N1 = (d: number[]) => ({ typ: 'ord' as const, dom: d });
  const F6 = { typ: 'nom' as const, dom: [0, 1, 2, 3, 4, 5, 6], v: (x: number) => FORM[x] }, FYL = { typ: 'ord' as const, dom: [0, 1, 2], v: (x: number) => FY[x] };
  const mangd = (n: number, vad: string) => ({ typ: 'set' as const, n, vad });


const VARLD: Record<string, { namn: string; a: Record<string, Egenskap> }> = {
  ram: { namn: 'Form i form', a: { yf: { subj: 'Den yttre formen', ...F6, dom: [0, 1, 2, 3, 4] }, yy: { subj: 'Den yttre fyllningen', ...FYL }, if: { subj: 'Den inre formen', ...F6, dom: [0, 1, 2, 3, 5, 6] }, iy: { subj: 'Den inre fyllningen', ...FYL } } },
  antal: { namn: 'Antal', a: { n: { subj: 'Antalet', ...N1([1, 2, 3, 4, 5, 6, 7, 8, 9]), v: TAL, tal: 1 }, f: { subj: 'Formen', ...F6, dom: [0, 1, 2, 3, 5, 6] }, y: { subj: 'Fyllningen', ...FYL } } },
  storlek: { namn: 'Storlek och hörnprick', a: { s: { subj: 'Storleken', ...FYL, v: (x: number) => ST[x] }, f: { subj: 'Formen', ...F6 }, y: { subj: 'Fyllningen', ...FYL }, p: { subj: 'Pricken', lage: 'Prickens plats', typ: 'cyk', dom: 4, v: (x: number) => ['övre vänstra hörnet', 'övre högra hörnet', 'nedre högra hörnet', 'nedre vänstra hörnet'][x], flytt: ['hörn', 'hörn'] } } },
  halv: { namn: 'Halvfylld cirkel', a: { v: { subj: 'Den mörka halvan', lage: 'Den mörka halvans riktning', typ: 'cyk', dom: 8, v: (x: number) => UT[x], grad: 45 }, y: { subj: 'Den andra halvan', ...FYL, dom: [0, 1] }, r: { subj: 'Antalet ringar', ...N1([1, 2, 3]), v: TAL, tal: 1 } } },
  visare: { namn: 'Visare med ände', a: { v: { subj: 'Visaren', lage: 'Visarens riktning', typ: 'cyk', dom: 8, v: (x: number) => UT[x], grad: 45 }, f: { subj: 'Formen i änden', ...F6, dom: [0, 1, 2, 3] }, y: { subj: 'Fyllningen i änden', ...FYL }, m: { subj: 'Formen i mitten', ...F6, dom: [0, 1, 3] } } },
  linjer: { namn: 'Linjefigur', a: { m: { subj: 'Strecken', ...mangd(16, 'streck') } } },
  rutor: { namn: 'Fältmönster', a: { m: { subj: 'De mörka fälten', ...mangd(9, 'ruta'), }, g: { subj: 'De grå fälten', ...mangd(9, 'ruta') } } },
  former: { namn: 'Former på varandra', a: { m: { subj: 'Delarna', ...mangd(8, 'del') } } },
  bagar: { namn: 'Två bågar', a: { yv: { subj: 'Den yttre bågen', lage: 'Den yttre bågens plats', typ: 'cyk', dom: 8, v: (x: number) => KANTNAMN[x], grad: 45, kort: 1 }, yl: { subj: 'Den yttre bågens längd', ...N1([1, 2, 3]), v: (x: number) => ['kort', 'mellanlång', 'lång'][x - 1] }, iv: { subj: 'Den inre bågen', lage: 'Den inre bågens plats', typ: 'cyk', dom: 8, v: (x: number) => KANTNAMN[x], grad: 45, kort: 1 } } },
  rand: { namn: 'Randig form', a: { f: { subj: 'Formen', ...F6, dom: [0, 1, 2, 3, 4] }, n: { subj: 'Antalet streck', ...N1([1, 2, 3, 4, 5]), v: TAL, tal: 1 }, v: { subj: 'Streckens riktning', typ: 'cyk', dom: 4, v: (x: number) => RIKT4[x], grad: 45 } } },
  staplar: { namn: 'Tre staplar', a: { a: { subj: 'Den vänstra stapelns höjd', ...N1([1, 2, 3, 4, 5]), v: TAL, tal: 1 }, b: { subj: 'Den mellersta stapelns höjd', ...N1([1, 2, 3, 4, 5]), v: TAL, tal: 1 }, c: { subj: 'Den högra stapelns höjd', ...N1([1, 2, 3, 4, 5]), v: TAL, tal: 1 } } },
  kant: { namn: 'Runt kanten', a: { p: { subj: 'Den mörka kvadraten', lage: 'Den mörka kvadratens plats', typ: 'cyk', dom: 8, v: (x: number) => KANTNAMN[x], flytt: ['steg', 'steg'] }, q: { subj: 'Ringen', lage: 'Ringens plats', typ: 'cyk', dom: 8, v: (x: number) => KANTNAMN[x], flytt: ['steg', 'steg'] }, m: { subj: 'Formen i mitten', ...F6, dom: [1, 2, 3, 5, 6] } } },
  par: { namn: 'Över och under', a: { f1: { subj: 'Den övre formen', ...F6, dom: [0, 1, 2, 3, 5, 6] }, y1: { subj: 'Den övre fyllningen', ...FYL }, f2: { subj: 'Den nedre formen', ...F6, dom: [0, 1, 2, 3, 5, 6] }, y2: { subj: 'Den nedre fyllningen', ...FYL } } },
  stralar: { namn: 'Armar från mitten', a: { n: { subj: 'Antalet armar', ...N1([2, 3, 4, 5, 6, 7, 8]), v: TAL, tal: 1 }, e: { subj: 'Armarnas ände', typ: 'nom', dom: [0, 1, 2], v: (x: number) => ['rak', 'prick', 'tvärstreck'][x] }, y: { subj: 'Mittens fyllning', ...FYL } } },
  kring: { namn: 'Prickar runt en form', a: { h: { subj: 'Prickarna', ...mangd(8, 'prick') }, f: { subj: 'Formen i mitten', ...F6 }, y: { subj: 'Fyllningen i mitten', ...FYL } } },
  bricka: { namn: 'Bricka med två tal', a: { a: { subj: 'Antalet övre prickar', ...N1([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]), v: TAL, tal: 1 }, b: { subj: 'Antalet nedre prickar', ...N1([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]), v: TAL, tal: 1 } } },
  bit: { namn: 'Bit som vrids', a: { v: { subj: 'Biten', typ: 'cyk', dom: 8, v: (x: number) => (x ? x * 45 + ' grader' : 'upprätt'), grad: 45, relativ: 1 }, k: { subj: 'Bitens form', typ: 'nom', dom: [0, 1, 2], v: (x: number) => ['vimpel', 'vinkel', 'nyckel'][x] }, y: { subj: 'Fyllningen', ...FYL }, s: { subj: 'Biten', lage: 'Bitens vändning', typ: 'nom', dom: [0, 1], v: (x: number) => ['rättvänd', 'spegelvänd'][x] } } },
};
VARLD.bagar.a.yv.v = VARLD.bagar.a.iv.v = (x) => ['upptill', 'uppe till höger', 'till höger', 'nere till höger', 'nedtill', 'nere till vänster', 'till vänster', 'uppe till vänster'][x];

  // Korta märken till rutorna i genomgången: pilar för riktningar och platser.
  const PIL = ['↑', '↗', '→', '↘', '↓', '↙', '←', '↖'];
  const kortV = (v: string, a: string, x: number): string => { const A = VARLD[v].a[a]; if (A.typ === 'cyk') return v === 'storlek' ? ['↖', '↗', '↘', '↙'][x] : v === 'rand' ? ['vågrät', '↘', 'lodrät', '↗'][x] : PIL[x]; return A.v!(x).replace('mellanstor', 'mellan').replace('mellanlång', 'mellan').replace('sexhörning', '6-hörn').replace('tvärstreck', 'tvär').replace('spegelvänd', 'spegel').replace('rättvänd', 'rätt'); };


  const RORTEXT: Record<string, string> = { vrid1: 'vrids ett kvarts varv medurs', vrid3: 'vrids ett kvarts varv moturs', vrid2: 'vrids ett halvt varv', spegelV: 'speglas i sidled, så att vänster och höger byter plats', spegelH: 'speglas i höjdled, så att uppe och nere byter plats', skjutH: 'flyttas en kolumn åt höger, och det som når kanten börjar om till vänster', skjutN: 'flyttas en rad nedåt, och det som når kanten börjar om upptill', steg1: 'flyttas ett steg medurs', steg2: 'flyttas två steg medurs', steg3: 'flyttas tre steg medurs', steg5: 'flyttas tre steg moturs', steg6: 'flyttas två steg moturs', steg7: 'flyttas ett steg moturs' };

const las = (q: M8Rad, r: number, k: number): M8Varden => (r === 2 && k === 2 ? q.alt[q.svar] : q.c[r * 3 + k]);
  const ANTALORD = ['noll', 'ett', 'två', 'tre', 'fyra', 'fem', 'sex', 'sju', 'åtta', 'nio'];
  const stort = (s: string) => s[0].toUpperCase() + s.slice(1);
  function stegtext(A: Egenskap, d: number) {
    const n = Math.abs(d), h = d > 0 ? 'medurs' : 'moturs';
    if (A.tal || A.typ === 'ord') return `${d > 0 ? 'ökar' : 'minskar'} med ${ANTALORD[n]}`;
    if (A.grad) return `vrids ${n * A.grad} grader ${n * A.grad === 180 ? '' : h}`.trim();
    return `flyttas ${ANTALORD[n]} ${A.flytt![n === 1 ? 0 : 1]} ${n * 2 === A.dom ? '' : h}`.trim();
  }
  /** Märken mellan rutorna för rörelser. */
  const RORT: Record<string, string> = { vrid1: '↻ 90°', vrid3: '↺ 90°', vrid2: '↻ 180°', spegelV: '↔', spegelH: '↕', skjutH: '→', skjutN: '↓', steg1: '↻ 1', steg2: '↻ 2', steg3: '↻ 3', steg7: '↺ 1', steg6: '↺ 2', steg5: '↺ 3' };
  /** Ett steg per regel. Texten och märkena räknas ur rutorna, aldrig ur en färdig mening. */
  export function steg8(q: M8Rad): M8Steg[] {
    const V = VARLD[q.v];
    return q.r.map((R) => {
      const A = V.a[R.a], ax: 'r' | 'k' = R.x === 'k' ? 'k' : 'r', M = [0, 1, 2].map((i) => [0, 1, 2].map((j) => (ax === 'r' ? las(q, i, j) : las(q, j, i))[R.a])), v = (x: number): string => (A.typ === 'set' ? '' : A.v!(x));
      const O = ORD[ax], svar = M[2][2], S = A.subj, Lg = A.lage ?? S, fran = A.relativ ? `Vrid biten i ${O.b} i ${O.sista} lika mycket en gång till.` : `I ${O.sista}: först ${v(M[2][0])}, sedan ${v(M[2][1])} och till sist ${v(svar)}.`;
      let rubrik = '', text = '', tecken: string[] | null = null, chip: string | null = A.typ === 'set' ? null : v(svar);
      if (R.t === 'lika') { rubrik = `Samma i hela ${O.linj}`; text = `${Lg} är samma i alla tre rutorna i ${O.linj}. Rätt i ${O.sista}: ${v(svar)}.`; }
      else if (R.t === 'tre') { rubrik = 'En av varje'; text = `${Lg}: ${O.varje} har ${v(M[0][0])}, ${v(M[0][1])} och ${v(M[0][2])}, en gång var. I ${O.sista} finns redan ${v(M[2][0])} och ${v(M[2][1])}. Då saknas ${v(svar)}.`; }
      else if (R.t === 'vaxel') { rubrik = 'Varannan ruta'; text = `${S} växlar mellan ${v(M[0][0])} och ${v(M[0][1])}, som färgerna på ett schackbräde. Hörnrutorna och mittrutan har alltid samma värde. Rätt i den tomma rutan: ${v(svar)}.`; }
      else if (R.t === 'steg') { const d = R.d!; rubrik = `Lika stort steg ${O.rikt}`; text = `${S} ${stegtext(A, d)} för varje ruta ${O.rikt}. ${fran}`; tecken = A.grad || A.flytt ? null : [d > 0 ? '+' + d : '−' + -d, d > 0 ? '+' + d : '−' + -d]; if (A.relativ) chip = 'vriden'; }
      else if (R.t === 'vand') { rubrik = `${stort(O.mitt)} går åt andra hållet`; text = `${S} ${stegtext(A, R.d!)} för varje ruta ${O.rikt} i ${O.andra}. I ${O.mitt} sker samma sak åt andra hållet. ${fran}`; if (A.relativ) chip = 'vriden'; }
      else if (R.t === 'plus' || R.t === 'minus') { const o = R.t === 'plus' ? '+' : '−'; rubrik = R.t === 'plus' ? 'Lägg ihop' : 'Dra ifrån'; text = `${S}: ${O.a} ${R.t === 'plus' ? 'plus' : 'minus'} ${O.b} ger ${ax === 'r' ? 'den högra rutan' : 'den nedersta rutan'}. ${[0, 1, 2].map((i) => `${M[i][0]} ${o} ${M[i][1]} = ${M[i][2]}`).join(', ')}.`; tecken = [o, '=']; }
      else if (R.t === 'ror') { rubrik = R.m2 ? 'Två olika rörelser' : 'Samma rörelse varje gång'; text = R.m2 ? `Från ${O.a} till ${O.b}: ${S.toLowerCase()} ${RORTEXT[R.m!]}. Från ${O.b} till ${ax === 'r' ? 'den högra rutan' : 'den nedersta rutan'}: ${S.toLowerCase()} ${RORTEXT[R.m2]}.` : `${S} ${RORTEXT[R.m!]}. Samma rörelse sker för varje ruta ${O.rikt}.`; }
      else { const T = ({ alla: ['Lägg ihop två rutor', `allt som finns i ${O.tva}`, ['+', '=']], skiljer: ['Behåll det som skiljer', `det som finns i bara en av ${O.tva}. Det som finns i båda försvinner`, ['≠', '=']], gemensam: ['Behåll det som är lika', `bara det som finns i både ${O.a} och ${O.b}`, ['och', '=']], bort: ['Ta bort det som upprepas', `det som finns i ${O.a} men inte i ${O.b}`, ['−', '=']] } as Record<string, [string, string, string[]]>)[R.t]; rubrik = T[0]; text = `${O.c} visar ${T[1]}.${R.m ? ` Till sist: ${S.toLowerCase()} ${RORTEXT[R.m!]}.` : ''}`; tecken = T[2]; }
      if (R.m && R.t !== 'ror') tecken = [tecken![0], '= ' + RORT[R.m!]];
      if (R.t === 'ror') tecken = [RORT[R.m!], RORT[R.m2 || R.m!]];
      if (R.t === 'steg' && !tecken) { const t = (R.d! > 0 ? '↻ ' : '↺ ') + (A.grad ? Math.abs(R.d!) * A.grad + '°' : Math.abs(R.d!)); tecken = [t, t]; }
      const stryk = q.alt.map((o) => JSON.stringify(o[R.a]) !== JSON.stringify(q.alt[q.svar][R.a]));
      return { attr: R.a, ax, schack: R.t === 'vaxel', rubrik: `${S}: ${rubrik[0].toLowerCase()}${rubrik.slice(1)}`, regel: rubrik, text: text.replace(/  +/g, ' '), tecken, chip: chip ?? (A.typ === 'set' ? ({ linjer: 'streck', rutor: 'fält', former: 'delar', kring: 'prickar' } as Record<string, string>)[q.v] : ''), kort: A.typ === 'set' || A.relativ ? null : kortV(q.v, R.a, svar), marken: A.typ === 'set' || A.relativ ? null : [0, 1, 2].map((r) => [0, 1, 2].map((k) => kortV(q.v, R.a, las(q, r, k)[R.a]))), stryk };
    });
  }

/** Sortens namn, till exempel "Form i form". */
export const varldNamn = (v: string): string => VARLD[v]?.namn ?? '';

/** Raden om det som är lika i alla nio rutorna, null när inget är det. */
export function likaRad(q: M8Rad): string | null {
  const l = Object.entries(VARLD[q.v].a).filter(([a, A]) => !q.r.some((R) => R.a === a) && !A.relativ && A.typ !== 'set' && q.v !== 'bit');
  return l.length ? `Lika i alla nio rutorna: ${l.map(([a, A]) => `${(A.lage ?? A.subj).toLowerCase()} (${A.v!(q.c[0][a])})`).join(', ')}.` : null;
}

/** Egenskapens art, till mönsterfamiljen. */
export const art = (v: string, a: string): 'grad' | 'flytt' | 'tal' | 'set' | 'form' => {
  const A = VARLD[v].a[a];
  return A.grad ? 'grad' : A.flytt ? 'flytt' : A.tal ? 'tal' : A.typ === 'set' ? 'set' : 'form';
};

const FALT = ['övre vänstra', 'övre mitten', 'övre högra', 'mitten vänster', 'mitten', 'mitten höger', 'nedre vänstra', 'nedre mitten', 'nedre högra'];
const DELAR = ['kvadrat', 'cirkel', 'romb', 'lodrät linje', 'vågrät linje', 'diagonal nedåt höger', 'diagonal uppåt höger', 'prick i mitten'];
const SEGMENT = [[0, 1], [1, 2], [3, 4], [4, 5], [6, 7], [7, 8], [0, 3], [3, 6], [1, 4], [4, 7], [2, 5], [5, 8], [0, 4], [2, 4], [6, 4], [8, 4]];

/** Rutan i ord, för skärmläsare: egenskaperna som reglerna handlar om. */
export function beskrivRuta8(q: Pick<M8Rad, 'v' | 'r'>, c: M8Varden): string {
  return q.r
    .map(({ a }) => {
      const A = VARLD[q.v].a[a];
      if (A.typ !== 'set') return `${(A.lage ?? A.subj).toLowerCase()} ${A.v!(c[a])}`;
      const m: number[] = c[a];
      const namn = m.map((i) => (q.v === 'rutor' ? FALT[i] : q.v === 'former' ? DELAR[i] : q.v === 'kring' ? KANTNAMN[i] : `${FALT[SEGMENT[i][0]]} till ${FALT[SEGMENT[i][1]]}`));
      return `${q.v === 'rutor' ? 'mörka fält: ' : q.v === 'kring' ? 'prickar vid ' : q.v === 'linjer' ? 'streck från ' : ''}${namn.join(', ')}`;
    })
    .join(', ');
}
