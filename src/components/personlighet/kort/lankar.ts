/**
 * Personlighetskortets vägar (P4). Egen fil utan 'use client', så att både
 * kortet och Hems serverkomponent kan läsa dem som vanliga strängar.
 */

import { testPaths } from '@/app/dashboard/tester/testConfig'

/** Snabbtestet för inloggade är det publika provet; svaret leder tillbaka till startskärmen (P2). */
export const SNABBTEST_HREF = '/verktyg/personlighetstest#provet'
export const GRUND_HUB = testPaths.hub('personlighet-grund')
export const FORDJUPAT_HUB = testPaths.hub('personlighet-avancerad')

/** Exempelrapporten: publika sidans ankare tills P5:s visning finns. */
export const EXEMPEL_RAPPORT_HREF = '/verktyg/personlighetstest#resultatet'
