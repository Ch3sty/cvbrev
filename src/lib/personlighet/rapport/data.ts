/**
 * Rapportens innehåll som data (docs/plan-personlighet-resultat-2026-12.md P5,
 * skissen F1 till F3, textfacit F1 till F3).
 *
 * Ren funktion. Bygger på samma vy som resultatet efter 120 med Premium
 * (byggResultatVy), så att rapporten aldrig kan säga något annat än
 * resultatet, och lägger till det bara rapporten har: sammanfattningens
 * mening, exemplen att ha redo, jämförelsekurvan och Om testet med källor.
 *
 * Inga tal om personen: z finns bara som lägen för diagrammens punkter.
 */

import { byggResultatVy, type ArbetsstilIndata, type ResultatVyData } from '@/components/personlighet/resultat/vy'
import { uppraknad } from '@/components/personlighet/resultat/resultat-copy'
import { NIVAER } from '../innehall'
import { jamforelseKalla, type JamforelseKalla } from '../jamforelse'
import type { Faktor, Niva5, PersonlighetResultat } from '../typer'

export interface RapportProfil {
  /** Namnet i sidhuvudet och på omslaget. Null: rapporten står utan namn. */
  namn: string | null
  /** När testet gjordes (ISO). */
  datum: string | null
}

export interface RapportIndata {
  resultat: PersonlighetResultat
  profil: RapportProfil
  arbetsstil: ArbetsstilIndata | null
  /** Exempelrapporten: bandet "Exempel. Sara är påhittad." på varje sida. */
  exempel?: boolean
}

export interface RapportData {
  exempel: boolean
  namn: string | null
  datumText: string | null
  /** "december 2028": ungefär två år efter testet. */
  galler: string | null
  vy: ResultatVyData
  /** Läget per personlighetsdrag, ur resultatet. */
  nivaer: Record<Faktor, Niva5>
  sammanfattning: {
    ingress: string
    exempel: string[]
  }
  /** Personlighetsdrag som inte ligger som de flesta, i visningsordning, för sidan om rekryteringstest. */
  rekryt: Array<{ faktor: Faktor; namn: string; text: string }>
  rekrytSomDeFlesta: string | null
  /** Jämförelsekurvan: de som sticker ut som punkter. */
  kurva: Array<{ ord: string; z: number; tydligt: boolean }>
  omTestet: { jamforelse: string; version: string }
}

const MANADER = ['januari', 'februari', 'mars', 'april', 'maj', 'juni', 'juli', 'augusti', 'september', 'oktober', 'november', 'december']

function svenskDatum(iso: string | null): { dag: number; man: number; ar: number } | null {
  if (!iso) return null
  try {
    const delar = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Stockholm', year: 'numeric', month: 'numeric', day: 'numeric' }).formatToParts(new Date(iso))
    const dag = Number(delar.find((d) => d.type === 'day')?.value)
    const man = Number(delar.find((d) => d.type === 'month')?.value)
    const ar = Number(delar.find((d) => d.type === 'year')?.value)
    if (!dag || !man || !ar) return null
    return { dag, man, ar }
  } catch {
    return null
  }
}

function gemen(s: string): string {
  return s.charAt(0).toLowerCase() + s.slice(1)
}

/** Om testet, raden Jämförelse, ur normversionen (samma val som resultatets Om testet, jamforelse.ts). */
export function rapportJamforelse(k: JamforelseKalla): string {
  const bas = 'svar från närmare 2 000 svenskar på samma 120 påståenden (Kajonius 2017), justerade för att den som söker jobb beskriver sig lite mer positivt (Birkeland m.fl. 2006)'
  switch (k) {
    case 'svenska':
      return `${bas.charAt(0).toUpperCase()}${bas.slice(1)}. Våra egna svar vägs in i takt med att de kommer. Ditt resultat ändras inte i efterhand.`
    case 'egnaDelvis':
      return `${bas.charAt(0).toUpperCase()}${bas.slice(1)}. För Utåtriktning och Vänlighet bygger jämförelsen också på svaren från dem som gjort testet hos oss. Ditt resultat ändras inte i efterhand.`
    case 'egna':
      return `Svaren från dem som gjort testet hos oss, vägda mot ${bas}. Ju fler som gör testet, desto mer bygger jämförelsen på deras svar. Ditt resultat ändras inte i efterhand.`
  }
}

/** "2026-12" ur normversionen (prior-2026-12a, avancerad-v1-2027-02). */
export function normManad(normVersion: string): string {
  const m = /(\d{4}-\d{2})/.exec(normVersion)
  return m ? m[1] : normVersion
}

export function byggRapportData(inn: RapportIndata): RapportData {
  const r = inn.resultat
  const vy = byggResultatVy({
    resultat: r,
    testType: 'personlighet-avancerad',
    completedAt: inn.profil.datum,
    premium: true,
    arbetsstil: inn.arbetsstil,
    dag: null,
  })

  const d = svenskDatum(inn.profil.datum)
  const datumText = d ? `${d.dag} ${MANADER[d.man - 1]} ${d.ar}` : null
  const galler = d ? `${MANADER[d.man - 1]} ${d.ar + 2}` : null

  // Sammanfattningen: hur det tydligaste personlighetsdraget märks i jobbet, och var du skiljer dig mest.
  const forsta = r.stickerUt[0]
  let ingress: string
  if (forsta) {
    const t = NIVAER[forsta].nivaer[r.drag[forsta].niva]
    const nivaOrd = vy.drag.find((x) => x.faktor === forsta)?.nivaOrd ?? t.rubrik
    // Rapportens mening börjar med ett verb ("Märker hur …"); börjar den med ett adjektiv blir det "Du är …".
    const forstaOrd = t.iJobbetRapport.split(' ')[0] ?? ''
    const du = /r$/.test(forstaOrd) ? 'Du' : 'Du är'
    ingress = `${du} ${gemen(t.iJobbetRapport)} Där skiljer du dig mest från hur jobbsökare brukar svara: du är ${gemen(nivaOrd)}.`
  } else {
    ingress = 'Inget av dina personlighetsdrag skiljer sig tydligt från hur jobbsökare brukar svara. Du ligger nära mitten i alla fem, och det är också en profil: lätt att läsa och sällan föremål för följdfrågor.'
  }

  // Ha de här exemplen redo: första frågans exempel för de tre första personlighetsdragen i frågeordningen.
  const exempel: string[] = []
  const sedda = new Set<Faktor>()
  for (const f of vy.fragor.oppna) {
    if (f.skiljer || sedda.has(f.faktor) || !f.exempelRedo) continue
    sedda.add(f.faktor)
    exempel.push(f.exempelRedo)
    if (exempel.length === 3) break
  }

  const rekryt = vy.drag
    .filter((x) => r.drag[x.faktor].niva !== 'somDeFlesta')
    .map((x) => {
      const t = NIVAER[x.faktor].nivaer[r.drag[x.faktor].niva]
      return {
        faktor: x.faktor,
        namn: x.namn,
        text: t.fragaOm ? `Kan läsas som ${t.kanLasasSom}. Var beredd på en fråga om ${t.fragaOm}.` : `Kan läsas som ${t.kanLasasSom}.`,
      }
    })
  const somDeFlesta = vy.drag.filter((x) => r.drag[x.faktor].niva === 'somDeFlesta').map((x) => x.namn)

  const kurva = vy.tre.map((t) => ({ ord: t.ord, z: r.drag[t.faktor].z, tydligt: t.steg === 5 }))

  return {
    exempel: inn.exempel ?? false,
    namn: inn.profil.namn?.trim() || null,
    datumText,
    galler,
    vy,
    nivaer: Object.fromEntries(Object.entries(r.drag).map(([f, x]) => [f, x.niva])) as Record<Faktor, Niva5>,
    sammanfattning: { ingress, exempel },
    rekryt,
    rekrytSomDeFlesta: somDeFlesta.length ? uppraknad(somDeFlesta) : null,
    kurva,
    omTestet: { jamforelse: rapportJamforelse(jamforelseKalla(r.normVersion)), version: normManad(r.normVersion) },
  }
}
