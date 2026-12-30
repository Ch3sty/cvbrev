import { describe, expect, it } from 'vitest'
import { nastaUppgift, UPPGIFTER, type Figurruta, type Talserie } from '../bank'

const TAL: Record<string, (t: number[]) => number> = {
  dubbla: (t) => t.at(-1)! * 2,
  'okande-steg': (t) => t.at(-1)! + t.length,
  'minus-sju': (t) => t.at(-1)! - 7,
  kvadrater: (t) => (t.length + 1) ** 2,
  halften: (t) => t.at(-1)! / 2,
  'tva-forra': (t) => t.at(-1)! + t.at(-2)!,
  varannan: (t) => t[4] + (t[4] - t[2]),
  'dubbla-plus-ett': (t) => t.at(-1)! * 2 + 1,
  'plus-och-ganger': (t) => (t.length % 2 ? t.at(-1)! * 2 : t.at(-1)! + 1),
  'kvadrat-plus': (t) => (t.length + 1) ** 2 + 1,
}
const FORM: Record<string, [string, boolean]> = { '●': ['c', true], '○': ['c', false], '■': ['s', true], '□': ['s', false], '▲': ['t', true], '△': ['t', false] }
const las = (r: string) => ({ form: FORM[r[0]][0], fylld: FORM[r[0]][1], n: r.length })
const rader = (u: Figurruta) => {
  const r = [...u.rutor, u.svar[u.ratt]].map(las)
  return [r.slice(0, 3), r.slice(3, 6), r.slice(6, 9)]
}
type Rad = ReturnType<typeof las>[]
const samma = (r: Rad, k: 'form' | 'fylld' | 'n') => new Set(r.map((x) => x[k])).size === 1
const alla3 = (r: Rad, k: 'form' | 'n') => new Set(r.map((x) => x[k])).size === 3
const FIG: Record<string, (r: Rad, i: number) => boolean> = {
  'tre-former': (r) => samma(r, 'form') && r.every((x, k) => x.n === k + 1),
  'var-sin-plats': (r) => alla3(r, 'form') && samma(r, 'n'),
  'ihop-i-raden': (r) => samma(r, 'form') && r[0].n + r[1].n === r[2].n,
  'fylld-tom': (r) => samma(r, 'form') && samma(r, 'n') && r[0].fylld && !r[1].fylld && r[2].fylld,
  'farre-nedat': (r, i) => r.every((x, k) => x.n === 3 - i && x.form === 'cst'[k]),
  skillnaden: (r) => samma(r, 'form') && r[0].n - r[1].n === r[2].n,
  'bada-byter': (r) => alla3(r, 'form') && alla3(r, 'n'),
  'byter-fyllning': (r) => samma(r, 'form') && samma(r, 'n') && r[0].fylld === r[2].fylld && r[0].fylld !== r[1].fylld,
  'fyllning-och-antal': (r, i) => samma(r, 'form') && r.every((x, k) => x.n === k + 1 && x.fylld === ((i + k) % 2 === 0)),
  'formen-ur-kolumnen': (r) => alla3(r, 'n') && r.every((x, k) => x.form === 'cst'[k]),
}

describe('veckans uppgift', () => {
  it('har unika id, fyra olika svar och ett giltigt facit', () => {
    expect(new Set(UPPGIFTER.map((u) => u.id)).size).toBe(UPPGIFTER.length)
    for (const u of UPPGIFTER) {
      expect(u.id).toMatch(/^[a-z-]+$/)
      expect(new Set(u.svar).size, u.id).toBe(4)
      expect(u.svar[u.ratt], u.id).toBeDefined()
      expect(`${u.regel}${u.forklaring}`).not.toMatch(/[–—]/)
    }
  })
  it('facit följer regeln i varje talserie', () => {
    for (const u of UPPGIFTER.filter((x): x is Talserie => x.sort === 'talserie')) expect(Number(u.svar[u.ratt]), u.id).toBe(TAL[u.id](u.tal))
  })
  it('regeln håller i alla rader i varje figuruppgift, och bara med facit', () => {
    for (const u of UPPGIFTER.filter((x): x is Figurruta => x.sort === 'figur')) {
      expect(u.rutor, u.id).toHaveLength(8)
      u.svar.forEach((_, i) => expect(rader({ ...u, ratt: i }).every(FIG[u.id]), `${u.id} svar ${i}`).toBe(i === u.ratt))
    }
  })
  it('ger aldrig samma uppgift två gånger och tar slut', () => {
    const fatt = new Set<string>()
    for (let u = nastaUppgift(fatt, 1); u; u = nastaUppgift(fatt, 1)) {
      expect(fatt.has(u.id)).toBe(false)
      fatt.add(u.id)
    }
    expect(fatt.size).toBe(UPPGIFTER.length)
    expect(nastaUppgift(new Set(), 2)?.niva).toBe(2)
  })
})
