/**
 * Rapportens bilder som svg-strängar (docs/plan-personlighet-resultat-2026-12.md P5).
 *
 * Rapportmallen (src/lib/personlighet/rapport/mall.ts) bygger html som text,
 * så att samma mall fungerar i PDF-rutten, i exempelrapportens visning, i
 * skripten och i vitest utan react-dom/server i appen. Djuren och
 * personlighetsdragens ikoner finns redan som komponenter (Djur.tsx,
 * Bilder.tsx, ritade av ur skissen); det här skriptet renderar dem en gång
 * till text. Inget ritas om.
 *
 *   npx tsx scripts/personlighet/rapport-svg.tsx
 */
import fs from 'node:fs'
import path from 'node:path'
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

// tsx kompilerar jsx klassiskt: React måste finnas globalt innan komponenterna laddas.
;(globalThis as unknown as { React: typeof React }).React = React

const FARGER = ['rod', 'gul', 'gron', 'bla', 'mittemellan'] as const
const FAKTORER = ['conscientiousness', 'extraversion', 'stability', 'agreeableness', 'openness'] as const

async function main() {
  const { default: Djur } = await import('@/components/personlighet/Djur')
  const { DragIkon } = await import('@/components/personlighet/resultat/Bilder')
  const h = React.createElement
  const djur = Object.fromEntries(
    FARGER.map((f) => [f, renderToStaticMarkup(h(Djur, { farg: f, storlek: 120 })).replace(/ width="120" height="120"/, '')])
  )
  const ikoner = Object.fromEntries(
    FAKTORER.map((f) => [f, renderToStaticMarkup(h(DragIkon, { faktor: f, storlek: 32 })).replace(/ width="32" height="32"/, '')])
  )

  const ut = `// GENERERAD FIL, redigeras aldrig för hand.
// Källa: src/components/personlighet/Djur.tsx och resultat/Bilder.tsx (DragIkon).
// Kör om: npx tsx scripts/personlighet/rapport-svg.tsx

import type { Farg, Faktor } from '../typer'

export const DJUR_SVG: Record<Farg | 'mittemellan', string> = ${JSON.stringify(djur, null, 2)}

export const DRAG_IKON_SVG: Record<Faktor, string> = ${JSON.stringify(ikoner, null, 2)}
`
  const fil = path.join(process.cwd(), 'src/lib/personlighet/rapport/svg.data.ts')
  fs.writeFileSync(fil, ut)
  console.log('Skrev', fil, ut.length, 'tecken')
}

void main()
