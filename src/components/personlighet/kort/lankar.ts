/**
 * Personlighetskortets vägar (P4). Egen fil utan 'use client', så att både
 * kortet och Hems serverkomponent kan läsa dem som vanliga strängar.
 */

import { testPaths } from '@/app/dashboard/tester/testConfig'
import { exempelrapportHref } from '@/lib/personlighet/rapport/lankar'

export const GRUND_HUB = testPaths.hub('personlighet-grund')
/**
 * Snabbtestet för inloggade (P6): de första 20 påståendena i
 * Personlighetstest version 2, i appens sessionsram. Startskärmen i
 * snabbtestets läge; proxyn skriver om adressen till /app i appen.
 */
export const SNABBTEST_HREF = `${GRUND_HUB}?snabbtest=1`
export const FORDJUPAT_HUB = testPaths.hub('personlighet-avancerad')

/** Exempelrapporten (P5): visningen av Saras rapport. Varje yta lägger till sin egen ?fran för mätningen. */
export const EXEMPEL_RAPPORT_HREF = exempelrapportHref('personlighet_start')
export const EXEMPEL_RAPPORT_PREMIUMKORT_HREF = exempelrapportHref('premiumkort')
