// src/lib/tester/v4/typer.ts
// =============================================================================
// Kontraktet för rekryteringstesterna v4 på webben (docs/plan-tester-v4-bygg.md
// avsnitt 3.0). Hem (C), Tester (B) och Din utveckling (D) bygger mot de här
// typerna; hamta.server.ts (A) fyller dem ur databasen och fixturer.ts ur
// skissen. Ändringar går genom arbetsflöde A och meddelas B, C och D.
//
// Ren fil, inga importer från server. Går att importera från klienten.
// =============================================================================

import type { Dag } from '@/lib/traning/datum';
import type { Deltyp, MittTest } from '@/lib/traning/mittTest';
import type { PersonlighetKort } from '@/lib/personlighet/kort';

export type { Dag } from '@/lib/traning/datum';

/** Testtyperna med nivå. Personlighet står utanför (ingen nivå). */
export type TestTypId = Exclude<Deltyp, 'personlighet'>;
export const TEST_TYP_ORDNING: readonly TestTypId[] = [
  'matris',
  'figurserie',
  'deduktiv',
  'verbal',
  'numerisk',
  'talserie',
  'spatial',
  'ordforrad',
];

export function arTestTypId(v: unknown): v is TestTypId {
  return (TEST_TYP_ORDNING as readonly unknown[]).includes(v);
}

/** Färgton per typ i grafen och på ikonen (skissens TON). Tokens: var(--<ton>-ink). */
export type TypTon = 'himmel' | 'turkos' | 'rosa' | 'gul' | 'salvia' | 'sand' | 'syren';
export const TYP_TON: Readonly<Record<TestTypId, TypTon>> = {
  matris: 'himmel',
  figurserie: 'turkos',
  deduktiv: 'rosa',
  verbal: 'gul',
  numerisk: 'salvia',
  talserie: 'salvia',
  spatial: 'sand',
  ordforrad: 'syren',
};

export type Zon = 'grund' | 'avancerad' | 'expert';

/** Zonernas gränser på skalan 1 till 10 (Grund 1 till 4, Avancerad 4 till 7, Expert 7 till 10). */
export const ZON_GRANSER: Readonly<Record<Zon, readonly [number, number]>> = {
  grund: [1, 4],
  avancerad: [4, 7],
  expert: [7, 10],
};

export interface NivaLage {
  status: 'omatt' | 'paborjad' | 'matt';
  /** 1 till 10, en decimal. Null om inte mätt. */
  niva: number | null;
  /** Standardfelet som ljusare band, 0,6. */
  osakerhet: number;
  /** Påbörjad nivåkoll: svar hittills och antal uppgifter. */
  svar?: { besvarade: number; antal: number };
  /** Taket tills banken är kalibrerad över det, 7,5. */
  tak: number;
}

/** Nivåbandets props, samma komponent i tre storlekar (B bygger, C och D använder). */
export interface NivabandProps {
  namn: string;
  /** Typen styr omätt-raden: "Nivåkoll, 7 min" eller "Nivåtest, 15 uppgifter" (rutter.omattMeta). */
  typ?: TestTypId | null;
  lage: NivaLage;
  storlek: 'liten' | 'mellan' | 'stor';
  /** Koppar för provets delar och för alla utan plan, grått för övriga när en plan finns. */
  ton: 'koppar' | 'neutral';
}

export type LasSkal = 'premium' | 'kvot' | 'nivakoll_gjord';

export interface Handling {
  slag: 'trana' | 'nivakoll' | 'niva_test' | 'ovningsprov' | 'personlighet';
  /** "Träna", "Mät din nivå", "Gör ett övningsprov" */
  etikett: string;
  /** Alltid en befintlig adress (rutter.ts). */
  href: string;
  /** För niva_test. */
  zon?: Zon;
  /** "Ingår i Premium", "I morgon", "Igen med Premium" */
  las: null | { skal: LasSkal; chip: string };
  /** "1 kvar i dag", "Gratis en gång" */
  meta?: string;
}

export interface TesttypKort {
  id: TestTypId;
  /** DELTYP_NAMN */
  namn: string;
  /** "Kallas även Matrigma eller logiktest" */
  kallas: string;
  ingarIPlan: boolean;
  niva: NivaLage;
  senasteNivakoll: Dag | null;
  /** Senaste dagen med en träning i typen, eller null. */
  senasteTraning: Dag | null;
  antalTraningar: number;
  /** Träna, eller Mät din nivå om omätt, eller Grundnivå för gratis. */
  primar: Handling;
  /** steg2Synlig/ordforradRedo */
  synlig: boolean;
  /** Tempot ur svaren de senaste 30 dagarna (omgång 3). Null där typen saknar provets tid per uppgift eller svar. */
  tempo?: TempoLage | null;
}

/** Tempot: svar över provets tid per uppgift, ur samma räkning som hintarna (monster.ts). */
export interface TempoLage {
  over: number;
  antal: number;
  /** Provets tid per uppgift i sekunder. */
  budgetS: number;
}

export interface TypMeny {
  typ: TestTypId;
  /** Med plan: provets format, annars "kallas även". */
  rad: string;
  trana: Handling & { rubrik: string; text: string };
  nivaer: (Handling & { zon: Zon; rubrik: string; text: string })[];
  nivakoll: Handling & { senaste: { dag: Dag; niva: number } | null };
  /** Tom lista där inget prov finns. */
  ovningsprov: (Handling & { rubrik: string; text: string })[];
  /** Tre senaste nivåkoller respektive två senaste prov. */
  senaste: { nivakoller: UtvecklingsPunkt[]; prov: UtvecklingsPunkt[] };
  /** "Öva på mönstret". Null när typen saknar mönsterdata. */
  monster: { namn: string; ratt: number; antal: number; href: string; /** "Öva på växande steg" (monsterNamn.ts). */ ova?: string }[] | null;
}

export type PunktSlag = 'nivakoll' | 'trana' | 'ovningsprov';

export interface UtvecklingsPunkt {
  /** Sessionens id. */
  id: string;
  typ: TestTypId;
  dag: Dag;
  slag: PunktSlag;
  /** Null: ritas på tidslinjen, aldrig på nivåaxeln. */
  niva: number | null;
  /** False: "övning, räknas inte" (andra nivåkollen samma dag). */
  raknas: boolean;
  resultat: { ratt: number; antal: number } | null;
  /** Andel svar över provets tid, 0 till 1. */
  overTid: number | null;
  /** "Övningsprov Alva", "I-provet, talserier", "Nivåtest, grundnivå" */
  provNamn?: string;
  /**
   * Varifrån nivån kommer, när den inte är en Nivåkoll eller en träning.
   * 'nivatest': skattad ur ett fast nivåtest med Nivåkollens räkning, för
   * talserier, spatial förmåga och ordförråd som saknar egen Nivåkoll. Sådana
   * punkter har slag 'nivakoll' (ring i grafen) men ska märkas "Nivåtest".
   */
  kalla?: 'nivatest';
  /** Genomgången. */
  href: string | null;
}

export type HintTyp =
  | 'forsta_steg'
  | 'nivakoll_saknas'
  | 'nivakoll_paborjad'
  | 'svagt_monster'
  | 'tempo'
  | 'nivakoll_igen'
  | 'provet_nara'
  | 'prova_nytt';

export interface Hint {
  /** Stabil nyckel för händelser och "stäng". */
  id: string;
  typ: HintTyp;
  eyebrow: string;
  rubrik: string;
  skal: string;
  tips: string;
  testtyp: TestTypId | null;
  /** Öppnar typens meny eller startar direkt. */
  knapp: Handling;
  /** Bara forsta_steg. */
  stangbar: boolean;
}

export interface PlanV4 {
  mittTest: MittTest;
  /** mittTestNamn: "Alva Logic", "I-provet" */
  namn: string;
  /** deltesterForPlan utan personlighet */
  typer: TestTypId[];
  provdatum: Dag | null;
  dagarKvar: number | null;
  /** Dagen planen startade. Banan och "dag N av M" räknas härifrån. */
  planStart: Dag;
  dagsmal: 1 | 2 | 3 | null;
  /** "Provet har 20 uppgifter med två minuter var." */
  format: string | null;
  ovningsprov: { namn: string; meta: string; href: string; foreslagenDag: Dag | null } | null;
  /** Skapad ur provkällan utan datum. */
  franArtikel: boolean;
}

export interface BanaDag {
  dag: Dag;
  status: 'gjord' | 'idag' | 'kommande' | 'prov';
  forslag?: 'nivakoll' | 'ovningsprov';
}

export interface Gratislage {
  premium: boolean;
  harHistorik: boolean;
  /** 0 eller 1. */
  grundKvarIdag: number;
  /** ISO, nästa midnatt svensk tid. */
  pafyllning: string;
  nivakollGjord: Partial<Record<TestTypId, boolean>>;
  /** Ur paketet och kampanjen. */
  pris: { namn: string; prisrad: string; knapp: string };
}

export interface DagsmalLage {
  mal: number | null;
  gjortIdag: number;
  dagarIRad: number;
}

export interface Fortsatt {
  punkt: UtvecklingsPunkt;
  rubrik: string;
}

export interface Paketinfo {
  scope: string | null;
  track: string | null;
  planKey: string | null;
}

export interface TesterV4Data {
  idag: Dag;
  plan: PlanV4 | null;
  /** Tom utan plan. */
  bana: BanaDag[];
  /** Planens först, sedan TEST_TYP_ORDNING. */
  typer: TesttypKort[];
  menyer: Record<TestTypId, TypMeny>;
  /** Prioritetsordning, högst fem. */
  hintar: Hint[];
  gratis: Gratislage;
  dagsmal: DagsmalLage;
  fortsatt: Fortsatt | null;
  /** P4 (docs/plan-personlighet-resultat-2026-12.md): kortet i tre lägen, bara det gratiskontot redan ser. */
  personlighet: { gjord: boolean; href: string; kort: PersonlighetKort };
  /** För Betalvagg. */
  paket: Paketinfo;
  /**
   * Hems minigraf: alla punkter de senaste 28 dagarna (i dag inräknat) för
   * de synliga typerna, i tidsordning. Gratis utan historik: bara senaste
   * punkten per typ, som i Din utveckling.
   */
  kurva: UtvecklingsPunkt[];
  /** Dagar med minst ett slutfört test de senaste 14 dagarna, för veckoraden. */
  aktivaDagar: Dag[];
  /** Omgång 3: väggens "Dagens träning", räknad ur hintarna och menyerna (vagen.ts). */
  dagens: DagensTraning;
  /** Omgång 3: väggens bana, högst åtta noder (vagen.ts). */
  vaggBana: VaggNod[];
  /** Omgång 3: Vägen till provet, ett förslag per dag. Tom för den som inte har gjort något än. */
  vagen: VagDag[];
  /** Jobbsöket omgång 2 (9 B): underlaget för kortet "Vilken tjänst gäller provet?". */
  tjanstfraga?: TjanstfragaUnderlag;
}

/** Grinden för kortet på Hem (9.14): slutförd Nivåkoll och sökt tjänst, ur läsningar som redan görs. */
export interface TjanstfragaUnderlag {
  /** Minst en rad i test_nivapunkter med typ matning eller ommatning. */
  harNivakoll: boolean;
  /** Minst en rad i job_applications. */
  harSoktTjanst: boolean;
}

/** Väggens rubrik och knapp (omgång 3, steg 3a). */
export interface DagensTraning {
  slag: 'trana' | 'nivakoll' | 'niva_test';
  typ: TestTypId;
  /** "Dagens träning" eller "Första steget · Nivåkollen". Datumet läggs till i vyn. */
  eyebrow: string;
  forstaSteget: boolean;
  rubrik: string;
  /** Ingressen under rubriken (bara dator). */
  text: string;
  /** Knappen: etiketten är knappens text, href går alltid till en befintlig adress. */
  knapp: Handling;
  /** Hinten knappen kommer ur, för hint_klickad. */
  hint: Pick<Hint, 'id' | 'typ' | 'testtyp'> | null;
  /** Raden bredvid knappen. */
  sidorad: string | null;
  chips: { text: string; bock?: boolean }[];
  /** Det stora talet till höger: dagar kvar, dagar i rad eller minuter till första nivån. */
  stort: { tal: number; rad1: string; rad2: string } | null;
  /** Mobilens högra rad i eyebrow-raden ("5 dagar kvar", "12 uppgifter"). */
  kortRad: string | null;
}

export interface VaggNod {
  dag: Dag;
  status: 'gjord' | 'missad' | 'idag' | 'kommande' | 'prov' | 'prov_okand';
  forslag?: 'nivakoll' | 'ovningsprov';
}

export type VagIkon = 'spela' | 'klocka' | 'kurva' | 'prov' | 'monster' | 'flagga' | 'stjarna';

export interface VagDag {
  /** Null för det sista kortet utan provdag ("Har du ett prov?"). */
  dag: Dag | null;
  slag: 'idag' | 'forslag' | 'prov' | 'valfritt';
  ikon: VagIkon;
  rubrik: string;
  text: string;
  /** Null för provdagen. Låst handling leder till typens meny, som visar låset. */
  handling: Handling | null;
  /** Adressen kortet leder till (hintLank-regeln för hintar). */
  href: string | null;
  hint: Pick<Hint, 'id' | 'typ' | 'testtyp'> | null;
  /** Typen dagen gäller, för kortets miniatyr. Null för provdagen och valfria kort. */
  typ: TestTypId | null;
}

export type MonsterLage = 'omott' | 'mott' | 'saker' | 'snabb';

export interface UtvecklingV4Data {
  idag: Dag;
  plan: PlanV4 | null;
  /** Väggens bana, samma som Hem och Tester. Tom utan plan. */
  bana: BanaDag[];
  typer: { id: TestTypId; namn: string; ingarIPlan: boolean; niva: NivaLage; tempo?: TempoLage | null }[];
  /** Omgång 3: dagar med minst ett slutfört test de senaste 28 dagarna, för Träningsdagar. */
  aktivaDagar28?: Dag[];
  /** Alla typer, tidsordning. */
  punkter: UtvecklingsPunkt[];
  historikLast: boolean;
  provdag: Dag | null;
  matrisMonster: { namn: string; family: string; lage: MonsterLage; ratt?: number; antal?: number; href: string }[] | null;
  gratis: Gratislage;
  paket: Paketinfo;
}
