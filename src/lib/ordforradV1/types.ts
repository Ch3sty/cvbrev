// src/lib/ordforradV1/types.ts
// =============================================================================
// Ordförråd (kind 'ordforrad', brief-tester-steg2-2026-11-09.md avsnitt 4):
// synonymer och motsatsord. Ett ord i versaler (vyn sätter versalerna) och fem
// alternativ. En kuraterad bank, inte en generator: Gemini föreslår, varje
// facit är verifierat mot Svensk ordbok eller SAOL (fältet `kalla`) och
// spärrarna OF1 till OF8 håller (scripts/validate-ordforrad.mjs).
// Ren typfil.
// =============================================================================

export type OrdNiva = 'grund' | 'avancerad' | 'expert';
/** Ord i mening och ordpar finns från bankversion 5. */
export type OrdTyp = 'synonym' | 'antonym' | 'ordmening' | 'ordpar';

/** Distraktorns typ, styr misstagstexten. Tom för facit. */
export type OrdDistraktor = '' | 'samma_falt' | 'nara' | 'antonym' | 'synonym' | 'falsk_van' | 'annan';

export interface OrdKalla {
  /** "SO", "SAOL", "SO och Wiktionary" och så vidare. */
  verifierad_mot: string;
  /** Beläggen i klartext, till exempel "SO generös: synonym frikostig". */
  belagg: string[];
  /** SO:s lemma-id för uppslagsordet. */
  so_id: string | null;
  /** Dagen beläggen hämtades. */
  hamtad: string;
}

export interface OrdFraga {
  /** of-<g|a|e>-<s|m>-<nn> (s synonym, m motsatsord) */
  id: string;
  niva: OrdNiva;
  typ: OrdTyp;
  /** Uppslagsordet i gemener; vyn visar det i versaler. */
  ord: string;
  ordklass: 'substantiv' | 'verb' | 'adjektiv' | 'adverb';
  /** Fem alternativ i gemener, ordning före sessionens blandning. */
  options: string[];
  correctAnswer: number;
  typer: OrdDistraktor[];
  /** Misstagstext per alternativ (SO:s definition av distraktorn), tom för facit. */
  misstag: string[];
  /** SO:s definition av facit, till genomgången (se facit_betyder_kalla). */
  facit_betyder: string;
  /**
   * Var definitionen kommer ifrån när den inte är SO:s (omgång 3): 'belagg'
   * citerad ordagrant ur kalla.belagg, 'egen' vår egen formulering av den
   * betydelse ordparet prövar. `kalla` gäller verifieringen av ordparet,
   * aldrig en egen definition.
   */
  facit_betyder_kalla?: 'belagg' | 'egen';
  /** En mening med uppslagsordet, till genomgången. */
  exempel: string;
  kalla?: OrdKalla;
  /** SO:s popularitetstal för uppslagsordet (frekvensbandet). */
  popularitet?: number;
  /** Granskningsfälten för OF2, OF3 och OF6. */
  granskning?: { of2_ordklass: string; of3_parvis: string; of6_stil: string; kandidat_fran: string };
  /** Bankversionen uppgiften kom med. Aktiv när den är <= ORD_VERSION (select.ts). */
  fran_version: number;
  pensionerad_fran?: number;
  /** Bankversion 5: betydelsen av alla fem svar, minnesknepet och formernas egna fält. */
  v5?: OrdV5;
}

export interface OrdV5 {
  /** Uppslagsordets betydelse (ordpar: hur orden hör ihop, en mening per par). */
  ordBetyder: string;
  /** Betydelsen per alternativ, i bankens ordning. Tom när den saknas. */
  betyder: string[];
  minne: string;
  /** Ord i mening: meningen med ___. */
  mening: string | null;
  /** Ordpar: a hör till b som c hör till svaret. */
  par: [string, string, string] | null;
}

/** Uppgiften under testet: alternativen i visad ordning, utan facit. */
export interface VisadOrd {
  id: string;
  typ: OrdTyp;
  ord: string;
  options: string[];
  /** Ord i mening: meningen med ___ (ordet självt skickas aldrig före svaret). */
  mening?: string;
  /** Ordpar: de tre ord som visas. */
  par?: [string, string, string];
}

/** Uppgiften i genomgången. */
export interface GenomgangOrd extends VisadOrd {
  rattVisat: number;
  misstag: string[];
  facit_betyder: string;
  exempel: string;
  /** Per visat alternativ: sant när distraktorn är motsatsen (raden "det är motsatsen", OF8). */
  arMotsats: boolean[];
  /** Var definitionen kommer ifrån (omgång 3): 'egen' ger ingen källrad i domen. Utelämnad: SO:s definition. */
  facit_betyder_kalla?: 'belagg' | 'egen';
  /** Ordparets verifiering (kalla.verifierad_mot), källraden när definitionen är citerad ur belägget. */
  kalla_namn?: string | null;
  /** Bankversion 5: betydelserna i visad ordning. */
  v5?: Pick<OrdV5, 'ordBetyder' | 'betyder' | 'minne'>;
}
