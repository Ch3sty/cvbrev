/**
 * Trappan (brief-nivakoll-saljkort-2026-12-04 avsnitt 4, alternativ 2 valt
 * av ägaren): en sammanhängande trappa i tre steg ritad som en kropp, en
 * kopparnål där hon står, en flagga där provets nivå börjar och en prickad
 * båge med avståndet dit. Samma ritfunktion i alla lägen (Nivåkollen,
 * målgången efter passet och grundnivåtestet), så att bilden aldrig glider isär.
 *
 * Ren SVG utan hooks och utan klientkod: den ritas på servern där vyn gör
 * det, och viewBox per läge ger höjden från första målningen. Geometrin
 * räknas i trappGeometri, som testerna läser direkt.
 */

import { nivaText } from '../resultat/delar'
import { avrundaNiva, EXPERT_GRANS, PROVETS_GRANS, trappstegFor, type Trappsteg } from '@/lib/tester/saljkort'

export type TrappanProps =
  | { lage: 'niva'; niva: number; fore?: number | null; idPrefix: string }
  | { lage: 'nivatest'; ratt: number; antal: number; sitter: boolean; regler: [string, string, string?]; idPrefix: string }

const BOTTEN = 196
const STEG = [
  { x0: 8, x1: 118, topp: 132 },
  { x0: 118, x1: 228, topp: 100 },
  { x0: 228, x1: 332, topp: 68 },
] as const
const FLAGGA_X = 128
const VIEWBOX_START: Record<Trappsteg, number> = { 1: 40, 2: 10, 3: -16 }
const DISP = "var(--font-sess-display), 'Schibsted Grotesk', Inter, system-ui, sans-serif"
const TEXT = 'Inter, system-ui, sans-serif'

/** Nålens x på ett steg för en andel 0 till 1 (4.1: lo = x0 + 24, steg 2 x0 + 44 förbi flaggan, hi = x1 − 18). */
export function nalX(steg: Trappsteg, andel: number): number {
  const s = STEG[steg - 1]
  const lo = s.x0 + (steg === 2 ? 44 : 24)
  const hi = s.x1 - 18
  const a = Math.min(1, Math.max(0, andel))
  return lo + a * (hi - lo)
}

/** Andelen av stegets spann: Grund (n − 1) / 3, Provets nivå (n − 4) / 3, Expert (n − 7) / 3. */
export function andelPaSteg(niva: number): number {
  const n = avrundaNiva(niva)
  const steg = trappstegFor(n)
  const bas = steg === 1 ? 1 : steg === 2 ? PROVETS_GRANS : EXPERT_GRANS
  return Math.min(1, Math.max(0, (n - bas) / 3))
}

/** Ungefärlig bredd i SVG-enheter för huvudtalet, så att det aldrig går utanför bildens vänsterkant. */
function talBredd(text: string, storlek: number): number {
  let w = 0
  for (const c of text) w += c === ',' ? 0.28 : c === ' ' ? 0.26 : /[0-9]/.test(c) ? 0.6 : 0.56
  return w * storlek - (text.length - 1)
}

export interface TrappGeometri {
  stegAntal: 2 | 3
  steg: Trappsteg
  bredd: number
  viewBox: string
  nal: { x: number; topp: number }
  fore: { x: number } | null
  tal: { text: string; x: number; y: number; anchor: 'end' | 'middle'; storlek: number }
  fran: { text: string; x: number; y: number } | null
  bage: { d: string; text: string } | null
  etiketter: { namn: string; spann: string }[]
  /** Spannet per steg i en eller två rader, så att det ryms på steget i 14,5 enheter. */
  spannRader: string[][]
  aria: string
}

/** Ryms texten på ett steg (cirka 100 enheter) i 14,5 enheter? */
const RYMS = (t: string) => t.length * 7.1 <= 100

/** Spannet i en rad, eller två rader delade vid ett mellanslag när det inte ryms (regelorden på grundnivåtestet). */
export function spannRader(t: string): string[] {
  if (RYMS(t) || !t.includes(' ')) return [t]
  const ord = t.split(' ')
  let basta: string[] = [t]
  let bastaMax = Infinity
  for (let i = 1; i < ord.length; i++) {
    const a = ord.slice(0, i).join(' ')
    const b = ord.slice(i).join(' ')
    const m = Math.max(a.length, b.length)
    if (m < bastaMax) {
      bastaMax = m
      basta = [a, b]
    }
  }
  return basta
}

/** All geometri och alla texter i trappan för ett läge. Ren funktion. */
export function trappGeometri(p: TrappanProps): TrappGeometri {
  if (p.lage === 'nivatest') {
    const stegAntal: 2 | 3 = p.regler[2] ? 3 : 2
    const text = `${p.ratt} av ${p.antal}`
    const storlek = 26
    // Andel 0,87 när grunden sitter, 0,5 annars (4.4). Talet får alltid plats till vänster.
    let x = nalX(1, p.sitter ? 0.87 : 0.5)
    x = Math.max(x, 20 + talBredd(text, storlek) + 4)
    const namn = ['Grund', 'Avancerad', 'Expert']
    const etiketter = namn.slice(0, stegAntal).map((n, i) => ({ namn: n, spann: p.regler[i] ?? '' }))
    const nasta = `Nästa är avancerad nivå, ${p.regler[1]}, provets nivå.`
    const overst = stegAntal === 3 ? ` Överst expertnivå, ${p.regler[2]}.` : ''
    const inledning = stegAntal === 3 ? 'Trappa i tre nivåer.' : 'Trappa i två nivåer.'
    const aria = p.sitter
      ? `${inledning} Du klarade grundnivån, ${p.regler[0]}, med ${text} rätt. ${nasta}${overst}`
      : `${inledning} Du har ${text} rätt på grundnivån, ${p.regler[0]}. ${nasta}${overst}`
    return {
      stegAntal,
      steg: 1,
      bredd: stegAntal === 3 ? 340 : 236,
      viewBox: `0 ${VIEWBOX_START[1]} ${stegAntal === 3 ? 340 : 236} ${198 - VIEWBOX_START[1]}`,
      nal: { x, topp: STEG[0].topp },
      fore: null,
      tal: { text, x: x - 20, y: STEG[0].topp - 10, anchor: 'end', storlek },
      fran: null,
      bage: p.sitter ? { d: bageBana(x), text: 'nästa' } : null,
      etiketter,
      spannRader: etiketter.map((e) => spannRader(e.spann)),
      aria,
    }
  }

  const n = avrundaNiva(p.niva)
  const steg = trappstegFor(n)
  const topp = STEG[steg - 1].topp
  const fore = p.fore != null ? avrundaNiva(p.fore) : null
  const text = nivaText(n)
  const franText = fore != null ? `från ${nivaText(fore)}` : null

  let x = nalX(steg, andelPaSteg(n))
  let foreX: number | null = null
  const foreSammaSteg = fore != null && trappstegFor(fore) === steg
  // Gick nivån ner står förra nålen till höger om dagens, annars till vänster.
  const ner = fore != null && fore > n
  const s0 = STEG[steg - 1]
  const lo = steg === 1 ? 20 + Math.max(talBredd(text, 32), franText ? talBredd(franText, 14.5) * 1.05 : 0) + 4 : s0.x0 + 12
  const hi = s0.x1 - 12
  // Steg 1: talet står till vänster om den vänstraste nålen. Låga nivåer
  // flyttar nålarna åt höger så att talet ryms; talen och aria bär exaktheten (4.1).
  if (steg === 1) x = Math.max(x, lo)
  if (foreSammaSteg) {
    // Förra nålen minst 16 enheter från dagens, så att båda syns (4.1).
    const naturlig = nalX(steg, andelPaSteg(fore!))
    if (ner) {
      foreX = Math.max(naturlig, x + 16)
      if (foreX > hi) {
        foreX = hi
        x = Math.min(x, hi - 16)
      }
    } else {
      foreX = Math.min(naturlig, x - 16)
      if (foreX < lo) {
        foreX = lo
        x = Math.max(x, lo + 16)
      }
    }
  }

  const vanstrast = foreX != null ? Math.min(x, foreX) : x
  const tal =
    steg === 1
      ? { text, x: vanstrast - 20, y: topp - (franText ? 30 : 10), anchor: 'end' as const, storlek: 32 }
      : { text, x, y: topp - (franText ? 58 : 50), anchor: 'middle' as const, storlek: 32 }
  const fran = franText ? { text: franText, x: steg === 1 ? vanstrast - 20 : x, y: topp - (steg === 1 ? 10 : 40) } : null

  const kvar = PROVETS_GRANS - n
  const bage = steg === 1 ? { d: bageBana(x), text: `${nivaText(kvar)} kvar` } : null

  let aria: string
  if (fore != null) {
    const riktning = n < fore ? 'Du gick från' : 'Du steg från'
    const stegOrd = steg === 1 ? 'på grundnivån' : steg === 2 ? 'på provets nivå' : 'på expertnivån'
    aria = `Trappa i tre steg. ${riktning} ${nivaText(fore)} till ${text} av 10 ${stegOrd}.${
      steg === 1 ? ` Provets nivå börjar vid 4, det är ${nivaText(kvar)} kvar. Expert från 7.` : steg === 2 ? ' Expert från 7.' : ''
    }`
  } else if (steg === 1) {
    aria = `Trappa i tre steg. Du står på grundnivån, nivå ${text} av 10. Provets nivå börjar vid 4, det är ${nivaText(kvar)} kvar. Expert från 7.`
  } else if (steg === 2) {
    aria = `Trappa i tre steg. Du står på provets nivå, ${text} av 10. Expert från 7.`
  } else {
    aria = `Trappa i tre steg. Du står på expertnivån, ${text} av 10, över provets nivå.`
  }

  return {
    stegAntal: 3,
    steg,
    bredd: 340,
    viewBox: `0 ${VIEWBOX_START[steg]} 340 ${198 - VIEWBOX_START[steg]}`,
    nal: { x, topp },
    fore: foreX != null ? { x: foreX } : null,
    tal,
    fran,
    bage,
    etiketter: [
      { namn: 'Grund', spann: 'under 4' },
      { namn: 'Provets nivå', spann: 'från 4' },
      { namn: 'Expert', spann: 'från 7' },
    ],
    spannRader: [['under 4'], ['från 4'], ['från 7']],
    aria,
  }
}

/** Bågen från nålen upp till flaggan (4.1): kvadratisk Bézier, kontrollpunkten 34 över den högsta änden. */
function bageBana(nalx: number): string {
  const x1 = nalx + 4
  const y1 = STEG[0].topp - 44
  const x2 = 121
  const y2 = 70
  const cx = (x1 + x2) / 2 - 2
  const cy = Math.min(y1, y2) - 34
  return `M${r(x1)} ${y1}Q${r(cx)} ${cy} ${x2} ${y2}`
}

const r = (v: number) => Math.round(v * 10) / 10

/** Kroppens bana: rundade yttre hörn (radie 12 upptill, 10 nedtill), raka inre hörn. */
function kroppBana(stegAntal: 2 | 3): string {
  return stegAntal === 3
    ? 'M18 196Q8 196 8 186V144Q8 132 20 132H118V112Q118 100 130 100H228V80Q228 68 240 68H320Q332 68 332 80V186Q332 196 322 196Z'
    : 'M18 196Q8 196 8 186V144Q8 132 20 132H118V112Q118 100 130 100H216Q228 100 228 112V186Q228 196 218 196Z'
}

function Nal({ x, topp, blek }: { x: number; topp: number; blek?: boolean }) {
  const d = `M${r(x)} ${topp}C${r(x - 4)} ${topp - 8} ${r(x - 12)} ${topp - 14} ${r(x - 12)} ${topp - 23}A12 12 0 1 1 ${r(x + 12)} ${topp - 23}C${r(x + 12)} ${topp - 14} ${r(x + 4)} ${topp - 8} ${r(x)} ${topp}Z`
  return (
    <g data-nal={blek ? 'fore' : 'nu'}>
      {blek ? null : <ellipse cx={r(x)} cy={topp + 1} rx="10" ry="3" style={{ fill: 'var(--trappa-klack)' }} opacity=".28" />}
      <path d={d} strokeWidth="2" strokeLinejoin="round" style={blek ? { fill: 'var(--trappa-fore)', stroke: 'var(--trappa-fore-kant)' } : { fill: 'var(--koppar)', stroke: 'var(--trappa-koppar-kant)' }} />
      <circle cx={r(x)} cy={topp - 23} r="4.6" fill="#fff" />
    </g>
  )
}

const STEG_FARG = [
  { yta: 'var(--trappa-1)', steg: 'var(--trappa-1-steg)', spann: 'var(--trappa-text-mjuk-1)' },
  { yta: 'var(--trappa-2)', steg: 'var(--trappa-2-steg)', spann: 'var(--trappa-text-mjuk)' },
  { yta: 'var(--trappa-3)', steg: 'var(--trappa-3-steg)', spann: 'var(--trappa-text-mjuk)' },
]

export default function Trappan(p: TrappanProps) {
  const g = trappGeometri(p)
  const clip = `${p.idPrefix}-trappa`
  const steg = STEG.slice(0, g.stegAntal)
  return (
    <svg viewBox={g.viewBox} role="img" aria-label={g.aria} className="sk-trappa" data-trappa={g.steg} data-trappa-lage={p.lage}>
      <defs>
        <clipPath id={clip}>
          <path d={kroppBana(g.stegAntal)} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        {steg.map((s, i) => (
          <g key={i}>
            <rect x={s.x0} y={s.topp} width={s.x1 - s.x0} height={BOTTEN - s.topp} style={{ fill: STEG_FARG[i].yta }} />
            <rect x={s.x0} y={s.topp} width={s.x1 - s.x0} height="10" style={{ fill: STEG_FARG[i].steg }} />
          </g>
        ))}
        <rect x="0" y="189" width="340" height="7" style={{ fill: 'var(--trappa-klack)' }} />
      </g>
      {steg.map((s, i) => {
        const rader = g.spannRader[i]
        // Två rader spann: namnen flyttas upp lika mycket på alla steg, så att de står i linje.
        const tva = g.spannRader.some((r) => r.length > 1)
        return (
          <g key={`t${i}`} textAnchor="middle" fontSize="14.5">
            <text x={(s.x0 + s.x1) / 2} y={tva ? 156 : 165} fontWeight="800" fill="#fff" style={{ fontFamily: DISP }}>
              {g.etiketter[i].namn}
            </text>
            {rader.map((rad, j) => (
              <text key={j} x={(s.x0 + s.x1) / 2} y={(tva ? 171 : 181) + j * 15} fontWeight="500" style={{ fill: STEG_FARG[i].spann, fontFamily: TEXT }}>
                {rad}
              </text>
            ))}
          </g>
        )
      })}
      <path d={`M${FLAGGA_X} 100V58`} strokeWidth="3" strokeLinecap="round" style={{ stroke: 'var(--trappa-stang)' }} />
      <path d={`M${FLAGGA_X + 1.5} 58h24l-6 7 6 7h-24z`} strokeWidth="1.5" strokeLinejoin="round" style={{ fill: 'var(--koppar)', stroke: 'var(--trappa-koppar-kant)' }} />
      {g.fore ? <Nal x={g.fore.x} topp={g.nal.topp} blek /> : null}
      <Nal x={g.nal.x} topp={g.nal.topp} />
      {g.bage ? (
        <g data-bage="">
          <path d={g.bage.d} fill="none" strokeWidth="3.5" strokeDasharray="0.1 7.5" strokeLinecap="round" style={{ stroke: 'var(--koppar)' }} />
          <path d="M113 67l8 3 -1.5-8.5" fill="none" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" style={{ stroke: 'var(--koppar)' }} />
          <text x="160" y="70" fontSize="15" fontWeight="800" paintOrder="stroke" strokeWidth="5" strokeLinejoin="round" style={{ fill: 'var(--trappa-kvar)', stroke: 'var(--papper)', fontFamily: DISP }}>
            {g.bage.text}
          </text>
        </g>
      ) : null}
      <text
        x={r(g.tal.x)}
        y={g.tal.y}
        textAnchor={g.tal.anchor}
        fontSize={g.tal.storlek}
        fontWeight="800"
        letterSpacing="-1"
        style={{ fill: 'var(--trappa-tal)', fontFamily: DISP }}
        data-trappa-tal=""
      >
        {g.tal.text}
      </text>
      {g.fran ? (
        <text x={r(g.fran.x)} y={g.fran.y} textAnchor={g.tal.anchor} fontSize="14.5" fontWeight="600" style={{ fill: 'var(--sess-res-sub)', fontFamily: TEXT }}>
          {g.fran.text}
        </text>
      ) : null}
    </svg>
  )
}
