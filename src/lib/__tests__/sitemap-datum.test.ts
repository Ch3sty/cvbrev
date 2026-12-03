import { describe, expect, it } from 'vitest';
import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { senastAndrad } from '@/lib/sitemap-datum';
import sitemap from '@/app/sitemap';

const NU = new Date('2026-12-03T12:00:00Z');

describe('senastAndrad', () => {
  it('väljer updated före date', () => {
    expect(senastAndrad({ date: '2025-04-20', updated: '2026-11-17' }, NU)?.toISOString().slice(0, 10)).toBe(
      '2026-11-17',
    );
  });

  it('faller tillbaka på date när updated saknas', () => {
    expect(senastAndrad({ date: '2025-04-20' }, NU)?.toISOString().slice(0, 10)).toBe('2025-04-20');
  });

  it('faller tillbaka på date när updated är ogiltigt eller i framtiden', () => {
    expect(senastAndrad({ date: '2025-04-20', updated: 'snart' }, NU)?.toISOString().slice(0, 10)).toBe('2025-04-20');
    expect(senastAndrad({ date: '2025-04-20', updated: '2027-01-01' }, NU)?.toISOString().slice(0, 10)).toBe(
      '2025-04-20',
    );
  });

  it('tar ett ociterat YAML-datum (Date-objekt)', () => {
    expect(senastAndrad({ date: '2025-04-20', updated: new Date('2026-11-22') }, NU)?.toISOString().slice(0, 10)).toBe(
      '2026-11-22',
    );
  });

  it('ger undefined när inget giltigt datum finns', () => {
    expect(senastAndrad({ date: 'fel', updated: undefined }, NU)).toBeUndefined();
  });
});

describe('sitemapens artikeldatum', () => {
  const karta = sitemap();
  const nu = Date.now();

  function forvantat(katalog: string, prefix: string) {
    const dir = path.join(process.cwd(), katalog);
    return fs
      .readdirSync(dir)
      .filter((f) => f.endsWith('.mdx'))
      .map((f) => {
        const data = matter(fs.readFileSync(path.join(dir, f), 'utf8')).data as { date: string; updated?: string };
        return { url: `https://www.jobbcoach.ai/${prefix}/${f.replace(/\.mdx$/, '')}`, data };
      });
  }

  for (const [katalog, prefix] of [
    ['content/artiklar', 'artiklar'],
    ['content/rekryterare', 'for-rekryterare/insikter'],
  ] as const) {
    it(`${prefix}: lastModified är updated ?? date, giltigt och aldrig i framtiden`, () => {
      const filer = forvantat(katalog, prefix);
      expect(filer.length).toBeGreaterThan(0);
      for (const { url, data } of filer) {
        const rad = karta.find((r) => r.url === url);
        expect(rad, url).toBeDefined();
        const lm = rad!.lastModified as Date;
        expect(lm instanceof Date && !Number.isNaN(lm.getTime()), url).toBe(true);
        expect(lm.getTime(), url).toBeLessThanOrEqual(nu);
        const ratt = String(data.updated ?? data.date).slice(0, 10);
        expect(lm.toISOString().slice(0, 10), url).toBe(ratt);
      }
    });
  }
});
