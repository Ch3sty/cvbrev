// src/lib/admin/kunder/uppgifter.server.ts
//
// Kontots uppgifter som en JSON-fil, för den som begär ut sina data. Går en
// tabell inte att läsa står den under "kunde_inte_lasas" i filen och adminen
// får veta det, så att en ofullständig fil aldrig ser komplett ut.

import 'server-only'
import { lasAlla } from '@/lib/email/omgang'
import { KONTOTS_HINKAR } from '@/lib/konto/raderaKonto.server'
import { hamtaStripeKund } from './stripe.server'
import type { Admin } from './rutt.server'

/** Tabellerna med uppgifter om kontot: [tabell, kolumnen med kontots id, sortering]. */
export const TABELLER: ReadonlyArray<readonly [string, string, string?]> = [
  ['profiles', 'id'],
  ['cv_texts', 'user_id'],
  ['improved_cvs', 'user_id'],
  ['letters', 'user_id'],
  ['public_letter_drafts', 'claimed_by', 'created_at'],
  ['cv_analysis_jobs', 'user_id'],
  ['competence_analysis_jobs', 'user_id'],
  ['formatted_cv_downloads', 'user_id'],
  ['linkedin_optimizations', 'user_id'],
  ['active_cv_for_matching', 'user_id', 'user_id'],
  ['job_matching_summaries', 'user_id', 'user_id'],
  ['job_applications', 'user_id'],
  ['job_application_followups', 'user_id'],
  ['job_saved_ads', 'user_id', 'user_id'],
  ['ai_conversations', 'user_id'],
  ['ai_messages', 'user_id'],
  ['ai_documents', 'user_id'],
  ['anon_interview_samples', 'claimed_by', 'created_at'],
  ['anon_personality_samples', 'claimed_by', 'created_at'],
  ['anon_test_sessions', 'claimed_by', 'created_at'],
  ['logic_test_v4_sessions', 'user_id'],
  ['personality_test_sessions', 'user_id'],
  ['user_personality_profile', 'user_id', 'user_id'],
  ['personality_shares', 'user_id', 'user_id'],
  ['test_planer', 'user_id', 'user_id'],
  ['test_milstolpar', 'user_id', 'user_id'],
  ['test_nivapunkter', 'user_id', 'user_id'],
  ['learning_plans', 'user_id'],
  ['learning_progress', 'user_id'],
  ['candidate_profiles', 'user_id', 'user_id'],
  ['candidate_interests', 'candidate_user_id'],
  ['candidate_profile_views', 'candidate_user_id'],
  ['recruiter_profiles', 'user_id', 'user_id'],
  ['recruiter_candidate_notes', 'candidate_user_id', 'candidate_user_id'],
  ['guest_invitations', 'inviter_id'],
  ['app_enheter', 'user_id', 'user_id'],
  ['notifications', 'user_id'],
  ['email_log', 'user_id'],
  ['premium_grants', 'user_id'],
  ['cancel_intents', 'user_id'],
  ['fraga_rapporter', 'user_id', 'user_id'],
  ['admin_anteckningar', 'user_id'],
  ['user_activities', 'user_id'],
]

/** Nycklar och engångskoder lämnar aldrig databasen. */
const HEMLIGT = /token|ip_hash|secret|password|push_subscription/i

export function utanHemligt(rad: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(Object.entries(rad).filter(([k]) => !HEMLIGT.test(k)))
}

async function filnamn(admin: Admin, userId: string): Promise<string[]> {
  const ut: string[] = []
  const las = async (hink: string, mapp: string, djup: number): Promise<void> => {
    const { data, error } = await admin.storage.from(hink).list(mapp, { limit: 1000 })
    if (error) throw new Error(error.message)
    for (const p of data ?? []) {
      if (p.id) ut.push(`${hink}/${mapp}/${p.name}`)
      else if (djup < 4) await las(hink, `${mapp}/${p.name}`, djup + 1)
    }
  }
  for (const hink of KONTOTS_HINKAR) await las(hink, `users/${userId}`, 0)
  return ut
}

export interface UppgiftsFil {
  fil: Record<string, unknown>
  /** Tabeller som inte gick att läsa. */
  saknas: string[]
}

/** Samlar filen. Några tabeller åt gången, så att databasen inte belastas. */
export async function samlaUppgifter(admin: Admin, userId: string, stripeKund: string | null): Promise<UppgiftsFil> {
  const data: Record<string, unknown> = {}
  const saknas: string[] = []

  const las = async ([tabell, kolumn, ordning]: (typeof TABELLER)[number]) => {
    try {
      const rader = await lasAlla<Record<string, unknown>>((fran, till) =>
        admin.from(tabell).select('*').eq(kolumn, userId).order(ordning ?? 'id').range(fran, till)
      )
      if (rader.length) data[tabell] = rader.map(utanHemligt)
    } catch (e) {
      console.error(`[admin/kunder] ${tabell}:`, (e as { message?: string } | null)?.message ?? e)
      saknas.push(tabell)
    }
  }
  for (let i = 0; i < TABELLER.length; i += 4) await Promise.all(TABELLER.slice(i, i + 4).map(las))

  let inloggning: Record<string, unknown> | null = null
  try {
    const { data: u, error } = await admin.auth.admin.getUserById(userId)
    if (error || !u?.user) throw new Error(error?.message ?? 'saknas')
    inloggning = {
      epost: u.user.email ?? null,
      skapad: u.user.created_at,
      senast_inloggad: u.user.last_sign_in_at ?? null,
      inloggningssatt: (u.user.identities ?? []).map((i) => i.provider),
    }
  } catch {
    saknas.push('inloggning')
  }

  let filer: string[] = []
  try {
    filer = await filnamn(admin, userId)
  } catch {
    saknas.push('filer')
  }

  const stripe = await hamtaStripeKund(stripeKund)
  if (stripe.fel) saknas.push('betalningar')

  return {
    saknas,
    fil: {
      skapad: new Date().toISOString(),
      konto: userId,
      inloggning,
      betalningar: stripe.betalningar,
      prenumeration: stripe.pren,
      filer,
      data,
      kunde_inte_lasas: saknas,
      ingar_inte: [
        'Innehållet i uppladdade filer. De ligger under namnen i "filer".',
        'Besöksstatistik i PostHog.',
        'Om enskilda mejl har öppnats eller klickats.',
      ],
    },
  }
}
