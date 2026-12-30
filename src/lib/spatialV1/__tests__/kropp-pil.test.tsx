// Blickpilen i kropparna ska synas på både det mörka brädet och ljust papper.
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { SpatialFigurElement } from '../ritare';
import geometri from '../geometri.json';
import grund from '../bankGrund.json';
import avancerad from '../bankAvancerad.json';
import expert from '../bankExpert.json';
import type { SpatialFigur } from '../types';

const lum = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const kontrast = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

describe('kropparnas blickpil', () => {
  it('har minst 3:1 mot brädet och mot papperet', () => {
    for (const botten of ['#1B2246', '#FFFFFF']) expect(kontrast(geometri.farger.pil, botten)).toBeGreaterThanOrEqual(3);
  });
  it('ritas i pilens färg i alla kroppar', () => {
    const kroppar = ([grund, avancerad, expert] as unknown as { id: string; referens?: SpatialFigur }[][]).flat().filter((q) => q.referens?.kind === 'kropp');
    expect(kroppar.length).toBe(60);
    for (const q of kroppar) {
      const svg = renderToStaticMarkup(<SpatialFigurElement fig={q.referens!} />);
      expect(svg.split(`stroke="${geometri.farger.pil}"`).length - 1, q.id).toBe(2);
    }
  });
});
