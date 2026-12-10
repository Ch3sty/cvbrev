/**
 * Sökningen på yrken, delad mellan tabellen i /artiklar/sakra-yrken-ai och Jobbkartan.
 *
 * Böjningsändelser tas bort från varje sökord, längst först. Yrkesnamnen i SSYK står
 * i plural ("Grundutbildade sjuksköterskor"), men läsaren skriver ofta singular
 * ("sjuksköterska"), så ordet jämförs utan ändelsen. Stammen ska ha minst fyra tecken.
 */
const ANDELSER = ['orna', 'arna', 'erna', 'or', 'ar', 'er', 'na', 'a', 'e']

export function sokStam(ord: string): string {
  for (const e of ANDELSER) if (ord.length - e.length >= 4 && ord.endsWith(e)) return ord.slice(0, -e.length)
  return ord
}

/** Sant om yrket matchar sökningen: SSYK-koden från början, eller varje sökord (utan böjning) i namnet. */
export function matcharSok(y: { k: string; n: string }, sok: string): boolean {
  const q = sok.toLocaleLowerCase('sv-SE').trim()
  if (!q) return true
  if (y.k.startsWith(q)) return true
  const namn = y.n.toLocaleLowerCase('sv-SE')
  if (namn.includes(q)) return true
  return q.split(/\s+/).every((ord) => namn.includes(sokStam(ord)))
}
