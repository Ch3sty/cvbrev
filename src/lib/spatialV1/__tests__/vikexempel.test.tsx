import { act, cleanup, fireEvent, render } from '@testing-library/react';
import { renderToStaticMarkup } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import VikExempel, { VIK_EXEMPEL, exempelLage } from '../VikExempel';
import { LosningBild, SekvensBild } from '../VikPapper';
import grund from '../bankGrund.json';
import avancerad from '../bankAvancerad.json';
import expert from '../bankExpert.json';
import artiklar from '@/lib/artikelfigurer/spatial.json';

/* eslint-disable @typescript-eslint/no-explicit-any */
const alla = ([grund, avancerad, expert, artiklar] as any[]).flat().filter((q) => q.sekvens);
const rit = (e: any) => renderToStaticMarkup(<svg>{e}</svg>);
const antal = (s: string, t: string) => s.split(`data-hal="${t}"`).length - 1;
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

describe('exemplet före första frågan', () => {
  it('arken finns inte bland frågorna, varken som uppgift eller facit', () => {
    expect(alla.length).toBe(249);
    for (const f of ['B', 'D'] as const) {
      const eget = rit(VIK_EXEMPEL[f].sekvens.map((_, i) => <SekvensBild key={i} form={f} sekvens={VIK_EXEMPEL[f].sekvens} i={i} />));
      const facit = rit(<LosningBild form={f} sekvens={VIK_EXEMPEL[f].sekvens} ark={VIK_EXEMPEL[f].ark} t={1} />);
      for (const q of alla) {
        expect(rit(q.sekvens.map((_: any, i: number) => <SekvensBild key={i} form={q.form} sekvens={q.sekvens} i={i} />)), q.id).not.toBe(eget);
        const forsta = q.sekvens[0];
        const ark = q.form === 'B' ? q.options[q.correctAnswer] : { n: forsta.n, hal: forsta.hal ?? [], klipp: forsta.klipp ?? [] };
        expect(rit(<LosningBild form={q.form} sekvens={q.sekvens} ark={ark} t={q.sekvens.filter((x: any) => x.kind === 'ark-vik').length} />), q.id).not.toBe(facit);
      }
    }
  });
  it('bilden stämmer med texten i varje steg', () => {
    expect(antal(rit(exempelLage('B', 1500).bild), 'genom')).toBe(antal(rit(<SekvensBild form="B" sekvens={VIK_EXEMPEL.B.sekvens} i={1} />), 'genom'));
    expect(rit(exempelLage('B', 1100).bild)).toContain('data-hal="genom"');
    expect(antal(rit(exempelLage('B', 0).bild), 'genom')).toBe(0);
    expect(antal(rit(exempelLage('B', 9999).bild), 'genom')).toBe(2 * 1);
    expect(antal(rit(exempelLage('D', 0).bild), 'genom')).toBe(3);
    expect(antal(rit(exempelLage('D', 9999).bild), 'tackt')).toBe(1);
    // Det enda öppna hålet går genom två lager.
    expect(antal(rit(exempelLage('D', 9999).bild), 'genom')).toBe(2);
    expect([0, 1100, 2200].map((m) => exempelLage('B', m).steg)).toEqual([0, 1, 2]);
    expect([0, 1200, 2200].map((m) => exempelLage('D', m).steg)).toEqual([0, 1, 2]);
  });
  it('står still tills någon trycker, går till slutet, byter form och kan visas igen', () => {
    let nasta: ((n: number) => void) | null = null;
    vi.stubGlobal('requestAnimationFrame', (f: any) => { nasta = f; return 1; });
    vi.stubGlobal('cancelAnimationFrame', () => { nasta = null; });
    const { container, getByText } = render(<VikExempel former={['D', 'B']} />);
    const bild = () => container.querySelector('[data-exempel-bild]')!.innerHTML;
    const knapp = () => container.querySelector('[data-exempel-spela]')!;
    const vila = bild();
    expect(nasta).toBeNull();
    fireEvent.click(knapp());
    for (const n of [0, 1500, 9999]) act(() => nasta?.(n));
    expect(bild()).not.toBe(vila);
    expect(knapp().textContent).toBe('Visa igen');
    expect(container.querySelectorAll('[aria-current="step"]').length).toBe(1);
    fireEvent.click(getByText('Arket viks upp'));
    expect(knapp().textContent).toBe('Visa hur det går till');
    expect(container.querySelectorAll('[aria-current="step"]').length).toBe(0);
  });
  it('minskad rörelse: bara stillbilder', () => {
    const t = [1200, 1600, 2100].map((m) => rit(exempelLage('D', m, true).bild));
    expect(new Set(t).size).toBe(1);
  });
});
