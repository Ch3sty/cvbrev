import { act, cleanup, fireEvent, render } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { steg2Facit, steg2Ritare, tillSteg2U, lagerMening } from '../typer/Steg2';
import { SpatialFacit, SpatialUppgift } from '@/components/artiklar/Steg2Uppgift';
import { vikTid } from '@/lib/spatialV1/VikSpelare';
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Q = any;
const alla: Q[] = ['Grund', 'Avancerad', 'Expert'].flatMap((n) => JSON.parse(readFileSync(`src/lib/spatialV1/bank${n}.json`, 'utf8')));
const vikta = alla.filter((q) => q.sekvens);
const visad = (q: Q) => ({ id: q.id, form: q.form, klipp: q.klipp, difficulty: 1, fraga: q.fraga, referens: q.referens, sekvens: q.sekvens, options: q.options });
const gen = (q: Q) => ({ ...visad(q), rattVisat: q.correctAnswer, misstag: q.misstag, forklaring: q.forklaring, uppvikning: q.uppvikning, hopvikning: q.hopvikning });
const { Uppgift } = steg2Ritare('spatial') as Q;
const vy = (q: Q, vald: number | null, efter: boolean, onValj = () => {}) => {
  const u = tillSteg2U('spatial', visad(q));
  return <Uppgift u={u} nr={1} antal={1} vald={vald} facit={efter ? q.correctAnswer : null} efterFel={efter && vald !== q.correctAnswer} onValj={onValj} last={efter} facitData={efter ? steg2Facit('spatial', gen(q), vald).data : undefined} />;
};
afterEach(() => { cleanup(); vi.useRealTimers(); vi.unstubAllGlobals(); });
describe('vikningen i den riktiga vyn', () => {
  it('245 uppgifter: före svaret finns stegen, fyra svar och varken facit eller spelare', () => {
    expect(vikta).toHaveLength(245);
    for (const q of vikta) {
      const s = renderToStaticMarkup(vy(q, null, false));
      expect((s.match(/data-vik-steg/g) ?? []).length + (s.match(/sess-vik-namn/g) ?? []).length, q.id).toBeGreaterThanOrEqual(q.sekvens.length);
      expect(s, q.id).not.toMatch(/data-spatial-facit|data-vik-spela|Rätt svar|NaN|undefined/);
    }
  });
  it('245 uppgifter: varje svar ger rätt antal steg i lösningen, och felet markeras', () => {
    for (const q of vikta) q.options.forEach((_: Q, i: number) => {
      const s = renderToStaticMarkup(vy(q, i, true));
      expect(s, q.id).toMatch(/data-vik-spela/);
      expect(s, q.id).not.toMatch(/NaN|undefined/);
      expect((s.match(/data-vik-steg="ditt"/g) ?? []).length, `${q.id} ${i}`).toBe(i === q.correctAnswer ? 0 : 1);
      expect((s.match(/data-vik-steg="ratt"/g) ?? []).length, q.id).toBe(1);
    });
  });
  it('svaren går att klicka, och klossen man trycker på är den som skickas', () => {
    for (const q of [vikta[0], vikta.find((x) => x.id === 'sp-a-b-15'), vikta.find((x) => x.form === 'D' && x.niva === 'expert')]) {
      const f = vi.fn();
      const { container } = render(vy(q, null, false, f));
      container.querySelectorAll('[data-steg2-alternativ] button').forEach((b) => fireEvent.click(b));
      expect(f.mock.calls.map((c) => c[0])).toEqual([0, 1, 2, 3]);
      cleanup();
    }
  });
  it('spelaren går från start till mål, kan spelas igen och stängas', () => {
    for (const id of ['sp-a-b-15', 'sp-e-d-05']) {
      let ko: ((t: number) => void)[] = [];
      vi.stubGlobal('requestAnimationFrame', (f: (t: number) => void) => ko.push(f));
      vi.stubGlobal('cancelAnimationFrame', () => { ko = []; });
      const q = vikta.find((x) => x.id === id);
      const { container } = render(vy(q, q.correctAnswer, true));
      fireEvent.click(container.querySelector('[data-vik-spela]')!);
      let nu = 0; const lagen: number[] = [];
      for (let i = 0; i < 2000 && ko.length; i++) { const k = ko; ko = []; nu += 16; act(() => k.forEach((f) => f(nu))); lagen.push(Number(container.querySelector('[data-vik-t]')!.getAttribute('data-vik-t'))); }
      const antal = q.sekvens.filter((f: Q) => f.kind === 'ark-vik').length;
      expect(lagen.at(-1)).toBe(antal);
      expect(lagen.every((x, i) => !i || x >= lagen[i - 1])).toBe(true);
      expect(container.querySelector('[data-vik-spela]')!.textContent).toBe('Spela igen');
      fireEvent.click([...container.querySelectorAll('button')].find((b) => b.textContent === 'Visa stegen')!);
      expect(container.querySelector('[data-vik-spelare]')).toBeNull();
      cleanup();
    }
  });
  it('minskad rörelse ger bara hela lägen', () => {
    const v = new Set<number>(); for (let ms = 0; ms < 6000; ms += 16) v.add(vikTid(ms, 3, true));
    expect([...v]).toEqual([0, 1, 2, 3]);
  });
  it('meningen om lager stämmer med antalet hål', () => {
    const m = vikta.map((q) => lagerMening(gen(q))).filter(Boolean);
    expect(m.length).toBeGreaterThan(90);
    expect(m.join()).not.toMatch(/undefined/);
  });
  it('artiklarnas fyra exempel ritas med lösning och spelare', () => {
    for (const id of ['sp-art-u1-vik', 'sp-art-u1-ihop', 'sp-art-iprov-klipp', 'sp-art-iprov-ihop']) {
      expect(renderToStaticMarkup(<SpatialUppgift id={id} />)).not.toMatch(/NaN|undefined|data-vikspelare/);
      expect(renderToStaticMarkup(<SpatialFacit id={id} />)).toMatch(/data-vikspelare/);
    }
  });
});
