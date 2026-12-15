/**
 * Rapportens typsnitt inbäddade som data-url (server och skript).
 *
 * PDF-kedjan laddar html:en med setContent (about:blank), där /fonts/... inte
 * når något, och lambdan ska aldrig hämta typsnitt över nätet. Filerna läses
 * från public/fonts/rapport, som följer med i serverless-paketet via
 * outputFileTracingIncludes i next.config.ts (samma mönster som CV:ts
 * typsnitt-inbaddning.ts). Licenser: OFL-filerna i samma mapp.
 */
import fs from 'node:fs'
import path from 'node:path'
import { rapportFontFace } from './mall'

let cache: string | null = null

/** @font-face-reglerna med filerna inbäddade. Kastar om en fil saknas: hellre fel än fel typsnitt. */
export function rapportFontFaceInbaddad(): string {
  if (cache) return cache
  const mapp = path.join(process.cwd(), 'public', 'fonts', 'rapport')
  cache = rapportFontFace((fil) => `data:font/woff2;base64,${fs.readFileSync(path.join(mapp, fil)).toString('base64')}`)
  return cache
}
