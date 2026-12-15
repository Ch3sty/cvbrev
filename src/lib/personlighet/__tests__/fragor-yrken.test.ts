import { describe, expect, it } from 'vitest'
import { FRAGOR, YRKESOMRADEN, GRATIS_MAPPNING, ANTAL_YRKESOMRADEN } from '../innehall'
import { mallFraga, trunkera, valjFragor } from '../fragor'
import { allaYrken, bedomOmrade, gratisYrken, suddadeYrkesnamn, uppfyllerKrav } from '../yrken'
import { niva5 } from '../niva'
import type { Faktor, Niva5 } from '../typer'

function drag(z: Record<Faktor, number>): Record<Faktor, { z: number; niva: Niva5 }> {
  return Object.fromEntries(Object.entries(z).map(([f, v]) => [f, { z: v, niva: niva5(v) }])) as never
}

// Sara efter 50 (skissen C1).
const SARA = drag({ agreeableness: 1.3, extraversion: -0.9, conscientiousness: 0.7, openness: 0.15, stability: -0.2 })
const SARA_UT: Faktor[] = ['agreeableness', 'extraversion', 'conscientiousness']

describe('frågorna (spec 3.9)', () => {
  it('gratis efter 50: fråga 1 för de tre som sticker ut, två suddade', () => {
    const u = valjFragor({ drag: SARA, stickerUt: SARA_UT }, 'gratis')
    expect(u.oppna.map((f) => [f.faktor, f.nr])).toEqual([
      ['agreeableness', 1],
      ['extraversion', 1],
      ['conscientiousness', 1],
    ])
    expect(u.oppna[0]).toMatchObject({ last: false, fraga: FRAGOR.drag.agreeableness.mer[0] })
    expect(u.oppna[1]).toMatchObject({ sida: 'mindre' })
    expect(u.lasta.map((f) => [f.faktor, f.nr])).toEqual([
      ['agreeableness', 2],
      ['extraversion', 2],
    ])
  })

  it('det låsta lämnar aldrig servern: bara fyra ord och antalet', () => {
    const u = valjFragor({ drag: SARA, stickerUt: SARA_UT }, 'gratis')
    const json = JSON.stringify(u.lasta)
    for (const l of u.lasta) {
      expect(l.last).toBe(true)
      if (!l.last) continue
      expect(l.borjan.split(' ')).toHaveLength(4)
      const hel = FRAGOR.drag[l.faktor][l.sida as 'mer'][l.nr - 1]
      expect(json).not.toContain(hel.text)
      expect(json).not.toContain(hel.lyssnarEfter)
      expect(json).not.toContain(hel.exempelRedo)
      expect(l.antalOrd).toBe(hel.text.split(/\s+/).length)
    }
    const prov = valjFragor({ drag: SARA, stickerUt: SARA_UT }, 'prov')
    expect(prov.oppna).toEqual([])
    expect(prov.lasta).toHaveLength(1)
    expect(JSON.stringify(prov)).not.toContain(FRAGOR.drag.agreeableness.mer[0].text)
  })

  it('färre än tre som sticker ut fylls upp med störst |z|', () => {
    const d = drag({ agreeableness: 0.3, extraversion: 0.1, conscientiousness: -0.2, openness: 0, stability: 0.05 })
    const u = valjFragor({ drag: d, stickerUt: ['agreeableness'] }, 'gratis')
    expect(u.oppna.map((f) => f.faktor)).toEqual(['agreeableness', 'conscientiousness', 'extraversion'])
    expect(u.oppna[1]).toMatchObject({ sida: 'somDeFlesta' })
  })

  it('Premium efter 120: tio om dragen och en per det som skiljer dig', () => {
    const u = valjFragor(
      {
        drag: SARA,
        stickerUt: SARA_UT,
        skiljer: [
          { del: 'c2_orderliness', faktor: 'conscientiousness', riktning: 'mindre' },
          { del: 'e5_excitement_seeking', faktor: 'extraversion', riktning: 'mer' },
          { del: 'a2_morality', faktor: 'agreeableness', riktning: 'mindre' },
        ],
      },
      'premium'
    )
    expect(u.lasta).toEqual([])
    expect(u.oppna).toHaveLength(12)
    expect(u.oppna.slice(0, 2).map((f) => f.nr)).toEqual([1, 2])
    expect(u.oppna[10]).toMatchObject({ del: 'c2_orderliness', fraga: FRAGOR.delar.c2_orderliness?.mindre })
    // e5 saknar egen fråga: mallen ur delens situation.
    expect(u.oppna[11]).toMatchObject({ del: 'e5_excitement_seeking', last: false })
    if (!u.oppna[11].last) expect(u.oppna[11].fraga.text).toMatch(/^Berätta om en gång när /)
  })

  it('mallen ger aldrig en fråga för Grundstämning', () => {
    expect(mallFraga('n3_depression', 'nagotMer')).toBeNull()
  })

  it('trunkeringen', () => {
    expect(trunkera('Berätta om en gång när du sa emot.')).toEqual({ borjan: 'Berätta om en gång', antalOrd: 8 })
  })
})

describe('yrkesområdena (spec 3.10, innehall-yrkesomraden 3 och 4)', () => {
  it('krav: hog från något mer, mittPlus från som de flesta', () => {
    expect(uppfyllerKrav('nagotMer', 'hog')).toBe(true)
    expect(uppfyllerKrav('somDeFlesta', 'hog')).toBe(false)
    expect(uppfyllerKrav('somDeFlesta', 'mittPlus')).toBe(true)
    expect(uppfyllerKrav('nagotMindre', 'mittPlus')).toBe(false)
  })

  it('21 områden med källa, sex i gratiskontot', () => {
    expect(ANTAL_YRKESOMRADEN).toBe(YRKESOMRADEN.length)
    expect(ANTAL_YRKESOMRADEN).toBeLessThanOrEqual(21)
    for (const o of YRKESOMRADEN) expect(o.kalla.length).toBeGreaterThan(0)
    expect(GRATIS_MAPPNING).toHaveLength(6)
    expect(gratisYrken({ drag: SARA })).toHaveLength(6)
  })

  it('styrkor först, aldrig procent eller "passar"', () => {
    const alla = allaYrken({ drag: SARA })
    const forstaSvar = alla.findIndex((u) => u.typ === 'svarRedo')
    expect(alla.slice(0, forstaSvar === -1 ? alla.length : forstaSvar).every((u) => u.typ === 'styrka')).toBe(true)
    for (const u of alla) {
      expect(JSON.stringify({ typ: u.typ, fras: u.svarRedoFras })).not.toMatch(/passar|%/)
      if (u.typ === 'svarRedo') expect(u.svarRedoFras).toBeTruthy()
    }
  })

  it('utfallet nämner första ouppfyllda kravet', () => {
    const sjukvard = YRKESOMRADEN.find((o) => o.krav.some((k) => k.faktor === 'agreeableness' && k.niva === 'hog'))!
    const rak = drag({ agreeableness: -1, extraversion: 0, conscientiousness: 1, openness: 0, stability: 1 })
    const u = bedomOmrade(sjukvard, { drag: rak })
    expect(u.typ).toBe('svarRedo')
    expect(u.ouppfyllda[0]).toEqual({ faktor: 'agreeableness' })
  })

  it('C4b: tre namn som inte är bland de sex, utan utfall', () => {
    const namn = suddadeYrkesnamn({ drag: SARA })
    expect(namn).toHaveLength(3)
    const sex = new Set(gratisYrken({ drag: SARA }).map((u) => u.omrade.namn))
    for (const n of namn) expect(sex.has(n)).toBe(false)
  })
})
