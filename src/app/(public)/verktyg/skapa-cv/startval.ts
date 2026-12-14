/**
 * Startbladet på /verktyg/skapa-cv (publikt omgång 3, skissen skapa-cv):
 * besökarens val, yrkestiteln och "ladda upp" eller "skriv från början",
 * bärs genom registreringen in i byggaren. Registreringen tar emot målet som
 * ?redirect= (sakerRedirect i src/components/registrering/intent.ts) och
 * byggaren läser valet ur adressen:
 *
 *   skriv: ?borja=1&titel=  startbladet hoppas över, titeln är ifylld
 *          (samma kontrakt som "Vilket jobb söker du?" i Ditt CV).
 *   ladda: ?ladda=1&titel=  startbladet öppnas med titeln ifylld och
 *          uppladdningen redan uppfälld.
 *
 *   mall:  ?mall=<id> följer med till byggaren, som läser den
 *          (src/app/dashboard/skapa-cv/page.tsx, losMallId). Yrkessidornas
 *          "Använd exemplet i {mall}" skickar den (SEO-svepet 2026-12).
 *
 * Inget sparas på servern före kontot. Ren funktion, testad i
 * __tests__/startval.test.ts.
 */

export type Startval = 'ladda' | 'skriv'

export const TITEL_MAX = 80

export function lasStartval(raw: unknown): Startval {
  return raw === 'ladda' ? 'ladda' : 'skriv'
}

/** Byggarens adress med valet. Utan titel öppnas startbladet som vanligt. */
/** Ett mall-id som det ser ut i katalogen; byggaren löser och prövar det själv. */
export function lasMall(raw: unknown): string | null {
  return typeof raw === 'string' && /^[a-z0-9-]{1,32}$/.test(raw) ? raw : null
}

export function byggarStart(titelRa: string | null | undefined, val: Startval, mall?: string | null): string {
  const titel = (titelRa ?? '').replace(/\s+/g, ' ').trim().slice(0, TITEL_MAX)
  const q = new URLSearchParams({ fran: 'registrering' })
  const m = lasMall(mall)
  if (m) q.set('mall', m)
  if (val === 'ladda') q.set('ladda', '1')
  if (titel) {
    q.set('titel', titel)
    if (val === 'skriv') q.set('borja', '1')
  }
  return `/dashboard/skapa-cv?${q.toString()}`
}

/** Registreringen med byggaren som mål. */
export function startvalHref(titel: string | null | undefined, val: Startval, mall?: string | null): string {
  return `/register?${new URLSearchParams({ redirect: byggarStart(titel, val, mall) }).toString()}`
}
