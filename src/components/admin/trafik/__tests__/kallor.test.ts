import { describe, expect, it } from 'vitest'
import { byggFlode, forstaSidan, kallRubrik, klassaKalla, klickSnitt, sammanstallKallor, sidNamn, skalTak, type NyttKonto } from '../kallor'

describe('klassaKalla', () => {
  it.each([
    [{ referrer: 'www.google.com', kalla: 'smakprov:matrigma-test' }, 'google'],
    [{ referrer: 'www.google.se' }, 'google'],
    [{ referrer: 'com.google.android.googlequicksearchbox' }, 'google'],
    [{ referrer: 'gemini.google.com' }, 'ai'],
    [{ utm_source: 'chatgpt.com' }, 'ai'],
    [{ referrer: 'www.bing.com' }, 'bing'],
    [{ referrer: 'copilot.microsoft.com' }, 'ai'],
    [{ referrer: 'duckduckgo.com' }, 'andra'],
    [{ referrer: 'com.google.android.gm' }, 'andra'],
    [{ referrer: 'https://www.reddit.com/r/sverige' }, 'andra'],
    [{ kalla: 'direkt', first_seen: 'x' }, 'direkt'],
    [{ kalla: 'artikel:matrigma-test', landing_path: '/' }, 'direkt'],
    [{ referrer: 'www.jobbcoach.ai' }, 'direkt'],
    [{ kalla: 'app_android' }, 'app'],
    [null, 'okand'],
    [{}, 'okand'],
  ])('%j blir %s', (acq, vantat) => expect(klassaKalla(acq)).toBe(vantat))
})

describe('sidorna', () => {
  it('tvättar sökvägen och namnger den', () => {
    expect(forstaSidan({ landing_path: '/artiklar/i-prov/?a=1' })).toBe('/artiklar/i-prov')
    expect(forstaSidan({ landing_path: '/?x=1' })).toBe('/')
    expect(forstaSidan({})).toBeNull()
    expect(sidNamn('/')).toBe('Startsidan')
    expect(sidNamn('/cv-exempel/psykolog')).toBe('CV-exempel, psykolog')
    expect(sidNamn('/artiklar/skapa-cv-med-ai')).toBe('Skapa CV med AI')
  })
})

const n = (kalla: NyttKonto['kalla'], sida: string | null, kund = false): NyttKonto => ({ kalla, sida, kund, betalar: kund })

describe('sammanställningen', () => {
  const d = sammanstallKallor([n('google', '/a/x', true), n('google', '/a/x'), n('google', '/'), n('google', '/'), n('google', '/'), n('direkt', null), n('okand', null, true)])

  it('räknar konton och användare per källa och sida', () => {
    expect(d).toMatchObject({ konton: 7, kunder: 2, utanSida: 2 })
    expect(d.kallor[0]).toMatchObject({ nyckel: 'google', konton: 5, kunder: 1 })
    expect(d.sidor.map((s) => s.nyckel)).toEqual(['/a/x', '/'])
  })

  it('skriver rubriken efter vad som hände', () => {
    expect(kallRubrik(d, 60)).toBe('1 av 2 betalande användare kom från Google')
    expect(kallRubrik(sammanstallKallor([]), 7)).toBe('Inga nya konton på 7 dagar')
    expect(kallRubrik(sammanstallKallor([n('google', null)]), 7)).toBe('Ingen av de nya har köpt än')
    expect(kallRubrik(sammanstallKallor([n('google', null, true)]), 7)).toBe('Den nya betalande användaren kom från Google')
    expect(kallRubrik(sammanstallKallor([n('google', null, true), n('bing', null, true)]), 7)).toBe('2 nya betalande användare på 7 dagar')
  })

  it('ritar alla konton en gång och håller etiketterna isär', () => {
    const f = byggFlode(d.kallor)
    for (let i = 1; i < f.vanster.length; i++) expect(f.vanster[i].y - f.vanster[i - 1].y).toBeGreaterThanOrEqual(24)
    const sista = f.gratis[f.gratis.length - 1]
    expect(sista.h1).toBeCloseTo(f.gratisBlock.y + f.gratisBlock.h)
    expect(f.kunder[f.kunder.length - 1].h1).toBeCloseTo(f.kundBlock.y + f.kundBlock.h)
    expect(f.hojd).toBeGreaterThan(sista.h1)
    expect(byggFlode([]).vanster).toEqual([])
  })
})

describe('klick från Google', () => {
  it('hoppar över dagar Google inte levererat i stället för att räkna noll', () => {
    const s = klickSnitt([{ dag: 'a', klick: 10 }, { dag: 'b', klick: null }, { dag: 'c', klick: 20 }, { dag: 'd', klick: null }])
    expect(s).toEqual([{ dag: 'a', klick: 10, snitt: 10 }, { dag: 'c', klick: 20, snitt: 15 }])
    expect(skalTak(70)).toBe(80)
  })
})
