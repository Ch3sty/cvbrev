/**
 * Säljkortet och trappan (brief-nivakoll-saljkort-2026-12-04): lägesvalet
 * (gratispass kvar eller inte, Premium ser inget kort), bildens lägen (under
 * 4, 4 till 7, över 7, efter pass, grundnivåtest), kampanjläget och att
 * texterna håller reglerna.
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const captureMock = vi.fn()
vi.mock('@/lib/analytics/events', () => ({ capture: (...a: unknown[]) => captureMock(...a), identifyUser: vi.fn() }))
vi.mock('next/navigation', () => ({ usePathname: () => '/dashboard/tester/pass', useRouter: () => ({ push: vi.fn(), replace: vi.fn() }) }))

import Saljkort, { saljkortRam } from '../delat/Saljkort'
import Trappan, { andelPaSteg, nalX, trappGeometri } from '../delat/Trappan'
import { regelord, saljkortVariant, SALJKORT, trappstegFor } from '@/lib/tester/saljkort'
import { KampanjPrisProvider } from '@/components/kampanj/KampanjPrisKontext'
import { KAMPANJ_BY_NYCKEL, visning } from '@/lib/kampanj/kampanj'
import { beslutaTillgang } from '@/lib/traning/tillgang'

beforeEach(() => captureMock.mockClear())

/* ------------------------------------------------------------- lägesvalet */

describe('lägesvalet', () => {
  it('Premium ser inget kort, i alla lägen', () => {
    for (const lage of ['nivakoll', 'nivatest', 'trana_klar'] as const) {
      for (const testKind of ['matris', 'talserie', 'verbal']) {
        expect(saljkortVariant({ lage, testKind, betalande: true, grundpassIdag: true })).toBeNull()
      }
    }
    expect(saljkortRam(null)).toBeNull()
  })

  it('matrisens Nivåkoll: gratispass bara när spärren skulle släppa in passet', () => {
    expect(saljkortVariant({ lage: 'nivakoll', testKind: 'matris', betalande: false, grundpassIdag: true })).toBe('gratispass')
    expect(saljkortVariant({ lage: 'nivakoll', testKind: 'matris', betalande: false, grundpassIdag: false })).toBe('nasta')
    // Okänt (äldre svar, läsfel): kortet lovar inget pass.
    expect(saljkortVariant({ lage: 'nivakoll', testKind: 'matris', betalande: false })).toBe('nasta')
  })

  it('de sju typerna, grundnivåtestet och målgången är alltid nästa steg', () => {
    for (const k of ['figurserie', 'deduktiv', 'verbal', 'numerisk', 'talserie', 'spatial', 'ordforrad']) {
      expect(saljkortVariant({ lage: 'nivakoll', testKind: k, betalande: false, grundpassIdag: true })).toBe('nasta')
    }
    expect(saljkortVariant({ lage: 'nivatest', testKind: 'matris', betalande: false, grundpassIdag: true })).toBe('nasta')
    expect(saljkortVariant({ lage: 'trana_klar', testKind: 'matris', betalande: false, grundpassIdag: true })).toBe('nasta')
  })

  it('statusens grundpassIdag räknas med samma beslut som passets spärr (tillgangFor)', () => {
    const motor = readFileSync(join(process.cwd(), 'src/lib/traning/motor.server.ts'), 'utf8')
    // Spärren och statusen går genom samma funktion.
    expect(motor).toContain('const beslut = tillgangFor(args.begard, lage, beh, idag, grundIdag);')
    expect(motor).toMatch(/grundpassIdag = betalande\s+\? undefined\s+: tillgangFor\('pass', lage, beh, idag,/)
    // Spärrens fall: dag 0 med kvoten kvar släpper in, gjort pass eller förbrukad kvot nekar.
    const bas = { begard: 'pass' as const, harOvanGrund: false, harProvlage: false, matningarSlutforda: 1, idag: '2026-12-04', forstaTraningsdag: '2026-12-04' }
    expect(beslutaTillgang({ ...bas, passSlutfordaIdag: 0, grundIdag: 0 }).tillatet).toBe(true)
    expect(beslutaTillgang({ ...bas, passSlutfordaIdag: 1, grundIdag: 0 }).tillatet).toBe(false)
    expect(beslutaTillgang({ ...bas, passSlutfordaIdag: 0, grundIdag: 1 }).tillatet).toBe(false)
    expect(beslutaTillgang({ ...bas, passSlutfordaIdag: 0, grundIdag: 0, forstaTraningsdag: '2026-12-03' }).tillatet).toBe(false)
  })
})

/* ---------------------------------------------------------------- trappan */

describe('trappan: steg och nål', () => {
  it('steget följer nivån som den skrivs ut', () => {
    expect([1.0, 3.2, 3.94, 3.99, 4.0, 5.2, 6.94, 7.0, 7.8, 10].map(trappstegFor)).toEqual([1, 1, 1, 2, 2, 2, 2, 3, 3, 3])
  })

  it('nålens plats: andelen av stegets spann mellan lo och hi', () => {
    expect(andelPaSteg(3.2)).toBeCloseTo(2.2 / 3)
    expect(andelPaSteg(5.2)).toBeCloseTo(0.4)
    expect(andelPaSteg(7.8)).toBeCloseTo(0.8 / 3)
    expect(andelPaSteg(10)).toBe(1)
    expect(nalX(1, 0)).toBe(32)
    expect(nalX(1, 1)).toBe(100)
    expect(nalX(2, 0)).toBe(162)
    expect(nalX(3, 1)).toBe(314)
    // Skissens mått: 3,2 vid 81,9; 5,2 vid 181,2; 7,8 vid 268,5.
    expect(trappGeometri({ lage: 'niva', niva: 3.2, idPrefix: 'a' }).nal.x).toBeCloseTo(81.9, 0)
    expect(trappGeometri({ lage: 'niva', niva: 5.2, idPrefix: 'a' }).nal.x).toBeCloseTo(181.2, 0)
    expect(trappGeometri({ lage: 'niva', niva: 7.8, idPrefix: 'a' }).nal.x).toBeCloseTo(268.5, 0)
  })

  it('under 4: steg 1, bågen med kvar-talet, talet till vänster, viewBox från 40', () => {
    const g = trappGeometri({ lage: 'niva', niva: 3.2, idPrefix: 'a' })
    expect(g.steg).toBe(1)
    expect(g.bage?.text).toBe('0,8 kvar')
    expect(g.tal).toMatchObject({ text: '3,2', anchor: 'end', y: 122 })
    expect(g.tal.x).toBeCloseTo(g.nal.x - 20)
    expect(g.viewBox).toBe('0 40 340 158')
    expect(g.aria).toBe('Trappa i tre steg. Du står på grundnivån, nivå 3,2 av 10. Provets nivå börjar vid 4, det är 0,8 kvar. Expert från 7.')
  })

  it('låga nivåer: talet går aldrig ut över bildens vänsterkant', () => {
    for (const n of [1, 1.5, 2, 2.6]) {
      const g = trappGeometri({ lage: 'niva', niva: n, idPrefix: 'a' })
      expect(g.tal.x - 46).toBeGreaterThanOrEqual(0)
      expect(g.aria).toContain(`nivå ${String(n.toFixed(1)).replace('.', ',')} av 10`)
    }
  })

  it('4 till under 7: steg 2, ingen båge, talet över nålen, viewBox från 10', () => {
    for (const n of [4.0, 5.2, 6.9]) {
      const g = trappGeometri({ lage: 'niva', niva: n, idPrefix: 'a' })
      expect(g.steg).toBe(2)
      expect(g.bage).toBeNull()
      expect(g.tal).toMatchObject({ anchor: 'middle', y: 50 })
      expect(g.viewBox).toBe('0 10 340 188')
    }
    expect(trappGeometri({ lage: 'niva', niva: 5.2, idPrefix: 'a' }).aria).toBe('Trappa i tre steg. Du står på provets nivå, 5,2 av 10. Expert från 7.')
  })

  it('7 och uppåt: steg 3, ingen båge, viewBox från −16', () => {
    for (const n of [7.0, 7.8, 10]) {
      const g = trappGeometri({ lage: 'niva', niva: n, idPrefix: 'a' })
      expect(g.steg).toBe(3)
      expect(g.bage).toBeNull()
      expect(g.viewBox).toBe('0 -16 340 214')
    }
    expect(trappGeometri({ lage: 'niva', niva: 7.8, idPrefix: 'a' }).aria).toBe('Trappa i tre steg. Du står på expertnivån, 7,8 av 10, över provets nivå.')
  })

  it('efter passet: förra nålen minst 16 enheter vänster om dagens, "från" under talet', () => {
    for (const [fore, efter] of [[3.4, 3.6], [3.5, 3.5], [1.2, 1.4], [5.0, 5.1], [7.5, 7.6], [3.7, 3.4], [3.2, 2.9], [3.9, 3.8], [6.9, 6.8]]) {
      const g = trappGeometri({ lage: 'niva', niva: efter, fore, idPrefix: 'a' })
      expect(g.fore, `${fore} till ${efter}`).not.toBeNull()
      // Förra nålen till vänster när nivån steg eller stod still, till höger när den gick ner.
      const avstand = efter >= fore ? g.nal.x - g.fore!.x : g.fore!.x - g.nal.x
      expect(avstand, `${fore} till ${efter}`).toBeGreaterThanOrEqual(16)
      expect(g.fran?.text).toBe(`från ${String(fore.toFixed(1)).replace('.', ',')}`)
    }
    const g = trappGeometri({ lage: 'niva', niva: 3.6, fore: 3.4, idPrefix: 'a' })
    expect(g.bage?.text).toBe('0,4 kvar')
    expect(g.tal.y).toBe(102)
    expect(g.fran?.y).toBe(122)
    expect(g.aria).toBe('Trappa i tre steg. Du steg från 3,4 till 3,6 av 10 på grundnivån. Provets nivå börjar vid 4, det är 0,4 kvar. Expert från 7.')
    expect(trappGeometri({ lage: 'niva', niva: 3.4, fore: 3.6, idPrefix: 'a' }).aria).toContain('Du gick från 3,6 till 3,4')
  })

  it('efter passet över en gräns: förra nålen står inte på ett annat steg', () => {
    const g = trappGeometri({ lage: 'niva', niva: 4.1, fore: 3.8, idPrefix: 'a' })
    expect(g.steg).toBe(2)
    expect(g.fore).toBeNull()
    expect(g.fran?.text).toBe('från 3,8')
  })

  it('grundnivåtestet: tre steg med regelorden, "nästa" när grunden sitter, ingen båge annars', () => {
    const sitter = trappGeometri({ lage: 'nivatest', ratt: 7, antal: 8, sitter: true, regler: regelord('figurserie'), idPrefix: 'a' })
    expect(sitter.stegAntal).toBe(3)
    expect(sitter.etiketter.map((e) => `${e.namn} ${e.spann}`)).toEqual(['Grund enkla regler', 'Avancerad oftast två regler', 'Expert två eller tre regler'])
    expect(sitter.tal).toMatchObject({ text: '7 av 8', storlek: 26 })
    expect(sitter.tal.x - 70).toBeGreaterThanOrEqual(0)
    expect(sitter.bage?.text).toBe('nästa')
    expect(sitter.aria).toBe('Trappa i tre nivåer. Du klarade grundnivån, enkla regler, med 7 av 8 rätt. Nästa är avancerad nivå, oftast två regler, provets nivå. Överst expertnivå, två eller tre regler.')
    const inte = trappGeometri({ lage: 'nivatest', ratt: 5, antal: 8, sitter: false, regler: regelord('figurserie'), idPrefix: 'a' })
    expect(inte.bage).toBeNull()
    expect(inte.aria).toBe('Trappa i tre nivåer. Du har 5 av 8 rätt på grundnivån, enkla regler. Nästa är avancerad nivå, oftast två regler, provets nivå. Överst expertnivå, två eller tre regler.')
  })

  it('grundnivåtestet i verbal: två steg och viewBox 236 bred', () => {
    const g = trappGeometri({ lage: 'nivatest', ratt: 7, antal: 8, sitter: true, regler: regelord('verbal'), idPrefix: 'a' })
    expect(g.stegAntal).toBe(2)
    expect(g.viewBox).toBe('0 40 236 158')
    expect(g.etiketter).toHaveLength(2)
    expect(g.aria).not.toContain('Överst')
  })

  it('ritningen: en clipPath per instans, role img, inga lås och minsta text 14,5 enheter', () => {
    const { container } = render(
      <>
        <Trappan lage="niva" niva={3.2} idPrefix="ett" />
        <Trappan lage="niva" niva={3.2} idPrefix="tva" />
      </>
    )
    const svgs = container.querySelectorAll('svg')
    expect(svgs[0].getAttribute('role')).toBe('img')
    expect(new Set([...container.querySelectorAll('clipPath')].map((c) => c.id)).size).toBe(2)
    const storlekar = [...container.querySelectorAll('text, g[font-size]')].map((t) => Number(t.getAttribute('font-size'))).filter((n) => n > 0)
    expect(Math.min(...storlekar)).toBeGreaterThanOrEqual(14.5)
    expect(container.innerHTML).not.toMatch(/lås/i)
  })
})

/* ------------------------------------------------------------------ kortet */

const BW = visning(KAMPANJ_BY_NYCKEL['black-week-2026'])!

describe('kortet', () => {
  it('nasta: vad som ingår, ordinarie pris ur plans, kopparknappen till köpsteget och raden under', () => {
    const { container } = render(<Saljkort lage="nivakoll" testKind="talserie" typNamn="talserier" variant="nasta" niva={3.2} plats="matning" />)
    expect(screen.getByRole('heading', { level: 2, name: 'Träna mot provets nivå' })).toBeTruthy()
    expect(container.querySelector('section')?.getAttribute('aria-labelledby')).toBeTruthy()
    expect(container.textContent).toContain('Träningen ingår i Premium, så mycket du vill och på alla nivåer i de åtta testtyperna')
    expect(container.querySelector('.sr-only')?.textContent).toBe('Jobbcoach Premium, 149 kr i månaden. Säg upp när du vill.')
    const knapp = screen.getByRole('link', { name: 'Köp Premium, 149 kr i månaden' })
    expect(knapp.className).toContain('knapp-primar')
    expect(knapp.getAttribute('href')).toContain('plats=matning')
    expect(container.textContent).toContain('Nivåkollen och genomgången är dina ändå.')
  })

  it('gratispass: dagens rad gratis, morgondagens Premium, sekundär knapp, inga "så mycket" vid nivåkoller', () => {
    const { container } = render(<Saljkort lage="nivakoll" testKind="matris" typNamn="figurer och mönster" variant="gratispass" niva={3.4} dagarKvar={12} plats="matning" />)
    expect(screen.getByRole('heading', { level: 2, name: '12 dagar kvar till provet' })).toBeTruthy()
    expect(container.textContent).toContain('I dag: träning på grundnivå')
    expect(container.textContent).toContain('Nio uppgifter, cirka tio minuter')
    expect(container.textContent).toContain('Så mycket du vill fram till provet')
    const knapp = screen.getByRole('link', { name: 'Köp Premium, 149 kr i månaden' })
    expect(knapp.className).toContain('sk-knapp-sek')
    expect(knapp.className).not.toContain('knapp-primar')
    expect(container.textContent).not.toContain('Nivåkollen och genomgången är dina ändå.')
  })

  it('målgången: rubrik, brödtext med dagens nivå och det tysta valet', () => {
    const { container } = render(<Saljkort lage="trana_klar" testKind="matris" typNamn="figurer och mönster" variant="nasta" niva={3.6} fore={3.4} plats="efter_pass" tystHref="/dashboard/tester/alla" />)
    expect(screen.getByRole('heading', { level: 2, name: 'Nästa pass ingår i Premium' })).toBeTruthy()
    expect(container.textContent).toContain('Det börjar nära 3,6, där du slutade i dag')
    expect(screen.getByRole('link', { name: 'Klar för i dag' }).getAttribute('href')).toBe('/dashboard/tester/alla')
    expect(screen.getByRole('link', { name: 'Köp Premium, 149 kr i månaden' }).getAttribute('href')).toContain('plats=efter_pass')
  })

  it('grundnivåtestet: etiketten med typen, rubriken efter om grunden sitter, gratisraden under', () => {
    const sitter = render(<Saljkort lage="nivatest" testKind="figurserie" typNamn="figurserier" variant="nasta" nivatest={{ sitter: true, ratt: 7, antal: 8 }} plats="testresultat" />)
    expect(sitter.container.textContent).toContain('Nivåerna i figurserier')
    expect(sitter.container.textContent).toContain('På avancerad nivå följer serien två regler samtidigt. Den nivån och expertnivån ingår i Premium, och där tränar du så mycket du vill.')
    expect(sitter.container.textContent).toContain(SALJKORT.nivatest.under)
    sitter.unmount()
    const verbal = render(<Saljkort lage="nivatest" testKind="verbal" typNamn="ord och text" variant="nasta" nivatest={{ sitter: false, ratt: 4, antal: 8 }} plats="testresultat" />)
    expect(screen.getByRole('heading', { level: 2, name: 'Dagens gratis test är gjort' })).toBeTruthy()
    expect(verbal.container.textContent).toContain('Med Premium tränar du vidare i dag, på båda nivåerna.')
  })

  it('kampanjläget: märkt pris med namn, slutdatum och nedräkning, kampanjens knapp och kort text under 380 px', () => {
    const { container } = render(
      <KampanjPrisProvider kampanj={BW}>
        <Saljkort lage="nivakoll" testKind="talserie" typNamn="talserier" variant="nasta" niva={3.2} plats="matning" />
      </KampanjPrisProvider>
    )
    const biljett = container.querySelector('[data-saljkort-kampanj]')!
    expect(biljett.textContent).toContain('Black Week')
    expect(biljett.textContent).toContain('Jobbcoach Premium')
    expect(biljett.textContent).toContain('Du sparar 50 kr')
    expect(biljett.textContent).toContain('Gäller till och med söndag 29 november 23.59')
    expect(biljett.querySelector('[data-kn]')?.getAttribute('data-kn')).toBe(String(BW.slutMs))
    expect(container.querySelector('.sk-lang')?.textContent).toBe('Köp Premium, 99 kr första månaden')
    expect(container.querySelector('.sk-kort-text')?.textContent).toBe('Köp Premium, 99 kr')
    expect(container.querySelector('[data-saljkort-pris]')).toBeNull()
  })

  it('tryck: paywall_cta_clicked med kalla saljkort, yta, kortets läge och trappsteget', () => {
    render(<Saljkort lage="nivakoll" testKind="talserie" typNamn="talserier" variant="nasta" niva={5.2} plats="matning" />)
    screen.getByRole('link', { name: 'Köp Premium, 149 kr i månaden' }).click()
    const tryck = captureMock.mock.calls.filter(([n]) => n === 'paywall_cta_clicked').map(([, p]) => p)
    expect(tryck).toEqual([
      expect.objectContaining({ variant: 'testniva', cta: 'primary', plan: 'all_month', plats: 'matning', kalla: 'saljkort', yta: 'kort', kort_variant: 'nasta', trappsteg: 2, test_kind: 'talserie', lage: 'nivakoll', kampanj: null }),
    ])
  })
})

/* ----------------------------------------------------- texterna som grind */

describe('texterna', () => {
  const filer = ['src/lib/tester/saljkort.ts', 'src/components/session/delat/Saljkort.tsx', 'src/components/session/delat/Trappan.tsx', 'src/components/session/delat/saljkort.css']
  it('inga tankstreck, ingen Sparkles, inga fasta priser, inget om brev, CV eller jobb', () => {
    for (const f of filer) {
      const k = readFileSync(join(process.cwd(), f), 'utf8')
      expect(k, f).not.toMatch(new RegExp(String.fromCharCode(0x2014)))
      expect(k, f).not.toMatch(/Sparkles/)
      expect(k, f).not.toMatch(/\b(149|99|49) kr/)
      expect(k, f).not.toMatch(/personliga brev|Jobbsöket|ditt CV/i)
    }
  })
  it('"så mycket du vill" står bara vid träningen, aldrig ensamt vid övningsprov eller nivåkoller', () => {
    const t = JSON.stringify(SALJKORT)
    expect(t).not.toMatch(/(övningsprov|nivåkoll)[^.]*så mycket du vill/i)
  })
})

describe('trappans etiketter ryms på stegen', () => {
  it('långa regelord delas på två rader, varje rad ryms i 14,5 enheter', async () => {
    const { spannRader } = await import('../delat/Trappan')
    for (const kind of ['matris', 'figurserie', 'deduktiv', 'verbal', 'numerisk', 'talserie', 'spatial', 'ordforrad']) {
      for (const ord of regelord(kind)) {
        if (!ord) continue
        const rader = spannRader(ord)
        expect(rader.length, ord).toBeLessThanOrEqual(2)
        for (const r of rader) expect(r.length * 7.1, `${kind}: ${r}`).toBeLessThanOrEqual(104)
      }
    }
    expect(spannRader('svaret står i texten')).toEqual(['svaret står', 'i texten'])
    expect(spannRader('under 4')).toEqual(['under 4'])
  })
})
