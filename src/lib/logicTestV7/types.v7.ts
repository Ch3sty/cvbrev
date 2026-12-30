// Premium-typsystem för matrislogik-avancerad (v7).
// Tio fristående primitiver designade för komplexa, flerdimensionella mönster.
// Inget återbruk av V5 — egen visuell signatur (tunnare stroke, ljusare grå,
// skarpare svart) och nya former som glyfer, orbitaler, ringar, vektorer.

export type Fill = 'none' | 'gray' | 'black';

// =============================================================================
// 1. GLYPH — geometriska tecken (lambda, sigma, omega, theta, phi, pi)
// =============================================================================
export type GlyphCell = {
  kind: 'glyph';
  glyph: 'lambda' | 'sigma' | 'omega' | 'theta' | 'phi' | 'pi';
  fill: Fill;
};

// =============================================================================
// 2. ORBITAL — bas-cirkel med satellit i 1 av 8 positioner
// =============================================================================
export type OrbitalCell = {
  kind: 'orbital';
  center: 'filled' | 'open';
  // 0 = klockan 12 (top), sedan medurs i 45°-steg.
  // null = ingen satellit
  satellite: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | null;
};

// =============================================================================
// 3. STACK — basform + symbol ovanpå
// =============================================================================
export type StackBase = 'circle' | 'square' | 'triangle' | 'diamond';
export type StackSymbol = 'plus' | 'minus' | 'dot' | 'ring' | 'cross' | 'none';

export type StackCell = {
  kind: 'stack';
  base: StackBase;
  symbol: StackSymbol;
  baseFill: Fill;
};

// =============================================================================
// 4. LATTICE — 2×2 mini-grid
// =============================================================================
export type Quad = 'empty' | 'fill_black' | 'fill_gray' | 'dot' | 'cross';

export type LatticeCell = {
  kind: 'lattice';
  // [TL, TR, BL, BR]
  cells: [Quad, Quad, Quad, Quad];
};

// =============================================================================
// 5. RAY — strålar från centrum
// =============================================================================
// 0 = N (klockan 12), 1 = NE, 2 = E, 3 = SE, 4 = S, 5 = SW, 6 = W, 7 = NW
export type RayDirection = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type RayCell = {
  kind: 'ray';
  rays: RayDirection[];
};

// =============================================================================
// 6. TALLY — räknepinnar
// =============================================================================
export type TallyCell = {
  kind: 'tally';
  count: 1 | 2 | 3 | 4 | 5;
  orientation: 'vertical' | 'horizontal';
};

// =============================================================================
// 7. RING — koncentriska ringar
// =============================================================================
// Längd 1-3, från ytter till inner. Varje ring har egen fyllning.
export type RingCell = {
  kind: 'ring';
  rings: Fill[];
};

// =============================================================================
// 8. VECTOR — elegant vektor-pil
// =============================================================================
export type VectorAngle = 0 | 45 | 90 | 135 | 180 | 225 | 270 | 315;

export type VectorCell = {
  kind: 'vector';
  angle: VectorAngle;
  length: 'short' | 'long';
  head: 'open' | 'filled';
};

// =============================================================================
// 9. POLY — reguljär polygon
// =============================================================================
export type PolyCell = {
  kind: 'poly';
  // 3, 4 och 7 hörn används bara av figurserierna (antal hörn som räknas).
  sides: 3 | 4 | 5 | 6 | 7 | 8;
  rotation: number;
  fill: Fill;
};

// =============================================================================
// 10. TILE — 3×3 mini-schackmönster
// =============================================================================
// pattern är en 9-bits bitmask. Bit 0 = TL, bit 1 = TC, ..., bit 8 = BR.
// 1 = fylld, 0 = tom.
export type TileCell = {
  kind: 'tile';
  pattern: number;
};

// =============================================================================
// 11. SECTORWHEEL — cirkel delad i 8 sektorer, vissa fyllda svart
// =============================================================================
// Sektor 0 = överst (12-positionen), sedan medurs i 45°-steg.
// `filled` listar vilka sektorer (0–7) som är svartfyllda. Resten är vita.
// Branschrealistiskt "tårtbits"-format för expert-nivå.
export type SectorWheelCell = {
  kind: 'sectorwheel';
  filled: number[];
};

// =============================================================================
// 12. DOTSORBIT — prickar i positioner runt en (osynlig) cirkelbana
// =============================================================================
// Positionerna 0–7 ligger runt en cirkel: 0 = överst (12), medurs i 45°-steg.
// `dots` listar vilka positioner som har en prick. Ren, neutral form för
// "prickar som rör sig"-mönster (som riktiga test). Ingen mittpunkt, inget spår.
export type DotsOrbitCell = {
  kind: 'dotsorbit';
  dots: number[];
};

// =============================================================================
// 13. BALANCELINE — horisontell linje med former ovanför/under (branschstil)
// =============================================================================
// En vågrät linje delar cellen. Former placeras i 3 positioner längs linjen
// (vänster/mitt/höger) och kan ligga ovanför eller under. Varje "item" har
// position, sida och form. Tydlig referensram (linjen) → lättläst.
export type BalanceShape = 'square' | 'circle';
export type BalanceItem = {
  posX: 0 | 1 | 2;          // 0=vänster, 1=mitt, 2=höger
  side: 'above' | 'below';
  shape: BalanceShape;
  fill?: 'none' | 'gray';   // default 'none' (kontur); cirklar ofta grå
};
export type BalanceLineCell = {
  kind: 'balanceline';
  items: BalanceItem[];
};

// =============================================================================
// 14. DUO: figurseriernas sammansatta primitiv (figurserier-spec.md 3.2)
// =============================================================================
// Ett ytterelement och ett kärnelement i koncentriska zoner: kärnan ritas inom
// målad radie 14,5 från centrum, ytterelementets innerkant ligger aldrig
// närmare än 20. Avståndet mellan dem är därför detsamma i alla lägen. Den
// enda primitiven som får ha två element i en cell (G12). Kant och orbital
// aldrig i samma cell, aldrig två kärnor.
export type DuoYtter =
  // lage 0 = klockan 12, medurs; antal prickar i följd från lage (1 till 6)
  | { typ: 'kant'; lage: number; antal?: number }
  | { typ: 'orbital'; lage: number };
export type DuoKarna =
  | { typ: 'pil'; vinkel: number }
  | { typ: 'form'; form: 'circle' | 'square' | 'diamond'; fyllning: 'none' | 'black' }
  | { typ: 'symbol'; symbol: 'plus' | 'minus' | 'cross' | 'dot' | 'ring' };
export type DuoCell = {
  kind: 'duo';
  ytter: DuoYtter;
  karna: DuoKarna;
};

// =============================================================================
// 15. KLOCKA: figurseriernas urtavla med två visare (parti 5, 2026-11-19)
// =============================================================================
// En prickad urtavla i ram-grått och två visare från mitten: en lång och smal,
// en kort och bred. Lägena som pilens: 0 = klockan 12, medurs i 45-gradersteg.
// Visarna pekar aldrig åt samma håll (då döljer den långa den korta); det är
// generatorns och kontrollens sak, renderaren ritar vad den får.
export type KlockaCell = {
  kind: 'klocka';
  lang: number;
  kort: number;
};

// =============================================================================
// 16. GRUPP: ett till nio små tecken på tärningens platser (matris parti 06)
// =============================================================================
// Antalet räknas (summa, skillnad, jämna steg), formen och fyllningen kan bära
// egna regler. Platserna följer antalet som på en tärning, så att antalet är
// det enda som skiljer två grupper med samma form och fyllning.
export type GruppCell = {
  kind: 'grupp';
  antal: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;
  form: 'circle' | 'square' | 'triangle';
  fill: 'black' | 'none';
};

// =============================================================================
// 17. STRECKFIGUR: åtta möjliga streck i en kvadrat (matris parti 06)
// =============================================================================
// 0 översta sidan, 1 högra, 2 nedersta, 3 vänstra, 4 diagonalen från övre
// vänstra hörnet, 5 diagonalen från övre högra hörnet, 6 lodräta mittstrecket,
// 7 vågräta mittstrecket. Streck som saknas ritas prickade i ram-grått, så att
// det syns vilka platser som är tomma (överlagring, streck som läggs till).
export type StreckfigurCell = {
  kind: 'streckfigur';
  streck: number[];
};

// =============================================================================
// HUVUDTYP
// =============================================================================
/** Bankversion 8 (m8/ritare.ts): sorten (v) och dess värden (c). */
export type M8Cell = {
  kind: 'm8';
  v: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  c: Record<string, any>;
};

/** Figurserierna i bankversion 6 (figurserierV1/f6): världen, dess inställningar, delarna och deras värden. */
export type Fs6Cell = {
  kind: 'fs6';
  w: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  val: Record<string, any>;
  k: string[];
  s: number[];
};

export type V7Cell =
  | GlyphCell
  | OrbitalCell
  | StackCell
  | LatticeCell
  | RayCell
  | TallyCell
  | RingCell
  | VectorCell
  | PolyCell
  | TileCell
  | SectorWheelCell
  | DotsOrbitCell
  | BalanceLineCell
  | DuoCell
  | KlockaCell
  | GruppCell
  | StreckfigurCell
  | M8Cell
  | Fs6Cell;

export type Question = {
  id: string;
  title: string;
  rule: string;
  // 1-4: avancerad-testet använder 2-4
  difficulty: 1 | 2 | 3 | 4;
  grid: (V7Cell | null)[][];
  options: V7Cell[];
  correctAnswer: number;
  /** Mönsterfamilj, id ur familjer.json. */
  family?: string;
  /** Ett per alternativ på originalindex, tomt för facit. */
  misstag?: string[];
  misstagGranskas?: number[];
};
