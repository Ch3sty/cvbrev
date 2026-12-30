import { describe, expect, it } from 'vitest'
import { ADMIN_MOBIL, ADMIN_SIDOR, aktivSida, arAktiv, harEgenVagg, rumForAdmin } from '../meny'

describe('adminens meny', () => {
  it('Översikt är bara aktiv på sin egen adress', () => {
    expect(arAktiv('/admin', '/admin')).toBe(true)
    expect(arAktiv('/admin/', '/admin')).toBe(true)
    expect(arAktiv('/admin/trafik', '/admin')).toBe(false)
  })

  it('användarens sida hör till Användare', () => {
    expect(aktivSida('/admin/anvandare/abc')?.etikett).toBe('Användare')
    expect(rumForAdmin('/admin/anvandare/abc?flik=1')).toBe('cv')
  })

  it('en adress som bara börjar likadant är inte aktiv', () => {
    expect(arAktiv('/admin/trafikstat', '/admin/trafik')).toBe(false)
  })

  it('de gamla sidorna får skalets marginaler och grå vägg', () => {
    expect(harEgenVagg('/admin/mejl')).toBe(false)
    expect(harEgenVagg('/admin/tratt')).toBe(false)
    expect(rumForAdmin('/admin/tratt')).toBe('neutral')
    expect(harEgenVagg('/admin/fragor/matris/x')).toBe(true)
  })

  it('Köp och avhopp ligger efter Prenumerationer och under Mer på mobil', () => {
    const i = ADMIN_SIDOR.findIndex((s) => s.href === '/admin/resan')
    expect(ADMIN_SIDOR[i - 1].href).toBe('/admin/intakter')
    expect(ADMIN_MOBIL.some((s) => s.href === '/admin/resan')).toBe(false)
    expect([rumForAdmin('/admin/resan'), harEgenVagg('/admin/resan')]).toEqual(['jobb', true])
  })

  it('varje huvudsida har egen adress', () => {
    expect(new Set(ADMIN_SIDOR.map((s) => s.href)).size).toBe(ADMIN_SIDOR.length)
  })
})
