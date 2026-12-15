/**
 * Ritar en delningsbild (P6) med sajtens rubriksnitt. Samma typsnittsfiler
 * som ogBild och Räkna ut (Schibsted Grotesk 500 och 800 som ttf i
 * src/assets/fonts); next.config.ts tar med dem i rutterna som ritar.
 */

import 'server-only'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { ImageResponse } from 'next/og'
import DelningsBild from '@/components/personlighet/delning/DelningsBild'
import { BILD_MATT, type BildFormat, type DelatInnehall } from './delning'

type Fonts = NonNullable<ConstructorParameters<typeof ImageResponse>[1]>['fonts']

let typsnitt: Promise<[Buffer, Buffer]> | null = null

function laddaTypsnitt(): Promise<[Buffer, Buffer]> {
  const mapp = path.join(process.cwd(), 'src', 'assets', 'fonts')
  typsnitt ??= Promise.all([
    readFile(path.join(mapp, 'SchibstedGrotesk-Medium.ttf')),
    readFile(path.join(mapp, 'SchibstedGrotesk-ExtraBold.ttf')),
  ])
  return typsnitt
}

export async function delningsBild(innehall: DelatInnehall, format: BildFormat, headers: Record<string, string>): Promise<ImageResponse> {
  const matt = BILD_MATT[format]
  let fonts: Fonts
  try {
    const [medium, extrabold] = await laddaTypsnitt()
    fonts = [
      { name: 'Schibsted Grotesk', data: medium, weight: 500, style: 'normal' },
      { name: 'Schibsted Grotesk', data: extrabold, weight: 800, style: 'normal' },
    ]
  } catch (e) {
    // Hellre en bild i standardsnittet än ingen bild alls.
    typsnitt = null
    console.error('[delningsbild] typsnittet gick inte att läsa:', e instanceof Error ? e.message : String(e))
    fonts = undefined
  }
  return new ImageResponse(<DelningsBild innehall={innehall} format={format} />, { ...matt, fonts, headers })
}
