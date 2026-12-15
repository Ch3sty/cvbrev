/**
 * Rapportmallen (docs/plan-personlighet-resultat-2026-12.md P5): exempelrapporten
 * och den riktiga rapporten är samma mall, Sara bär bandet på varje sida och
 * omslagets klartext, den riktiga inte; inga tal av 100, inga procent, inga
 * tankstreck; Big Five bara i Om testet; sidnumren räknas.
 */
import { describe, expect, it } from 'vitest'
import { fargTathet, jamforLayout, jamforSvg, rapportHtml, rapportSidorHtml } from '../mall'
import { saraRapportIndata } from '../exempel'
import { AVSNITT, avsnittSida, delaFragor, delaYrken } from '../sidor'
import { rapportJamforelse } from '../data'
import { rapportFilnamn } from '../filnamn'

const BAND = 'Exempel. Sara är påhittad.'
const OMSLAG = 'Det här är ett exempel. Sara finns inte, och allt i rapporten är påhittat för att visa hur din rapport ser ut.'

function text(html: string): string {
  const el = document.createElement('div')
  el.innerHTML = html
  return el.textContent ?? ''
}

const sara = saraRapportIndata()
const exempel = rapportSidorHtml({ ...sara, exempel: true })
const riktig = rapportSidorHtml({ ...sara, exempel: false, profil: { namn: 'Kim Testsson', datum: '2026-12-14T10:00:00.000Z' } })

describe('exempelrapporten och den riktiga rapporten', () => {
  it('är samma mall: samma sidor i samma ordning', () => {
    expect(exempel.sidor.map((s) => s.typ)).toEqual(riktig.sidor.map((s) => s.typ))
    expect(exempel.html.length).toBe(riktig.html.length)
  })

  it('Saras rapport har bandet på varje sida och omslagets klartext', () => {
    for (const s of exempel.html) expect(text(s)).toContain(BAND)
    expect(text(exempel.html[0])).toContain(OMSLAG)
  })

  it('en riktig rapport har varken bandet eller omslagets exempeltext', () => {
    for (const s of riktig.html) {
      expect(text(s)).not.toContain(BAND)
      expect(text(s)).not.toContain('Sara finns inte')
    }
    expect(text(riktig.html[0])).toContain('Kim Testsson')
  })

  it('har alla avsnitt i innehållsförteckningen, med rätt sidnummer', () => {
    const inne = text(exempel.html[1])
    for (const a of AVSNITT) {
      const nr = avsnittSida(exempel.sidor, a.typ)
      expect(nr).not.toBeNull()
      expect(inne).toContain(a.rubrik)
    }
    const n = exempel.sidor.length
    exempel.html.slice(1).forEach((s, i) => expect(text(s)).toContain(`${i + 2} / ${n}`))
  })

  it('"Personligt dokument" står i sidfoten', () => {
    for (const s of exempel.html.slice(1)) expect(text(s)).toContain('jobbcoach.ai · Personligt dokument')
  })

  it('inga tal av 100, inga procent, inga tankstreck', () => {
    const allt = text(exempel.html.join(''))
    expect(allt).not.toMatch(/av 100/)
    expect(allt).not.toMatch(/\d\s?%|procent/)
    expect(allt).not.toMatch(/[—–]/)
  })

  it('säger personlighetsdrag och nämner Big Five bara i Om testet', () => {
    const sidor = exempel.html.map(text)
    const omTestet = avsnittSida(exempel.sidor, 'omtestet')! - 1
    sidor.forEach((s, i) => {
      if (i !== omTestet) expect(s).not.toMatch(/Big Five/)
    })
    expect(sidor[omTestet]).toMatch(/Big Five/)
    expect(sidor.join(' ')).toMatch(/personlighetsdrag/)
  })

  it('Frågor du kan förvänta dig har varför, vad rekryteraren lyssnar efter och exemplet, utan skrivfält', () => {
    const fragor = exempel.sidor.map((s, i) => (s.typ === 'fragor' ? exempel.html[i] : '')).join('')
    const antal = exempel.data.vy.fragor.oppna.length
    expect(antal).toBeGreaterThanOrEqual(10)
    expect(antal).toBeLessThanOrEqual(13)
    expect(fragor.match(/Varför frågan kommer/g)?.length).toBe(antal)
    expect(fragor.match(/Rekryteraren lyssnar efter/g)?.length).toBe(antal)
    expect(fragor.match(/Exempel att ha redo/g)?.length).toBe(antal)
    expect(exempel.html.join('')).not.toMatch(/<input|<textarea|contenteditable/)
  })

  it('yrkesområdena har källa per område', () => {
    const yrken = exempel.data.vy.yrken.lista
    expect(yrken.length).toBeGreaterThan(0)
    for (const y of yrken) expect(y.kalla).toBeTruthy()
    const html = exempel.sidor.map((s, i) => (s.typ === 'yrken' ? exempel.html[i] : '')).join('')
    expect(html.match(/Underlag: /g)?.length).toBe(yrken.length)
  })

  it('frågorna och yrkesområdena ryms på två eller tre sidor var för Sara', () => {
    expect(delaFragor(exempel.data.vy.fragor.oppna).length).toBeLessThanOrEqual(3)
    expect(delaYrken(exempel.data.vy.yrken.lista).length).toBeLessThanOrEqual(3)
  })

  it('Sara: Vänlighet tydligt mer omtänksam, grön, tre saker som skiljer henne', () => {
    expect(exempel.data.nivaer.agreeableness).toBe('tydligtMer')
    expect(exempel.data.vy.farg.nyckel).toBe('gron')
    expect(exempel.data.vy.skiljer?.length).toBe(3)
  })

  it('namnet escapas', () => {
    const r = rapportSidorHtml({ ...sara, profil: { namn: '<b>Ada</b>', datum: null } })
    expect(r.html.join('')).not.toContain('<b>Ada</b>')
    expect(r.html.join('')).toContain('&lt;b&gt;Ada&lt;/b&gt;')
  })

  it('dokumentet för PDF:en har A4, typsnitten och inga externa hämtningar', () => {
    const html = rapportHtml({ ...sara, exempel: true }, { fontFace: "@font-face{font-family:'Rapport Serif';src:url(data:font/woff2;base64,AA==)}" })
    expect(html).toContain('@page{size:A4;margin:0}')
    expect(html).toContain('data:font/woff2')
    expect(html).not.toMatch(/https?:\/\//)
  })
})

describe('jämförelsen i Om testet', () => {
  it('följer normversionen (jamforelse.ts)', () => {
    expect(rapportJamforelse('svenska')).toMatch(/Våra egna svar vägs in i takt med att de kommer/)
    expect(rapportJamforelse('egnaDelvis')).toMatch(/För Utåtriktning och Vänlighet/)
    expect(rapportJamforelse('egna')).toMatch(/^Svaren från dem som gjort testet hos oss/)
    // Fördjupat räknas mot prior-2026-12a: bara svenska svar.
    expect(text(exempel.html[exempel.html.length - 1])).toContain('Våra egna svar vägs in i takt med att de kommer')
  })
})

describe('filnamnet', () => {
  it('bär datumet i svensk tid, aldrig namnet', () => {
    expect(rapportFilnamn('2026-12-14T23:30:00.000Z')).toBe('Personlighetsrapport-2026-12-15.pdf')
  })
})

describe('jämförelsekurvan: etiketterna krockar aldrig', () => {
  const P = (ord: string, z: number, tydligt = false) => ({ ord, z, tydligt })
  const PROFILER = {
    'tre tätt ihop längst till vänster (ägarens exempel)': [P('Rak', -2.3, true), P('Praktisk', -2.1, true), P('Flexibel', -1.9)],
    'tre tätt ihop längst till höger': [P('Omtänksam', 2.5, true), P('Eftertänksam', 2.4, true), P('Strukturerad', 2.6, true)],
    'två i mitten på samma punkt och en ute': [P('Lugn', 0.6), P('Nyfiken', 0.6), P('Utåtriktad', -2)],
    'spridda': [P('Rak', -1.5), P('Strukturerad', 0.9), P('Nyfiken', 2)],
    'en enda': [P('Omtänksam', 1.2, true)],
  }
  for (const [namn, punkter] of Object.entries(PROFILER)) {
    it(namn, () => {
      const l = jamforLayout(punkter)
      // Punkterna: hela, inom axeln och i samma ordning som z.
      const xs = l.punkter.map((p) => p.x)
      for (let i = 1; i < xs.length; i++) expect(xs[i] - xs[i - 1]).toBeGreaterThanOrEqual(14)
      for (const x of xs) expect(x).toBeGreaterThanOrEqual(10)
      for (const x of xs) expect(x).toBeLessThanOrEqual(410)
      // Etiketterna: inom ramen och inga överlapp på samma rad.
      for (const e of l.etiketter) {
        expect(e.x - e.bredd / 2).toBeGreaterThanOrEqual(10 - 0.01)
        expect(e.x + e.bredd / 2).toBeLessThanOrEqual(410 + 0.01)
      }
      for (let i = 0; i < l.etiketter.length; i++)
        for (let j = i + 1; j < l.etiketter.length; j++) {
          const a = l.etiketter[i]
          const b = l.etiketter[j]
          if (a.y !== b.y) continue
          expect(Math.abs(a.x - b.x)).toBeGreaterThanOrEqual(a.bredd / 2 + b.bredd / 2)
        }
      // Varje etikett har sin ledlinje till rätt punkt.
      l.etiketter.forEach((e, i) => expect(e.tillX).toBe(l.punkter[i].x))
      const svg = jamforSvg(punkter)
      for (const p of punkter) expect(svg).toContain(`>${p.ord}<`)
      expect(svg).toContain('DE FLESTA JOBBSÖKARE')
    })
  }
})

describe('färgsidans täthet', () => {
  const t = (n: number) => 'x'.repeat(n)
  it('kort text: vanlig sida (Saras exempel)', () => {
    expect(fargTathet([t(199), null, t(92), null, t(35), t(41)])).toBe('')
  })
  it('lång beskrivning, raden om gränsen och tre rader som inte syns i färgen: tätast', () => {
    expect(fargTathet([t(292), t(138), t(109), null, t(35), t(41)])).toBe('farg-tatast')
    expect(fargTathet([t(257), t(136), t(110), null, t(30), t(51)])).toBe('farg-tatast')
  })
  it('mittemellan med avslut: tät', () => {
    expect(fargTathet([t(179), null, t(83), t(104), t(43), t(60)])).toBe('farg-tat')
  })
})
