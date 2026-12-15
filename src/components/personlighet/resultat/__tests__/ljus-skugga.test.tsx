/**
 * Bildparen för ljus och skugga (P4): ett par för varje personlighetsdrag
 * på var sida och för varje färg och mittemellan, och vyn ritar alltid båda
 * bilderna. Bilderna bär inga ord.
 */

import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { LJUS_SKUGGA_DRAG, LJUS_SKUGGA_FARG, LjusSkuggaBild } from '../Bilder'
import DragOppnat from '../DragOppnat'
import { byggResultatVy } from '../vy'
import { amir, elin, sara } from './personer'
import { ALLA_FAKTORER } from '@/lib/personlighet/typer'

const SIDOR = ['mindre', 'somDeFlesta', 'mer'] as const

describe('bildparen för ljus och skugga', () => {
  it('alla femton personlighetsdrag och sidor och alla fem färger har två bilder', () => {
    for (const f of ALLA_FAKTORER) {
      for (const s of SIDOR) {
        for (const halva of [0, 1] as const) {
          const html = renderToStaticMarkup(<LjusSkuggaBild drag={f} dragSida={s} sida={halva} />)
          expect(html, `${f} ${s} ${halva}`).toContain('class="pers-ts-bild"')
          expect(html).not.toContain('<text')
        }
      }
    }
    for (const farg of ['gron', 'gul', 'bla', 'rod', 'mittemellan'] as const) {
      for (const halva of [0, 1] as const) {
        expect(renderToStaticMarkup(<LjusSkuggaBild farg={farg} sida={halva} />), farg).toContain('class="pers-ts-bild"')
      }
    }
    expect(Object.keys(LJUS_SKUGGA_DRAG)).toHaveLength(5)
    expect(Object.keys(LJUS_SKUGGA_FARG)).toHaveLength(5)
  })

  it('skissens par står kvar: Vänlighet omtänksam och grön', () => {
    expect(LJUS_SKUGGA_DRAG.agreeableness.mer[0].name).toBe('TsGrupp')
    expect(LJUS_SKUGGA_FARG.gron[1].name).toBe('TsFlagga')
  })

  it('ett öppnat personlighetsdrag har bild i både ljus och skugga, för alla tre personerna', () => {
    for (const r of [sara(), amir(), elin()]) {
      const vy = byggResultatVy({ resultat: r, testType: 'personlighet-grund', completedAt: null, premium: false })
      for (const d of vy.drag) {
        const html = renderToStaticMarkup(<DragOppnat d={d} />)
        expect(html.match(/class="pers-ts-bild"/g), `${d.faktor} ${d.sida}`).toHaveLength(2)
      }
    }
  })
})
