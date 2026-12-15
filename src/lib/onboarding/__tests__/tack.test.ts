import { describe, it, expect } from 'vitest'
import {
  arTackFran,
  kallaUrSource,
  lageUrSida,
  tackLage,
  tackKnappar,
  tackText,
  tillbakaEtikett,
  testRad,
  PLATS_LAGE,
  PLATS_TVETYDIG,
  PLATS_UTAN_RUM,
  type TackLage,
  type TackSkal,
} from '../tack'
import { sparrLoften } from '@/components/paywall/TestSparr'
import { TEMPLATE_COUNT, WORD_TEMPLATE_COUNT } from '@/lib/cv/template-antal'
import { BREV_MALL_ANTAL, BREV_WORD_ANTAL } from '@/components/publikt/brevmallar'
import { JOB_MATCHES_PER_RUN } from '@/lib/jobmatching/freeLimit'

/* -------------------------------------------------------- regeln, spec 3.2 */

type Rad = [string | null, string | null, string | null, string | null, boolean, boolean, TackLage, TackSkal]

const FALL: Rad[] = [
  ['provlage', '/dashboard/tester/ovningsprov/logik', 'tran', 'cv', true, true, 'tester', 'kalla'],
  ['kvot', '/dashboard/mina-brev', 'tran', null, false, true, 'brev', 'sida'],
  ['kvot', null, 'tran', 'cv', false, false, 'tester', 'rum'],
  ['kampanjmejl', null, 'jobb', 'intervju', false, false, 'intervju', 'val'],
  ['kampanjmejl', null, 'jobb', null, true, false, 'cv', 'standard'],
  ['kampanjmejl', null, null, null, true, true, 'tester', 'standard'],
  ['priser', '/dashboard', 'cv', null, true, false, 'cv', 'rum'],
  ['registrering', null, null, 'jobb', false, false, 'jobb', 'val'],
  ['analys', '/dashboard/tester', 'tran', 'tester', true, true, 'cv', 'kalla'],
  ['sidomeny', '/dashboard/intervju/ny', 'jobb', null, false, false, 'intervju', 'sida'],
  [null, 'https://ond.se', null, null, false, false, 'tester', 'standard'],
]

describe('tackLage, första träffen vinner', () => {
  for (const [kalla, fran, senasteRum, intent, harCv, harTestat, lage, skal] of FALL) {
    it(`${kalla ?? 'saknas'} | ${fran ?? 'saknas'} | ${senasteRum ?? 'saknas'} | ${intent ?? 'saknas'} | cv ${harCv} testat ${harTestat} ger ${lage}, ${skal}`, () => {
      expect(tackLage({ paket: 'allt', kalla, fran, senasteRum, intent, harCv, harTestat })).toEqual({ lage, skal })
    })
  }

  it('gamla kunders paket vinner över allt', () => {
    expect(tackLage({ paket: 'tester', kalla: 'analys', harCv: true, harTestat: false })).toEqual({ lage: 'tester', skal: 'paket' })
    expect(tackLage({ paket: 'cv', kalla: 'provlage', harCv: false, harTestat: true })).toEqual({ lage: 'cv', skal: 'paket' })
  })

  it('en okänd kalla och ett okänt intent väljer inget', () => {
    expect(tackLage({ paket: 'allt', kalla: 'toString', intent: 'constructor', harCv: false, harTestat: false })).toEqual({ lage: 'tester', skal: 'standard' })
    expect(tackLage({ paket: 'allt', kalla: '<script>', harCv: false, harTestat: false }).skal).toBe('standard')
  })
})

describe('platserna', () => {
  it('varje plats har exakt en klass', () => {
    for (const p of PLATS_TVETYDIG) expect(PLATS_LAGE[p], p).toBeUndefined()
    for (const p of PLATS_UTAN_RUM) expect(PLATS_LAGE[p], p).toBeUndefined()
    expect(PLATS_TVETYDIG).toEqual(expect.arrayContaining(['kvot', 'mall', 'sidomeny', 'nedgraderad']))
    expect(PLATS_UTAN_RUM).toEqual(expect.arrayContaining(['priser', 'funktioner', 'registrering', 'prenumeration', 'kampanjmejl', 'kampanjrad', 'onboarding_paket']))
  })

  it('platserna i specens tabell ger rätt läge', () => {
    const tabell: Record<TackLage, string[]> = {
      tester: ['matning', 'dag2', 'riktat', 'provlage', 'ommatning', 'generalrepetition', 'testniva', 'testresultat', 'test_tak', 'kurva', 'kurvan', 'historik', 'infor_prov', 'mejl_dagen_fore_provet'],
      cv: ['analys', 'cv_export', 'cv_export_word', 'cv_antal', 'linkedin'],
      brev: ['nedladdning', 'smart_ton'],
      jobb: ['jobbtraffar', 'chatt', 'af_rapport', 'uppfoljning', 'bli_upptackt'],
      intervju: ['intervjuprov'],
    }
    for (const [lage, platser] of Object.entries(tabell)) for (const p of platser) expect(PLATS_LAGE[p], p).toBe(lage)
  })

  it('kallaUrSource tar platsen utan mallen och avvisar skräp', () => {
    expect(kallaUrSource('betalvagg:provlage')).toBe('provlage')
    expect(kallaUrSource('betalvagg:mall:kalksten')).toBe('mall')
    expect(kallaUrSource('priser')).toBe('priser')
    expect(kallaUrSource('onboarding_paket')).toBe('onboarding_paket')
    expect(kallaUrSource('betalvagg:')).toBeNull()
    expect(kallaUrSource('betalvagg:<x>')).toBeNull()
    expect(kallaUrSource('https://ond.se')).toBeNull()
    expect(kallaUrSource(undefined)).toBeNull()
    expect(kallaUrSource('a'.repeat(41))).toBeNull()
  })
})

/* --------------------------------------------------- fran, öppen omdirigering */

describe('arTackFran', () => {
  it('godtar interna sidor under /dashboard', () => {
    for (const ok of [
      '/dashboard/tester/ovningsprov/logik',
      '/dashboard/tester/pass?typ=nivakoll&kind=deduktiv',
      '/dashboard/mina-brev/0f8fad5b-d9cb-469f-a165-70867728950e',
      '/dashboard',
      '/dashboard/cv-mallar?cv=abc&mall=kalksten&format=pdf',
    ]) expect(arTackFran(ok), ok).toBe(true)
  })

  it('avvisar externa adresser, scheman och knep', () => {
    for (const fel of [
      '//evil.com',
      '//evil.com/dashboard',
      '/dashboard//evil.com',
      'https://evil.com',
      'https://evil.com/dashboard',
      'http:/dashboard',
      'javascript:alert(1)',
      '/\\evil.com',
      '/dashboard/\\evil.com',
      '/dashboard\\..\\x',
      '%2F%2Fevil.com',
      '/%2F%2Fevil.com',
      '/dashboard%2F%2Fevil.com',
      '/dashboard/%2e%2e/admin',
      '/dashboard/../admin',
      '/dashboard/./x',
      '/dashboardx',
      '/dashboard-ond',
      '/admin',
      'dashboard/tester',
      ' /dashboard',
      '/dashboard/tester#x',
      '/dashboard/tester?x=<s>',
      '/dashboard/tester?u=https://evil.com',
      '/dashboard/tester\n',
      '/dashboard/' + 'a'.repeat(200),
      '',
    ]) expect(arTackFran(fel), JSON.stringify(fel)).toBe(false)
    expect(arTackFran(null)).toBe(false)
    expect(arTackFran(42)).toBe(false)
  })

  it('avvisar köpsteget, tacksidan och kontosidorna', () => {
    for (const fel of [
      '/dashboard/valj-spar?plats=provlage',
      '/dashboard/vecka/start',
      '/dashboard/valkommen',
      '/dashboard/installningar',
      '/dashboard/profil/prenumeration',
      '/dashboard/kontakt',
      '/dashboard/bugg-feedback',
    ]) expect(arTackFran(fel), fel).toBe(false)
  })

  it('lageUrSida följer rummen, intervjun för sig och hemskärmen säger inget', () => {
    expect(lageUrSida('/dashboard')).toBeNull()
    expect(lageUrSida('/dashboard/intervju/ny')).toBe('intervju')
    expect(lageUrSida('/dashboard/tester/pass?typ=nivakoll')).toBe('tester')
    expect(lageUrSida('/dashboard/cv-mallar')).toBe('cv')
    expect(lageUrSida('/dashboard/skapa-brev')).toBe('brev')
    expect(lageUrSida('/dashboard/jobbmatchning')).toBe('jobb')
    expect(lageUrSida('/dashboard/profil')).toBeNull()
    expect(lageUrSida('https://ond.se')).toBeNull()
  })
})

/* ---------------------------------------------------------------- knappar */

describe('tillbakaEtikett', () => {
  it.each([
    ['/dashboard/tester/ovningsprov/logik', 'Till övningsprovet'],
    ['/dashboard/tester/pass/0f8fad5b-d9cb-469f-a165-70867728950e', 'Fortsätt där du var'],
    ['/dashboard/tester/pass?typ=nivakoll&kind=deduktiv', 'Till Nivåkollen'],
    ['/dashboard/tester/pass?typ=matning', 'Till Nivåkollen'],
    ['/dashboard/tester/pass?typ=dagens', 'Fortsätt träna'],
    ['/dashboard/tester/matrislogik-grund/test', 'Fortsätt träna'],
    ['/dashboard/cv-mallar?cv=a', 'Tillbaka till mallarna'],
    ['/dashboard/skapa-cv?cv=a', 'Tillbaka till ditt CV'],
    ['/dashboard/mina-brev/0f8fad5b-d9cb-469f-a165-70867728950e', 'Tillbaka till brevet'],
    ['/dashboard/mina-brev/mallar', 'Fortsätt där du var'],
    ['/dashboard/jobbmatchning', 'Tillbaka till jobben'],
    ['/dashboard/jobbcoachen', 'Tillbaka till Jobbcoachen'],
    ['/dashboard/tester/alla', 'Fortsätt där du var'],
  ])('%s ger %s', (fran, etikett) => {
    expect(tillbakaEtikett(fran)).toBe(etikett)
  })
})

describe('tackKnappar', () => {
  it('köp ur personlighetens resultat leder till det fördjupade testet', () => {
    const k = tackKnappar('tester', { harCv: false, fran: '/dashboard/tester/personlighet-grund/test/abc/results' })
    expect(k.primar).toEqual({ text: 'Gör det fördjupade testet', href: '/dashboard/tester/personlighet-avancerad', mal: '/dashboard/tester/personlighet-avancerad' })
    expect(k.tillbaka).toBe(true)
    expect(tackKnappar('tester', { harCv: false, fran: '/dashboard/tester/personlighet-avancerad' }).primar.href).toBe('/dashboard/tester/personlighet-avancerad')
  })

  it('förvalet utan sida, krysset till lägets rum med namn', () => {
    const k = tackKnappar('tester', { harCv: false })
    expect(k.primar).toMatchObject({ text: 'Öppna testerna', href: '/dashboard/tester' })
    expect(k.sekundar).toMatchObject({ text: 'Se alla tester', href: '/dashboard/tester/alla' })
    expect(k.kryss).toEqual({ href: '/dashboard/tester', namn: 'Till Tester' })
    expect(k.tillbaka).toBe(false)
    expect(tackKnappar('cv', { harCv: false }).kryss).toEqual({ href: '/dashboard/profil/cv', namn: 'Till CV' })
    expect(tackKnappar('brev', { harCv: false }).kryss).toEqual({ href: '/dashboard/mina-brev', namn: 'Till Personliga brev' })
    expect(tackKnappar('jobb', { harCv: true }).kryss).toEqual({ href: '/dashboard', namn: 'Till Jobbsöket' })
    expect(tackKnappar('intervju', { harCv: true }).kryss).toEqual({ href: '/dashboard/intervju', namn: 'Till Inför intervjun' })
  })

  it('övningsprovet: huvudknappen tillbaka, andra knappen blir förvalets huvudknapp', () => {
    const k = tackKnappar('tester', { harCv: false, fran: '/dashboard/tester/ovningsprov/logik' })
    expect(k.primar).toEqual({ text: 'Till övningsprovet', href: '/dashboard/tester/ovningsprov/logik', mal: 'tillbaka' })
    expect(k.sekundar).toMatchObject({ text: 'Öppna testerna', href: '/dashboard/tester' })
    expect(k.tillbaka).toBe(true)
  })

  it('en session i testerna heter Fortsätt där du var', () => {
    const k = tackKnappar('tester', { harCv: false, fran: '/dashboard/tester/pass/abc-123' })
    expect(k.primar.text).toBe('Fortsätt där du var')
  })

  it('sidan i ett annat läge än det valda ändrar inget', () => {
    const k = tackKnappar('tester', { harCv: false, fran: '/dashboard/cv-mallar' })
    expect(k.primar.text).toBe('Öppna testerna')
    expect(k.tillbaka).toBe(false)
  })

  it('förvalets mål behåller etiketten men tar frågesträngen', () => {
    const k = tackKnappar('cv', { harCv: true, fran: '/dashboard/cv-analys?cv=abc' })
    expect(k.primar).toMatchObject({ text: 'Öppna CV-analysen', href: '/dashboard/cv-analys?cv=abc' })
    expect(k.tillbaka).toBe(true)
    expect(k.tillbakaEtikett).toBe(false)
  })

  it('rummets dörr ger förvalet', () => {
    const k = tackKnappar('cv', { harCv: true, fran: '/dashboard/profil/cv' })
    expect(k.primar).toMatchObject({ text: 'Öppna CV-analysen', href: '/dashboard/cv-analys' })
    expect(k.tillbaka).toBe(false)
    // I testerna är dörren också förvalets mål: etiketten står kvar.
    const t = tackKnappar('tester', { harCv: false, fran: '/dashboard/tester' })
    expect(t.primar).toMatchObject({ text: 'Öppna testerna', href: '/dashboard/tester' })
  })

  it('en ogiltig sida ger förvalet', () => {
    const k = tackKnappar('tester', { harCv: false, fran: '//evil.com/dashboard/tester/pass' })
    expect(k.primar.href).toBe('/dashboard/tester')
  })

  it('Jobbsöket utan CV: Ladda upp CV:t först, också när sidan var jobbmatchningen', () => {
    for (const fran of [null, '/dashboard/jobbmatchning']) {
      const k = tackKnappar('jobb', { harCv: false, fran })
      expect(k.primar).toMatchObject({ text: 'Ladda upp CV:t', href: '/dashboard/profil/cv' })
      expect(k.sekundar).toMatchObject({ text: 'Se matchade jobb', href: '/dashboard/jobbmatchning' })
    }
    const med = tackKnappar('jobb', { harCv: true })
    expect(med.primar).toMatchObject({ text: 'Se matchade jobb', href: '/dashboard/jobbmatchning' })
    expect(med.sekundar).toMatchObject({ text: 'Fråga Jobbcoachen', href: '/dashboard/jobbcoachen' })
  })

  it('mätningens mål bär aldrig ett id', () => {
    const k = tackKnappar('brev', { harCv: true, fran: '/dashboard/mina-brev/0f8fad5b-d9cb-469f-a165-70867728950e' })
    expect(k.primar.mal).toBe('tillbaka')
    expect(k.sekundar.mal).toBe('/dashboard/skapa-brev')
  })
})

/* ------------------------------------------------------------- lydelserna */

describe('tackText', () => {
  const bas = { paket: 'allt' as const, harCv: false }

  it('testläget utan provdatum, med de fyra raderna ur testspärrens källa', () => {
    const t = tackText('tester', bas)
    expect(t.ey).toBe('Köpet är klart')
    expect(t.rubrik).toEqual(['Du har Premium.', 'Alla nivåer är öppna.'])
    expect(t.rad).toBe('Tre nivåer i alla åtta testtyper. Provet ligger på avancerad nivå, och den är öppen nu.')
    const sparr = sparrLoften({ data: {}, plats: 'provlage' }).map((l) => l.kort)
    expect(t.lista).toEqual(sparr)
    expect(t.trappa).toEqual({
      underrad: 'provets nivå',
      flagga: null,
      namn: 'Grundnivån, avancerad nivå och expertnivån är öppna. Provet ligger på avancerad nivå.',
    })
    expect(t.dorrar).toEqual(['cv', 'brev', 'jobb'])
    // Testrummet är ingen säljyta: inget om CV eller brev ovanför dörrarna.
    expect(JSON.stringify([t.ey, t.rubrik, t.rad, t.lista, t.trappa])).not.toMatch(/CV|brev/i)
  })

  it('testläget med provdatum: dagar, en dag, i dag', () => {
    const t = tackText('tester', { ...bas, dagarKvar: 6, provDag: '29 nov' })
    expect(t.rad).toBe('6 dagar kvar till provet. Det ligger på avancerad nivå, och den är öppen nu.')
    expect(t.trappa?.flagga).toBe('provet 29 nov')
    expect(t.trappa?.namn).toBe('Grundnivån, avancerad nivå och expertnivån är öppna. Provet ligger på avancerad nivå. Provet är 29 nov.')
    expect(testRad({ dagarKvar: 1 })).toBe('En dag kvar till provet. Det ligger på avancerad nivå, och den är öppen nu.')
    expect(testRad({ dagarKvar: 0 })).toBe('Provet är i dag. Det ligger på avancerad nivå, och den är öppen nu.')
  })

  it('personlighet: ingenting om provets nivå, varken rad, underrad, flagga eller namn', () => {
    for (const extra of [{}, { dagarKvar: 4, provDag: '27 nov' }]) {
      const t = tackText('tester', { ...bas, personlighet: true, ...extra })
      expect(t.rad).toBe('Tre nivåer i alla åtta testtyper.')
      expect(t.trappa).toEqual({ underrad: null, flagga: null, namn: 'Grundnivån, avancerad nivå och expertnivån är öppna.' })
    }
  })

  it('gamla kunders paketnamn och engångsköpet', () => {
    expect(tackText('tester', { paket: 'tester', harCv: false }).rubrik[0]).toBe('Du har Träningspaketet.')
    expect(tackText('cv', { paket: 'cv', harCv: false }).rubrik[0]).toBe('Du har CV-paketet.')
    expect(tackText('tester', { ...bas, dagspass: true }).ey).toBe('Köpet är klart. Gäller i ett dygn.')
  })

  it('CV utan CV', () => {
    const t = tackText('cv', bas)
    expect(t.rubrik).toEqual(['Du har Premium.', 'Hela CV-analysen och alla mallar är öppna.'])
    expect(t.rad).toBe('Ladda upp CV:t, PDF eller Word. En minut. Sedan ser du läsbarhetspoängen och vad som saknas, del för del.')
    expect(t.bild).toBe('scen-cv')
    expect(t.lista[2]).toEqual([`Alla ${TEMPLATE_COUNT} CV-mallar`, `, ${WORD_TEMPLATE_COUNT} av dem också som Word`])
    expect(t.dorrar).toEqual(['tran', 'brev', 'jobb'])
  })

  it('CV med CV: raden, filraden utan poäng och ringen', () => {
    const t = tackText('cv', { ...bas, harCv: true, cvNamn: 'CV Maja Ek 2026.pdf', cvUppladdat: '14 november', poang: 62 })
    expect(t.rubrik).toEqual(['Du har Premium.', 'Och ett CV redan.'])
    expect(t.rad).toBe('Ditt CV ligger här sedan tidigare. Börja i CV-analysen, där alla förslag nu är öppna.')
    expect(t.bild).toBe('cv-panel')
    expect(t.cvPanel).toEqual({
      filnamn: 'CV Maja Ek 2026.pdf',
      uppladdat: 'Uppladdat 14 november.',
      ring: { poang: 62, rubrik: '38 poäng kvar till 100', rad: 'Analysen visar var de sitter, del för del.' },
    })
    expect(t.cvPanel?.uppladdat).not.toMatch(/Poäng|62/)
  })

  it('ringen vid 100 poäng och utan poäng', () => {
    const full = tackText('cv', { ...bas, harCv: true, cvNamn: 'a.pdf', cvUppladdat: '1 november', poang: 100 })
    expect(full.cvPanel?.ring).toEqual({ poang: 100, rubrik: '100 av 100', rad: null })
    const utan = tackText('cv', { ...bas, harCv: true, cvNamn: 'a.pdf', cvUppladdat: '1 november', poang: null })
    expect(utan.cvPanel?.ring).toBeNull()
    expect(utan.cvPanel?.uppladdat).toBe('Uppladdat 1 november.')
  })

  it('CV tillbaka till en annan CV-sida än analysen', () => {
    const t = tackText('cv', { ...bas, harCv: true, cvNamn: 'a.pdf', poang: 50, tillbakaEtikett: true, fran: '/dashboard/cv-mallar?cv=a' })
    expect(t.rubrik[1]).toBe('Hela CV-analysen och alla mallar är öppna.')
    expect(t.rad).toBe('Fortsätt där du var. Nu är allt där öppet.')
    expect(t.bild).toBe('cv-panel')
    expect(tackText('cv', { ...bas, tillbakaEtikett: true, fran: '/dashboard/skapa-cv' }).bild).toBe('scen-cv')
  })

  it('breven', () => {
    const t = tackText('brev', bas)
    expect(t.rubrik[1]).toBe('Nu går breven att ladda ner.')
    expect(t.lista).toEqual([
      ['Personliga brev utan tak', ''],
      ['Nedladdning', ` som PDF, och som Word i ${BREV_WORD_ANTAL} av mallarna`],
      [`Alla ${BREV_MALL_ANTAL} brevmallar`, ', samma som till ditt CV'],
      ['Vi väljer ton åt dig', ', efter annonsens ton'],
    ])
  })

  it('Jobbsöket med och utan CV', () => {
    const med = tackText('jobb', { ...bas, harCv: true })
    expect(med.rad).toBe(`Se de ${JOB_MATCHES_PER_RUN} bästa träffarna mot ditt CV, med skälen till varje. Uppföljningsmejl och Jobbcoachen ingår.`)
    const utan = tackText('jobb', bas)
    expect(utan.rad).toBe(`Jobbmatchningen läser ditt CV, så det ska in först. Det tar ungefär en minut, sedan ser du de ${JOB_MATCHES_PER_RUN} bästa träffarna med skälen.`)
    expect(utan.lista).toEqual(med.lista)
    expect(med.dorrar).toEqual(['tran', 'cv', 'brev'])
  })

  it('intervjun visar Tester, CV och Personliga brev som dörrar', () => {
    const t = tackText('intervju', bas)
    expect(t.rubrik[1]).toBe('Intervjuprovet är utan tak.')
    expect(t.dorrar).toEqual(['tran', 'cv', 'brev'])
  })

  it('kvittoraden och etiketterna', () => {
    const t = tackText('brev', bas)
    expect(`${t.kvitto.fore}${t.kvitto.lank}${t.kvitto.efter}`).toBe('Kvittot kommer på mejl. Prenumerationen hittar du under Inställningar.')
    expect(t.kvitto.href).toBe('/dashboard/installningar#prenumeration')
    expect(t.kortEtikett).toBe('Det här är öppet nu')
    expect(t.dorrEtikett).toBe('Också öppet nu')
  })

  it('ingen lydelse har tankstreck', () => {
    for (const lage of ['tester', 'cv', 'brev', 'jobb', 'intervju'] as const) {
      expect(JSON.stringify(tackText(lage, { ...bas, harCv: true, cvNamn: 'a.pdf', poang: 10 }))).not.toMatch(/[—–]/)
    }
  })
})
