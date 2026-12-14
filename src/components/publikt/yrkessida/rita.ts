/**
 * Exemplet i en annan mall, ritat i webbläsaren av samma motor som PDF:en
 * (renderMallHtml för CV, renderBrevHtml för brev). Laddas först när någon
 * byter mall, så att sidans första laddning inte bär motorn.
 */
import { convertToCVMetadata } from '@/lib/cv/cv-metadata-converter'
import { renderMallHtml } from '@/lib/cv/mallar/render/html'
import { losMallIdEllerForval } from '@/lib/cv/mallar/alias'
import { brevMallDef, renderBrevHtml, uppskattatSteg } from '@/lib/letters/brevmall/render'
import { brevDataFranFalt, idagISverige, type PubliktBrevFalt } from '@/components/publikt/brevvisare/visare-data'
import { SKALA_SKRIPT } from '@/lib/cv/showcase-exempel'

function medSkala(html: string): string {
  return html.includes('</body>') ? html.replace('</body>', `${SKALA_SKRIPT}</body>`) : html + SKALA_SKRIPT
}

/* eslint-disable-next-line @typescript-eslint/no-explicit-any */
export function ritaCv(cv: any, mallId: string): string {
  const html = renderMallHtml(convertToCVMetadata(cv), losMallIdEllerForval(mallId), {}, { forhandsvisning: true })
  return medSkala(html)
}

/**
 * Brevet med samma täthetssteg som visarens rutt (src/app/api/public/exempel/brev/rita.ts):
 * uppskattat och låst, högst steg 2, så att arket inte mäts om efter skalningen.
 */
export function ritaBrev(falt: PubliktBrevFalt, mallId: string): string {
  const data = brevDataFranFalt(falt, idagISverige())
  const def = brevMallDef(mallId)
  const steg = uppskattatSteg(def, data, undefined, 2)
  return medSkala(renderBrevHtml(def.id, data, {}, { steg }))
}
