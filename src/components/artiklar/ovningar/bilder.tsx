/**
 * Figurerna i de enkla övningarna, ritade på servern. `serie:3|8|?` är en rad
 * rutor. Det figurerna visar står också som text i övningen eller i
 * aria-label.
 */
import type { ReactNode } from 'react'

const M = '#171C38'
const L = '#93A0EC'
const O = '#E07A2F'

const FORM: Record<string, ReactNode> = {
  cirkel: <circle cx="24" cy="24" r="15" fill={M} />,
  kvadrat: <rect x="10" y="10" width="28" height="28" rx="2" fill={M} />,
  triangel: <path d="M24 8l17 30H7z" fill={M} />,
  stjarna: <path d="M24 6l5.3 11.6 12.7 1.5-9.4 8.6 2.5 12.5L24 34l-11.1 6.2 2.5-12.5L6 19.1l12.7-1.5z" fill={M} />,
}

function Serie({ delar }: { delar: string[] }) {
  return (
    <div className="yt-serie" role="img" aria-label={`Raden ${delar.map((d) => (d === '?' ? 'frågetecken' : d)).join(', ')}`}>
      {delar.map((d, i) => (
        <b key={i} data-tom={d === '?' ? '' : undefined}>
          {d}
        </b>
      ))}
    </div>
  )
}

function Prickmatris() {
  const antal = [2, 3, 4, 3, 4, 5, 4, 5, 0]
  const plats: Record<number, [number, number][]> = {
    2: [[16, 24], [32, 24]],
    3: [[24, 14], [15, 32], [33, 32]],
    4: [[15, 15], [33, 15], [15, 33], [33, 33]],
    5: [[13, 13], [35, 13], [24, 24], [13, 35], [35, 35]],
  }
  return (
    <div className="yt-rutor" data-kol="3" role="img" aria-label="Matris med tre rader. Rad 1 har två, tre och fyra prickar. Rad 2 har tre, fyra och fem. Rad 3 har fyra, fem och ett frågetecken.">
      {antal.map((n, i) => (
        <span key={i} data-tom={n ? undefined : ''}>
          {n ? (
            <svg viewBox="0 0 48 48" aria-hidden="true">
              {plats[n].map(([x, y], k) => (
                <circle key={k} cx={x} cy={y} r="5.5" fill={M} />
              ))}
            </svg>
          ) : (
            '?'
          )}
        </span>
      ))}
    </div>
  )
}

function Ell() {
  return (
    <svg className="yt-rit" viewBox="0 0 220 150" role="img" aria-label="Ett L med den långa delen uppåt och foten åt höger, och en pil som visar ett kvarts varv medurs">
      <path d="M62 20h26v84h44v26H62z" fill={L} stroke={M} strokeWidth="3" strokeLinejoin="round" />
      <path d="M138 34a48 48 0 0 1 40 40" fill="none" stroke={O} strokeWidth="5" strokeLinecap="round" />
      <path d="M190 62l-11 14-14-11" fill="none" stroke={O} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Tarning() {
  return (
    <svg className="yt-rit" viewBox="0 0 220 176" role="img" aria-label="En tärning med ettan uppåt och tvåan mot dig. Sidan till höger visas utan prickar.">
      <g stroke={M} strokeWidth="3" strokeLinejoin="round">
        <path d="M50 56h92v92H50z" fill="#fff" />
        <path d="M50 56l36-32h92l-36 32z" fill="#F1F3FC" />
        <path d="M142 56l36-32v92l-36 32z" fill="#C9D1F6" />
      </g>
      <ellipse cx="114" cy="40" rx="11" ry="6" fill={M} />
      <circle cx="74" cy="80" r="8.5" fill={M} />
      <circle cx="118" cy="124" r="8.5" fill={M} />
    </svg>
  )
}

function Kompass() {
  const T = ({ x, y, t }: { x: number; y: number; t: string }) => (
    <text x={x} y={y} textAnchor="middle" fontSize="17" fontWeight="700" fill={M}>
      {t}
    </text>
  )
  return (
    <svg className="yt-rit" viewBox="-14 0 248 176" role="img" aria-label="En kompass med norr uppåt, öster åt höger, söder nedåt och väster åt vänster. Pilen pekar mot norr.">
      <circle cx="110" cy="88" r="54" fill="#fff" stroke={L} strokeWidth="4" />
      <T x={110} y={24} t="Norr" />
      <T x={200} y={94} t="Öster" />
      <T x={110} y={164} t="Söder" />
      <T x={20} y={94} t="Väster" />
      <path d="M110 120V58M96 72l14-15 14 15" fill="none" stroke={O} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Kod() {
  const Rad = ({ namn, former, nr }: { namn: string; former: string[]; nr?: boolean }) => (
    <div>
      <b>{namn}</b>
      {former.map((f, i) => (
        <span key={i}>
          <svg viewBox="0 0 48 48" aria-hidden="true">
            {FORM[f]}
          </svg>
          {nr ? <i>{i + 1}</i> : null}
        </span>
      ))}
    </div>
  )
  return (
    <div className="yt-kod" role="img" aria-label="Indata: 1 cirkel, 2 kvadrat, 3 triangel, 4 stjärna. Utdata: triangel, cirkel, stjärna, kvadrat.">
      <Rad namn="Indata" former={['cirkel', 'kvadrat', 'triangel', 'stjarna']} nr />
      <Rad namn="Utdata" former={['triangel', 'cirkel', 'stjarna', 'kvadrat']} />
    </div>
  )
}

function Rutnat() {
  const r = ['cirkel', 'kvadrat', '', '', '', '', 'cirkel', '?', '', '', '', 'cirkel', '', '', '', 'triangel']
  return (
    <div className="yt-rutor" data-kol="4" role="img" aria-label="Rutnät med fyra rader och fyra kolumner. Rad 1: cirkel, kvadrat, tom, tom. Rad 2: tom, tom, cirkel, frågetecken. Rad 3: tom, tom, tom, cirkel. Rad 4: tom, tom, tom, triangel.">
      {r.map((f, i) => (
        <span key={i} data-tom={f === '?' ? '' : undefined}>
          {f === '?' ? (
            '?'
          ) : f ? (
            <svg viewBox="0 0 48 48" aria-hidden="true">
              {FORM[f]}
            </svg>
          ) : null}
        </span>
      ))}
    </div>
  )
}

/** Hörnen i ordningen övre vänstra, övre högra, nedre högra, nedre vänstra. */
const HORN: [number, number][] = [[13, 13], [35, 13], [35, 35], [13, 35]]
export function PrickHorn({ i }: { i: number }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <rect x="3" y="3" width="42" height="42" rx="3" fill="#fff" stroke={M} strokeWidth="2.5" />
      <circle cx={HORN[i][0]} cy={HORN[i][1]} r="5" fill={M} />
    </svg>
  )
}

function Prickrad() {
  return (
    <div className="yt-rutor" data-kol="4" data-rad="" role="img" aria-label="Tre figurer och ett frågetecken. Pricken står i övre vänstra, övre högra och nedre högra hörnet.">
      {[0, 1, 2].map((i) => (
        <span key={i}>
          <PrickHorn i={i} />
        </span>
      ))}
      <span data-tom="">?</span>
    </div>
  )
}

const BILD: Record<string, () => ReactNode> = { prickmatris: Prickmatris, ell: Ell, tarning: Tarning, kompass: Kompass, kod: Kod, rutnat: Rutnat, prickrad: Prickrad }

export default function OvningBild({ bild }: { bild: string }) {
  if (bild.startsWith('serie:')) return <Serie delar={bild.slice(6).split('|')} />
  const B = BILD[bild]
  if (!B) throw new Error(`ovningar: bilden ${bild} finns inte`)
  return <B />
}
