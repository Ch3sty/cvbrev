// src/lib/logicTestV7/m8/ritare.ts
// =============================================================================
// Ritaren för matrisernas bankversion 8 (docs/design/testtyper-lyft-2026-12-30/
// matriser). En figur är en värld (v, sorten) och dess värden (c). Varje del
// ligger i en <g data-a="..."> som säger vilka egenskaper den visar, så att
// genomgången kan tona ner det regeln inte handlar om.
//
// Får ligga i klienten: här finns varken frågor, regler eller rätt svar. De
// ligger i regler.server.ts och bank.server.ts.
//
// Färgerna är fasta hexvärden som .matrisyta i globals.css byter mot tokens,
// som i renderers.v7.tsx. Grått (#8089A9) har kontrast 3,5 mot vit bricka.
// =============================================================================

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type M8Varden = Record<string, any>;
type Pkt = [number, number];

const INK = '#020617', GRA = '#8089A9', VIT = '#FFFFFF', RAM = '#8089A9';
  const FYLL = [VIT, GRA, INK], SW = 3.6;
  const r2 = (x: number) => Math.round(x * 100) / 100;
  const pol = (cx: number, cy: number, r: number, g: number): Pkt => [r2(cx + r * Math.sin((g * Math.PI) / 180)), r2(cy - r * Math.cos((g * Math.PI) / 180))];
  const reg = (n: number, cx: number, cy: number, r: number, g0: number): Pkt[] => Array.from({ length: n }, (_, i) => pol(cx, cy, r, g0 + (i * 360) / n));
  // Hörnen för en form med ungefär lika stor yta som en cirkel med radien r.
  function horn(f: number, cx: number, cy: number, r: number): Pkt[] {
    if (f === 1) { const h = r * 0.9; return [[cx - h, cy - h], [cx + h, cy - h], [cx + h, cy + h], [cx - h, cy + h]]; }
    if (f === 2) return reg(3, cx, cy + r * 0.2, r * 1.22, 0);
    if (f === 3) return reg(4, cx, cy, r * 1.18, 0);
    if (f === 4) return reg(6, cx, cy, r * 1.08, 30);
    if (f === 5) { const a = r * 0.36, b = r * 1.02; return [[-a, -b], [a, -b], [a, -a], [b, -a], [b, a], [a, a], [a, b], [-a, b], [-a, a], [-b, a], [-b, -a], [-a, -a]].map(([x, y]) => [cx + x, cy + y] as Pkt); }
    if (f === 6) return Array.from({ length: 10 }, (_, i) => pol(cx, cy + r * 0.06, i % 2 ? r * 0.56 : r * 1.2, i * 36));
    return [];
  }
  const bana = (p: Pkt[]) => 'M' + p.map(([x, y]) => r2(x) + ' ' + r2(y)).join('L') + 'Z';
  function form(f: number, cx: number, cy: number, r: number, y: number, sw = SW, halo = 0): string {
    const g = (extra: string) => (f === 0 ? `<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(r)}" ${extra}/>` : `<path d="${bana(horn(f, cx, cy, r))}" stroke-linejoin="round" ${extra}/>`);
    return (halo ? g(`fill="${VIT}" stroke="${VIT}" stroke-width="${sw + halo * 2}"`) : '') + g(`fill="${FYLL[y]}" stroke="${INK}" stroke-width="${sw}"`);
  }
  const linje = (x1: number, y1: number, x2: number, y2: number, sw = SW, farg = INK) => `<path d="M${r2(x1)} ${r2(y1)}L${r2(x2)} ${r2(y2)}" stroke="${farg}" stroke-width="${sw}" stroke-linecap="round" fill="none"/>`;
  const g = (attr: string, s: string) => `<g data-a="${attr}">${s}</g>`;
  const PLATS: Record<number, number[]> = { 1: [4], 2: [2, 6], 3: [2, 4, 6], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 3, 6, 2, 5, 8], 7: [0, 3, 6, 2, 5, 8, 4], 8: [0, 1, 2, 3, 5, 6, 7, 8], 9: [0, 1, 2, 3, 4, 5, 6, 7, 8] };
  const ruta3 = (i: number, d = 29): Pkt => [50 + ((i % 3) - 1) * d, 50 + (Math.floor(i / 3) - 1) * d];
  const KANT = [1, 2, 5, 8, 7, 6, 3, 0]; // rutnätets kantrutor medurs från mitten upptill
  function bage(r: number, fran: number, langd: number, sw: number, farg: string) { const a = pol(50, 50, r, fran * 45 + 5), b = pol(50, 50, r, (fran + langd) * 45 - 5); return `<path d="M${a}A${r} ${r} 0 ${langd * 45 - 10 > 180 ? 1 : 0} 1 ${b}" fill="none" stroke="${farg}" stroke-width="${sw}"/>`; }
  // Räta linjer genom en konvex figur: alla streck slutar i konturen.
  function streckI(f: number, r: number, n: number, rikt: number) {
    const p = f === 0 ? reg(48, 50, 50, r, 0) : horn(f, 50, 50, r), a = (rikt * 45 * Math.PI) / 180, u = [Math.cos(a), Math.sin(a)], v = [-u[1], u[0]];
    const c = f === 2 ? [50, 50 + r * 0.2] : [50, 50], pr = p.map(([x, y]) => (x - c[0]) * v[0] + (y - c[1]) * v[1]), lo = Math.min(...pr), hi = Math.max(...pr); let s = '';
    for (let k = 1; k <= n; k++) {
      const d = lo + ((hi - lo) * k) / (n + 1) + 1e-5, t: Pkt[] = [];
      p.forEach(([x, y], i) => { const [x2, y2] = p[(i + 1) % p.length], a1 = (x - c[0]) * v[0] + (y - c[1]) * v[1] - d, a2 = (x2 - c[0]) * v[0] + (y2 - c[1]) * v[1] - d; if (a1 * a2 < 0) { const q = a1 / (a1 - a2); t.push([x + (x2 - x) * q, y + (y2 - y) * q]); } });
      if (t.length === 2) s += linje(...t[0], ...t[1]);
    }
    return s;
  }
  // Segmenten i linjefiguren: nio punkter, tolv raka streck och fyra diagonaler (varje hörnruta har en).
  const N = [18, 50, 82], SEG = [[0, 1], [1, 2], [3, 4], [4, 5], [6, 7], [7, 8], [0, 3], [3, 6], [1, 4], [4, 7], [2, 5], [5, 8], [0, 4], [2, 4], [6, 4], [8, 4]];
  const nod = (i: number): Pkt => [N[i % 3], N[Math.floor(i / 3)]];
  const OVER = [ // former som ligger på varandra
    () => `<rect x="12" y="12" width="76" height="76" rx="2" fill="none" stroke="${INK}" stroke-width="${SW}"/>`,
    () => `<circle cx="50" cy="50" r="27" fill="none" stroke="${INK}" stroke-width="${SW}"/>`,
    () => `<path d="M50 12L88 50L50 88L12 50Z" fill="none" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/>`,
    () => linje(50, 12, 50, 88), () => linje(12, 50, 88, 50), () => linje(12, 12, 88, 88), () => linje(88, 12, 12, 88),
    () => `<circle cx="50" cy="50" r="10" fill="${INK}" stroke="${VIT}" stroke-width="3.1"/>`,
  ];
  const BIT: Pkt[][] = [ // osymmetriska bitar: vimpel, vinkel och nyckel. Spegelbilden går aldrig att vrida fram.
    [[-8, 40], [-8, -40], [32, -22], [6, -6], [6, 40]],
    [[-22, 40], [-22, -40], [0, -40], [0, 18], [24, 18], [24, 40]],
    [[-14, 40], [-14, -40], [26, -40], [26, -24], [4, -24], [4, -10], [18, -10], [18, 6], [4, 6], [4, 40]],
  ];

const RITA: Record<string, (c: M8Varden) => string> = {
  ram: (c: M8Varden) => g('yf yy', form(c.yf, 50, c.yf === 2 ? 52 : 50, 37, c.yy)) + g('if iy', form(c.if, 50, c.yf === 2 ? 57 : 50, c.yf === 2 ? 11.5 : 14.5, c.iy, 3.2, 3)),
  antal: (c: M8Varden) => g('n f y', PLATS[c.n].map((i) => { const [x, y] = ruta3(i, 28); return form(c.f, x, y, 10, c.y, 3.2); }).join('')),
  storlek: (c: M8Varden) => { const [x, y] = [[13, 13], [87, 13], [87, 87], [13, 87]][c.p]; return g('s f y', form(c.f, 50, c.f === 2 ? 52 : 50, [12, 20, 29][c.s], c.y)) + g('p', `<circle cx="${x}" cy="${y}" r="7.5" fill="${INK}"/>`); },
  halv: (c: M8Varden) => { const R = [38, 30, 22][c.r - 1], a = pol(50, 50, R, c.v * 45 - 90), b = pol(50, 50, R, c.v * 45 + 90); return g('r', [38, 30].slice(0, c.r - 1).map((q) => `<circle cx="50" cy="50" r="${q}" fill="none" stroke="${INK}" stroke-width="3.1"/>`).join('')) + g('v y', `<circle cx="50" cy="50" r="${R}" fill="${FYLL[c.y]}" stroke="${INK}" stroke-width="3.1"/><path d="M${a}A${R} ${R} 0 0 1 ${b}Z" fill="${INK}" stroke="${INK}" stroke-width="3.1"/>`); },
  visare: (c: M8Varden) => { const e = pol(50, 50, 29, c.v * 45); return g('v', linje(50, 50, ...e, 5)) + g('m', form(c.m, 50, 50, 9, 2, 2)) + g('v f y', form(c.f, ...e, 12.5, c.y)); },
  linjer: (c: M8Varden) => g('m', [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => { const [x, y] = nod(i); return `<circle cx="${x}" cy="${y}" r="2.6" fill="${RAM}"/>`; }).join('') + c.m.map((i: number) => linje(...nod(SEG[i][0]), ...nod(SEG[i][1]), 5)).join('')),
  rutor: (c: M8Varden) => [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => { const [x, y] = ruta3(i, 26.5), p = c.m.includes(i), q = c.g.includes(i); return g(p ? 'm' : q ? 'g' : 'm g', `<rect x="${r2(x - 11.5)}" y="${r2(y - 11.5)}" width="23" height="23" rx="3" fill="${p ? INK : q ? GRA : 'none'}" stroke="${p || q ? INK : RAM}" stroke-width="2.6"/>`); }).join(''),
  former: (c: M8Varden) => g('m', c.m.map((i: number) => OVER[i]()).join('')),
  bagar: (c: M8Varden) => g('yv yl', `<circle cx="50" cy="50" r="35" fill="none" stroke="${RAM}" stroke-width="2"/>` + bage(35, c.yv - c.yl / 2, c.yl, 11, INK)) + g('iv', `<circle cx="50" cy="50" r="17" fill="none" stroke="${RAM}" stroke-width="2"/>` + bage(17, c.iv - 1, 2, 10, INK)),
  rand: (c: M8Varden) => g('f', form(c.f, 50, 50, 36, 0)) + g('n v', streckI(c.f, 36, c.n, c.v)),
  staplar: (c: M8Varden) => ['a', 'b', 'c'].map((k, i) => g(k, Array.from({ length: 5 }, (_, j) => `<rect x="${13 + i * 27}" y="${r2(74.5 - j * 15.5)}" width="20" height="12.5" rx="2.5" fill="${j < c[k] ? INK : 'none'}" stroke="${j < c[k] ? INK : RAM}" stroke-width="2"/>`).join(''))).join(''),
  kant: (c: M8Varden) => { const [x, y] = ruta3(KANT[c.p], 28), [u, w] = ruta3(KANT[c.q], 28); return `<g data-a="p q m"><path d="M8 8H92V92H8ZM36 8V92M64 8V92M8 36H92M8 64H92" fill="none" stroke="${RAM}" stroke-width="2"/></g>` + g('p', `<rect x="${x - 11}" y="${y - 11}" width="22" height="22" rx="2" fill="${INK}"/>`) + g('q', `<circle cx="${u}" cy="${w}" r="8.5" fill="${VIT}" stroke="${INK}" stroke-width="5"/>`) + g('m', form(c.m, 50, 50, 8.5, 1, 2.6)); },
  par: (c: M8Varden) => g('f1 y1', form(c.f1, 50, 27, 16, c.y1)) + `<g data-a="f1 y1 f2 y2">${linje(12, 50, 88, 50, 2.6, RAM)}</g>` + g('f2 y2', form(c.f2, 50, c.f2 === 2 ? 72 : 73, 16, c.y2)),
  stralar: (c: M8Varden) => g('n e', Array.from({ length: c.n }, (_, i) => { const a = (i * 360) / c.n, [x, y] = pol(50, 50, 37, a); return linje(50, 50, x, y, 4) + (c.e === 1 ? `<circle cx="${x}" cy="${y}" r="6.5" fill="${INK}"/>` : c.e === 2 ? linje(x + 9 * Math.cos((a * Math.PI) / 180), y + 9 * Math.sin((a * Math.PI) / 180), x - 9 * Math.cos((a * Math.PI) / 180), y - 9 * Math.sin((a * Math.PI) / 180), 4.5) : ''); }).join('')) + g('y', `<circle cx="50" cy="50" r="13" fill="${FYLL[c.y]}" stroke="${INK}" stroke-width="${SW}"/>`),
  kring: (c: M8Varden) => g('h', KANT.map((i, k) => { const [x, y] = ruta3(i, 37); return c.h.includes(k) ? `<circle cx="${x}" cy="${y}" r="7.5" fill="${INK}"/>` : `<circle cx="${x}" cy="${y}" r="2.4" fill="${RAM}"/>`; }).join('')) + g('f y', form(c.f, 50, 50, 17, c.y)),
  bricka: (c: M8Varden) => { const h = (n: number, cy: number) => Array.from({ length: n }, (_, i) => `<circle cx="${r2(50 + ((i % 5) - (Math.min(5, n - 5 * Math.floor(i / 5)) - 1) / 2) * 14)}" cy="${n > 5 ? cy + (i < 5 ? -8 : 8) : cy}" r="5" fill="${INK}"/>`).join(''); return `<g data-a="a b"><rect x="9" y="9" width="82" height="82" rx="10" fill="none" stroke="${INK}" stroke-width="${SW}"/>${linje(9, 50, 91, 50)}</g>` + g('a', h(c.a, 29.5)) + g('b', h(c.b, 70.5)); },
  bit: (c: M8Varden) => { const b = BIT[c.k].map(([x, y]) => { const X = (c.s ? -x : x) * 0.98, a = (c.v * 45 * Math.PI) / 180; return [50 + X * Math.cos(a) - y * 0.98 * Math.sin(a), 50 + X * Math.sin(a) + y * 0.98 * Math.cos(a)] as Pkt; }); return g('v k y s', `<path d="${bana(b)}" fill="${FYLL[c.y]}" stroke="${INK}" stroke-width="${SW}" stroke-linejoin="round"/>`); },
};

export type M8Varld = keyof typeof RITA;

/** Figurens innehåll i en 100 × 100-ruta. `visa`: tona ner delar som inte visar den egenskapen. */
export function rita8(v: string, c: M8Varden, visa?: string | null): string {
  const s = RITA[v]?.(c) ?? '';
  if (!visa) return s;
  return s.replace(/<g data-a="([^"]*)">/g, (hel, a: string) => (a.split(' ').includes(visa) ? hel : `<g data-a="${a}" opacity="0.13">`));
}
