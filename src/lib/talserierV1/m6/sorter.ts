// src/lib/talserierV1/m6/sorter.ts
// De arton sorterna i talserierna (bankversion 6). Ren fil: namnen visas i
// resultaten och i den riktade träningen.

export const SORT = {
  steg: 'Samma steg', ganger: 'Gånger eller delat', vaxer: 'Steget ändras jämnt', turas2: 'Två steg turas om', turas3: 'Tre steg turas om',
  rakna2: 'Två räknesätt turas om', dubblas: 'Steget dubblas eller halveras', serier: 'Två serier turas om', summa: 'Summan av talen före',
  hall: 'Steget växer och byter håll', faktor: 'Gånger ett tal som ändras', potens: 'Kvadrattal och kubiktal',
  trappa: 'Samma steg två gånger, sedan ett nytt', varannan: 'Vartannat steg ändras', rakna3: 'Två räknesätt, ett ändras', skillnad: 'Skillnaden mellan talen före',
  stegsumma: 'Två steg läggs ihop', vaxer3: 'Steget ändras mer och mer',
};

export type Sort6 = keyof typeof SORT;

/** De åtta regelfamiljerna i bankversion 1 till 5, och sorten de räknas i nu. */
export const GAMMAL_SORT: Readonly<Record<string, Sort6>> = {
  aritmetisk: 'steg',
  geometrisk: 'ganger',
  andra_ordningen: 'vaxer',
  vaxelvis: 'turas2',
  varvad: 'serier',
  geodiff: 'dubblas',
  affin: 'dubblas',
  summa: 'summa',
};

/** Namnen som passen sparade före version 6. */
export const GAMMALT_NAMN: Readonly<Record<string, Sort6>> = {
  'samma steg varje gång': 'steg',
  'gånger och delat': 'ganger',
  'växande differens': 'vaxer',
  'växelvis plus och minus': 'turas2',
  'två varvade serier': 'serier',
  'differensen fördubblas': 'dubblas',
  'gånger och plus': 'dubblas',
  'summan av de två före': 'summa',
};

/** Sorten ur en sort, en gammal familj eller ett sparat namn. Null när den inte går att känna igen. */
export function sort6(f: string | null | undefined): Sort6 | null {
  if (!f) return null;
  if (f in SORT) return f as Sort6;
  if (f in GAMMAL_SORT) return GAMMAL_SORT[f];
  const lag = f.trim().toLowerCase();
  return GAMMALT_NAMN[lag] ?? ((Object.keys(SORT) as Sort6[]).find((k) => SORT[k].toLowerCase() === lag) ?? null);
}
