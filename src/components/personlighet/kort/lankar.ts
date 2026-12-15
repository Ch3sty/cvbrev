/**
 * Personlighetskortets vägar (P4). Egen fil utan 'use client', så att både
 * kortet och Hems serverkomponent kan läsa dem som vanliga strängar.
 */

import { testPaths } from '@/app/dashboard/tester/testConfig'
import { exempelrapportHref } from '@/lib/personlighet/rapport/lankar'

/** Snabbtestet för inloggade är det publika provet; svaret leder tillbaka till startskärmen (P2). */
export const SNABBTEST_HREF = '/verktyg/personlighetstest#provet'
export const GRUND_HUB = testPaths.hub('personlighet-grund')
export const FORDJUPAT_HUB = testPaths.hub('personlighet-avancerad')

/** Exempelrapporten (P5): visningen av Saras rapport. Varje yta lägger till sin egen ?fran för mätningen. */
export const EXEMPEL_RAPPORT_HREF = exempelrapportHref('personlighet_start')
export const EXEMPEL_RAPPORT_PREMIUMKORT_HREF = exempelrapportHref('premiumkort')
