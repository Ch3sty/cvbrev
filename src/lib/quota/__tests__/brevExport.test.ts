import { describe, expect, it } from 'vitest'
import { brevFilTillats, exportBlockeradReason, gratisBrevfilUr } from '../brevExport'

describe('brevets gratisfil (beslut 2026-12-14)', () => {
  it('Premium laddar ner i alla mallar, även utan mall', () => {
    expect(brevFilTillats({ kanLaddaNer: true, gratisfil: 'anvand', mallId: 'koppar' }).ok).toBe(true)
    expect(brevFilTillats({ kanLaddaNer: true, gratisfil: 'okand', mallId: null }).ok).toBe(true)
  })

  it('gratis: en fil i Linne eller Björk när den finns kvar', () => {
    expect(brevFilTillats({ kanLaddaNer: false, gratisfil: 'kvar', mallId: 'linne' }).ok).toBe(true)
    expect(brevFilTillats({ kanLaddaNer: false, gratisfil: 'kvar', mallId: 'bjork' }).ok).toBe(true)
  })

  it('gratis: använd fil, premiummall och äldre brev spärras med rätt orsak', () => {
    expect(brevFilTillats({ kanLaddaNer: false, gratisfil: 'anvand', mallId: 'linne' })).toEqual({ ok: false, orsak: 'anvand' })
    expect(brevFilTillats({ kanLaddaNer: false, gratisfil: 'kvar', mallId: 'koppar' })).toEqual({ ok: false, orsak: 'mall' })
    expect(brevFilTillats({ kanLaddaNer: false, gratisfil: 'kvar', mallId: null })).toEqual({ ok: false, orsak: 'ovrigt' })
  })

  it('okänt läge (kolumnen saknas före migreringen) spärrar utan att säga att filen är använd', () => {
    expect(brevFilTillats({ kanLaddaNer: false, gratisfil: 'okand', mallId: 'linne' })).toEqual({ ok: false, orsak: 'ovrigt' })
    expect(gratisBrevfilUr(undefined)).toBe('okand')
    expect(gratisBrevfilUr(null)).toBe('okand')
    expect(gratisBrevfilUr(0)).toBe('kvar')
    expect(gratisBrevfilUr(1)).toBe('anvand')
  })

  it('mätningens reason', () => {
    expect(exportBlockeradReason('anvand')).toBe('brev_kvot')
    expect(exportBlockeradReason('mall')).toBe('brev_mall')
    expect(exportBlockeradReason('ovrigt')).toBe('brev')
  })
})
