import { act, render } from '@testing-library/react'
import { afterEach, expect, it, vi } from 'vitest'
import StickyMobileCTA from '../StickyMobileCTA'

vi.mock('@/lib/analytics/events', () => ({ capture: vi.fn() }))

afterEach(() => vi.unstubAllGlobals())

it('följer provets omslag, som står kvar när rutan byts mellan uppgifterna', () => {
  const foljda: Element[] = []
  let meddela: (p: { target: Element; isIntersecting: boolean }[]) => void = () => {}
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(cb: typeof meddela) {
        meddela = cb
      }
      observe(e: Element) {
        foljda.push(e)
      }
      disconnect() {}
    }
  )
  const { container } = render(
    <>
      <section className="art-prov">
        <div className="yt" />
      </section>
      <section id="ovningar" className="yt" />
      <StickyMobileCTA cluster="test" slug="i-prov" />
    </>
  )
  expect(foljda.map((e) => e.className || e.id)).toEqual(['art-prov', 'yt'])
  const bar = container.querySelector('[data-sticky-mobil]')!
  Object.defineProperty(document.documentElement, 'scrollHeight', { value: 4000, configurable: true })
  act(() => {
    Object.defineProperty(window, 'scrollY', { value: 2000, configurable: true })
    window.dispatchEvent(new Event('scroll'))
  })
  expect(bar.getAttribute('aria-hidden')).toBe('false')
  act(() => meddela([{ target: foljda[0], isIntersecting: true }]))
  expect(bar.getAttribute('aria-hidden')).toBe('true')
})
