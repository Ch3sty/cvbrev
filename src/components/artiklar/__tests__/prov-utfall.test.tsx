import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import ProvUtfall, { PROV_UTFALL, periodText, procentEnDecimal, procentHel, vanligastResultat } from '../ProvUtfall'
import { poolFor } from '@/lib/logicTestV7/selectQuestions.v7'
import { BANK_VERSION } from '@/lib/logicTestV7/selectQuestions.v7'
import { ANON_QUESTION_COUNT } from '@/lib/tests/anon-session'

describe('prov-utfall.json', () => {
  it('fördelningen 0 till 5 summerar till antalet', () => {
    expect(PROV_UTFALL.fordelning.map((r) => r.ratt)).toEqual([0, 1, 2, 3, 4, 5])
    expect(PROV_UTFALL.fordelning.reduce((s, r) => s + r.prov, 0)).toBe(PROV_UTFALL.antal)
  })

  it('gäller förra bankversionen, och fem frågor som i dag', () => {
    expect(PROV_UTFALL.antalFragor).toBe(ANON_QUESTION_COUNT)
    expect(PROV_UTFALL.version).toBe('v3')
    expect(BANK_VERSION).toBe(4)
    expect(PROV_UTFALL.testtyp).toBe('matris-prova')
  })

  it('metodradens "drygt hundra" uppgifter håller', () => {
    const n = poolFor('grund', 3).length
    expect(n).toBeGreaterThan(100)
    expect(n).toBeLessThan(150)
  })
})

describe('format', () => {
  it('decimalkomma och hårt mellanslag före procent', () => {
    expect(procentEnDecimal(206 / 804)).toBe('25,6 %')
    expect(procentHel(206 / 804)).toBe('26 %')
  })
  it('perioden på svenska', () => {
    expect(periodText('2026-10-14', '2026-12-03')).toBe('14 oktober till 3 december 2026')
    expect(periodText('2026-12-14', '2027-01-03')).toBe('14 december 2026 till 3 januari 2027')
  })
  it('vanligaste resultatet', () => {
    expect(vanligastResultat(PROV_UTFALL.fordelning)).toBe(4)
  })
})

describe('ProvUtfall', () => {
  const html = renderToStaticMarkup(<ProvUtfall matning={{ yta: 'artikel', slug: 'matrigma-test', cluster: 'test' }} />)

  it('har huvudtalet, sex staplar och en textmotsvarighet med alla sex tal', () => {
    expect(html).toContain('hade alla fem rätt')
    expect((html.match(/class="pu-kol/g) ?? []).length).toBe(6)
    expect((html.match(/<tr>/g) ?? []).length).toBe(7)
    for (const r of PROV_UTFALL.fordelning) expect(html).toContain(procentEnDecimal(r.prov / PROV_UTFALL.antal))
  })

  it('ingen rubrik i blocket, knappen till provet med artiklarnas mätning', () => {
    expect(html).not.toMatch(/<h[1-6]/)
    expect(html).toContain('href="/verktyg/rekryteringstester/prova"')
    expect(html).toContain('data-cta-klick="/verktyg/rekryteringstester/prova"')
    expect(html).toContain('data-cta-variant="prov-utfall"')
    expect(html).toContain('Gör dagens prov')
    expect(html).toContain('den förra versionen av vårt matrisprov')
  })

  it('säljer inget annat och har inga tankstreck', () => {
    expect(html).not.toMatch(/kr\b|Premium/)
    expect(html).not.toContain('—')
  })
})
