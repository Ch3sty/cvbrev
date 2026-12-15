/**
 * Verktygssidans egna bilder, ritade av ur skissen
 * docs/design/verktyg-personlighetstest-2026-12/skiss-verktyg-personlighetstest.html.
 * Ren svg som serverrenderas. Färger ur sidans tokens där bilden ska följa
 * ljust och mörkt läge, fasta toner där skissen har fasta toner.
 * Alla bilder är dekor (aria-hidden) om inget annat sägs: texten bredvid bär innehållet.
 */

import type { Faktor } from '@/lib/personlighet/typer'

/* ------------------------------------------------ personlighetsdragens bilder */

export function DragIkon({ faktor, storlek = 32 }: { faktor: Faktor; storlek?: number }) {
  return (
    <svg width={storlek} height={storlek} viewBox="0 0 32 32" aria-hidden="true">
      <DragTeckning faktor={faktor} />
    </svg>
  )
}

function DragTeckning({ faktor }: { faktor: Faktor }) {
  return (
    <>
      {faktor === 'conscientiousness' ? (
        <>
          <rect x="6" y="5" width="20" height="23" rx="4" fill="#3B4790" />
          <rect x="11" y="3" width="10" height="5" rx="2" fill="#E07A2F" />
          <path d="M10 15l3 3 6-6" stroke="#fff" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10 23h12" stroke="#93A0EC" strokeWidth="2.4" strokeLinecap="round" />
        </>
      ) : faktor === 'extraversion' ? (
        <>
          <circle cx="16" cy="16" r="11" fill="#DFE3F6" />
          <path d="M10 18c2 3 10 3 12 0" stroke="#3B4790" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M10.5 13.5h3M18.5 13.5h3" stroke="#3B4790" strokeWidth="2.5" strokeLinecap="round" />
        </>
      ) : faktor === 'stability' ? (
        <>
          <circle cx="16" cy="16" r="12" fill="#DFE3F6" />
          <path d="M6 19c3-3 6 3 10 0s7 3 10 0" stroke="#3B4790" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <path d="M8 13c3-2 6 2 8 0s5 2 8 0" stroke="#93A0EC" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </>
      ) : faktor === 'agreeableness' ? (
        <>
          <path d="M16 27s-10-6-10-13a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 7-10 13-10 13z" fill="#E07A2F" />
          <path d="M16 27s-10-6-10-13a5.5 5.5 0 0 1 10-3" fill="#F4B98A" />
        </>
      ) : (
        <>
          <path d="M16 4a9 9 0 0 0-5 16.5V24h10v-3.5A9 9 0 0 0 16 4z" fill="#F4B98A" />
          <rect x="11.5" y="25" width="9" height="3.5" rx="1.5" fill="#3B4790" />
          <path d="M13 15l3 3 3-3" stroke="#A8491A" strokeWidth="2" fill="none" strokeLinecap="round" />
        </>
      )}
    </>
  )
}

/** Sexkanten runt ett personlighetsdrag: sex delar i det fördjupade testet. */
export function Sexkant({ faktor }: { faktor: Faktor }) {
  const delar = [
    'M32 10 L32 2 A30 30 0 0 1 56.3 14.4 L49.8 19.1 A22 22 0 0 0 32 10Z',
    'M51.1 21 L58 17 A30 30 0 0 1 59.4 44.2 L52.1 40.9 A22 22 0 0 0 51.1 21Z',
    'M51.1 43 L58 47 A30 30 0 0 1 35.1 61.8 L34.3 53.9 A22 22 0 0 0 51.1 43Z',
    'M32 54 L32 62 A30 30 0 0 1 7.7 49.6 L14.2 44.9 A22 22 0 0 0 32 54Z',
    'M12.9 43 L6 47 A30 30 0 0 1 4.6 19.8 L11.9 23.1 A22 22 0 0 0 12.9 43Z',
    'M12.9 21 L6 17 A30 30 0 0 1 28.9 2.2 L29.7 10.1 A22 22 0 0 0 12.9 21Z',
  ]
  return (
    <svg className="pt-sexkant" viewBox="0 0 64 64" aria-hidden="true">
      {delar.map((d, i) => (
        <path key={d} d={d} fill={i % 2 ? '#93A0EC' : '#F4B98A'} opacity={[0.55, 0.7, 0.85][i % 3]} />
      ))}
      <circle cx="32" cy="32" r="18" fill="#F5F6FC" />
      <svg x="18" y="18" width="28" height="28" viewBox="0 0 32 32">
        <DragTeckning faktor={faktor} />
      </svg>
    </svg>
  )
}

/* ------------------------------------------------ trappans pall */

/** Tre trappsteg, det aktuella ifyllt. Stiger som trappan. */
export function Trappsteg({ steg }: { steg: 0 | 1 | 2 }) {
  const h = [22, 38, 54]
  return (
    <svg className="pt-pall-trappa" viewBox="0 0 84 60" aria-hidden="true">
      {h.map((hh, i) => (
        <rect
          key={i}
          x={i * 28 + 2}
          y={58 - hh}
          width="24"
          height={hh}
          rx="6"
          className={i === steg ? 'pt-ts-nu' : i < steg ? 'pt-ts-fore' : 'pt-ts-efter'}
        />
      ))}
      <circle cx={steg * 28 + 14} cy={58 - h[steg] - 9} r="6" className="pt-ts-prick" />
    </svg>
  )
}

/** Pallens bild: kort som staplas, fler ju fler påståenden. */
export function Kortbunt({ antal }: { antal: 1 | 2 | 3 }) {
  return (
    <svg className="pt-pall-bunt" viewBox="0 0 96 84" aria-hidden="true">
      {antal >= 3 ? <rect x="30" y="6" width="54" height="68" rx="9" className="pt-bunt-bak2" transform="rotate(10 57 40)" /> : null}
      {antal >= 2 ? <rect x="22" y="8" width="54" height="68" rx="9" className="pt-bunt-bak" transform="rotate(4 49 42)" /> : null}
      <rect x="12" y="10" width="54" height="68" rx="9" className="pt-bunt-fram" transform="rotate(-4 39 44)" />
      <g transform="rotate(-4 39 44)">
        <rect x="20" y="22" width="30" height="5" rx="2.5" className="pt-bunt-rad" />
        <rect x="20" y="31" width="22" height="5" rx="2.5" className="pt-bunt-rad pt-bunt-svag" />
        <g transform="translate(20 50)">
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={i * 8 + 3} cy="3" r="3" className={i === 3 ? 'pt-bunt-val' : 'pt-bunt-ring'} />
          ))}
        </g>
      </g>
    </svg>
  )
}

/* ------------------------------------------------ så fungerar det */

export function StegBild({ nr }: { nr: 1 | 2 | 4 }) {
  if (nr === 1) {
    return (
      <svg width="170" height="70" viewBox="0 0 170 70" aria-hidden="true">
        <path d="M14 35H156" stroke="var(--kant-stark)" strokeWidth="3" />
        <circle cx="18" cy="35" r="14" fill="var(--papper)" stroke="var(--ton-ink)" strokeWidth="3" />
        <circle cx="52" cy="35" r="11" fill="var(--papper)" stroke="var(--ton-ink)" strokeWidth="3" />
        <circle cx="85" cy="35" r="8" fill="var(--papper)" stroke="var(--kant-stark)" strokeWidth="3" />
        <circle cx="118" cy="35" r="11" fill="var(--koppar)" stroke="var(--koppar-ink)" strokeWidth="3" />
        <circle cx="152" cy="35" r="14" fill="var(--papper)" stroke="#E07A2F" strokeWidth="3" />
        <path d="M113 35l4 4 7-8" stroke="#fff" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      </svg>
    )
  }
  if (nr === 2) {
    const band = [96, 16, 78, 56, 50]
    const prick = [126, 46, 108, 86, 80]
    return (
      <svg width="170" height="84" viewBox="0 0 170 84" aria-hidden="true">
        {band.map((x, i) => (
          <g key={i}>
            <rect x="10" y={8 + i * 16} width="150" height="9" rx="4.5" fill="var(--pers-kurva)" />
            <rect x={x} y={8 + i * 16} width="60" height="9" rx="4.5" fill="var(--pers-spann)" />
            <circle cx={prick[i]} cy={12.5 + i * 16} r="6" fill="#E07A2F" />
          </g>
        ))}
      </svg>
    )
  }
  return (
    <svg width="100" height="100" viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="38" fill="none" stroke="var(--pers-kurva)" strokeWidth="12" />
      <circle cx="50" cy="50" r="38" fill="none" stroke="var(--positiv)" strokeWidth="12" strokeLinecap="round" strokeDasharray="239 239" transform="rotate(-90 50 50)" />
      <circle cx="50" cy="50" r="38" fill="none" stroke="var(--ton-ink)" strokeWidth="12" strokeDasharray="95 239" transform="rotate(-90 50 50)" />
      <text x="50" y="58" textAnchor="middle" fontFamily="Schibsted Grotesk, sans-serif" fontWeight="900" fontSize="26" fill="var(--ink-1)">
        50
      </text>
    </svg>
  )
}

/* ------------------------------------------------ omvända påståenden */

export function OmvandBild() {
  return (
    <svg viewBox="0 0 380 150" width="100%" aria-hidden="true">
      <rect x="0" y="8" width="380" height="44" rx="12" fill="var(--golv)" />
      <text x="16" y="36" fontFamily="Schibsted Grotesk, sans-serif" fontWeight="800" fontSize="15" fill="var(--ink-1)">
        ”Jag oroar mig lätt över saker.”
      </text>
      <g transform="translate(16 74)">
        <rect width="128" height="34" rx="17" fill="var(--koppar)" />
        <text x="64" y="22" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="13" fill="#1A1206">
          5 Stämmer helt
        </text>
      </g>
      <path d="M152 91h44" stroke="var(--ink-3)" strokeWidth="2.4" strokeDasharray="4 4" />
      <path d="M192 85l8 6-8 6" fill="none" stroke="var(--ink-3)" strokeWidth="2.4" strokeLinecap="round" />
      <text x="212" y="80" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="11" fill="var(--ink-3)" letterSpacing="1">
        STABILITET
      </text>
      <rect x="212" y="88" width="152" height="8" rx="4" fill="var(--pers-kurva)" />
      <circle cx="236" cy="92" r="8" fill="#E07A2F" stroke="var(--papper)" strokeWidth="3" />
      <text x="212" y="116" fontFamily="Inter, sans-serif" fontSize="11" fill="var(--ink-3)">
        lägre värde
      </text>
      <text x="364" y="116" textAnchor="end" fontFamily="Inter, sans-serif" fontSize="11" fill="var(--ink-3)">
        högre
      </text>
      <text x="16" y="140" fontFamily="Inter, sans-serif" fontSize="12" fill="var(--ink-2)">
        Ett högt svar på ett omvänt påstående sänker värdet.
      </text>
    </svg>
  )
}

/* ------------------------------------------------ modellen */

export function SkalaBild() {
  return (
    <svg viewBox="0 0 440 190" aria-hidden="true">
      <path d="M20 150 C 120 150, 150 30, 220 30 S 320 150, 420 150 Z" fill="var(--pers-kurva)" />
      <path d="M150 150 C 170 100, 190 32, 220 30 S 270 100, 290 150 Z" fill="var(--pers-spann)" />
      <line x1="20" y1="150" x2="420" y2="150" stroke="var(--kant-stark)" strokeWidth="3" strokeLinecap="round" />
      <text x="220" y="100" textAnchor="middle" fontFamily="Schibsted Grotesk, sans-serif" fontWeight="800" fontSize="17" fill="var(--ink-1)">
        De flesta
      </text>
      <text x="20" y="176" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="13" fill="var(--ink-2)">
        Låg
      </text>
      <text x="420" y="176" textAnchor="end" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="13" fill="var(--ink-2)">
        Hög
      </text>
      {[40, 304].map((x) => (
        <g key={x} transform={`translate(${x} 60)`}>
          <rect width="96" height="30" rx="15" fill="var(--papper)" stroke="var(--kant-stark)" strokeWidth="1.5" />
          <text x="48" y="20" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="700" fill="var(--ton-ink)">
            egen styrka
          </text>
        </g>
      ))}
    </svg>
  )
}

export function VandBild() {
  return (
    <svg viewBox="0 0 440 170" aria-hidden="true">
      <text x="20" y="26" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="12" letterSpacing="1" fill="var(--ink-3)">
        I FORSKNINGEN: NEUROTICISM
      </text>
      <rect x="20" y="38" width="400" height="14" rx="7" fill="var(--pers-kurva)" />
      <text x="20" y="72" fontFamily="Inter, sans-serif" fontSize="12" fill="var(--ink-2)">
        lugn
      </text>
      <text x="420" y="72" textAnchor="end" fontFamily="Inter, sans-serif" fontSize="12" fill="var(--ink-2)">
        reagerar starkt
      </text>
      <path d="M220 78 C 250 88, 250 98, 220 106" fill="none" stroke="var(--koppar)" strokeWidth="3" strokeLinecap="round" />
      <path d="M226 100l-7 6 9 3" fill="none" stroke="var(--koppar)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <text x="262" y="97" fontFamily="Schibsted Grotesk, sans-serif" fontWeight="800" fontSize="14" fill="var(--koppar-ink)">
        samma skala, vänd
      </text>
      <text x="20" y="126" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="12" letterSpacing="1" fill="var(--ink-3)">
        HOS OSS: KÄNSLOMÄSSIG STABILITET
      </text>
      <rect x="20" y="136" width="400" height="14" rx="7" fill="var(--ton)" />
      <rect x="300" y="136" width="120" height="14" rx="7" fill="var(--ton-ink)" />
      <text x="20" y="166" fontFamily="Inter, sans-serif" fontSize="12" fill="var(--ink-2)">
        reagerar starkt
      </text>
      <text x="420" y="166" textAnchor="end" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="12" fill="var(--ink-1)">
        lugn under press
      </text>
    </svg>
  )
}

export function IpipBild() {
  return (
    <svg viewBox="0 0 440 150" aria-hidden="true">
      <g transform="translate(24 18)">
        <rect x="16" y="14" width="120" height="96" rx="14" fill="var(--ton)" transform="rotate(-6 76 62)" />
        <rect x="8" y="6" width="120" height="96" rx="14" fill="var(--pers-kurva)" />
        <rect x="0" y="0" width="120" height="96" rx="14" fill="var(--papper)" stroke="var(--kant-stark)" strokeWidth="1.5" />
        <text x="60" y="44" textAnchor="middle" fontFamily="Schibsted Grotesk, sans-serif" fontWeight="900" fontSize="24" fill="var(--ton-ink)">
          IPIP
        </text>
        <text x="60" y="66" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="11" fill="var(--ink-3)">
          fri att använda
        </text>
      </g>
      <path d="M176 70h70" stroke="var(--ink-3)" strokeWidth="2.6" strokeDasharray="5 5" />
      <path d="M240 62l9 8-9 8" fill="none" stroke="var(--ink-3)" strokeWidth="2.6" strokeLinecap="round" />
      <text x="211" y="56" textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight="700" fontSize="11" fill="var(--ink-3)">
        översatt
      </text>
      <g transform="translate(270 22)">
        <rect width="150" height="96" rx="14" fill="var(--papper)" stroke="var(--kant-stark)" strokeWidth="1.5" />
        <text x="16" y="34" fontFamily="Schibsted Grotesk, sans-serif" fontWeight="800" fontSize="14" fill="var(--ink-1)">
          Jag bryr mig
        </text>
        <text x="16" y="52" fontFamily="Schibsted Grotesk, sans-serif" fontWeight="800" fontSize="14" fill="var(--ink-1)">
          genuint om …
        </text>
        <g transform="translate(16 66)">
          {[0, 1, 2, 3, 4].map((i) => (
            <circle key={i} cx={6 + i * 18} cy="6" r="6" fill={i === 3 ? '#E07A2F' : 'var(--ton)'} />
          ))}
        </g>
        <text x="134" y="26" textAnchor="end" fontFamily="Inter, sans-serif" fontWeight="800" fontSize="11" fill="var(--koppar-ink)">
          SV
        </text>
      </g>
    </svg>
  )
}

/* ------------------------------------------------ användningarna */

export function YrkenBild() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
      <rect x="8" y="20" width="48" height="34" rx="8" fill="#2F7D5B" />
      <path d="M24 20v-5a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v5" fill="none" stroke="#2F7D5B" strokeWidth="4" />
      <path d="M32 27l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" fill="#F6B73C" />
    </svg>
  )
}

export function FragaBild() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
      <path d="M10 10h40a6 6 0 0 1 6 6v22a6 6 0 0 1-6 6H30l-12 10V44h-8a6 6 0 0 1-6-6V16a6 6 0 0 1 6-6z" fill="#3B4790" />
      <path d="M25 22a5 5 0 1 1 7 4.6c-1.5.7-2 1.6-2 3" fill="none" stroke="#F4B98A" strokeWidth="4" strokeLinecap="round" />
      <circle cx="30" cy="36" r="2.6" fill="#F4B98A" />
    </svg>
  )
}

export function SortIkon({ typ }: { typ: 'bigfive' | 'typ' | 'farg' | 'yrke' }) {
  if (typ === 'bigfive') {
    return (
      <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
        {[10, 19, 28, 37].map((y) => (
          <path key={y} d={`M6 ${y}H42`} stroke="var(--pers-kurva)" strokeWidth="4" strokeLinecap="round" />
        ))}
        {[
          [30, 10],
          [14, 19],
          [26, 28],
          [20, 37],
        ].map(([x, y]) => (
          <circle key={y} cx={x} cy={y} r="4" fill="#E07A2F" />
        ))}
      </svg>
    )
  }
  if (typ === 'typ') {
    return (
      <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
        <rect x="6" y="6" width="15" height="15" rx="4" fill="var(--ton-ink)" />
        <rect x="27" y="6" width="15" height="15" rx="4" fill="var(--ton-ink)" opacity=".55" />
        <rect x="6" y="27" width="15" height="15" rx="4" fill="var(--ton-ink)" opacity=".55" />
        <rect x="27" y="27" width="15" height="15" rx="4" fill="var(--ton-ink)" opacity=".3" />
      </svg>
    )
  }
  if (typ === 'farg') {
    return (
      <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
        <rect x="5" y="5" width="18" height="18" rx="5" fill="#3B9467" />
        <rect x="25" y="5" width="18" height="18" rx="5" fill="#E9B330" />
        <rect x="5" y="25" width="18" height="18" rx="5" fill="#3F6DB5" />
        <rect x="25" y="25" width="18" height="18" rx="5" fill="#D4553E" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
      <path d="M6 18L24 9l18 9-18 9z" fill="var(--ton-ink)" />
      <path d="M13 22v9c3 4 19 4 22 0v-9" fill="none" stroke="var(--ton-ink)" strokeWidth="3.5" />
      <path d="M42 18v12" stroke="#E07A2F" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  )
}

/* ------------------------------------------------ leverantörernas tid */

export function TidRing({ andel, start = -90 }: { andel: number; start?: number }) {
  const omkrets = 113.1
  return (
    <svg viewBox="0 0 46 46" aria-hidden="true">
      <circle cx="23" cy="23" r="18" fill="none" stroke="var(--pers-kurva)" strokeWidth="7" />
      <circle cx="23" cy="23" r="18" fill="none" stroke="var(--ton-ink)" strokeWidth="7" strokeDasharray={`${(andel * omkrets).toFixed(1)} ${omkrets}`} transform={`rotate(${start} 23 23)`} />
    </svg>
  )
}

/* ------------------------------------------------ det här sparas */

/** Fyra scener, en per rad i rutan. Ägarens lydelse står bredvid, bilderna bär inget eget påstående. */
export function SparasBild({ nr }: { nr: 0 | 1 | 2 | 3 }) {
  if (nr === 0) {
    // Sju dygn: en kalender med sju rutor där den sista är strödd, och en papperskorg.
    return (
      <svg viewBox="0 0 120 96" aria-hidden="true">
        <rect x="8" y="14" width="78" height="66" rx="12" fill="var(--papper)" stroke="var(--kant-stark)" strokeWidth="2" />
        <rect x="8" y="14" width="78" height="18" rx="12" fill="var(--ton-ink)" />
        <rect x="8" y="24" width="78" height="8" fill="var(--ton-ink)" />
        <circle cx="26" cy="12" r="4" fill="var(--ton-ink)" />
        <circle cx="68" cy="12" r="4" fill="var(--ton-ink)" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <rect
            key={i}
            x={16 + (i % 4) * 16}
            y={40 + Math.floor(i / 4) * 16}
            width="12"
            height="12"
            rx="3"
            fill={i === 6 ? 'var(--koppar)' : 'var(--ton)'}
          />
        ))}
        <g transform="translate(84 42)">
          <rect x="2" y="10" width="26" height="32" rx="5" fill="var(--koppar-mjuk)" stroke="var(--koppar-ink)" strokeWidth="2" />
          <rect x="-1" y="4" width="32" height="7" rx="3.5" fill="var(--koppar-ink)" />
          <rect x="11" y="0" width="8" height="5" rx="2" fill="var(--koppar-ink)" />
          <path d="M10 18v16M15 18v16M20 18v16" stroke="var(--koppar-ink)" strokeWidth="2" strokeLinecap="round" />
        </g>
      </svg>
    )
  }
  if (nr === 1) {
    // Gratiskontot: en mapp där profilen läggs in, med en bock.
    return (
      <svg viewBox="0 0 120 96" aria-hidden="true">
        <path d="M10 30a8 8 0 0 1 8-8h22l8 8h44a8 8 0 0 1 8 8v40a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8z" fill="var(--positiv-mjuk)" stroke="var(--positiv)" strokeWidth="2" />
        <g transform="rotate(-6 56 44)">
          <rect x="30" y="12" width="52" height="56" rx="8" fill="var(--papper)" stroke="var(--kant-stark)" strokeWidth="2" />
          {[24, 34, 44, 54].map((y, i) => (
            <g key={y}>
              <rect x="38" y={y} width="36" height="4" rx="2" fill="var(--pers-kurva)" />
              <circle cx={44 + ((i * 11) % 28)} cy={y + 2} r="3.4" fill="#E07A2F" />
            </g>
          ))}
        </g>
        <path d="M10 46h100v32a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8z" fill="var(--positiv)" opacity=".9" />
        <circle cx="94" cy="66" r="13" fill="var(--papper)" />
        <path d="M88 66l4 4 8-8" fill="none" stroke="var(--positiv)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  if (nr === 2) {
    // Göras om: ett ark med två pilar runt.
    return (
      <svg viewBox="0 0 120 96" aria-hidden="true">
        <path d="M30 22a38 38 0 0 1 62 8" fill="none" stroke="var(--ton-ink)" strokeWidth="4" strokeLinecap="round" />
        <path d="M95 18l-2 13-12-4" fill="none" stroke="var(--ton-ink)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M90 74a38 38 0 0 1-62-8" fill="none" stroke="var(--koppar)" strokeWidth="4" strokeLinecap="round" />
        <path d="M25 78l2-13 12 4" fill="none" stroke="var(--koppar)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="40" y="24" width="40" height="50" rx="8" fill="var(--papper)" stroke="var(--kant-stark)" strokeWidth="2" />
        <text x="60" y="56" textAnchor="middle" fontFamily="Schibsted Grotesk, sans-serif" fontWeight="900" fontSize="20" fill="var(--ton-ink)">
          50
        </text>
        <rect x="48" y="62" width="24" height="4" rx="2" fill="var(--pers-kurva)" />
      </svg>
    )
  }
  // Ingen arbetsgivare ser: en sköld över profilen, ett överstruket öga, och reglaget Bli upptäckt avslaget.
  return (
    <svg viewBox="0 0 120 96" aria-hidden="true">
      <path d="M44 8l30 10v22c0 20-14 32-30 38C28 72 14 60 14 40V18z" fill="var(--ton-ink)" />
      <path d="M44 16l22 7v17c0 14-10 23-22 28-12-5-22-14-22-28V23z" fill="var(--ton)" />
      <path d="M30 40s5-9 14-9 14 9 14 9-5 9-14 9-14-9-14-9z" fill="none" stroke="var(--ton-ink)" strokeWidth="2.6" />
      <circle cx="44" cy="40" r="3.6" fill="var(--ton-ink)" />
      <path d="M31 52L57 28" stroke="var(--koppar)" strokeWidth="3.4" strokeLinecap="round" />
      <g transform="translate(78 58)">
        <rect width="36" height="22" rx="11" fill="var(--kant-stark)" />
        <circle cx="11" cy="11" r="8" fill="var(--papper)" />
      </g>
    </svg>
  )
}

/** Rutans stora bild: ett lås över ett resultatkort. */
export function SparasHuvudbild() {
  return (
    <svg className="pt-sparas-huvudbild" viewBox="0 0 220 170" aria-hidden="true">
      <ellipse cx="110" cy="158" rx="84" ry="8" fill="rgba(0,0,0,.14)" />
      <g transform="rotate(-5 92 82)">
        <rect x="34" y="24" width="116" height="130" rx="16" fill="#F5F6FC" />
        <rect x="50" y="42" width="60" height="9" rx="4.5" fill="#1B2246" />
        <rect x="50" y="57" width="44" height="7" rx="3.5" fill="#C9CEEA" />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} transform={`translate(50 ${78 + i * 14})`}>
            <rect width="84" height="6" rx="3" fill="#D3D8EE" />
            <circle cx={[66, 20, 50, 40, 36][i]} cy="3" r="5" fill="#E07A2F" />
          </g>
        ))}
      </g>
      <g transform="translate(126 70)">
        <path d="M14 30V20a20 20 0 0 1 40 0v10" fill="none" stroke="#F4B98A" strokeWidth="9" strokeLinecap="round" />
        <rect x="0" y="28" width="68" height="56" rx="14" fill="#E07A2F" />
        <rect x="0" y="28" width="68" height="14" rx="7" fill="#EC8B41" />
        <circle cx="34" cy="54" r="7" fill="#1A1206" />
        <rect x="31" y="56" width="6" height="14" rx="3" fill="#1A1206" />
      </g>
    </svg>
  )
}
