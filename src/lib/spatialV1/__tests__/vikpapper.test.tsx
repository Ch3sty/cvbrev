// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import { arketVid, genomAlla, halmitt, heltArk, inomPoly, ruthorn, vikningar } from '../vikt';
import { LosningBild, SekvensBild } from '../VikPapper';
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Q = any;
const alla: Q[] = ['Grund', 'Avancerad', 'Expert'].flatMap((n) => JSON.parse(readFileSync(`src/lib/spatialV1/bank${n}.json`, 'utf8'))).concat(JSON.parse(readFileSync('src/lib/artikelfigurer/spatial.json', 'utf8')));
const vikta = alla.filter((q) => q.sekvens);
const nyckel = (P: number[][]) => P.map((p) => p.map((x) => Math.round(x * 100) / 100).join()).sort().join(' ');
const unika = (P: number[][]) => [...new Map(P.map((p) => [nyckel([p]), p])).values()];
describe('papperet mot facit', () => {
  it('245 uppgifter i bankerna och 4 i artiklarna', () => expect(vikta).toHaveLength(249));
  it('form B: arket ihopvikt från facit ger precis de stansade hålen genom alla lager', () => {
    for (const q of vikta.filter((x) => x.form === 'B')) {
      const u = q.options[q.correctAnswer];
      const L = arketVid(heltArk(u.n, u.hal, u.klipp), vikningar(q.sekvens), 9);
      const h = unika(L.flatMap((o) => o.hal));
      expect(nyckel(h), q.id).toBe(nyckel(q.sekvens.at(-1).hal.map(halmitt)));
      expect(h.every((p) => genomAlla(L, p as [number, number])), q.id).toBe(true);
      expect(nyckel(unika(L.flatMap((o) => o.klipp.map((k) => [k.reduce((s, p) => s + p[0], 0) / 4, k.reduce((s, p) => s + p[1], 0) / 4])))), q.id).toBe(nyckel((q.sekvens.at(-1).klipp ?? []).map(halmitt)));
    }
  });
  it('form D: hålen och klippen genom alla lager är facits', () => {
    for (const q of vikta.filter((x) => x.form === 'D')) {
      const L = arketVid(heltArk(q.sekvens[0].n, q.sekvens[0].hal, q.sekvens[0].klipp), vikningar(q.sekvens), 9);
      const f = q.options[q.correctAnswer];
      const genom = unika(L.flatMap((o) => o.hal)).filter((p) => genomAlla(L, p as [number, number]) );
      const klipp = unika(L.flatMap((o) => o.klipp.map((k) => [k.reduce((s, p) => s + p[0], 0) / 4, k.reduce((s, p) => s + p[1], 0) / 4]))).filter((c) => L.filter((o) => inomPoly(o.poly, c as [number, number])).every((o) => o.klipp.some((k) => inomPoly(k, c as [number, number]))));
      expect(nyckel(genom), q.id).toBe(nyckel(f.hal.map(halmitt)));
      expect(nyckel(klipp), q.id).toBe(nyckel((f.klipp ?? []).map(halmitt)));
    }
  });
  it('varje läge har samma kontur som bankens figur', () => {
    for (const q of vikta) q.sekvens.forEach((f: Q, i: number) => {
      const L = arketVid(heltArk(f.n), vikningar(q.sekvens), i);
      for (let x = 0.13; x < f.n; x += 0.37) for (let y = 0.11; y < f.n; y += 0.37) expect(L.some((o) => inomPoly(o.poly, [x, y])), `${q.id} ${i}`).toBe(inomPoly(f.poly, [x, y]));
    });
  });
  it('uppgiftens bilder i form D visar inga hål efter första rutan (svaret avslöjas inte)', () => {
    for (const q of vikta.filter((x) => x.form === 'D')) q.sekvens.forEach((_: Q, i: number) => {
      const s = renderToStaticMarkup(<svg><SekvensBild form="D" sekvens={q.sekvens} i={i} /></svg>);
      expect((s.match(/data-hal/g) ?? []).length, q.id).toBe(i ? 0 : q.sekvens[0].hal.length);
    });
  });
  it('alla lägen i rörelsen ritas utan ogiltiga tal, inom rutan och utan förbjudna element', () => {
    for (const q of vikta) {
      const k = vikningar(q.sekvens).length;
      const ark = q.form === 'B' ? q.options[q.correctAnswer] : { n: q.sekvens[0].n, hal: q.sekvens[0].hal, klipp: q.sekvens[0].klipp ?? [] };
      for (let t = 0; t <= k; t += 0.125) {
        const s = renderToStaticMarkup(<svg><LosningBild form={q.form} sekvens={q.sekvens} ark={ark} t={t} /></svg>);
        expect(s, q.id).not.toMatch(/NaN|undefined|Infinity|<text|<use|<mask|<filter|clipPath/);
        const tal = [...s.matchAll(/ d="([^"]+)"/g)].flatMap((m) => m[1].match(/-?\d+(\.\d+)?/g)!.map(Number));
        expect(tal.length && tal.every((x) => x >= 0 && x <= 100), `${q.id} ${t}`).toBe(true);
      }
    }
  });
});
void ruthorn;
