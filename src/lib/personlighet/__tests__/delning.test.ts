/**
 * Delningens rena delar (docs/plan-personlighet-resultat-2026-12.md P6):
 * token, orden att välja bland, serverns kontroll och det mottagaren ser.
 */
import { describe, expect, it } from 'vitest'
import { resultatUrZ, SARA_Z } from '@/components/personlighet/resultat/__tests__/personer'
import { arToken, delatInnehall, delningsFarg, kontrolleraVal, nyToken, ordVal } from '../delning'

const sara = () => resultatUrZ(SARA_Z)

describe('token', () => {
  it('är 22 tecken base64url och bär inget konto-id', () => {
    const t = nyToken()
    expect(t).toMatch(/^[A-Za-z0-9_-]{22}$/)
    expect(arToken(t)).toBe(true)
    expect(t).not.toMatch(/[0-9a-f]{8}-[0-9a-f]{4}/)
  })
  it('är ny varje gång', () => {
    const alla = new Set(Array.from({ length: 200 }, nyToken))
    expect(alla.size).toBe(200)
  })
  it('avvisar annat', () => {
    expect(arToken('kort')).toBe(false)
    expect(arToken('11111111-2222-4333-8444-555555555555')).toBe(false)
    expect(arToken(null)).toBe(false)
  })
})

describe('ordVal', () => {
  it('ger personens polord åt rätt håll, de som sticker ut förvalda', () => {
    const v = ordVal(sara())
    // Sara: Vänlighet mer, Utåtriktning mindre, Samvetsgrannhet mer sticker ut.
    expect(v.slice(0, 3).map((o) => o.ord)).toEqual(['Omtänksam', 'Eftertänksam', 'Strukturerad'])
    expect(v.filter((o) => o.forvald).map((o) => o.nyckel)).toEqual(['agreeableness:mer', 'extraversion:mindre', 'conscientiousness:mer'])
    // Öppenhet och Stabilitet ligger som de flesta: inget ord.
    expect(v.some((o) => o.faktor === 'openness' || o.faktor === 'stability')).toBe(false)
  })
  it('förväljer aldrig Stabilitet men låter den väljas', () => {
    const r = resultatUrZ({ agreeableness: 0.1, extraversion: 0.9, conscientiousness: 0.1, openness: 0.6, stability: 1.6 })
    const v = ordVal(r)
    const stab = v.find((o) => o.faktor === 'stability')
    expect(stab?.ord).toBe('Lugn under press')
    expect(stab?.forvald).toBe(false)
    expect(v.filter((o) => o.forvald).length).toBe(2)
  })
})

describe('kontrolleraVal', () => {
  const r = sara()
  it('tar emot två eller tre egna polord', () => {
    const ok = kontrolleraVal(r, 'words', ['agreeableness:mer', 'extraversion:mindre'])
    expect(ok.ok).toBe(true)
  })
  it('avvisar ord som inte är personens', () => {
    expect(kontrolleraVal(r, 'words', ['openness:mer', 'agreeableness:mer']).ok).toBe(false)
  })
  it('avvisar ord åt fel håll', () => {
    expect(kontrolleraVal(r, 'words', ['agreeableness:mindre', 'extraversion:mindre']).ok).toBe(false)
  })
  it('avvisar fyra ord, ett ord och dubbletter', () => {
    const r4 = resultatUrZ({ agreeableness: 1.6, extraversion: -0.9, conscientiousness: 0.7, openness: 0.8, stability: 0.9 })
    expect(kontrolleraVal(r4, 'words', ['agreeableness:mer', 'extraversion:mindre', 'conscientiousness:mer', 'openness:mer']).ok).toBe(false)
    expect(kontrolleraVal(r, 'words', ['agreeableness:mer']).ok).toBe(false)
    expect(kontrolleraVal(r, 'words', ['agreeableness:mer', 'agreeableness:mer']).ok).toBe(false)
  })
  it('tar färgen ur resultatet, aldrig ur begäran', () => {
    const v = kontrolleraVal(r, 'color', ['rod'])
    expect(v.ok && v.valt.kind === 'color' ? v.valt.color : null).toBe(delningsFarg(r))
  })
  it('avvisar okänd typ', () => {
    expect(kontrolleraVal(r, 'namn', []).ok).toBe(false)
  })
})

describe('delatInnehall', () => {
  it('visar bara orden med vad de betyder, inga tal eller nivåer', () => {
    const d = delatInnehall({ kind: 'words', words: ['agreeableness:mer', 'extraversion:mindre'], color: null })
    expect(d?.kind).toBe('words')
    const text = JSON.stringify(d)
    expect(text).not.toMatch(/\d/)
    expect(text).not.toMatch(/mer än de flesta|mindre än de flesta|tydligt|något/i)
  })
  it('färgen med namn, typnamn och djur', () => {
    const d = delatInnehall({ kind: 'color', words: null, color: 'gron' })
    expect(d).toMatchObject({ kind: 'color', namn: 'Grön', typnamn: 'Lyssnaren', djur: 'golden retrievern' })
    expect(delatInnehall({ kind: 'color', words: null, color: 'mitt' })).toMatchObject({ farg: 'mittemellan' })
  })
  it('borttagen rad (nollade ord och färg) ger inget', () => {
    expect(delatInnehall({ kind: 'words', words: null, color: null })).toBeNull()
    expect(delatInnehall({ kind: 'color', words: null, color: null })).toBeNull()
  })
})

describe('delningen stannar i delningen', () => {
  it('bara delningens egna filer och kontoraderingen läser tabellen (ingen AI, rekryterarvy, Bli upptäckt eller matchning)', async () => {
    const { readdirSync, readFileSync, statSync } = await import('node:fs')
    const { join, relative } = await import('node:path')
    const rot = join(process.cwd(), 'src')
    const traffar: string[] = []
    const ga = (mapp: string) => {
      for (const n of readdirSync(mapp)) {
        const p = join(mapp, n)
        if (statSync(p).isDirectory()) {
          if (n !== '__tests__' && n !== 'node_modules') ga(p)
        } else if (/\.(ts|tsx)$/.test(n) && readFileSync(p, 'utf8').includes("'personality_shares'")) {
          traffar.push(relative(rot, p).split('\\').join('/'))
        }
      }
    }
    ga(rot)
    expect(traffar.sort()).toEqual([
      // Admins kundkort räknar bara raderna per konto, innehållet läses aldrig.
      'lib/admin/kunder/uppgifter.server.ts',
      'lib/konto/avslut.server.ts',
      'lib/konto/raderaKonto.server.ts',
      'lib/personlighet/delning-rad.ts',
      'lib/personlighet/delning.server.ts',
    ])
  })
})
