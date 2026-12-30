// src/lib/veckouppgift/bank.ts
// =============================================================================
// Veckans uppgift: egna uppgifter för mejlet, aldrig ur testernas banker,
// eftersom svaren ligger öppet på /uppgift/<id>. Figurerna är tecken så att de
// syns i alla mejlprogram utan bilder.
//
// Regeln i varje uppgift räknas om i testet, så att facit aldrig bara är
// påstått. En person får dem i ordning och aldrig samma två gånger. När de är
// slut kommer inget mer mejl, så fyll på i slutet av respektive nivå.
// =============================================================================

export type UppgiftNiva = 1 | 2;

interface Bas {
  id: string;
  niva: UppgiftNiva;
  /** Fyra svar. */
  svar: string[];
  /** Index i svar. */
  ratt: number;
  /** Rubriken i förklaringen. */
  regel: string;
  forklaring: string;
}
export interface Talserie extends Bas {
  sort: 'talserie';
  tal: number[];
}
export interface Figurruta extends Bas {
  sort: 'figur';
  /** Åtta rutor, den nionde saknas. */
  rutor: string[];
}
export type Veckouppgift = Talserie | Figurruta;

const tal = (id: string, niva: UppgiftNiva, t: number[], svar: number[], ratt: number, regel: string, forklaring: string): Talserie => ({
  sort: 'talserie', id, niva, tal: t, svar: svar.map(String), ratt: svar.indexOf(ratt), regel, forklaring,
});
const fig = (id: string, niva: UppgiftNiva, rutor: string, svar: string[], ratt: string, regel: string, forklaring: string): Figurruta => ({
  sort: 'figur', id, niva, rutor: rutor.split(' '), svar, ratt: svar.indexOf(ratt), regel, forklaring,
});

export const UPPGIFTER: readonly Veckouppgift[] = [
  fig('tre-former', 1, '● ●● ●●● ■ ■■ ■■■ ▲ ▲▲', ['■■■', '▲▲', '▲▲▲', '●●●'], '▲▲▲', 'En form per rad, en till för varje steg', 'Raden bestämmer formen och kolumnen antalet. Sista raden har trianglar, och sista kolumnen har tre.'),
  tal('dubbla', 1, [3, 6, 12, 24], [30, 36, 42, 48], 48, 'Varje tal är dubbelt så stort', 'Stegen växer: 3, 6, 12. När stegen själva blir dubbelt så stora är det gånger, inte plus.'),
  fig('var-sin-plats', 1, '● ■ ▲ ■ ▲ ● ▲ ●', ['●', '■', '▲', '■■'], '■', 'Alla tre former finns en gång i varje rad', 'Sista raden har triangel och cirkel. Då saknas fyrkanten. Kolla kolumnen också: där saknas samma form.'),
  tal('okande-steg', 1, [5, 6, 8, 11, 15], [18, 19, 20, 21], 20, 'Steget ökar med ett varje gång', 'Stegen är +1, +2, +3, +4. Nästa steg är +5, och 15 plus 5 är 20.'),
  fig('ihop-i-raden', 1, '● ● ●● ■ ■■ ■■■ ▲▲ ▲▲', ['▲▲▲', '▲▲▲▲', '▲▲', '■■■■'], '▲▲▲▲', 'De två första rutorna läggs ihop', 'En cirkel och en cirkel blir två. En fyrkant och två fyrkanter blir tre. Två trianglar och två blir fyra.'),
  tal('minus-sju', 1, [50, 43, 36, 29], [21, 22, 23, 24], 22, 'Varje tal är sju mindre', 'Skillnaden är densamma hela vägen. 29 minus 7 är 22.'),
  fig('fylld-tom', 1, '● ○ ● ■ □ ■ ▲ △', ['△', '▲', '■', '○'], '▲', 'Fylld, tom, fylld', 'Formen är densamma i hela raden. Mittenrutan är tom och kanterna är fyllda.'),
  tal('kvadrater', 1, [1, 4, 9, 16], [20, 23, 25, 32], 25, 'Talen gånger sig själva', '1 gånger 1, 2 gånger 2, 3 gånger 3, 4 gånger 4. Nästa är 5 gånger 5. Stegen +3, +5, +7 ger samma svar.'),
  fig('farre-nedat', 1, '●●● ■■■ ▲▲▲ ●● ■■ ▲▲ ● ■', ['▲▲', '●', '▲', '■'], '▲', 'En form per kolumn, en färre för varje rad', 'Kolumnen bestämmer formen och raden antalet. Sista kolumnen har trianglar, och sista raden har en.'),
  tal('halften', 1, [80, 40, 20, 10], [0, 4, 5, 8], 5, 'Varje tal är hälften så stort', '80 delat med 2 är 40, och så fortsätter det. 10 delat med 2 är 5.'),

  tal('tva-forra', 2, [2, 3, 5, 8, 13], [18, 20, 21, 26], 21, 'De två senaste talen läggs ihop', '2 plus 3 är 5, 3 plus 5 är 8 och 5 plus 8 är 13. Nästa blir 8 plus 13.'),
  fig('skillnaden', 2, '●●● ● ●● ■■■■ ■■■ ■ ▲▲▲▲ ▲▲', ['▲', '▲▲', '▲▲▲', '■■'], '▲▲', 'Den andra rutan dras från den första', 'Tre minus en är två. Fyra minus tre är en. Fyra minus två är två.'),
  tal('varannan', 2, [2, 10, 4, 20, 6, 30], [8, 12, 36, 40], 8, 'Två serier i en', 'Läs vartannat tal: 2, 4, 6 och 10, 20, 30. Nästa tal hör till den första serien.'),
  fig('bada-byter', 2, '● ■■ ▲▲▲ ■■■ ▲ ●● ▲▲ ●●●', ['■■', '●', '■', '▲'], '■', 'Både form och antal finns en gång per rad', 'Sista raden har triangel och cirkel, så fyrkanten saknas. Den har två och tre, så antalet ett saknas.'),
  tal('dubbla-plus-ett', 2, [1, 3, 7, 15, 31], [47, 62, 63, 64], 63, 'Dubbla och lägg till ett', '3 gånger 2 plus 1 är 7, och 7 gånger 2 plus 1 är 15. 31 gånger 2 plus 1 är 63.'),
  fig('byter-fyllning', 2, '●● ○○ ●● □ ■ □ ▲▲▲ △△△', ['△△△', '▲▲▲', '▲▲', '■■■'], '▲▲▲', 'Första och sista rutan är lika', 'Mittenrutan har samma form och antal men omvänd fyllning. Den sista upprepar den första.'),
  tal('plus-och-ganger', 2, [2, 4, 5, 10, 11, 22], [23, 24, 33, 44], 23, 'Gånger två, sedan plus ett', 'Räknesätten turas om: 2 gånger 2 är 4, plus 1 är 5, gånger 2 är 10. Efter 22 kommer plus ett.'),
  fig('fyllning-och-antal', 2, '● ○○ ●●● □ ■■ □□□ ▲ △△', ['▲▲▲', '△△△', '▲▲', '□□□'], '▲▲▲', 'Antalet ökar och fyllningen växlar', 'En, två, tre i varje rad. Rutorna är fyllda och tomma om vartannat, precis som på ett schackbräde.'),
  tal('kvadrat-plus', 2, [2, 5, 10, 17, 26], [35, 36, 37, 39], 37, 'Stegen är de udda talen', 'Stegen är +3, +5, +7, +9. Nästa är +11, och 26 plus 11 är 37.'),
  fig('formen-ur-kolumnen', 2, '●● ■■■ ▲ ● ■■ ▲▲▲ ●●● ■', ['▲▲▲', '▲▲', '▲', '■■'], '▲▲', 'Kolumnen ger formen, raden ger antalet som saknas', 'Sista kolumnen har trianglar. Varje rad har en, två och tre i någon ordning, och här saknas två.'),
];

export function uppgift(id: string): Veckouppgift | null {
  return UPPGIFTER.find((u) => u.id === id) ?? null;
}

/**
 * Nästa uppgift personen inte fått: den egna nivån först, sedan den svåra.
 * En stark person får aldrig de lätta. Null när uppgifterna är slut.
 */
export function nastaUppgift(fatt: ReadonlySet<string>, niva: UppgiftNiva): Veckouppgift | null {
  return (
    UPPGIFTER.find((u) => u.niva === niva && !fatt.has(u.id)) ??
    UPPGIFTER.find((u) => u.niva > niva && !fatt.has(u.id)) ??
    null
  );
}
