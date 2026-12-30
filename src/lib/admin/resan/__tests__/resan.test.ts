import { describe, expect, it } from 'vitest'
import {
  andraVeckanText, arKvar, arOvningsprov, arResultat, byggFore, byggJamforelse, byggKoptid, byggRemsa, byggResan, byggVag,
  forbehall, foreRubrik, jamforRubrik, jamforText, kopUppgift, koptidRubrik, median, passNamn, platsText, remsaBredd, remsaRubrik, remsaText, seDemText,
  tidsText, utanDagText, uppsagningFor, valjRad,
  type Aktivitet, type Kund, type Pass, type Underlag, type Uppsagning,
} from '../resan'
import { allaSidor, idelar, SIDA } from '../sidor'

const NU = Date.parse('2026-12-29T12:00:00Z')
const kund = (o: Partial<Kund> = {}): Kund => ({
  id: 'a', skapad: '2026-12-01T09:00:00Z', kopt: '2026-12-01T10:00:00Z', status: 'canceled', uppsagd: false, kalla: null, ...o,
})
const akt = (created_at: string, path: string | null = '/dashboard', o: Partial<Aktivitet> = {}): Aktivitet => ({
  user_id: 'a', activity_type: 'page_viewed', created_at, path, score: null, total: null, anonym: null, ...o,
})
const pass = (o: Partial<Pass> = {}): Pass => ({
  id: 'p1', user_id: 'a', typ: 'matrislogik', started_at: '2026-12-01T09:10:00Z', completed_at: '2026-12-01T09:20:00Z', score: null, antal: null, ...o,
})
const sagt = (created_at: string, o: Partial<Uppsagning> = {}): Uppsagning => ({
  user_id: 'a', reason: 'for_dyrt', completed_cancel: true, created_at, ...o,
})
const underlag = (o: Partial<Underlag> = {}): Underlag => ({ kunder: [kund()], aktiviteter: [], pass: [], uppsagningar: [], ...o })

describe('kvar eller slutat', () => {
  it('kvar kräver en aktiv period utan uppsägning', () => {
    expect(arKvar({ status: 'active', uppsagd: false })).toBe(true)
    expect(arKvar({ status: 'trialing', uppsagd: false })).toBe(true)
    expect(arKvar({ status: 'active', uppsagd: true })).toBe(false)
    expect(arKvar({ status: null, uppsagd: false })).toBe(false)
  })

  it('uppsägningen måste vara slutförd och höra till köpet', () => {
    const rader = [sagt('2026-11-20T10:00:00Z'), sagt('2026-12-05T10:00:00Z', { completed_cancel: false }), sagt('2026-12-09T10:00:00Z'), sagt('2026-12-08T10:00:00Z')]
    expect(uppsagningFor(kund(), rader)?.created_at).toBe('2026-12-08T10:00:00Z')
    expect(uppsagningFor(kund(), rader.slice(0, 2))).toBeNull()
  })
})

describe('remsan', () => {
  const rad = (dagar: string[], upp: string) =>
    byggRemsa(underlag({ aktiviteter: dagar.map((d) => akt(`${d}T12:00:00Z`)), uppsagningar: [sagt(`${upp}T12:00:00Z`)] }), NU)

  it('exakt fem dagar är tyst, fyra är det inte', () => {
    expect(rad(['2026-12-01', '2026-12-03'], '2026-12-08').rader[0].tystFran).toBe(2)
    expect(rad(['2026-12-01', '2026-12-04'], '2026-12-08').rader[0].tystFran).toBeNull()
  })

  it('besöket på uppsägningsdagen räknas inte som sista besök', () => {
    const r = rad(['2026-12-01', '2026-12-10', '2026-12-12'], '2026-12-10')
    expect(r.rader[0]).toMatchObject({ tystFran: 0, uppsagd: 9, inne: [0, 9, 11] })
    expect(r.tysta).toBe(1)
  })

  it('uppsägning på köpdagen är aldrig tyst', () => {
    expect(rad(['2026-12-01'], '2026-12-01').rader[0]).toMatchObject({ uppsagd: 0, tystFran: null })
  })

  it('räknar svenska dagar, inte UTC', () => {
    const r = byggRemsa(underlag({ aktiviteter: [akt('2026-12-01T23:30:00Z')], uppsagningar: [sagt('2026-12-03T12:00:00Z')] }), NU)
    expect(r.rader[0].inne).toEqual([0, 1])
  })

  it('den som saknar uppsägningsdag räknas men ritas inte, och den som är kvar räknas inte', () => {
    const r = byggRemsa(underlag({ kunder: [kund(), kund({ id: 'b', status: 'active' }), kund({ id: 'c', kopt: '2026-06-01T10:00:00Z' })] }), NU)
    expect([r.rader.length, r.utanDag]).toEqual([0, 1])
  })

  it('blir längre när någon sagt upp efter en månad', () => {
    expect(remsaBredd([])).toBe(30)
    expect(remsaBredd(rad(['2026-12-01'], '2026-12-28').rader)).toBe(30)
    expect(remsaBredd([{ ...rad(['2026-12-01'], '2026-12-28').rader[0], uppsagd: 40 }])).toBe(42)
  })

  it('rubriken klarar ingen, en och alla', () => {
    expect(remsaRubrik(0, 0)).toBe('Ingen ny betalande användare har sagt upp')
    expect(remsaRubrik(1, 1)).toBe('Den enda som sa upp hade slutat komma innan')
    expect(remsaRubrik(0, 3)).toBe('Ingen av tre hade slutat komma innan de sa upp')
    expect(remsaRubrik(2, 2)).toBe('Båda hade slutat komma innan de sa upp')
    expect(remsaRubrik(3, 3)).toBe('Alla tre hade slutat komma innan de sa upp')
    expect(remsaRubrik(5, 8)).toBe('Fem av åtta hade slutat komma innan de sa upp')
  })

  it('texten nämner frånvaron bara när någon varit borta', () => {
    const r = rad(['2026-12-01'], '2026-12-10')
    expect(remsaText(r)).toMatch(/^Användaren hade varit borta i minst fem dagar\. /)
    expect(remsaText({ ...r, tysta: 0 })).toMatch(/^Bilden visar/)
    expect(utanDagText(0)).toBeNull()
    expect(utanDagText(1)).toContain('En till har slutat, men saknar')
    expect(utanDagText(2)).toContain('Två till har slutat, men de saknar')
  })
})

describe('kvar mot slutat', () => {
  const HOS = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j']
  /** Fem kvar (a till e) och fem slutat (f till j). */
  const tio = (o: Partial<Kund> = {}) => HOS.map((id, i) => kund({ id, status: i < 5 ? 'active' : 'canceled', ...o }))
  const testade = (ids: string[], t = '2026-12-02T10:00:00Z') => ids.map((user_id) => pass({ user_id, completed_at: t }))
  const rad = (u: Underlag, nyckel: string, nu = NU) => byggJamforelse(u, nu).rader.find((r) => r.nyckel === nyckel)!

  it('bara köp sedan övningspassen, minst sju dagar gamla, i alla rader', () => {
    const j = byggJamforelse(
      underlag({
        kunder: [
          kund({ kopt: '2026-10-10T21:59:00Z' }),
          kund({ id: 'b', kopt: '2026-10-10T22:00:00Z' }),
          kund({ id: 'c', kopt: '2026-12-22T12:00:00Z' }),
          kund({ id: 'd', kopt: '2026-12-22T12:00:01Z' }),
        ],
      }),
      NU
    )
    expect([j.slutat, j.aldre]).toEqual([2, 1])
    expect(j.rader.filter((r) => r.nyckel !== 'vecka2').every((r) => r.slutat.av === 2 && r.not === null)).toBe(true)
  })

  it('bara slutförda test inom sju dagar räknas', () => {
    const n = (p: Partial<Pass>) => rad(underlag({ pass: [pass(p)] }), 'test').slutat.antal
    expect(n({ completed_at: '2026-12-08T09:59:00Z' })).toBe(1)
    expect(n({ completed_at: '2026-12-08T10:00:00Z' })).toBe(0)
    expect(n({ completed_at: null })).toBe(0)
    expect(n({ completed_at: '2026-12-01T09:59:00Z' })).toBe(0)
  })

  it('tillbaka kräver en annan svensk dag, och uppsägningsdagen räknas inte', () => {
    const n = (t: string, upp: Uppsagning[] = []) => rad(underlag({ aktiviteter: [akt(t)], uppsagningar: upp }), 'dag').slutat.antal
    expect(n('2026-12-01T22:59:00Z')).toBe(0)
    expect(n('2026-12-01T23:01:00Z')).toBe(1)
    expect(n('2026-12-04T10:00:00Z', [sagt('2026-12-04T18:00:00Z')])).toBe(0)
  })

  it('andra veckan är dag 7 till 13, utan uppsägningsdagen', () => {
    const n = (t: string, upp: Uppsagning[] = []) => rad(underlag({ aktiviteter: [akt(t)], uppsagningar: upp }), 'vecka2').slutat.antal
    expect(n('2026-12-07T12:00:00Z')).toBe(0)
    expect(n('2026-12-08T08:00:00Z')).toBe(1)
    expect(n('2026-12-14T12:00:00Z')).toBe(1)
    expect(n('2026-12-15T12:00:00Z')).toBe(0)
    expect(n('2026-12-10T12:00:00Z', [sagt('2026-12-10T12:01:00Z')])).toBe(0)
  })

  it('andra veckan tar bara köp som är fjorton dagar, och säger det när antalet skiljer', () => {
    const u = underlag({ kunder: [kund(), kund({ id: 'b', kopt: '2026-12-15T10:00:00Z' }), kund({ id: 'c', kopt: '2026-12-16T10:00:00Z' })] })
    expect(rad(u, 'vecka2')).toMatchObject({ slutat: { antal: 0, av: 2 }, not: 'Köp som är minst två veckor gamla' })
    expect(rad(underlag(), 'vecka2').not).toBe(null)
  })

  it('rubriken kräver 25 procentenheter och fem användare i båda grupperna', () => {
    const r = (a: number, b: number, c: number, d: number) => ({ kvar: { antal: a, av: b }, slutat: { antal: c, av: d } })
    expect(valjRad([r(3, 4, 0, 12)])).toBeNull()
    expect(valjRad([r(5, 8, 3, 8)])).not.toBeNull()
    expect(valjRad([r(62, 100, 38, 100)])).toBeNull()
    expect(valjRad([r(5, 5, 11, 12), r(0, 5, 2, 12)])).toBeNull()
    expect(valjRad([])).toBeNull()
    const storst = r(5, 5, 1, 5)
    expect(valjRad([r(5, 5, 3, 5), storst, r(0, 5, 2, 5)])).toBe(storst)
  })

  it('pekar ut dem som slutat och inte gjorde det', () => {
    const j = byggJamforelse(underlag({ kunder: tio(), pass: testade(['a', 'b', 'c', 'd', 'f', 'g']), uppsagningar: [sagt('2026-12-09T10:00:00Z', { user_id: 'h' })] }), NU)
    expect(j.pekar!.kunder.map((k) => k.id)).toEqual(['h', 'i', 'j'])
    expect(j.pekar!.kunder[0]).toMatchObject({ uppsagd: '2026-12-09', skal: 'För dyrt' })
    expect(jamforRubrik(j)).toBe('Tre av fem som slutade gjorde inte klart något test första veckan')
    expect(jamforText(j)).toBe('Bland dem som är kvar var det en av fem. Köp sedan 11 oktober, när övningspassen kom.')
  })

  it('pekar ut dem som gjorde det, när det är vanligare bland dem som slutat', () => {
    const j = byggJamforelse(underlag({ kunder: tio(), pass: testade(['f', 'g', 'h', 'i', 'j']) }), NU)
    expect(jamforRubrik(j)).toBe('Alla fem som slutade gjorde klart ett test första veckan')
    expect(jamforText(j)).toContain('var det ingen av fem.')
    expect(j.pekar!.kunder).toHaveLength(5)
  })

  it('när ingen som slutat gjorde det sägs det rakt ut', () => {
    const j = byggJamforelse(underlag({ kunder: tio(), pass: testade(['a', 'b', 'c', 'd']) }), NU)
    expect(jamforRubrik(j)).toBe('Ingen av fem som slutade gjorde klart ett test första veckan')
    expect(jamforText(j)).toContain('var det fyra av fem.')
    expect(j.pekar!.kunder).toHaveLength(5)
  })

  it('utan tydlig skillnad pekar rubriken inte ut några', () => {
    const j = byggJamforelse(underlag({ kunder: tio(), pass: testade(HOS) }), NU)
    expect(j.pekar).toBeNull()
    expect(jamforRubrik(j)).toBe('Första veckan gjorde båda grupperna ungefär lika mycket')
    expect(jamforText(j)).toBe('Köp sedan 11 oktober, när övningspassen kom.')
  })

  it('för små grupper sägs vara för små, inte lika', () => {
    const j = byggJamforelse(underlag({ kunder: tio().slice(1), pass: testade(['b', 'c', 'd', 'e']) }), NU)
    expect(j.pekar).toBeNull()
    expect(jamforRubrik(j)).toBe('För få användare för att jämföra än')
    expect(j.osaker).toBe('Gjorde klart minst ett test')
    expect(jamforRubrik(byggJamforelse(underlag({ kunder: [] }), NU))).toBe('För få användare för att jämföra än')
  })

  it('förbehållen', () => {
    const bas = { kvar: 5, slutat: 12, osaker: null, aldre: 11, pekar: null }
    expect(forbehall(bas)).toEqual(['Fem användare är få. Läs det som en ledtråd, inte som ett bevis.', 'Elva äldre köp är inte med.'])
    expect(forbehall({ ...bas, osaker: 'Kom tillbaka andra veckan' })[1]).toContain('för få användare')
    expect(forbehall({ ...bas, kvar: 20, slutat: 20, aldre: 0 })).toEqual([])
    expect([seDemText(1), seDemText(11)]).toEqual(['Se användaren', 'Se de elva'])
  })
})

describe('tester per vecka', () => {
  it('medianen för udda, jämnt och tomt', () => {
    expect([median([20, 2, 13]), median([7, 11]), median([])]).toEqual([13, 9, null])
  })

  it('räknar bara användare vars hela vecka har gått', () => {
    const kunder = [kund({ kopt: '2026-12-15T12:00:00Z' }), kund({ id: 'b', kopt: '2026-12-15T12:00:01Z' })]
    const v = byggJamforelse(underlag({ kunder }), NU).veckor
    expect(v.map((x) => x.slutat.av)).toEqual([2, 1, 0, 0])
    expect(v[2].slutat.median).toBeNull()
  })

  it('testet hamnar i rätt vecka, gränsen hör till nästa', () => {
    const p = ['2026-12-01T10:00:00Z', '2026-12-08T09:59:59Z', '2026-12-08T10:00:00Z', '2026-12-01T09:00:00Z'].map((completed_at) => pass({ completed_at }))
    expect(byggJamforelse(underlag({ pass: p }), NU).veckor.map((x) => x.slutat.median)).toEqual([2, 1, 0, 0])
  })

  it('texten om andra veckan', () => {
    const t = (kUtan: number, kAv: number, sUtan: number, sAv: number) =>
      andraVeckanText([{ vecka: 2, kvar: { median: 0, av: kAv, utan: kUtan }, slutat: { median: 0, av: sAv, utan: sUtan } }])
    expect(t(3, 4, 12, 12)).toBe('15 av 16 gjorde inget test andra veckan.')
    expect(t(0, 0, 0, 0)).toBeNull()
    expect(t(0, 1, 0, 1)).toBe('Båda testade även andra veckan.')
    expect(t(2, 2, 3, 3)).toBe('Ingen av fem testade andra veckan.')
    expect(t(1, 1, 0, 0)).toBe('Den enda användaren gjorde inget test andra veckan.')
  })
})

describe('före köpet', () => {
  it('delar köptiden vid timmen, dygnet och veckan', () => {
    const k = (h: number) => kund({ skapad: '2026-12-01T00:00:00Z', kopt: new Date(Date.parse('2026-12-01T00:00:00Z') + h * 3_600_000).toISOString() })
    const t = byggKoptid([k(1), k(1.1), k(24), k(25), k(168), k(169)])
    expect(t.delar.map((d) => d.antal)).toEqual([1, 2, 2, 1])
    expect(koptidRubrik(t)).toBe('Tre av sex köpte första dygnet')
    expect(koptidRubrik(byggKoptid([k(30)]))).toBe('Den enda användaren köpte senare än första dygnet')
    expect(koptidRubrik(byggKoptid([k(30), k(31)]))).toBe('Ingen av två köpte första dygnet')
    expect(koptidRubrik(byggKoptid([]))).toBe('Inga köp att visa än')
  })

  it('räknar tre dygn bakåt och hoppar över köp utan sidvisningar', () => {
    const f = byggFore(
      underlag({
        kunder: [kund(), kund({ id: 'b', kopt: '2026-01-01T10:00:00Z' })],
        aktiviteter: [akt('2026-11-28T09:00:00Z', '/dashboard/skapa-brev'), akt('2026-12-01T09:30:00Z', '/dashboard/cv-mallar?x=1')],
        pass: [pass()],
      })
    )
    expect([f.totalt, ...f.rader.map((r) => r.antal)]).toEqual([1, 1, 0, 1, 0])
    expect(foreRubrik(f)).toBe('Den enda köparen gjorde klart ett test')
    expect(foreRubrik({ ...f, totalt: 28, rader: [{ nyckel: 'test', etikett: 'Gjorde klart ett test', antal: 18 }] })).toBe('18 av 28 gjorde klart ett test')
    expect(foreRubrik(byggFore(underlag()))).toBe('Inget av det här gjordes före köpet')
  })

  it('känner igen resultat och startade övningsprov', () => {
    expect(arResultat('/dashboard/tester/matrislogik/x1/results')).toBe(true)
    expect(arResultat('/dashboard/tester/prov/x1')).toBe(true)
    expect(arResultat('/dashboard/tester/prov/saknas')).toBe(false)
    expect(arOvningsprov('/dashboard/tester/ovningsprov/matrislogik')).toBe(false)
    expect(arOvningsprov('/dashboard/tester/ovningsprov/matrislogik/x1')).toBe(true)
  })
})

describe('vägen till köpet', () => {
  it('skriver ut det som saknas i stället för att gissa', () => {
    const v = byggVag(kund(), [], [])
    expect(v.steg.map((s) => s.titel)).toEqual(['Källan saknas', 'Konto', 'Inget steg emellan'])
    expect(v.efterKonto).toBe('1 timme efter kontot')
    expect(byggVag(kund({ skapad: '2026-01-01T09:00:00Z', kopt: '2026-01-01T10:00:00Z' }), [], []).steg[2]).toMatchObject({ titel: 'Stegen saknas', saknas: true })
  })

  it('källa, smakprov, konto och test', () => {
    const kalla = { referrer: 'www.google.com', landing_path: '/artiklar/matrigma-test', first_seen: '2026-12-01T08:52:00Z', kalla: 'smakprov:matrislogik' }
    const v = byggVag(
      kund({ kalla }),
      [
        akt('2026-12-01T09:00:10Z', null, { activity_type: 'test_completed', score: '4', total: '6', anonym: 'true' }),
        akt('2026-12-01T09:21:00Z', '/dashboard/tester/matrislogik/p1/results'),
        akt('2026-12-01T09:59:00Z', '/dashboard/valj-spar'),
      ],
      [pass({ typ: 'matrislogik-nivakoll' })]
    )
    expect(v.steg).toEqual([
      { titel: 'Google', text: 'Matrigma-test' },
      { titel: 'Smakprov', text: '4 av 6 rätt' },
      { titel: 'Konto', text: '8 min efter första besöket' },
      { titel: 'Nivåkoll', text: 'Matriser, såg resultatet' },
    ])
    expect(byggVag(kund({ kalla }), [], []).steg[1].text).toBe('Resultatet saknas')
  })

  it('slår ihop upprepningar, håller sex steg med köpet och slutar med det sista', () => {
    const v = byggVag(
      kund(),
      [
        akt('2026-12-01T09:01:00Z', '/dashboard/skapa-cv'),
        akt('2026-12-01T09:02:00Z', '/dashboard/skapa-cv'),
        akt('2026-12-01T09:03:00Z', '/dashboard/cv-analys'),
        akt('2026-12-01T09:04:00Z', '/dashboard/skapa-brev'),
        akt('2026-12-01T09:05:00Z', '/dashboard/linkedin-optimizer'),
        akt('2026-12-01T09:50:00Z', '/dashboard/sokta-tjanster'),
        akt('2026-12-01T10:01:00Z', '/dashboard/cv-mallar'),
      ],
      [pass()]
    )
    expect(v.steg).toHaveLength(5)
    expect(v.steg.slice(2).map((s) => s.titel)).toEqual(['Personligt brev', 'Test', 'Sökta tjänster'])
  })

  it('ett test som inte blev klart före köpet sägs vara oavslutat', () => {
    expect(byggVag(kund(), [], [pass({ completed_at: '2026-12-01T10:30:00Z' })]).steg[2].text).toBe('Matriser, avslutades inte')
  })

  it('passnamn och tider', () => {
    expect(passNamn('matrislogik-matning').titel).toBe('Nivåkoll')
    expect(passNamn('verbal-riktat').titel).toBe('Övningspass')
    expect(passNamn('okand')).toEqual({ titel: 'Test', vad: null })
    expect([tidsText(1000), tidsText(31 * 60_000), tidsText(3_600_000), tidsText(30 * 3_600_000), tidsText(72 * 3_600_000)]).toEqual([
      'under en minut', '31 min', '1 timme', '30 timmar', '3 dagar',
    ])
  })

  it('senaste köpet först', () => {
    const r = byggResan(underlag({ kunder: [kund(), kund({ id: 'b', kopt: '2026-12-20T10:00:00Z' })] }), NU)
    expect(r.vagar.map((v) => v.id)).toEqual(['b', 'a'])
  })
})

describe('beloppet och platsen', () => {
  const k = { id: 'a', kopt: '2026-12-01T10:00:00Z', stripeKund: 'cus_1' }
  const bet = (tid: string, o = {}) => ({ userId: 'a', tid, beloppOre: 14900, aterbetalning: false, ...o })

  it('tar det närmaste inom ett dygn och hoppar över återbetalningar', () => {
    const u = kopUppgift(
      k,
      [{ kund: 'cus_1', skapad: '2026-12-01T09:59:00Z', plats: 'matning' }, { kund: 'cus_2', skapad: '2026-12-01T10:00:00Z', plats: 'mall' }],
      [bet('2026-12-01T10:00:00Z', { aterbetalning: true, beloppOre: -14900 }), bet('2026-12-01T10:01:00Z')]
    )
    expect(u).toEqual({ kr: 149, plats: 'matning', koptForut: false })
  })

  it('ett tidigare köp ger varken belopp eller plats, men syns', () => {
    expect(kopUppgift(k, [{ kund: 'cus_1', skapad: '2026-10-01T10:00:00Z', plats: 'mall' }], [bet('2026-10-01T10:00:00Z')])).toEqual({ kr: null, plats: null, koptForut: true })
  })

  it('platsen i klartext', () => {
    expect(platsText(null)).toBe('Platsen saknas')
    expect(platsText('matning')).toBe('Från Nivåkollen')
    expect(platsText('mall:stockholm')).toBe('Från mallen Stockholm')
    expect(platsText('infor_prov')).toBe('Inför provet')
    expect(platsText('nagot_nytt')).toBe('Från nagot_nytt')
  })
})

describe('läsningen', () => {
  it('läser vidare tills en sida inte är full', async () => {
    const alla = Array.from({ length: SIDA + 3 }, (_, i) => i)
    expect(await allaSidor<number>(async (a, b) => ({ data: alla.slice(a, b + 1), error: null }))).toHaveLength(SIDA + 3)
    await expect(allaSidor(async () => ({ data: null, error: { message: 'nej' } }))).rejects.toThrow('nej')
    expect(idelar([1, 2, 3], 2)).toEqual([[1, 2], [3]])
  })
})
