/**
 * Den sparade personlighetsprofilen, öppnad i efterhand (Se din profil på
 * testsidan och Hem, Inför intervjun, personlighetens startskärm). Samma
 * innehåll och samma serverläsning som resultatet direkt efter testet, men i
 * appens vanliga ram: sidomenyn och toppraden står kvar, inget kryss ut.
 *
 * Resultatet direkt efter testet ligger kvar på results-rutten i
 * sessionsramen, som de kognitiva testens resultatskärm.
 *
 * Läsningen är lasResultatSida: ägarkontroll och behörighet på servern, och
 * inget låst innehåll i HTML eller RSC-datan för den som saknar Premium.
 */

import Topprad from '@/components/rum/Topprad'
import { lasResultatSida } from '@/lib/personlighet/resultat-sida.server'
import type { PersonalityTestType } from '@/lib/personalityTest/types'
import ResultatSaknas from './ResultatSaknas'
import ResultatVy from './ResultatVy'

const TITEL: Record<PersonalityTestType, string> = {
  'personlighet-grund': 'Personlighetstest',
  'personlighet-avancerad': 'Personlighetstest Fördjupat',
}

export default async function ProfilSida({ sessionId, testType }: { sessionId: string; testType: PersonalityTestType }) {
  const vy = await lasResultatSida(sessionId, testType)
  if (!vy) return <ResultatSaknas inline topprad={<Topprad />} titel={TITEL[testType]} hubHref={`/dashboard/tester/${testType}`} />
  return <ResultatVy vy={vy} inline topprad={<Topprad />} />
}
