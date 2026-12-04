/**
 * Mätningen av prisytorna (2026-12-04): betalvagg_i_bild en gång när ytan
 * kommer i bild och aldrig när den inte syns, betalvagg_visad bara för den
 * kopia som är ritad, köpradens betalvagg_visad oförändrad, och rum på
 * platsen kvot.
 */

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { act, fireEvent, render } from '@testing-library/react'
import { useRef } from 'react'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'

const captureMock = vi.fn()

vi.mock('@/lib/analytics/events', () => ({
  capture: (...args: unknown[]) => captureMock(...args),
  identifyUser: vi.fn(),
}))

vi.mock('next/navigation', () => ({
  usePathname: () => '/dashboard/jobbmatchning',
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), refresh: vi.fn(), prefetch: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
}))
vi.mock('@/components/rum/Topprad', () => ({ default: () => <div data-topprad /> }))

import { postIBild, useBetalvaggIBild, useBetalvaggSynlig } from '../useBetalvaggSynlig'
import { useBetalvaggVisad } from '../useBetalvaggVisad'
import { kvotRum, kvotRumFor } from '@/lib/analytics/kvotRum'
import Saljkort from '@/components/session/delat/Saljkort'
import PaywallCard from '@/components/paywall/PaywallCard'
import TesterVy from '@/components/tester-v4/tester/TesterVy'
import { fixturTester } from '@/lib/tester/v4/fixturer'

const anrop = (namn: string) => captureMock.mock.calls.filter(([n]) => n === namn).map(([, p]) => p as Record<string, unknown>)

/* ------------------------------------------------------ falska observatörer */

class FalskIO {
  static alla: FalskIO[] = []
  el: Element | null = null
  kopplad = true
  constructor(public cb: (poster: Partial<IntersectionObserverEntry>[], io: unknown) => void) {
    FalskIO.alla.push(this)
  }
  observe(el: Element) {
    this.el = el
  }
  unobserve() {}
  disconnect() {
    this.kopplad = false
  }
  takeRecords() {
    return []
  }
}

/** Skickar en post till alla kopplade observatörer: hur mycket av en yta på hojd px som syns. */
function synlig(px: number, hojd = 60) {
  act(() => {
    for (const io of FalskIO.alla.filter((o) => o.kopplad)) {
      io.cb([{ isIntersecting: px > 0, boundingClientRect: { height: hojd } as DOMRectReadOnly, intersectionRect: { height: px } as DOMRectReadOnly, rootBounds: { height: 800 } as DOMRectReadOnly, target: io.el! }], io)
    }
  })
}

class FalskRO {
  static alla: FalskRO[] = []
  kopplad = true
  constructor(public cb: () => void) {
    FalskRO.alla.push(this)
  }
  observe() {}
  unobserve() {}
  disconnect() {
    this.kopplad = false
  }
}

/** Element som räknas som ritade (har en layoutruta). jsdom ger annars alltid en tom lista. */
let ritade: (el: Element) => boolean = () => true
const originalRects = Element.prototype.getClientRects

beforeEach(() => {
  captureMock.mockClear()
  FalskIO.alla = []
  FalskRO.alla = []
  ritade = () => true
  vi.stubGlobal('IntersectionObserver', FalskIO)
  vi.stubGlobal('ResizeObserver', FalskRO)
  Element.prototype.getClientRects = function (this: Element) {
    return (ritade(this) ? [{}] : []) as unknown as DOMRectList
  }
})

afterEach(() => {
  vi.unstubAllGlobals()
  Element.prototype.getClientRects = originalRects
})

/* ------------------------------------------------------------------ hakarna */

function Yta({ aktiv = true }: { aktiv?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  useBetalvaggSynlig(ref, { plats: 'testniva', dagar_kvar: null, kalla: 'gratisrad' }, aktiv)
  return <div ref={ref} data-yta />
}

describe('postIBild', () => {
  it('halva ytan, eller halva fönstret för en hög yta', () => {
    const post = (synligPx: number, hojd: number) => ({ isIntersecting: synligPx > 0, boundingClientRect: { height: hojd } as DOMRectReadOnly, intersectionRect: { height: synligPx } as DOMRectReadOnly, rootBounds: { height: 800 } as DOMRectReadOnly })
    expect(postIBild(post(30, 60))).toBe(true)
    expect(postIBild(post(29, 60))).toBe(false)
    expect(postIBild(post(0, 60))).toBe(false)
    expect(postIBild(post(400, 2000))).toBe(true)
    expect(postIBild(post(399, 2000))).toBe(false)
  })
})

describe('useBetalvaggSynlig', () => {
  it('betalvagg_visad en gång när ytan är ritad, betalvagg_i_bild först när den kommer i bild, och bara en gång', () => {
    const { rerender } = render(<Yta />)
    expect(anrop('betalvagg_visad')).toEqual([{ plats: 'testniva', dagar_kvar: null, kalla: 'gratisrad' }])
    expect(anrop('betalvagg_i_bild')).toHaveLength(0)
    synlig(10)
    expect(anrop('betalvagg_i_bild')).toHaveLength(0)
    synlig(60)
    expect(anrop('betalvagg_i_bild')).toEqual([{ plats: 'testniva', dagar_kvar: null, kalla: 'gratisrad' }])
    synlig(0)
    synlig(60)
    rerender(<Yta />)
    expect(anrop('betalvagg_i_bild')).toHaveLength(1)
    expect(anrop('betalvagg_visad')).toHaveLength(1)
  })

  it('en yta som aldrig syns skjuter ingen i bild-händelse', () => {
    const { unmount } = render(<Yta />)
    synlig(0)
    unmount()
    expect(anrop('betalvagg_i_bild')).toHaveLength(0)
  })

  it('dold med CSS: ingen visning förrän den får en ruta, sedan en', () => {
    let dold = true
    ritade = () => !dold
    render(<Yta />)
    act(() => FalskRO.alla.forEach((r) => r.cb()))
    expect(anrop('betalvagg_visad')).toHaveLength(0)
    dold = false
    act(() => FalskRO.alla.forEach((r) => r.kopplad && r.cb()))
    act(() => FalskRO.alla.forEach((r) => r.kopplad && r.cb()))
    expect(anrop('betalvagg_visad')).toHaveLength(1)
  })

  it('aktiv=false skjuter ingenting', () => {
    render(<Yta aktiv={false} />)
    synlig(60)
    expect(captureMock).not.toHaveBeenCalled()
  })

  it('utan IntersectionObserver: ingen i bild-händelse, inget fel', () => {
    vi.stubGlobal('IntersectionObserver', undefined)
    render(<Yta />)
    expect(anrop('betalvagg_i_bild')).toHaveLength(0)
    expect(anrop('betalvagg_visad')).toHaveLength(1)
  })

  it('en observatör som kastar hindrar inte ritningen', () => {
    vi.stubGlobal('IntersectionObserver', class { constructor() { throw new Error('nej') } })
    const { container } = render(<Yta />)
    expect(container.querySelector('[data-yta]')).not.toBeNull()
  })
})

function BaraIBild() {
  const ref = useRef<HTMLDivElement>(null)
  useBetalvaggIBild(ref, { plats: 'matning', dagar_kvar: 3, test_kind: 'matris', lage: 'nivakoll' })
  return <div ref={ref} />
}

describe('useBetalvaggIBild', () => {
  it('skjuter bara betalvagg_i_bild', () => {
    render(<BaraIBild />)
    synlig(60)
    expect(anrop('betalvagg_visad')).toHaveLength(0)
    expect(anrop('betalvagg_i_bild')).toEqual([{ plats: 'matning', dagar_kvar: 3, test_kind: 'matris', lage: 'nivakoll' }])
  })
})

/* ---------------------------------------------------- punkt 5, köpraden */

// Säljkortet ersätter köpraden (NivakollKop) från 2026-12-04. Samma plats
// och samma mekanik: visad när kortet är ritat, i bild när halva syns.
describe('Säljkortet (ersätter köpraden)', () => {
  const kort = { plats: 'matning', dagar_kvar: null, kalla: 'saljkort', test_kind: 'spatial', lage: 'nivakoll', yta: 'kort', kort_variant: 'nasta', bredd: 'mobil', kampanj: null, niva_heltal: 3, trappsteg: 1 }
  it('betalvagg_visad vid laddningen, betalvagg_i_bild när kortet kommer i bild, märkta kalla saljkort', () => {
    render(<Saljkort lage="nivakoll" testKind="spatial" typNamn="spatial förmåga" variant="nasta" niva={3.4} plats="matning" />)
    expect(anrop('betalvagg_visad')).toEqual([kort])
    expect(anrop('betalvagg_i_bild')).toHaveLength(0)
    synlig(60)
    expect(anrop('betalvagg_i_bild')).toEqual([kort])
    expect(anrop('betalvagg_visad')).toHaveLength(1)
  })

  it('kortet som aldrig kommer i bild: visad men inte i bild', () => {
    render(<Saljkort lage="nivakoll" testKind="matris" typNamn="figurer och mönster" variant="gratispass" niva={5.2} dagarKvar={5} plats="matning" />)
    expect(anrop('betalvagg_visad')).toEqual([{ ...kort, test_kind: 'matris', dagar_kvar: 5, kort_variant: 'gratispass', niva_heltal: 5, trappsteg: 2 }])
    expect(anrop('betalvagg_i_bild')).toHaveLength(0)
  })

  it('källkoden: köpraden är borta, kortet använder dagens hakar', () => {
    const k = readFileSync(join(process.cwd(), 'src/components/session/delat/Saljkort.tsx'), 'utf8')
    expect(k).toContain("useNarRitad(ref, true, () => capture('betalvagg_visad', egenskaper()))")
    expect(k).toContain("useIBild(ref, true, () => capture('betalvagg_i_bild', egenskaper()))")
  })
})

/* --------------------------------------------- punkt 1, gratisraden */

describe('Alla tester, gratisraden', () => {
  it('gratis: visning, i bild och tryck med kalla gratisrad inom plats testniva', () => {
    const { container } = render(<TesterVy data={fixturTester('b', 'gratis')} />)
    expect(anrop('betalvagg_visad')).toEqual([{ plats: 'testniva', dagar_kvar: null, kalla: 'gratisrad' }])
    synlig(60)
    expect(anrop('betalvagg_i_bild')).toEqual([{ plats: 'testniva', dagar_kvar: null, kalla: 'gratisrad' }])
    const lank = container.querySelector('[data-gratisrad] a')!
    fireEvent.click(lank)
    expect(anrop('paywall_cta_clicked')).toEqual([
      expect.objectContaining({ variant: 'testniva', cta: 'primary', plats: 'testniva', kalla: 'gratisrad', kampanj: null }),
    ])
  })

  it('premium: ingen rad, ingen händelse', () => {
    render(<TesterVy data={fixturTester('b', 'premium')} />)
    synlig(60)
    expect(anrop('betalvagg_visad')).toHaveLength(0)
    expect(anrop('betalvagg_i_bild')).toHaveLength(0)
  })
})

/* ----------------------------------------- punkt 7, jobbträffarnas vägg */

describe('PaywallCard matNarRitad (jobbträffarna)', () => {
  it('dold kopia: varken paywall_shown, betalvagg_visad eller feature_blocked', () => {
    ritade = () => false
    render(<PaywallCard variant="jobbtraffar" hiddenCount={4} bare matNarRitad />)
    act(() => FalskRO.alla.forEach((r) => r.cb()))
    expect(anrop('paywall_shown')).toHaveLength(0)
    expect(anrop('betalvagg_visad')).toHaveLength(0)
    expect(anrop('feature_blocked')).toHaveLength(0)
  })

  it('kopian som syns: en gång var', () => {
    render(<PaywallCard variant="jobbtraffar" hiddenCount={4} bare matNarRitad />)
    expect(anrop('paywall_shown')).toHaveLength(1)
    expect(anrop('betalvagg_visad')).toEqual([{ plats: 'jobbtraffar', dagar_kvar: null }])
    expect(anrop('feature_blocked')).toHaveLength(1)
  })

  it('en dold kopia som blir synlig (fönstret byter bredd) räknas då', () => {
    let dold = true
    ritade = () => !dold
    render(<PaywallCard variant="jobbtraffar" hiddenCount={4} bare matNarRitad />)
    expect(anrop('betalvagg_visad')).toHaveLength(0)
    dold = false
    act(() => FalskRO.alla.forEach((r) => r.kopplad && r.cb()))
    expect(anrop('betalvagg_visad')).toHaveLength(1)
    expect(anrop('paywall_shown')).toHaveLength(1)
  })

  it('utan matNarRitad: vid monteringen som förut, också när elementet saknar ruta', () => {
    ritade = () => false
    render(<PaywallCard variant="jobbtraffar" hiddenCount={4} bare />)
    expect(anrop('betalvagg_visad')).toHaveLength(1)
    expect(anrop('paywall_shown')).toHaveLength(1)
  })
})

/* ----------------------------------------------------- punkt 6, kvot */

describe('platsen kvot får rum', () => {
  it('kvotRum och kvotRumFor', () => {
    expect(kvotRum('kvot', 'brev')).toEqual({ rum: 'brev' })
    expect(kvotRum('testniva', 'tester')).toEqual({})
    expect(kvotRum('kvot', null)).toEqual({})
    expect(kvotRumFor('letter_generation', undefined)).toBe('brev')
    expect(kvotRumFor('cv_bygg', null)).toBe('cv')
    expect(kvotRumFor(undefined, 'tests_above_base')).toBe('tester')
  })

  it('testernas kvotlås (GraValSheet med plats kvot): rum tester på visning och tryck', () => {
    const { container } = render(<PaywallCard variant="testniva" feature="tests_above_base" plats="kvot" utseende="kort" />)
    expect(anrop('betalvagg_visad')).toEqual([{ plats: 'kvot', dagar_kvar: null, rum: 'tester' }])
    fireEvent.click(container.querySelector('button')!)
    expect(anrop('paywall_cta_clicked')[0]).toMatchObject({ plats: 'kvot', rum: 'tester' })
  })

  it('CV-byggarens förslag (variant kvot, cv_bygg): rum cv', () => {
    render(<PaywallCard variant="kvot" quota={{ feature: 'cv_bygg', nextResetAt: new Date().toISOString() }} />)
    expect(anrop('betalvagg_visad')).toEqual([{ plats: 'kvot', dagar_kvar: null, rum: 'cv' }])
  })

  it('andra platser får inget rum', () => {
    render(<PaywallCard variant="testniva" plats="testniva" />)
    expect(anrop('betalvagg_visad')).toEqual([{ plats: 'testniva', dagar_kvar: null }])
  })

  it('useBetalvaggVisad: rum bara på kvot', () => {
    function Brev() {
      useBetalvaggVisad('kvot', true, null, 'brev')
      useBetalvaggVisad('nedladdning', true, null, 'brev')
      return null
    }
    render(<Brev />)
    expect(anrop('betalvagg_visad')).toEqual([
      { plats: 'kvot', dagar_kvar: null, rum: 'brev' },
      { plats: 'nedladdning', dagar_kvar: null },
    ])
  })
})

/* ------------------- punkt 2, 3, 4: ytorna som kräver hela sin vy (källkoden) */

describe('ytorna som renderas i tunga vyer', () => {
  const kallkod = (fil: string) => readFileSync(join(process.cwd(), 'src', fil), 'utf8')

  it('CV-mallarnas Premiumkort: ritad kopia, plats mall, kalla premiumkort; trycket bär kalla', () => {
    const vy = kallkod('components/cv/rum3/mallar/MallarVy.tsx')
    expect(vy).toContain("useBetalvaggSynlig(kortRef, { plats: 'mall', dagar_kvar: null, kalla: 'premiumkort' })")
    expect(vy).toContain('<div ref={kortRef} className="cv3m-prem" data-premiumkort>')
    expect(kallkod('app/dashboard/cv-mallar/CvMallarClient.tsx')).toContain("kalla: 'premiumkort'")
  })

  it('CV-analysens köpruta: plats analys, kalla kopruta, båda knapparna mäts', () => {
    const vy = kallkod('app/dashboard/cv-analys/AnalysVy.tsx')
    expect(vy).toContain("useBetalvaggSynlig(premRutaRef, { plats: 'analys', dagar_kvar: null, kalla: 'kopruta' }, visaPremRuta && data.lage === 'resultat')")
    expect(vy).toContain('<div ref={premRutaRef} className="cv4-prem" data-kopruta>')
    expect(vy).toContain("cta: 'secondary'")
  })

  it('matrisens målgång efter gratispasset: säljkortet ersätter texten, samma plats efter_pass', () => {
    const vy = kallkod('components/session/matris/MatrisTrana.tsx')
    expect(vy).toContain("plats: 'efter_pass',")
    expect(vy).toContain("lage: 'trana_klar',")
    expect(vy).not.toContain('prisRef')
  })
})
