// src/lib/tester/saljkort.ts
// =============================================================================
// Säljkortet under resultaten i testrummet (brief-nivakoll-saljkort-2026-12-04):
// lägesvalet och texterna. Ren modul utan React, så att lägesvalet går att
// testa och texterna aldrig står i JSX.
//
// Regler som inte får brytas:
//   - Kortet säljer bara testernas egen del av Premium. Inga brev, inget CV,
//     inga jobb.
//   - "Så mycket du vill" gäller bara träningen. Övningsprov och Nivåkollen
//     har tak också med Premium, så orden står aldrig vid dem.
//   - Namn och pris ur plans, aldrig fasta strängar.
// =============================================================================

import { PLAN_BY_KEY, SALD_PLAN, paketKort, paketNamn } from '@/lib/plans/plans';
import { NIVA_GOR } from '@/lib/nivakoll/copy';
import type { NivakollKind } from '@/lib/nivakoll/niva';
import { PASS_COPY } from '@/lib/traning/pass-copy';
import { RESULTAT } from '@/lib/tester/copy';

export type SaljkortLage = 'nivakoll' | 'nivatest' | 'trana_klar';
export type SaljkortVariant = 'gratispass' | 'nasta';
export type Trappsteg = 1 | 2 | 3;

/** Provets nivå börjar vid 4 och expertnivån vid 7 på skalan 1 till 10. */
export const PROVETS_GRANS = 4;
export const EXPERT_GRANS = 7;

/** Nivån avrundad till en decimal, som den skrivs ut. Lägesvalet följer det som syns. */
export function avrundaNiva(n: number): number {
  return Math.round(n * 10) / 10;
}

/** Trappsteget nivån står på: 1 Grund (under 4), 2 Provets nivå (4 till under 7), 3 Expert (7 och uppåt). */
export function trappstegFor(niva: number): Trappsteg {
  const n = avrundaNiva(niva);
  if (n >= EXPERT_GRANS) return 3;
  if (n >= PROVETS_GRANS) return 2;
  return 1;
}

/**
 * Lägesvalet. null = inget kort (kontot har Premium: allt som i dag).
 *
 * gratispass bara på Nivåkollen i matrisen, och bara när dagens gratis
 * grundpass får startas enligt samma beslut som passets spärr
 * (Traningsstatus.grundpassIdag, tillgangFor i motor.server). Saknas fältet
 * (äldre svar, läsfel) lovar kortet inget pass.
 */
export function saljkortVariant(inp: {
  lage: SaljkortLage;
  testKind: string;
  betalande: boolean;
  grundpassIdag?: boolean | null;
}): SaljkortVariant | null {
  if (inp.betalande) return null;
  if (inp.lage === 'nivakoll' && inp.testKind === 'matris' && inp.grundpassIdag === true) return 'gratispass';
  return 'nasta';
}

/** Regelorden per nivå (Grund, Avancerad, Expert) för trappan på grundnivåtestet. Verbal saknar expert. */
export function regelord(testKind: string): [string, string, string?] {
  if (testKind === 'matris') return ['en regel', 'två regler', 'tre regler'];
  const g = NIVA_GOR[testKind as NivakollKind];
  if (!g) return ['grundnivå', 'avancerad nivå', 'expertnivå'];
  return g.expert ? [g.grund ?? '', g.avancerad ?? '', g.expert] : [g.grund ?? '', g.avancerad ?? ''];
}

/** Regeln på avancerad nivå som en sats, för brödtexten på grundnivåtestet. */
const AVANCERAD_SATS: Record<string, string> = {
  matris: 'ändras två saker samtidigt',
  figurserie: 'följer serien två regler samtidigt',
  deduktiv: 'gäller fem villkor',
  verbal: 'står två ståndpunkter mot varandra',
  numerisk: 'krävs flera räknesteg',
  talserie: 'har serien två luckor',
  spatial: 'viks figuren två gånger',
  ordforrad: 'är orden formella',
};

function harExpert(testKind: string): boolean {
  return regelord(testKind).length === 3;
}

export const SALJKORT = {
  etikett: 'Träningen på din nivå',
  rubrik: (niva: number, dagarKvar: number | null | undefined): string => {
    if (dagarKvar != null && dagarKvar > 0) return dagarKvar === 1 ? 'En dag kvar till provet' : `${dagarKvar} dagar kvar till provet`;
    const steg = trappstegFor(niva);
    return steg === 1 ? 'Träna mot provets nivå' : steg === 2 ? 'Du är på provets nivå' : 'Du ligger över provets nivå';
  },
  brod: (niva: number): string =>
    trappstegFor(niva) === 3
      ? 'Det som skiljer nu är tempot. Övningsproven går på provets tid, och en ny nivåkoll visar om nivån håller.'
      : 'Uppgifterna väljs efter din nivå, och varje svar får en förklaring. En ny nivåkoll visar sedan om nivån har rört sig.',
  /** "Träningen ingår i Premium," i fet stil, resten efter. */
  ingarFet: () => `Träningen ingår i ${paketKort()},`,
  ingarResten: 'så mycket du vill och på alla nivåer i de åtta testtyperna, med nya nivåkoller och övningsprov mot klockan.',
  rad1: { titel: PASS_COPY.matning.plan.grundIdag, meta: PASS_COPY.matning.plan.grundIdagTid, bricka: PASS_COPY.matning.plan.gratis },
  rad2: {
    titel: 'Från i morgon: på din nivå',
    meta: (medProv: boolean) => (medProv ? 'Så mycket du vill fram till provet' : 'Så mycket du vill, på alla nivåer'),
    bricka: () => paketKort(),
  },
  prisNamn: () => paketNamn(SALD_PLAN),
  uppsagning: 'Säg upp när du vill.',
  belopp: () => `${PLAN_BY_KEY[SALD_PLAN].amount} kr`,
  period: () => PLAN_BY_KEY[SALD_PLAN].suffix,
  underNivakoll: 'Nivåkollen och genomgången är dina ändå.',
  mal: {
    rubrik: () => `Nästa pass ingår i ${paketKort()}`,
    brod: (efter: string) => `Det börjar nära ${efter}, där du slutade i dag, och uppgifterna följer dina svar precis som nu.`,
    tyst: 'Klar för i dag',
  },
  nivatest: {
    etikett: (typNamn: string) => `Nivåerna i ${typNamn}`,
    rubrikSitter: 'Grundnivån sitter. Nästa steg är provets nivå.',
    brodSitter: (testKind: string) =>
      `På avancerad nivå ${AVANCERAD_SATS[testKind] ?? 'blir uppgifterna svårare'}. ${
        harExpert(testKind) ? 'Den nivån och expertnivån ingår' : 'Den nivån ingår'
      } i ${paketKort()}, och där tränar du så mycket du vill.`,
    rubrikInte: 'Dagens gratis test är gjort',
    brodInte: (testKind: string) => `Med ${paketKort()} tränar du vidare i dag, på ${harExpert(testKind) ? 'alla tre nivåerna' : 'båda nivåerna'}.`,
    under: RESULTAT.status.rytm.gratisGrund,
  },
  /** Fotens rad på telefon när kortet är nästa steg: "träning i talserier, ingår i Premium". */
  fot: (typNamn: string) => `träning i ${typNamn}, ingår i ${paketKort()}`,
} as const;
