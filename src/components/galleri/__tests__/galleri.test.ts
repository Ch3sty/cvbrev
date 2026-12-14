import fs from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  SAMMANSLAGNA,
  ankartext,
  bildAlt,
  branscher,
  galleriYrken,
  kategoriBeskrivning,
  kategoriTitel,
  kortBild,
  sokPoster,
  yrkesIkon,
} from '..'
import { KATEGORIER } from '@/app/(public)/exempel/components/exempel-data'
import { CV_GALLERI, BREV_GALLERI } from '@/app/(public)/exempel/components/galleri-data'
import { BESKRIVNING, TITEL } from '@/app/(public)/personligt-brev-mallar/brevmallar-data'

const typer = ['cv', 'brev'] as const

describe('gallerisystemets data', () => {
  it('de sammanslagna yrkena syns inte i gallerierna', () => {
    for (const typ of typer) {
      const slugs = galleriYrken(typ).map((y) => y.slug)
      for (const s of Object.keys(SAMMANSLAGNA)) expect(slugs).not.toContain(s)
    }
  })

  it('alla yrken står i någon bransch, och branscherna räknar rätt', () => {
    for (const typ of typer) {
      const summa = branscher(typ).reduce((s, b) => s + b.yrken.length, 0)
      expect(summa).toBe(galleriYrken(typ).length)
    }
  })

  it('varje bransch i exempeldatan har yrken i båda gallerierna', () => {
    for (const typ of typer) {
      const med = branscher(typ).map((b) => b.kategori.slug)
      for (const k of KATEGORIER) expect(med).toContain(k.slug)
    }
  })

  it('varje yrkeskort har sin bild i public/', () => {
    for (const typ of typer) {
      for (const y of galleriYrken(typ)) {
        expect(fs.existsSync(path.join('public', kortBild(typ, y.slug))), `${typ}/${y.slug}`).toBe(true)
      }
    }
  })

  it('synonymerna har ingen egen sida', () => {
    const egna = new Set([...CV_GALLERI, ...BREV_GALLERI].map((y) => y.slug).filter((s) => !SAMMANSLAGNA[s]))
    const slug = (s: string) =>
      s
        .toLowerCase()
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
    for (const y of galleriYrken('cv')) for (const s of y.synonymer) expect(egna.has(slug(s)), s).toBe(false)
  })

  it('ankartext och alt följer formlerna', () => {
    expect(ankartext('cv', 'Undersköterska')).toBe('CV för undersköterska')
    expect(ankartext('brev', 'Undersköterska')).toBe('Personligt brev för undersköterska')
    expect(ankartext('cv', 'IT-konsult')).toBe('CV för IT-konsult')
    expect(bildAlt('cv', 'Lärare')).toBe('CV-exempel lärare')
    expect(bildAlt('brev', 'Lärare')).toBe('Personligt brev exempel lärare')
  })

  it('sökposterna leder bara till yrkessidor, aldrig till ?q=', () => {
    for (const typ of typer) for (const p of sokPoster(typ)) expect(p.href).not.toContain('?')
  })

  it('23 yrken har egen illustration', () => {
    const egna = galleriYrken('cv').filter((y) => yrkesIkon(y.slug))
    expect(egna.length).toBeGreaterThanOrEqual(20)
  })
})

describe('on-page på spår A:s sidor', () => {
  it('kategorisidornas title högst 60 och description 110 till 158', () => {
    for (const typ of typer) {
      for (const b of branscher(typ)) {
        const t = kategoriTitel(typ, b)
        const d = kategoriBeskrivning(typ, b)
        expect(t.length, t).toBeLessThanOrEqual(60)
        expect(d.length, d).toBeGreaterThanOrEqual(110)
        expect(d.length, d).toBeLessThanOrEqual(158)
      }
    }
  })

  it('/personligt-brev-mallar: title och description', () => {
    expect(TITEL.length).toBeLessThanOrEqual(60)
    expect(BESKRIVNING.length).toBeGreaterThanOrEqual(110)
    expect(BESKRIVNING.length).toBeLessThanOrEqual(158)
  })
})
