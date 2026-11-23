/**
 * Testspärrens fyra löften i kort form: fetstilt början och resten.
 *
 * En källa för två ytor (beslutet om tacksidan, K3): arket i testspärren
 * (sparrLoften i TestSparr.tsx) och kortet "Det här är öppet nu" på
 * tacksidan i testläget (src/lib/onboarding/tack.ts). Texten skrivs bara här.
 * Ren data, klientsäker.
 */
export const SPARR_KORT = {
  trana: ['Träning på din nivå varje dag', ', så många omgångar du vill'],
  riktad: ['Riktad träning', ' på mönstret du tappar'],
  prov: ['Övningsprov mot klockan', ', ett om dagen'],
  nivakoll: ['Ny nivåkoll varje vecka', ' och hela din kurva'],
} as const satisfies Record<'trana' | 'riktad' | 'prov' | 'nivakoll', readonly [string, string]>
