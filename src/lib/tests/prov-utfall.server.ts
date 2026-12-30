/**
 * Provets utfall, anonymt (ägarens beslut 2026-11-09, plan-efter-analys
 * punkt 30).
 *
 * När ett prov utan konto rättas sparas antal rätt, antal frågor, dagen och
 * bankversionen i prov_utfall. Inget konto, ingen IP, ingen token. Raderna
 * finns kvar när cronen rensar de ohämtade proven, så underlaget till
 * percentilraden växer.
 *
 * Regeln ligger i databasfunktionen spara_prov_utfall
 * (supabase/migrations/20261109120000_prov_utfall.sql): en rad per prov,
 * ägaren och testkontona undantagna. Backfillen använder samma funktion.
 *
 * Får aldrig fälla rättningen: fel loggas och sväljs.
 */

import type { SupabaseClient } from '@supabase/supabase-js'

const SLUG = /^[a-z0-9-]{1,100}$/

/**
 * D18: prov_utfall.meta för ett prov. {"artikel": slug} när provet startades
 * från en artikel eller verktygssida (anon_test_sessions.meta.artikel), annars {}.
 */
export function utfallMeta(meta: Record<string, unknown> | null | undefined): { artikel?: string } {
  const a = meta?.artikel
  return typeof a === 'string' && SLUG.test(a) ? { artikel: a } : {}
}

/**
 * Matrisens utfall. Databasfunktionen känner bankversion 1 till 3; från
 * version 4 skrivs raden här, med samma undantag, så att versionen blir rätt.
 */
export async function sparaProvUtfall(admin: SupabaseClient<any>, token: string, version = 3): Promise<void> {
  if (version > 3) return sparaProvUtfallTyp(admin, token, 'matris', `v${version}`)
  try {
    const { error } = await admin.rpc('spara_prov_utfall', { p_token: token })
    if (error) console.error('[prov-utfall] Kunde inte spara utfallet:', error.message)
  } catch (err) {
    console.error('[prov-utfall] Kunde inte spara utfallet:', err)
  }
}

/**
 * Utfallet för de nya provtyperna (spec-prov-fler-typer avsnitt 4). Samma
 * regler som databasfunktionen: en rad per prov (meta.utfall_sparat), ägaren
 * och testkontona undantagna, prov från en IP-hash med ett undantaget konto
 * undantagna. Skriver test_kind, så att typernas fördelningar aldrig blandas
 * med matrisens. Databasfunktionen lämnas orörd och skriver matrisens som förut.
 */
export async function sparaProvUtfallTyp(admin: SupabaseClient<any>, token: string, testKind: string, version = 'v1'): Promise<void> {
  try {
    const { data: rad } = await admin
      .from('anon_test_sessions')
      .select('score, questions, ip_hash, claimed_by, created_at, meta')
      .eq('token', token)
      .maybeSingle()
    const r = rad as { score: number | null; questions: unknown; ip_hash: string | null; claimed_by: string | null; created_at: string; meta: Record<string, unknown> | null } | null
    if (!r || r.score === null || r.meta?.utfall_sparat === true) return

    const { data: undantag } = await admin.rpc('admin_undantagna_konton')
    const undantagna = ((undantag ?? []) as { user_id: string }[]).map((u) => u.user_id)
    if (r.claimed_by && undantagna.includes(r.claimed_by)) return
    if (r.ip_hash && undantagna.length) {
      const { count } = await admin
        .from('anon_test_sessions')
        .select('token', { count: 'exact', head: true })
        .eq('ip_hash', r.ip_hash)
        .in('claimed_by', undantagna)
      if ((count ?? 0) > 0) return
    }

    const totalt = Array.isArray(r.questions) && r.questions.length > 0 ? r.questions.length : 5
    const skapad = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Stockholm' }).format(new Date(r.created_at))
    // D18 (plan v3, avsnitt 6): sidan provet startades från, bara slugen.
    const nyRad = { skapad, testtyp: `${testKind}-prova`, ratt: r.score, totalt, version, test_kind: testKind }
    const artikel = utfallMeta(r.meta)
    let { error } = await admin.from('prov_utfall').insert({ ...nyRad, meta: artikel })
    // Kolumnen meta kommer med migreringen 20261228120000. Saknas den ännu
    // sparas utfallet utan sidan, så att inget utfall tappas.
    if (error && /meta/i.test(error.message)) ({ error } = await admin.from('prov_utfall').insert(nyRad))
    if (error) {
      console.error('[prov-utfall] Kunde inte spara utfallet:', error.message)
      return
    }
    await admin
      .from('anon_test_sessions')
      .update({ meta: { ...(r.meta ?? {}), utfall_sparat: true } })
      .eq('token', token)
  } catch (err) {
    console.error('[prov-utfall] Kunde inte spara utfallet:', err)
  }
}
