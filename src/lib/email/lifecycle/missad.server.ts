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
import { hittaOrd } from '@/lib/ordforradV1/fragor.server';
import { hittaDeduktivFraga } from '@/lib/deduktivV1/fragor.server';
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
      const b = med(q as unknown as Fraga | undefined, q?.forklaring);
      return b && { ...b, figur: { sort: 'spatial', id } };
    }
    case 'ordforrad': {
      const q = hittaOrd(id);
      const b = med(q as unknown as Fraga | undefined, null);
      return b && q ? { ...b, ord: { ord: q.ord, ratt: String(q.options[q.correctAnswer]), motsats: q.typ !== 'synonym' } } : b;
    }
    case 'deduktiv': {
      const q = hittaDeduktivFraga(id);
      const b = med(q as unknown as Fraga | undefined, null);
      const villkor = [q?.intro, ...(q?.villkor ?? [])].filter((v): v is string => Boolean(v));
      // Tio villkor hör hemma i genomgången, inte i ett mejl.
      return b && villkor.length <= 5 ? { ...b, villkor, regel: q!.options[q!.correctAnswer] } : null;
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
