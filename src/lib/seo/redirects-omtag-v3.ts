/**
 * Omtaget av testklustret, version 3 (docs/plan-omtag-tester-v3-2026-12-28.md,
 * avsnitt 4): sex satelliter slås ihop med sidan som äger samma sökord.
 * 301, ett hopp, direkt till slutadressen. MDX-filerna är borttagna i samma
 * ändring. next.config.ts, sajtkartan och den tillfälliga sajtkartan med
 * omdirigerade adresser läser listan.
 */

export type OmtagOmdirigering = { source: string; destination: string; statusCode: 301 }

export const OMDIRIGERINGAR_OMTAG_V3: OmtagOmdirigering[] = [
  { source: '/artiklar/adaptive-matrigma', destination: '/artiklar/matrigma-test', statusCode: 301 },
  { source: '/artiklar/matrigma-exempel-med-facit', destination: '/artiklar/matrigma-test', statusCode: 301 },
  { source: '/artiklar/assessio-test', destination: '/artiklar/matrigma-test', statusCode: 301 },
  { source: '/artiklar/logiktest-tips', destination: '/artiklar/logiska-tester', statusCode: 301 },
  { source: '/artiklar/logiktest-arbetsintervju', destination: '/artiklar/logiska-tester', statusCode: 301 },
  { source: '/artiklar/aon-personlighetstest', destination: '/artiklar/aon-cut-e-test', statusCode: 301 },
]

/**
 * Länkmålen för interna länkar till de sex källorna: slutadressen med
 * mottagarens stabila ankar-id (plan v3, 4.1). Id:na sätts i MDX med
 * suffixet [#id] (src/lib/artiklar/rubrikId.ts).
 */
export const OMTAG_LANKMAL: Record<string, string> = {
  'adaptive-matrigma': '/artiklar/matrigma-test#adaptive-matrigma',
  'matrigma-exempel-med-facit': '/artiklar/matrigma-test#matrigma-exempel-med-facit',
  'assessio-test': '/artiklar/matrigma-test#assessio-test',
  'logiktest-tips': '/artiklar/logiska-tester#infor-provet',
  'logiktest-arbetsintervju': '/artiklar/logiska-tester#logiktest-vid-rekrytering',
  'aon-personlighetstest': '/artiklar/aon-cut-e-test#adept-15',
}
