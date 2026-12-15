/**
 * Ritar delningsbilderna (P6, skissen G2 och G3) för granskning:
 * npx tsx scripts/personlighet/delningsbilder.tsx <utmapp>
 * Fem fall i tre format, samma komponent som rutterna. Bilderna hör inte hemma i git.
 */
import React from "react"
;(globalThis as any).React = React
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'
import DelningsBild from '@/components/personlighet/delning/DelningsBild'
import { BILD_MATT, delatInnehall, fargInnehall, type BildFormat } from '@/lib/personlighet/delning'

const ut = process.argv[2]
async function main() {
  const mapp = path.join(process.cwd(), 'src', 'assets', 'fonts')
  const [m, x] = await Promise.all([readFile(path.join(mapp, 'SchibstedGrotesk-Medium.ttf')), readFile(path.join(mapp, 'SchibstedGrotesk-ExtraBold.ttf'))])
  const fonts = [{ name: 'Schibsted Grotesk', data: m, weight: 500 as const, style: 'normal' as const }, { name: 'Schibsted Grotesk', data: x, weight: 800 as const, style: 'normal' as const }]
  const fall = {
    ord: delatInnehall({ kind: 'words', words: ['agreeableness:mer', 'extraversion:mindre', 'conscientiousness:mer'], color: null })!,
    ordlang: delatInnehall({ kind: 'words', words: ['stability:mindre', 'openness:mer', 'agreeableness:mindre'], color: null })!,
    gron: fargInnehall('gron')!,
    mitt: fargInnehall('mitt')!,
    rod: fargInnehall('rod')!,
  }
  for (const [namn, inn] of Object.entries(fall)) for (const f of ['link', '4x5', '9x16'] as BildFormat[]) {
    const r = new ImageResponse(<DelningsBild innehall={inn} format={f} />, { ...BILD_MATT[f], fonts })
    await writeFile(path.join(ut, `${namn}-${f}.png`), Buffer.from(await r.arrayBuffer()))
  }
  console.log('klart')
}
main()
