// Hjälpredan Kom igång: listorna, ordningen och kvitteringen
// (docs/design/spec-onboarding-2026-09-22.html, sektion 2 och 6).
import { describe, it, expect } from 'vitest'
import {
  KOM_IGANG_LISTA,
  brickaText,
  komIgangLage,
  komIgangRadText,
  komIgangRubrik,
  komIgangArkRad,
  komIgangAriaEtikett,
  KOM_IGANG,
  KOM_IGANG_ARK_RUBRIK,
  valkommen,
  valkommenMedCv,
} from '../komigang'
import { brickorForTestType, harledProvade, sparadeNycklar, type ProvadeUnderlag } from '../komigang-server'
import { menyFot, menyHuvud, menyRad, graEtikettTest } from '../paket-rader'
import { PLAN_BY_KEY } from '@/lib/plans/plans'
import { TRANING_RUTT } from '@/lib/traning/rutter'

const TOMT: ProvadeUnderlag = {
  sparade: [],
  goalRole: null,
  location: null,
  cvCount: 0,
  analysisCompleted: 0,
  matchCount: 0,
  templateDownloads: 0,
  letterCount: 0,
  linkedinCount: 0,
  visibility: null,
  conversationCount: 0,
  testTypes: [],
  personalityCompleted: 0,
}

describe('listorna', () => {
  // Intervjuprovet tillkom i Test och Allt 2026-09-24 (rod-trad-prov-spec).
  // Loggningen av en sökt tjänst tillkom i gratislistan i Jobbsöket omgång 2.
  it('har exakt specens antal: CV 8, Test 9, Allt 12, gratis 6', () => {
    expect(KOM_IGANG_LISTA.cv).toHaveLength(8)
    expect(KOM_IGANG_LISTA.tester).toHaveLength(9)
    expect(KOM_IGANG_LISTA.allt).toHaveLength(12)
    expect(KOM_IGANG_LISTA.gratis).toHaveLength(6)
  })

  it('loggningen står direkt efter profilen i gratislistan och aldrig i betalandes listor', () => {
    expect(KOM_IGANG_LISTA.gratis[1]).toBe('sokt_tjanst')
    expect(KOM_IGANG_LISTA.cv).not.toContain('sokt_tjanst')
    expect(KOM_IGANG_LISTA.tester).not.toContain('sokt_tjanst')
    expect(KOM_IGANG_LISTA.allt).not.toContain('sokt_tjanst')
  })

  it('brickan för en sökt tjänst öppnar loggningsarket med fran=komigang', () => {
    const t = brickaText('sokt_tjanst', null)
    expect(t.titel).toBe('Logga en tjänst du har sökt')
    expect(t.text).toBe('Företag, tjänst och datum. En minut.')
    expect(t.klarText).toBe('Finns under Sökta tjänster')
    expect(t.kort).toBe('logga en sökt tjänst')
    expect(t.knapp).toBe('Logga tjänsten')
    expect(t.href).toBe('/dashboard/sokta-tjanster?logga=1&fran=komigang')
  })

  it('profilen är första brickan i alla paket, och CV:t direkt efter i CV och Allt', () => {
    for (const lista of Object.values(KOM_IGANG_LISTA)) expect(lista[0]).toBe('profil')
    expect(KOM_IGANG_LISTA.cv[1]).toBe('cv_upp')
    expect(KOM_IGANG_LISTA.allt[1]).toBe('cv_upp')
    expect(KOM_IGANG_LISTA.tester[1]).toBe('matris_grund')
  })

  it('Allt är CV-listan med jobbmatchningen efter uppdatera_cv, sedan bli upptäckt, coachen, testerna, intervjuprovet', () => {
    const allt = KOM_IGANG_LISTA.allt
    expect(allt[allt.indexOf('uppdatera_cv') + 1]).toBe('jobbmatchning')
    expect(allt.slice(-4)).toEqual(['bli_upptackt', 'coach', 'matris_grund', 'intervjuprov'])
  })

  it('Intervjuprovet står efter personlighetstestet i Test', () => {
    const t = KOM_IGANG_LISTA.tester
    expect(t[t.indexOf('personlighet') + 1]).toBe('intervjuprov')
  })

  it('varje bricka har titel, text, kort och en adress i appen', () => {
    for (const [paketNamn, lista] of Object.entries(KOM_IGANG_LISTA)) {
      const paket = paketNamn === 'gratis' ? null : (paketNamn as 'cv' | 'tester' | 'allt')
      for (const key of lista) {
        const t = brickaText(key, paket)
        expect(t.titel.length).toBeGreaterThan(0)
        expect(t.text.length).toBeGreaterThan(0)
        expect(t.kort.length).toBeGreaterThan(0)
        expect(t.href.startsWith('/dashboard')).toBe(true)
      }
    }
  })
})

describe('läget', () => {
  it('nästa är första oprovade i listans ordning, och raden säger n av m', () => {
    const lage = komIgangLage('cv', ['profil', 'cv_upp', 'analys'])
    expect(lage.antalProvade).toBe(3)
    expect(lage.antalTotalt).toBe(8)
    expect(lage.nasta).toBe('uppdatera_cv')
    expect(komIgangRadText(lage)).toBe('3 av 8 provade. Nästa: uppdatera CV:t.')
  })

  it('gratis utan val med ifylld profil: nästa är loggningen', () => {
    expect(komIgangRadText(komIgangLage(null, ['profil']))).toBe('1 av 6 provade. Nästa: logga en sökt tjänst.')
  })

  it('provade brickor utanför paketets lista räknas inte', () => {
    const lage = komIgangLage('tester', ['brev', 'linkedin', 'profil'])
    expect(lage.antalProvade).toBe(1)
  })

  it('allt provat betyder klar och ingen nästa', () => {
    const lage = komIgangLage('gratis' as never, KOM_IGANG_LISTA.gratis)
    expect(lage.klar).toBe(true)
    expect(lage.nasta).toBeNull()
  })

  it('rubriken följer paketet', () => {
    expect(komIgangRubrik('cv')).toBe('Du har CV-paketet. Kom igång.')
    expect(komIgangRubrik('tester')).toBe('Du har Träningspaketet. Kom igång.')
    expect(komIgangRubrik('allt')).toBe('Du har Premium. Kom igång.')
    expect(komIgangRubrik(null)).toBe('Kom igång')
  })
})

describe('första dagen som Premiumkund (beslutet 2026-11-23)', () => {
  it('arkets rubrik är fast "Kom igång" för alla', () => {
    expect(KOM_IGANG_ARK_RUBRIK).toBe('Kom igång')
  })

  it('raden under arkets rubrik: betalande får paketet, gratis oförändrat', () => {
    expect(komIgangArkRad(komIgangLage('allt', []))).toBe('Du har Premium. Allt här är öppet.')
    expect(komIgangArkRad(komIgangLage('cv', []))).toBe('Du har CV-paketet. Allt här är öppet.')
    expect(komIgangArkRad(komIgangLage('tester', []))).toBe('Du har Träningspaketet. Allt här är öppet.')
    // Dygnet: befintliga dygnRad i stället.
    expect(komIgangArkRad(komIgangLage('allt', [], true))).toBe(KOM_IGANG.dygnRad)
    // Gratis med val: oförändrat. Gratis utan val: ingen rad.
    expect(komIgangArkRad(komIgangLage(null, [], false, 'cv'))).toBe('Allt här ingår gratis.')
    expect(komIgangArkRad(komIgangLage(null, []))).toBeNull()
  })

  it('gratis radtext är oförändrad, betalandes undertext likaså', () => {
    expect(komIgangRadText(komIgangLage(null, ['analys_gratis', 'brev'], false, 'cv'))).toBe(
      '2 av 7 provade, allt ingår gratis'
    )
    expect(komIgangRadText(komIgangLage('allt', []))).toBe('0 av 12 provade. Nästa: fyll i profilen.')
  })

  it('radens tillgängliga namn får ingen dubbel punkt', () => {
    expect(komIgangAriaEtikett('Du har Premium. Kom igång.', '0 av 12 provade.')).toBe(
      'Du har Premium. Kom igång. 0 av 12 provade.'
    )
    expect(komIgangAriaEtikett('Kom igång', '1 av 6 provade.')).toBe('Kom igång. 1 av 6 provade.')
  })

  it('Nivåkollen: betalande utan "Gratis", gratis oförändrat', () => {
    for (const paket of ['cv', 'tester', 'allt'] as const) {
      expect(brickaText('matris_grund', paket).text).toBe('Cirka åtta minuter, sedan träning på din nivå')
    }
    expect(brickaText('matris_grund', null).text).toBe('Gratis, cirka åtta minuter och ett pass samma dag. Sedan ingår träningen i Premium.')
    expect(brickaText('matris_grund', null, {}, true).text).toBe('Gratis, cirka åtta minuter och ett pass samma dag. Sedan ingår träningen i Premium.')
  })
})

describe('kvitteringen ur tabellerna', () => {
  it('den som redan hade CV, brev och test börjar inte på noll', () => {
    const provade = harledProvade({
      ...TOMT,
      goalRole: 'Projektledare',
      location: 'Göteborg',
      cvCount: 1,
      letterCount: 2,
      testTypes: ['matrislogik', 'verbal-resonemang'],
    })
    expect(provade).toContain('profil')
    expect(provade).toContain('cv_upp')
    expect(provade).toContain('brev')
    expect(provade).toContain('matris_grund')
    // Verbalt utan numeriskt räcker inte för den gemensamma brickan.
    expect(provade).not.toContain('verbalt_numeriskt_grund')
  })

  it('verbalt och numeriskt tillsammans ger brickan, och provet ger provläget', () => {
    const provade = harledProvade({
      ...TOMT,
      testTypes: ['verbal-resonemang', 'numerical-reasoning', 'matrislogik-prov'],
    })
    expect(provade).toContain('verbalt_numeriskt_grund')
    expect(provade).toContain('provlage')
  })

  it('andra analysen räknas som uppdaterat CV, och den sparade kolumnen vinner alltid', () => {
    expect(harledProvade({ ...TOMT, analysisCompleted: 1 })).not.toContain('uppdatera_cv')
    expect(harledProvade({ ...TOMT, analysisCompleted: 2 })).toContain('uppdatera_cv')
    expect(harledProvade({ ...TOMT, sparade: ['kurva'] })).toContain('kurva')
  })

  it('en rad i job_applications eller job_saved_ads ger loggningsbrickan, liksom den sparade nyckeln', () => {
    expect(harledProvade({ ...TOMT, applicationCount: 1 })).toContain('sokt_tjanst')
    expect(harledProvade({ ...TOMT, savedAdCount: 1 })).toContain('sokt_tjanst')
    expect(harledProvade(TOMT)).not.toContain('sokt_tjanst')
    expect(harledProvade({ ...TOMT, sparade: ['sokt_tjanst'] })).toContain('sokt_tjanst')
  })

  it('profilen kräver både roll och ort', () => {
    expect(harledProvade({ ...TOMT, goalRole: 'Säljare' })).not.toContain('profil')
    expect(harledProvade({ ...TOMT, goalRole: 'Säljare', location: 'Umeå' })).toContain('profil')
  })

  it('test_type null är matrislogik grund, expert räknas som avancerad', () => {
    expect(brickorForTestType(null)).toEqual(['matris_grund'])
    expect(brickorForTestType('matrislogik-expert')).toEqual(['matris_avancerad'])
    expect(brickorForTestType('personlighet-grund')).toEqual(['personlighet'])
  })

  it('Träningens generalrepetition kvitterar provläget, mätningen matris grund', () => {
    expect(brickorForTestType('matrislogik-general')).toEqual(['provlage'])
    expect(brickorForTestType('matrislogik-matning')).toEqual(['matris_grund'])
    expect(brickorForTestType('matrislogik-pass')).toEqual([])
  })

  it('tål skräp i onboarding_steps', () => {
    expect(sparadeNycklar(null)).toEqual([])
    expect(sparadeNycklar([1, 2])).toEqual([])
    expect(sparadeNycklar({ cv_upp: '2026-09-22' })).toEqual(['cv_upp'])
  })
})

describe('välkomstskärmen', () => {
  it('en per paket, med tre steg och första steget som primär', () => {
    expect(valkommen('cv').primar).toBe('Ladda upp CV:t')
    expect(valkommen('tester').primar).toBe('Börja med matrislogik')
    expect(valkommen('allt').steg).toHaveLength(3)
    expect(valkommen('cv').rubrik).toBe('Du har CV-paketet. Allt är öppet nu.')
  })

  it('den som redan har ett CV får analysen som första steg', () => {
    const v = valkommenMedCv('cv', 'Anna_CV.pdf', '14 september', 61)
    expect(v.rubrik).toBe('Du har CV-paketet. Och ett CV redan.')
    expect(v.primar).toBe('Öppna CV-analysen')
    expect(v.cvRad).toBe('Uppladdat 14 september. Poäng 61 av 100.')
    expect(v.ingress).toBe(
      'Anna_CV.pdf ligger här sedan tidigare. Vi föreslår att du börjar i CV-analysen. Nu är alla åtgärder öppna där, med färdiga formuleringar, och Jobbcoachens förslag hämtar du så ofta du vill.'
    )
    expect(v.sekundar).toBe('Ladda upp ett annat CV')
    expect(valkommenMedCv('allt', 'cv.pdf', '3 november', null).cvRad).toBe('Uppladdat 3 november.')
  })
})

describe('menyn', () => {
  const bas = {
    track: null,
    fornyasAt: '2026-09-29T10:00:00Z',
    dayPassOnly: false,
    chatUsed: 3,
    chatLimit: 10,
    lettersUsed: 0,
    lettersLimit: 1,
  }

  it('huvudet säger paketet, förnyelsen och priset ur prislistan', () => {
    const h = menyHuvud({ ...bas, scope: 'tester', planKey: 'test_week' })
    expect(h.rubrik).toBe('Du har Träningspaketet')
    expect(h.under).toBe(`Förnyas 29 september, ${PLAN_BY_KEY.test_week.amount} kr`)
    expect(menyHuvud({ ...bas, scope: null, planKey: null }).rubrik).toBe('Du är på gratisnivån')
  })

  it('underraderna följer scopet, aldrig hårdkodade tal', () => {
    const tester = { ...bas, scope: 'tester' as const, planKey: 'test_week' as const }
    expect(menyRad('mallar', tester).text).toBe('2 mallar, en nedladdning')
    expect(menyRad('brev', tester).text).toBe('Ett personligt brev i veckan att läsa')
    expect(menyRad('matchning', tester).text).toBe('Tre träffar, med skälen')
    expect(menyRad('coach', tester).text).toBe('7 av 10 meddelanden kvar')
    // copy-premium avsnitt 3 och krock 2: LinkedIn-raden skriver fulla namnet.
    expect(menyRad('linkedin', tester)).toMatchObject({ ingar: false, text: 'LinkedIn-optimeringen ingår i Jobbcoach Premium' })
    // Bli upptäckt är gratis för alla sedan 2026-11-15 (saas-lead).
    expect(menyRad('bli_upptackt', tester)).toMatchObject({ ingar: true })
    expect(menyRad('sokta', tester).text).toBe('Alltid gratis')

    const allt = { ...bas, scope: 'allt' as const, planKey: 'all_week' as const, chatLimit: null }
    expect(menyRad('linkedin', allt).ingar).toBe(true)
    expect(menyRad('bli_upptackt', allt).ingar).toBe(true)
    expect(menyRad('coach', allt).text).toBe('Utan tak')
  })

  it('gråa nivåer och gratismenyn säger Premium, inga spår och inget Dagspass', () => {
    expect(graEtikettTest('cv')).toBe('Ingår i Premium')
    expect(graEtikettTest(null)).toBe('Ingår i Premium')
    const gratis = menyHuvud({ ...bas, scope: null, planKey: null })
    expect(gratis.under).toBe('Premium, 149 kr i månaden')
    expect(JSON.stringify(gratis)).not.toMatch(/Dagspass|Tre paket|49 kr,|Från/)
    expect(menyHuvud({ ...bas, scope: 'allt', planKey: 'all_month' }).rubrik).toBe('Du har Premium')
  })

  it('menyns fot för en befintlig spårkund säger Premium, ingen mellanskillnad', () => {
    const fot = menyFot({ ...bas, scope: 'cv', planKey: 'cv_week' })
    expect(fot).toBe('Testerna och allt grått ingår i Premium, 149 kr i månaden.')
    expect(menyFot({ ...bas, scope: null, planKey: null })).toBeNull()
  })
})

describe('Kom igång för Dagspasset (köptestet 2026-09-24, Kvar)', () => {
  it('Dagspasset visas aldrig: en befintlig Dagspass-kund får Premium i rubriken', async () => {
    const { komIgangRubrik, komIgangLage } = await import('../komigang')
    expect(komIgangRubrik('allt', true)).toBe('Du har Premium. Kom igång.')
    expect(komIgangRubrik('allt')).toBe('Du har Premium. Kom igång.')
    // Flaggan betyder bara något för scopet allt.
    expect(komIgangRubrik('cv', true)).toBe('Du har CV-paketet. Kom igång.')
    expect(komIgangLage('allt', [], true).dagspass).toBe(true)
    expect(komIgangLage('cv', [], true).dagspass).toBe(false)
    // Samma lista som Hela paketet: dygnet ger allt.
    expect(komIgangLage('allt', [], true).lista).toEqual(komIgangLage('allt', []).lista)
  })

  it('raden under rubriken talar om dygnet, utan talstreck', async () => {
    const { KOM_IGANG } = await import('../komigang')
    expect(KOM_IGANG.dygnRad).toContain('ett dygn')
    expect(KOM_IGANG.dygnRad).not.toMatch(/[—–]/)
  })
})

describe('provlägets bricka (spec-rummen 19.6)', () => {
  it('leder till generalrepetitionen, inte till det gamla logikprovet', () => {
    for (const paket of ['tester', 'allt'] as const) {
      expect(brickaText('provlage', paket).href).toBe(TRANING_RUTT.general)
    }
  })
})

describe('gratislöftena (spec-rummen 23.3 punkt 4)', () => {
  it('lovar inga dygn och ingen evig gratisnivå', () => {
    for (const paket of [null, 'cv', 'tester', 'allt'] as const) {
      for (const key of ['matris_grund', 'provlage'] as const) {
        const t = brickaText(key, paket, {}, true)
        expect(`${t.titel} ${t.text}`).not.toMatch(/dygn|varje dag gratis|alltid gratis/i)
      }
    }
  })
})
