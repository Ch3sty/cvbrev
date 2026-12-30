// Resultatets miniatyr och adminvyn ritar pappersvikningen med samma papper som testet.
import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { SpatialGenomgangVy, SpatialUppgift, Steg2Miniatyr } from '../Uppgifter';
import { LosningBild, SekvensBild } from '@/lib/spatialV1/VikPapper';
import { genomgaSpatial, hittaSpatial, visaSpatial } from '@/lib/spatialV1/fragor.server';
import grund from '@/lib/spatialV1/bankGrund.json';
import avancerad from '@/lib/spatialV1/bankAvancerad.json';
import expert from '@/lib/spatialV1/bankExpert.json';
import type { ArkUtFigur } from '@/lib/spatialV1/types';

const ids = ([grund, avancerad, expert] as unknown as { id: string; form: string }[][]).flat().filter((q) => q.form === 'B' || q.form === 'D').map((q) => q.id);
const inre = (e: React.ReactElement) => renderToStaticMarkup(<svg>{e}</svg>).slice(5, -6);

describe('pappersvikningen i genomgång, miniatyr och admin', () => {
  it('alla 245: uppgift, lösning och miniatyr', () => {
    expect(ids.length).toBe(245);
    for (const id of ids) {
      const q = hittaSpatial(id)!;
      const v = visaSpatial(q, 'x', false);
      const g = genomgaSpatial(q, 'x', false);
      const form = q.form as 'B' | 'D';
      const n = v.sekvens!.length;
      const uppgift = renderToStaticMarkup(<SpatialUppgift u={v} valt={null} />);
      expect(uppgift.split('data-papper').length - 1, id).toBe(n);
      for (let i = 0; i < n; i++) expect(uppgift.includes(inre(<SekvensBild form={form} sekvens={v.sekvens!} i={i} />)), id).toBe(true);
      const steg = form === 'B' ? g.uppvikning! : g.hopvikning!;
      const ark = (form === 'B' ? steg[steg.length - 1] : steg[0]) as ArkUtFigur;
      expect(ark.kind, id).toBe('ark-ut');
      expect(steg.length, id).toBe(v.sekvens!.filter((f) => f.kind === 'ark-vik').length + (form === 'D' ? 1 : 0));
      const losning = renderToStaticMarkup(<SpatialGenomgangVy g={g} valt={null} />);
      const bilder = steg.map((_, i) => inre(<LosningBild form={form} sekvens={v.sekvens!} ark={ark} t={form === 'B' ? i + 1 : i} />));
      expect(losning.split('data-papper').length - 1, id).toBe(steg.length);
      // I tur och ordning, och sista bilden är helt uppvikt respektive helt ihopvikt.
      let fran = 0;
      bilder.forEach((b, t) => { const p = losning.indexOf(b, fran); expect(p, id + ' ' + t).toBeGreaterThan(-1); fran = p + b.length; });
      const mini = renderToStaticMarkup(<Steg2Miniatyr g={g} />);
      expect(mini.includes(inre(<SekvensBild form={form} sekvens={v.sekvens!} i={form === 'D' ? 0 : n - 1} />)), id).toBe(true);
    }
  });
});
