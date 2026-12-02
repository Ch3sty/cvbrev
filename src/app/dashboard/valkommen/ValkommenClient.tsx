'use client'

/**
 * Valkommen-sidans klient (Del B). Hämtkedjan först: brevutkast, CV-start,
 * testprov, intervjuprov och personlighetsprov. En träff skickar till
 * resultatet. Annars redirect, sedan paket (köpsteget), sedan valets verktyg
 * direkt (?borja=), sedan testerna för den som kom för dem, annars
 * hemskärmen (landningsgren i intent.ts). Ingen fråga och ingen prisskärm
 * för den som inte bett om köp (beslut-landning-utan-fraga 2026-12-02).
 *
 * Kedjan kördes förut bara i lösenordsvägen (register-form). Här körs den
 * för båda, och token läses ur cookien jc_signup, så Google-vägen hämtar
 * också hem brevutkast, CV-start och testprov.
 */

import { useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import {
  claimPendingCvStart,
  claimPendingDraft,
  claimPendingIntervju,
  claimPendingPersonlighet,
  claimPendingTestSession,
} from '@/lib/letters/claim-draft-client'
import { claimPendingSokt } from '@/lib/jobbsok/provaSokt'
import { claimPendingJobbCv } from '@/lib/jobmatching/provaCv'
import { capture } from '@/lib/analytics/events'
import { useDashboardData } from '@/contexts/DashboardDataContext'
import { TRACK_CHOICE_PATH } from '@/lib/onboarding/steps'
import { rensaProvkalla, sparaKontokalla } from '@/lib/analytics/provkalla'
import { readAttribution, type Attribution } from '@/lib/analytics/attribution'
import { TRANING_RUTT } from '@/lib/traning/rutter'
import type { MittTest } from '@/lib/traning/mittTest'
import {
  INTENTS,
  landningsgren,
  rensaSignupCookie,
  type SignupCookie,
  type SignupIntent,
} from '@/components/registrering/intent'

/** Vad hämtkedjan hämtade hem. */
export type Hamtat = 'draft' | 'cv_start' | 'test' | 'intervju' | 'personlighet' | 'sokt' | 'jobb_cv'

/** Hämtkedjan, i samma ordning som förut, med vad som hämtades. Token ur cookien för rätt typ. */
export async function hamtkedjanMedTyp(signup: SignupCookie | null): Promise<{ vag: string; typ: Hamtat } | null> {
  const sp = signup?.smakprov ?? null
  const t = (typ: string) => (sp && sp.typ === typ ? sp.token : undefined)
  const kedja: Array<[Hamtat, () => Promise<string | null>]> = [
    ['draft', () => claimPendingDraft(t('draft'))],
    ['cv_start', () => claimPendingCvStart(t('cv_start'))],
    ['test', () => claimPendingTestSession(t('test'))],
    ['intervju', () => claimPendingIntervju(t('intervju'))],
    ['personlighet', () => claimPendingPersonlighet(t('personlighet'))],
    // Den sökta tjänsten från /verktyg/sokta-tjanster (publikt omgång 3), ur localStorage.
    ['sokt', () => claimPendingSokt()],
    // CV:t från /verktyg/jobbmatchning (publikt omgång 3): till cv_texts, sedan Matchade jobb.
    ['jobb_cv', () => claimPendingJobbCv()],
  ]
  try {
    for (const [typ, hamta] of kedja) {
      const vag = await hamta()
      if (vag) return { vag, typ }
    }
    return null
  } catch (error) {
    console.error('[valkommen] Hämtkedjan misslyckades:', error)
    return null
  }
}

export async function hamtkedjan(signup: SignupCookie | null): Promise<string | null> {
  return (await hamtkedjanMedTyp(signup))?.vag ?? null
}

/**
 * Valet för Kom igång när hon inte valt själv men tog med sig något in i
 * kontot (klicktestet 2026-11-22, punkt 4). Bara brevet: gratislistan utan
 * val saknar brevet, så kontots första brev syntes aldrig ("0 av 6"). De
 * andra flödena räknas redan i gratislistan utan val (sokt_tjanst, cv_upp),
 * och ett härlett val hade flyttat dem ur listan (valet cv och jobb saknar
 * cv_upp), så de får inget val.
 */
export function valUrHamtat(typ: Hamtat): SignupIntent | null {
  return typ === 'draft' ? 'brev' : null
}

/** Sparar det härledda valet, bara om profilen saknar ett. Högst två sekunder. */
async function sparaHarlettVal(intent: SignupIntent): Promise<void> {
  try {
    await Promise.race([
      fetch('/api/onboarding/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ intent, baraOmTomt: true }),
      }),
      new Promise<void>((r) => setTimeout(r, 2000)),
    ])
  } catch {
    // Kom igång visar listan utan val; inget annat påverkas.
  }
}

/**
 * Spåret och valet för den som valde område i registreringen, via
 * /api/onboarding/track som förut. Högst två sekunder: valet får aldrig
 * stoppa den som vill börja, och verktyget fungerar utan spår.
 */
export async function sparaSparOchVal(intent: SignupIntent): Promise<void> {
  try {
    await Promise.race([
      fetch('/api/onboarding/track', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ track: INTENTS[intent].track, intent }),
      }),
      new Promise<void>((r) => setTimeout(r, 2000)),
    ])
  } catch {
    // Spåret kunde inte sparas. Hon släpps ändå vidare till verktyget.
  }
}

/**
 * Vet vi redan att hon kom för testerna (beslut-landning-utan-fraga avsnitt
 * 1)? Ett valt test från artikeln (jc_provkalla), attributionens
 * landing_cluster test, eller en första sida under /verktyg/rekryteringstester.
 * Styr bara första landningen; inget sparas som val.
 */
export function komForTesterna(kalla: Pick<ValkommenKalla, 'mittTest'> | null, attribution: Attribution | null): boolean {
  if (kalla?.mittTest) return true
  if (attribution?.landing_cluster === 'test') return true
  return typeof attribution?.landing_path === 'string' && attribution.landing_path.startsWith('/verktyg/rekryteringstester')
}

/** Källan och valet från artikeln (page.tsx, provkalla.ts). */
export interface ValkommenKalla {
  kalla: string | null
  mittTest: MittTest | null
  /** Valet sattes på planen nu. */
  satt: boolean
  surface: 'artikel' | 'hubb'
  /** Provdatumskärmen före landningen (I-prov och lokförare utan datum). */
  provdatumSkarm: boolean
}

/** Provdatumskärmen efter kontot, med landningen som nästa steg. */
export function provdatumHref(nasta: string): string {
  return `${TRANING_RUTT.provdatum}?nasta=${encodeURIComponent(nasta)}`
}

/** Attributionskakan, tålig: ett läsfel ger ingen testsignal. */
function lasAttribution(): Attribution | null {
  try {
    return readAttribution()
  } catch {
    return null
  }
}

export interface ValkommenClientProps {
  signup: SignupCookie | null
  kalla?: ValkommenKalla | null
}

export default function ValkommenClient({ signup, kalla = null }: ValkommenClientProps) {
  const router = useRouter()
  const { refresh } = useDashboardData()
  const kord = useRef(false)

  useEffect(() => {
    if (kord.current) return
    kord.current = true
    void (async () => {
      const intent = signup?.intent ?? null
      const fangst = await hamtkedjanMedTyp(signup)
      const hamtat = fangst?.vag ?? null
      rensaSignupCookie()
      if (fangst) {
        // Det hon tog med sig räknas i Kom igång direkt: valet (bara när hon
        // inte valt själv) och en färsk summering, eftersom layouten läste
        // den innan något hämtats hem.
        const harlett = intent ? null : valUrHamtat(fangst.typ)
        if (harlett) await sparaHarlettVal(harlett)
        void refresh()
      }
      const kant = { testKalla: komForTesterna(kalla, lasAttribution()) }
      if (kalla) {
        // Källan och valet följer kontot till betalväggens händelser.
        sparaKontokalla({ ...(kalla.kalla ? { kalla: kalla.kalla } : {}), ...(kalla.mittTest ? { mitt_test: kalla.mittTest } : {}) })
        rensaProvkalla()
        if (kalla.satt && kalla.mittTest) {
          capture('mitt_test_valt', { val: kalla.mittTest, variant: null, surface: kalla.surface, forsta: true, ...(kalla.kalla ? { kalla: kalla.kalla } : {}) })
        }
        // I-prov och lokförare: provdatumet först, sedan dit kontot var på väg.
        if (kalla.provdatumSkarm) {
          const gren = landningsgren(signup, TRACK_CHOICE_PATH, kant)
          const nasta = hamtat ?? (gren.via === 'val' ? TRANING_RUTT.hem : gren.destination)
          capture('signup_landed', { destination: nasta, intent, claimed: !!hamtat, via: hamtat ? 'smakprov' : gren.via })
          router.replace(provdatumHref(nasta))
          return
        }
      }
      if (hamtat) {
        capture('signup_landed', { destination: hamtat, intent, claimed: true, via: 'smakprov' })
        router.replace(hamtat)
        // Planen fick valet på servern under den här sidan: sidomenyns övningsprov läser den.
        if (kalla?.satt) router.refresh()
        return
      }
      const gren = landningsgren(signup, TRACK_CHOICE_PATH, kant)
      // Bara den som valt genom klicket (?borja=) får spåret och valet
      // sparade. Grenarna kalla och hem sparar ingenting: hon har inte valt.
      if (gren.via === 'val') {
        await sparaSparOchVal(gren.intent)
        capture('track_selected', { track: INTENTS[gren.intent].track, surface: 'signup_val', intent: 'free', onboarding_intent: gren.intent })
      }
      capture('signup_landed', { destination: gren.destination, intent, claimed: false, via: gren.via })
      router.replace(gren.destination)
      if (kalla?.satt) router.refresh()
    })()
    // refresh byter identitet med användaren; kedjan körs ändå en gång (kord).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [signup, router, kalla])

  return (
    <div className="fixed inset-0 z-50 bg-golv lg:left-[248px]" aria-busy="true" aria-label="Laddar">
      <div className="loading-thread h-0.5 w-full bg-kant" />
    </div>
  )
}
