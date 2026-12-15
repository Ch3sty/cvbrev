/**
 * Delningarna i databasen (personality_shares, spec 2.1 och P6). Tabellen
 * har RLS utan policies och läses och skrivs bara här, med admin-klienten,
 * efter att rutten kontrollerat inloggningen. Varje skrivning villkoras på
 * user_id.
 *
 * Borttagning nollar orden och färgen och sätter revoked_at; token och
 * tidpunkterna står kvar så att adressen kan visa G7. Kontot raderas: raderna
 * tas bort i raderaKonto (lösa rader) och går annars med kontot (cascade).
 *
 * Delningen läses aldrig av AI-tjänster, rekryterarvyn, Bli upptäckt eller
 * matchningen: ingen annan kod än den här filen rör tabellen.
 */

import 'server-only'
import type { SupabaseClient } from '@supabase/supabase-js'
import { delatInnehall, nyToken, type DelatInnehall, type DelningsKind, type Valt } from './delning'
import type { PersonlighetResultat } from './typer'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Admin = SupabaseClient<any>

export interface AktivDelning {
  token: string
  kind: DelningsKind
  created_at: string
}

const TABELL = 'personality_shares'

/** Kontots aktiva länk (G1b), eller null. */
export async function aktivDelning(admin: Admin, userId: string): Promise<AktivDelning | null> {
  const { data, error } = await admin
    .from(TABELL)
    .select('token, kind, created_at')
    .eq('user_id', userId)
    .is('revoked_at', null)
    .order('created_at', { ascending: false })
    .limit(1)
    .maybeSingle()
  if (error) throw new Error(`${TABELL}: ${error.message}`)
  return (data as AktivDelning | null) ?? null
}

/**
 * Skapar länken. En aktiv per konto (unikt index): finns redan en ges den
 * tillbaka med `befintlig`, och dialogen visar G1b.
 */
export async function skapaDelning(
  admin: Admin,
  userId: string,
  sessionId: string,
  valt: Valt
): Promise<{ delning: AktivDelning; befintlig: boolean }> {
  const finns = await aktivDelning(admin, userId)
  if (finns) return { delning: finns, befintlig: true }
  const { data, error } = await admin
    .from(TABELL)
    .insert({ token: nyToken(), user_id: userId, session_id: sessionId, kind: valt.kind, words: valt.words, color: valt.color })
    .select('token, kind, created_at')
    .single()
  if (error) {
    // Två samtidiga försök: indexet släpper bara in ett, det andra får det.
    if ((error as { code?: string }).code === '23505') {
      const ny = await aktivDelning(admin, userId)
      if (ny) return { delning: ny, befintlig: true }
    }
    throw new Error(`${TABELL}: ${error.message}`)
  }
  return { delning: data as AktivDelning, befintlig: false }
}

/** Tar bort kontots aktiva länk. Ger typen som togs bort, eller null om ingen fanns. */
export async function taBortDelning(admin: Admin, userId: string): Promise<DelningsKind | null> {
  const { data, error } = await admin
    .from(TABELL)
    .update({ words: null, color: null, revoked_at: new Date().toISOString() })
    .eq('user_id', userId)
    .is('revoked_at', null)
    .select('kind')
  if (error) throw new Error(`${TABELL}: ${error.message}`)
  const rader = (data ?? []) as Array<{ kind: DelningsKind }>
  return rader[0]?.kind ?? null
}

/**
 * Det frysta resultatet för en av kontots avslutade sessioner, läst med
 * användarens klient (RLS: bara egna rader). Resultatsidan har redan fryst
 * gamla v1-resultat; saknas `resultat` finns inget att dela.
 */
export async function resultatForDelning(
  anvandare: Admin,
  userId: string,
  sessionId: string
): Promise<PersonlighetResultat | null> {
  if (!/^[0-9a-f-]{36}$/i.test(sessionId)) return null
  const { data, error } = await anvandare
    .from('personality_test_sessions')
    .select('resultat, completed_at')
    .eq('id', sessionId)
    .eq('user_id', userId)
    .maybeSingle()
  if (error || !data) return null
  const rad = data as { resultat: PersonlighetResultat | null; completed_at: string | null }
  return rad.completed_at && rad.resultat ? rad.resultat : null
}

export type DeladStatus =
  | { status: 'aktiv'; innehall: DelatInnehall }
  | { status: 'borttagen' }
  | { status: 'saknas' }

/** Det mottagaren ser för en token. Läser aldrig user_id eller session_id. */
export async function lasDelad(admin: Admin, token: string): Promise<DeladStatus> {
  const { data, error } = await admin.from(TABELL).select('kind, words, color, revoked_at').eq('token', token).maybeSingle()
  if (error) throw new Error(`${TABELL}: ${error.message}`)
  if (!data) return { status: 'saknas' }
  const rad = data as { kind: string; words: string[] | null; color: string | null; revoked_at: string | null }
  if (rad.revoked_at) return { status: 'borttagen' }
  const innehall = delatInnehall(rad)
  return innehall ? { status: 'aktiv', innehall } : { status: 'borttagen' }
}
