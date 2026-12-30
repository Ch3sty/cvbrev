// @vitest-environment jsdom
/** Lösningen regel för regel på kortets bräde, och tärningen som vänds. */
import { renderToStaticMarkup } from 'react-dom/server'
import { act, cleanup, fireEvent, render } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const capture = vi.fn()
vi.mock('@/lib/analytics/events', () => ({ capture: (...a: unknown[]) => capture(...a), identifyUser: vi.fn() }))

import { mul } from '@/lib/spatialV1/tarning'
import { Ovning } from '../Ovning'
import { KROPP, VAND } from '../TarningVand'

beforeEach(() => vi.stubGlobal('matchMedia', () => ({ matches: false })))
afterEach(() => {
  cleanup()
  capture.mockClear()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('reglerna på övningskortets bräde', () => {
  it('stegen och felskälen står i serverns HTML, i lösningen', () => {
    const d = new DOMParser().parseFromString(renderToStaticMarkup(<Ovning id="matrigma-e1" slug="matrigma-test" />), 'text/html')
    const los = d.querySelector('details[data-losning]')!
    expect(los.querySelectorAll('[data-regel-nr]').length).toBe(2)
    expect(los.textContent).toContain('Då saknas stjärna')
    expect(los.textContent).toContain('Därför är de andra fel')
    expect(los.querySelectorAll('ul > li').length).toBe(5)
  })

  it('spelar båda reglerna, stryker svaren, mäter en gång och återställer brädet', async () => {
    vi.useFakeTimers()
    const { container } = render(<Ovning id="matrigma-e1" slug="matrigma-test" />)
    const alt = () => [...container.querySelectorAll('[data-ov-alt]')].map((b) => b.getAttribute('data-regel-ut'))
    const fraga = container.querySelector('.ov-fraga')!
    const fore = container.querySelector('.ov-brade')!.innerHTML
    await act(async () => void fireEvent.click(container.querySelector('[data-regel-spela]')!))
    expect(container.querySelectorAll('.ov-brade > [data-lys="ja"]').length).toBe(3)
    expect(container.querySelectorAll('.ov-brade .m8-marke').length).toBe(3)
    expect(fraga.textContent).toBe('Regel 1 av 2. Formen: en av varje')
    expect(alt()).toEqual(['nej', 'nej', 'nej', 'nej', 'nej', 'nej'])
    await act(async () => void vi.advanceTimersByTime(3700))
    expect(alt()).toEqual(['ja', 'nej', 'nej', 'ja', 'ja', 'ja'])
    await act(async () => void vi.advanceTimersByTime(1700))
    await act(async () => void vi.advanceTimersByTime(3700))
    expect(fraga.textContent).toContain('Regel 2 av 2')
    expect(alt()).toEqual(['ja', 'ja', 'nej', 'ja', 'ja', 'ja'])
    expect(capture).toHaveBeenCalledWith('example_steps_played', { slug: 'matrigma-test', uppgift_id: 'matrigma-e1', typ: 'matris', steg_sedda: 2, steg_totalt: 2 })
    await act(async () => void vi.advanceTimersByTime(5000))
    expect(container.querySelector('.ov-brade')!.innerHTML).toBe(fore)
    expect(fraga.textContent).toBe('Vilken figur passar i den tomma rutan?')
    expect(alt().every((x) => x === null)).toBe(true)
    expect(capture).toHaveBeenCalledTimes(1)
  })
})

describe('den vanliga tärningen', () => {
  it('motstående sidor blir sju, och ett halvt varv ger sexan överst med tvåan kvar', () => {
    const v = { ett: 1, tva: 2, tre: 3, fyror: 4, fem: 5, sex: 6 } as Record<string, number>
    for (const a of KROPP) expect(v[a.s] + v[KROPP.find((b) => b.n.every((x, i) => x === -a.n[i] || (x === 0 && a.n[i] === 0)))!.s]).toBe(7)
    const efter = (s: string) => mul(VAND, KROPP.find((x) => x.s === s)!.n).map((x) => x + 0)
    expect(efter('sex')).toEqual(KROPP.find((x) => x.s === 'ett')!.n.map((x) => x + 0))
    expect(efter('tva')).toEqual(KROPP.find((x) => x.s === 'tva')!.n.map((x) => x + 0))
  })
})
