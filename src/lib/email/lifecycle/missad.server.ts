// src/lib/email/lifecycle/missad.server.ts
// Frågan som blev fel i Nivåkollen, med regeln och bankens egen förklaring
// till just det svaret. Verbalt och numeriskt hör till en längre text och går
// inte att visa för sig: där blir det null, och mejlet leder till genomgången.

import 'server-only';
import { BANK_FOR_RUTT, hittaFraga } from '@/lib/logicTestV7/fragor.server';
import { hittaFigurFraga } from '@/lib/figurserierV1/fragor.server';
import { byggMisstag } from '@/lib/figurserierV1/f6/tillSerie';
import { hittaTalserie, talserieMisstag, talserieRegel } from '@/lib/talserierV1/fragor.server';
import { arV6 } from '@/lib/talserierV1/select';
import { m } from '@/lib/talserierV1/m6/rita';
import { hittaSpatial } from '@/lib/spatialV1/fragor.server';
import type { Sort8 } from '@/lib/spatialV1/kropp8/typer';
import { hittaOrd } from '@/lib/ordforradV1/fragor.server';
import { hittaDeduktivFraga } from '@/lib/deduktivV1/fragor.server';
import { arBrade } from '@/lib/deduktivV1/d6/typer';
import { misstag6 } from '@/lib/deduktivV1/d6/svar';
import { facit6 } from '@/lib/deduktivV1/d6/till';
import type { FigurSort } from '../figurlank';
import type { StartKind } from './traningsmejl';

export interface Missad {
  regel: string | null;
  /** Varför just det svaret inte stämmer. */
  misstag: string;
  /** Raden: null där svaret ska stå. Gamla frågor har bara de visade talen, svaret kommer sist. */
  serie?: { tal: (number | null)[]; ratt: string[] };
  /** Logikuppgiftens påståenden: utan dem går förklaringen inte att följa. */
  villkor?: string[];
  ord?: { ord: string; ratt: string; motsats: boolean };
  figur?: { sort: FigurSort; id: string };
}

interface Svar {
  q_id?: string;
  selected?: number;
  correct?: boolean;
}

/** Sorterna bland kropparna som mejlet kan visa som en bild. */
const KROPP8_I_MEJL: readonly Sort8[] = ['vrid', 'antal', 'fattas', 'platt'];

type Fraga = { correctAnswer: number; misstag?: string[]; rule?: string; regel?: string; forklaring?: string };

function forklara(kind: StartKind, id: string, valt: number): Missad | null {
  const med = (q: Fraga | undefined, regel: string | null | undefined): Missad | null => {
    const m = q?.misstag?.[valt];
    return m ? { regel: regel ?? null, misstag: m } : null;
  };
  switch (kind) {
    case 'matris': {
      const q = hittaFraga(BANK_FOR_RUTT.prov, id) as unknown as Fraga | undefined;
      const b = med(q, q?.rule);
      return b && { ...b, figur: { sort: 'matris', id } };
    }
    case 'figurserie': {
      const q = hittaFigurFraga(id);
      // Bankversion 6: alla former går att visa som bild, och Bygg själv har inga alternativ att slå upp.
      if (q?.fraga6) {
        const misstag = q.form === 'bygg' ? byggMisstag(q.fraga6, valt) : q.misstag[valt];
        return misstag ? { regel: q.rule, misstag, figur: { sort: 'figurserie', id } } : null;
      }
      const b = med(q, q?.rule);
      return b && (q?.form === 'bryter' ? b : { ...b, figur: { sort: 'figurserie', id } });
    }
    case 'talserie': {
      const q = hittaTalserie(id);
      const misstag = q ? talserieMisstag(q, valt) : null;
      if (!q || !misstag) return null;
      const b = { regel: talserieRegel(q), misstag };
      if (!arV6(q)) return { ...b, serie: { tal: q.visade, ratt: q.options[q.correctAnswer].map(String) } };
      return { ...b, serie: { tal: q.rad, ratt: q.facit.map(m) } };
    }
    case 'spatial': {
      const q = hittaSpatial(id);
      if (q?.kropp8) {
        // Kropparna: bara de sorter som går att förstå med en stillbild. Svarens bokstäver är blandade i testet och skrivs om.
        const misstag = q.misstag[valt];
        if (!misstag || !KROPP8_I_MEJL.includes(q.kropp8.sort)) return null;
        return {
          regel: q.forklaring.replace(/precis som svar [A-D]\b/, 'precis som rätt svar').replace(/Det här är bit [A-D], som den ser ut i svaret\./, 'Börja med biten i rätt svar.'),
          misstag: misstag.replace(/^(Kropp|Bit|Figur) [A-D]\b/, 'Det').replace(/^I figur [A-D]\b/, 'Där'),
          figur: { sort: 'spatial', id },
        };
      }
      const b = med(q as unknown as Fraga | undefined, q?.forklaring);
      return b && { ...b, figur: { sort: 'spatial', id } };
    }
    case 'ordforrad': {
      const q = hittaOrd(id);
      // Ord i mening och ordpar går inte att förklara på en rad: ta nästa miss i stället.
      if (q?.typ === 'ordmening' || q?.typ === 'ordpar') return null;
      const b = med(q as unknown as Fraga | undefined, null);
      return b && q ? { ...b, ord: { ord: q.ord, ratt: String(q.options[q.correctAnswer]), motsats: q.typ !== 'synonym' } } : b;
    }
    case 'deduktiv': {
      const q = hittaDeduktivFraga(id);
      if (!q) return null;
      const f = q.fraga6;
      if (f && arBrade(f.sort)) {
        // På brädet: den rätta ordningen går att skriva på en rad, resten hör hemma i genomgången.
        const misstag = misstag6(f.sort, f.data, q.villkor, facit6(f, []), valt);
        if (!misstag || f.data.form !== 'rad') return null;
        const saker = f.data.saker;
        const rad = saker.map((_, p) => saker[(f.ratt as number[]).indexOf(p)]).join(', ');
        return { regel: `Rätt ordning: ${rad}`, misstag, villkor: [f.intro, ...f.villkor] };
      }
      const b = med(q as unknown as Fraga, null);
      const villkor = [q.intro, ...q.villkor, f?.slutsats ? `Slutsatsen: ${f.slutsats}` : null].filter((v): v is string => Boolean(v));
      // Tio villkor hör hemma i genomgången, inte i ett mejl.
      return b && villkor.length <= 5 ? { ...b, villkor, regel: q.options[q.correctAnswer] } : null;
    }
    default:
      return null;
  }
}

/** Den första missen som går att förklara, och hur många fler det finns. */
export function hittaMissad(kind: StartKind, answers: unknown): { missad: Missad | null; antalFel: number; antal: number } {
  const svar = (Array.isArray(answers) ? answers : []) as Svar[];
  const fel = svar.filter((s) => s?.correct === false);
  let missad: Missad | null = null;
  for (const s of fel) {
    if (typeof s.q_id !== 'string' || typeof s.selected !== 'number' || s.selected < 0) continue;
    const m = forklara(kind, s.q_id, s.selected);
    // Hellre en fråga som går att rita än en som bara går att beskriva.
    if (m && (m.figur || m.serie || m.ord || m.villkor)) return { missad: m, antalFel: fel.length, antal: svar.length };
    missad ??= m;
  }
  return { missad, antalFel: fel.length, antal: svar.length };
}
