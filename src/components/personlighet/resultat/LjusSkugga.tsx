/**
 * Bildparen för ljus och skugga (I jobbet, Styrkan, Baksidan) för alla fem
 * personlighetsdrag på var sida och för alla färger
 * (docs/plan-personlighet-resultat-2026-12.md P3 och P4).
 *
 * Skissen ritade två par: Vänlighet, omtänksam sida (gruppen i solen och
 * samtalet som väntar) och grön (flygplanet som landar och flaggan). De står
 * kvar i Bilder.tsx. Resten är ritade här i exakt samma formspråk, 80 × 80
 * utan bakgrund: ljuset har solen uppe till höger och klara färger, skuggan
 * har månen med stjärnor och dämpade toner (#2B3470 med kant #6F78B0,
 * #AEB4DA, persika och rött på .85). Figurerna är skissens: huvud r 7 och
 * kropp 20 bred, 14 hög. Samma färger i ljust och mörkt läge; ljusets
 * bakgrund är krämvit eller mörkbrun och skuggans alltid väggens mörkblå,
 * så varje bild håller mot båda.
 *
 * Varje bild visar bara det texten bredvid säger, aldrig en egenskap vi inte
 * mäter: blå ritas aldrig som noggrann (inga listor, linjaler eller pärmar),
 * grön aldrig som pålitlig eller stabil (inga ankare, sköldar eller klippor).
 */

import type { ReactElement } from 'react'

type Bild = () => ReactElement

/* ----------------------------------------------------------- delarna */

/** En figur som i skissen: huvudet vid (x, y), kroppen under. */
function Fig({ x, y, c, s = 1, o }: { x: number; y: number; c: string; s?: number; o?: number }) {
  const r = 7 * s
  const b = 10 * s
  const t = y + r + 3 * s
  return (
    <g opacity={o}>
      <circle cx={x} cy={y} r={r} fill={c} />
      <path d={`M${x - b} ${t + 14 * s}c0-${9 * s} ${4 * s}-${14 * s} ${b}-${14 * s}s${b} ${5 * s} ${b} ${14 * s}z`} fill={c} />
    </g>
  )
}

function Sol({ x = 60, y = 16, r = 9, stralar = false }: { x?: number; y?: number; r?: number; stralar?: boolean }) {
  return (
    <>
      <circle cx={x} cy={y} r={r} fill="#F6B73C" />
      {stralar ? (
        <g stroke="#F6B73C" strokeWidth="2.6" strokeLinecap="round">
          <path d={`M${x} ${y - r - 6}v3M${x} ${y + r + 3}v3M${x - r - 6} ${y}h3M${x + r + 3} ${y}h3M${x - r - 3} ${y - r - 3}l2.5 2.5M${x + r + 0.5} ${y + r + 0.5}l2.5 2.5M${x + r + 3} ${y - r - 3}l-2.5 2.5M${x - r - 0.5} ${y + r + 0.5}l-2.5 2.5`} />
        </g>
      ) : null}
    </>
  )
}

function Mane({ stjarnor = [[44, 10, 1.6], [74, 38, 1.2]] }: { stjarnor?: number[][] }) {
  return (
    <>
      <path d="M64 8a11 11 0 1 0 9 17 9 9 0 0 1-9-17z" fill="#F5F6FC" />
      {stjarnor.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill="#AEB4DA" />
      ))}
    </>
  )
}

/** En pratbubbla, svans nedåt vänster. */
function Bubbla({ x, y, b, h, fill, stroke }: { x: number; y: number; b: number; h: number; fill: string; stroke?: string }) {
  return (
    <path
      d={`M${x + 5} ${y}h${b - 10}a5 5 0 0 1 5 5v${h - 10}a5 5 0 0 1-5 5H${x + 12}l-6 5v-5h-1a5 5 0 0 1-5-5v-${h - 10}a5 5 0 0 1 5-5z`}
      fill={fill}
      stroke={stroke}
      strokeWidth={stroke ? 1.8 : undefined}
    />
  )
}

/* ------------------------------------------- Vänlighet, rak sida (mindre) */

/** Styrkan: problemet läggs på bordet tidigt. */
function VanRakLjus() {
  return (
    <>
      <Sol stralar />
      <Fig x={20} y={34} c="#E07A2F" />
      <Fig x={64} y={44} c="#3B4790" s={0.85} />
      <rect x="40" y="44" width="18" height="14" rx="3" fill="#FFFFFF" stroke="#E07A2F" strokeWidth="2" transform="rotate(-6 49 51)" />
      <path d="M49 46.5v5" stroke="#E07A2F" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="49" cy="55" r="1.5" fill="#E07A2F" />
      <rect x="4" y="60" width="72" height="7" rx="3.5" fill="#C9CEEA" />
      <path d="M12 67v9M68 67v9" stroke="#C9CEEA" strokeWidth="3.5" strokeLinecap="round" />
    </>
  )
}

/** Baksidan: diskussionen vunnen, folk tappade på vägen. */
function VanRakSkugga() {
  return (
    <>
      <Mane />
      <path d="M6 70c18-2 34-6 66-6" stroke="#6F78B0" strokeWidth="2.2" strokeDasharray="3 5" fill="none" strokeLinecap="round" />
      <Fig x={12} y={50} c="#6F78B0" s={0.6} o={0.8} />
      <Fig x={24} y={51} c="#6F78B0" s={0.55} o={0.8} />
      <Fig x={58} y={36} c="#F4B98A" />
      <path d="M34 48h10m-3-3 3 3-3 3" stroke="#AEB4DA" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  )
}

/* ------------------------------------- Vänlighet, som de flesta */

/** Styrkan: samarbetar utan att ge upp det du tycker. */
function VanMittLjus() {
  return (
    <>
      <Sol stralar />
      <Bubbla x={10} y={10} b={26} h={18} fill="#93A0EC" />
      <Bubbla x={28} y={18} b={26} h={18} fill="#F4B98A" />
      <circle cx="35" cy="27" r="2" fill="#A8491A" />
      <circle cx="41" cy="27" r="2" fill="#A8491A" />
      <circle cx="47" cy="27" r="2" fill="#A8491A" />
      <Fig x={20} y={46} c="#3B4790" />
      <Fig x={54} y={46} c="#E07A2F" />
    </>
  )
}

/** Baksidan som sällan finns: få frågor, ett lugnt rum. Delas med Öppenhet, som de flesta. */
function FaFragorSkugga() {
  return (
    <>
      <Mane stjarnor={[[44, 10, 1.6], [74, 38, 1.2], [30, 20, 1.1]]} />
      <path d="M8 40h22a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H19l-6 5v-5H8a5 5 0 0 1-5-5v-8a5 5 0 0 1 5-5z" fill="none" stroke="#6F78B0" strokeWidth="2" strokeDasharray="3 3" />
      <path d="M16 46a3 3 0 1 1 4.2 2.8c-.9.4-1.2.9-1.2 1.8" stroke="#AEB4DA" strokeWidth="1.8" fill="none" strokeLinecap="round" opacity=".7" />
      <circle cx="19" cy="54" r="1" fill="#AEB4DA" opacity=".7" />
      <Fig x={56} y={46} c="#6F78B0" />
      <ellipse cx="46" cy="72" rx="28" ry="3" fill="#121737" />
    </>
  )
}

/* --------------------------------------- Utåtriktning, utåtriktad (mer) */

/** Styrkan: får en grupp att röra sig och skapar kontakt snabbt. */
function UtMerLjus() {
  return (
    <>
      <Sol stralar />
      <Fig x={14} y={48} c="#93A0EC" s={0.8} />
      <Fig x={66} y={48} c="#3B4790" s={0.8} />
      <Fig x={40} y={40} c="#E07A2F" />
      <g stroke="#E07A2F" strokeWidth="2.4" fill="none" strokeLinecap="round">
        <path d="M30 32c-3 3-3 9 0 12M25 28c-5 5-5 15 0 20" />
        <path d="M50 32c3 3 3 9 0 12M55 28c5 5 5 15 0 20" />
      </g>
    </>
  )
}

/** Baksidan: andra får svårt att komma till tals. */
function UtMerSkugga() {
  return (
    <>
      <Mane />
      <path d="M24 22h28a7 7 0 0 1 7 7v14a7 7 0 0 1-7 7H46v8l-9-8H24a7 7 0 0 1-7-7V29a7 7 0 0 1 7-7z" fill="#2B3470" stroke="#6F78B0" strokeWidth="2" />
      <circle cx="30" cy="36" r="3" fill="#F4B98A" />
      <circle cx="38" cy="36" r="3" fill="#F4B98A" />
      <circle cx="46" cy="36" r="3" fill="#F4B98A" />
      <Fig x={60} y={52} c="#F4B98A" s={0.8} o={0.9} />
      <Fig x={14} y={56} c="#6F78B0" s={0.65} />
      <path d="M4 44h9a3 3 0 0 1 3 3v3a3 3 0 0 1-3 3H9l-3 3v-3H4" fill="none" stroke="#AEB4DA" strokeWidth="1.6" strokeLinejoin="round" />
    </>
  )
}

/* ----------------------------------- Utåtriktning, eftertänksam (mindre) */

/** Styrkan: fördjupar sig och säger en genomtänkt sak. */
function UtMindreLjus() {
  return (
    <>
      <Sol />
      <Bubbla x={36} y={26} b={20} h={16} fill="#FFFFFF" stroke="#DFE3F6" />
      <circle cx="46" cy="34" r="3.2" fill="#E07A2F" />
      <Fig x={22} y={40} c="#3B4790" />
      <path d="M10 64l12-5 12 5v6l-12-5-12 5z" fill="#FFFFFF" stroke="#3B4790" strokeWidth="2" strokeLinejoin="round" />
      <path d="M22 59v11" stroke="#3B4790" strokeWidth="2" />
      <path d="M14 63.5l5-2M25 61.5l5 2" stroke="#93A0EC" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M58 52c4 2 4 8 0 10M63 49c6 4 6 12 0 16" stroke="#93A0EC" strokeWidth="2.2" fill="none" strokeLinecap="round" />
    </>
  )
}

/** Baksidan: många möten och mycket mingel tar på krafterna. */
function UtMindreSkugga() {
  return (
    <>
      <Mane />
      <Bubbla x={4} y={14} b={18} h={13} fill="#2B3470" stroke="#6F78B0" />
      <Bubbla x={26} y={8} b={16} h={12} fill="#2B3470" stroke="#6F78B0" />
      <Bubbla x={6} y={34} b={16} h={12} fill="#2B3470" stroke="#6F78B0" />
      <Bubbla x={54} y={40} b={18} h={13} fill="#2B3470" stroke="#6F78B0" />
      <Fig x={36} y={44} c="#6F78B0" />
      <g transform="translate(24 66)">
        <rect width="20" height="10" rx="2.5" fill="none" stroke="#F4B98A" strokeWidth="2" />
        <rect x="2.5" y="2.5" width="4" height="5" rx="1" fill="#D4553E" opacity=".85" />
        <path d="M22.5 3.5v3" stroke="#F4B98A" strokeWidth="2" strokeLinecap="round" />
      </g>
    </>
  )
}

/* ------------------------------------- Utåtriktning, som de flesta */

/** Styrkan: tar ordet när det behövs och jobbar ostört när det behövs. */
function UtMittLjus() {
  return (
    <>
      <Sol />
      <Bubbla x={4} y={24} b={22} h={16} fill="#93A0EC" />
      <circle cx="11" cy="32" r="1.8" fill="#3B4790" />
      <circle cx="16" cy="32" r="1.8" fill="#3B4790" />
      <circle cx="21" cy="32" r="1.8" fill="#3B4790" />
      <Fig x={38} y={42} c="#E07A2F" />
      <rect x="54" y="48" width="22" height="15" rx="2.5" fill="#3B4790" />
      <rect x="57" y="51" width="16" height="9" rx="1.5" fill="#DFE3F6" />
      <path d="M51 66h28" stroke="#3B4790" strokeWidth="3" strokeLinecap="round" />
    </>
  )
}

/** Baksidan: andra kan ha svårt att veta var du helst vill vara. */
function UtMittSkugga() {
  return (
    <>
      <Mane />
      <rect x="6" y="30" width="18" height="40" rx="3" fill="#2B3470" stroke="#6F78B0" strokeWidth="2" />
      <circle cx="20" cy="51" r="1.6" fill="#AEB4DA" />
      <rect x="56" y="30" width="18" height="40" rx="3" fill="#2B3470" stroke="#6F78B0" strokeWidth="2" />
      <circle cx="60" cy="51" r="1.6" fill="#AEB4DA" />
      <Fig x={40} y={48} c="#6F78B0" s={0.85} />
      <path d="M36.5 28.5a3.5 3.5 0 1 1 4.9 3.2c-1 .5-1.4 1.1-1.4 2.2" stroke="#F4B98A" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <circle cx="40" cy="38" r="1.3" fill="#F4B98A" />
    </>
  )
}

/* ---------------------------------- Samvetsgrannhet, strukturerad (mer) */

/** Styrkan: leveranser ingen behöver jaga. */
function SamMerLjus() {
  return (
    <>
      <Sol stralar />
      <rect x="8" y="24" width="26" height="34" rx="4" fill="#3B4790" />
      <rect x="15" y="21" width="12" height="6" rx="2" fill="#E07A2F" />
      <path d="M13 34l2.5 2.5 4.5-4.5M13 44l2.5 2.5 4.5-4.5" stroke="#FFFFFF" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M23 34h6M23 44h6" stroke="#93A0EC" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="42" y="46" width="28" height="22" rx="3" fill="#F4B98A" />
      <path d="M42 54h28M56 46v8" stroke="#E07A2F" strokeWidth="2.4" />
      <circle cx="68" cy="46" r="7" fill="#2F7D5B" />
      <path d="M64.5 46l2.3 2.3 4-4" stroke="#FFFFFF" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  )
}

/** Baksidan: planen kan bli viktigare än målet, och när den spricker känns allt sprucket. */
function SamMerSkugga() {
  return (
    <>
      <Mane />
      <rect x="8" y="26" width="40" height="44" rx="4" fill="#2B3470" stroke="#6F78B0" strokeWidth="2" />
      <path d="M14 36h28M14 44h28M14 52h28M14 60h28M24 30v36M34 30v36" stroke="#6F78B0" strokeWidth="1.2" opacity=".7" />
      <path d="M30 26l-4 10 6 6-5 9 5 8-3 11" stroke="#D4553E" strokeWidth="2.6" fill="none" strokeLinejoin="round" opacity=".85" />
      <path d="M64 50v18" stroke="#AEB4DA" strokeWidth="2" strokeLinecap="round" opacity=".6" />
      <path d="M64 50h10l-3 3.5 3 3.5H64" fill="#F4B98A" opacity=".6" />
    </>
  )
}

/* ---------------------------------- Samvetsgrannhet, flexibel (mindre) */

/** Styrkan: kommer igång direkt och ställer om när förutsättningarna ändras. */
function SamMindreLjus() {
  return (
    <>
      <Sol />
      <rect x="34" y="40" width="14" height="22" rx="3" fill="#C9CEEA" />
      <path d="M10 66c8-2 12-14 18-22s16-12 24-6 12 16 22 14" stroke="#E07A2F" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M70 46l6 6-8 3" stroke="#E07A2F" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Fig x={14} y={44} c="#3B4790" s={0.8} />
    </>
  )
}

/** Baksidan: rutiner och pappersarbete glider utan ett system. */
function SamMindreSkugga() {
  return (
    <>
      <Mane />
      <g transform="rotate(-14 24 46)">
        <rect x="10" y="32" width="28" height="34" rx="3" fill="#2B3470" stroke="#6F78B0" strokeWidth="2" />
        <path d="M15 40h18M15 46h14M15 52h16" stroke="#6F78B0" strokeWidth="1.8" strokeLinecap="round" />
      </g>
      <g transform="rotate(12 50 54)">
        <rect x="36" y="40" width="26" height="30" rx="3" fill="#2B3470" stroke="#6F78B0" strokeWidth="2" />
        <path d="M41 48h16M41 54h12" stroke="#6F78B0" strokeWidth="1.8" strokeLinecap="round" />
      </g>
      <g transform="rotate(34 62 30)">
        <rect x="54" y="22" width="16" height="20" rx="2.5" fill="#2B3470" stroke="#6F78B0" strokeWidth="1.8" />
        <path d="M58 28h8M58 33h6" stroke="#F4B98A" strokeWidth="1.6" strokeLinecap="round" />
      </g>
      <path d="M68 50v6M71 58v4" stroke="#AEB4DA" strokeWidth="2" strokeLinecap="round" />
    </>
  )
}

/* ------------------------------------ Samvetsgrannhet, som de flesta */

/** Styrkan: klarar både rutiner och ändrade förutsättningar. */
function SamMittLjus() {
  return (
    <>
      <Sol />
      <rect x="10" y="26" width="38" height="36" rx="4" fill="#F5F6FC" stroke="#DFE3F6" strokeWidth="1.5" />
      <rect x="10" y="26" width="38" height="8" rx="4" fill="#3B4790" />
      <g fill="#C9CEEA">
        <rect x="15" y="39" width="7" height="6" rx="1.5" />
        <rect x="26" y="39" width="7" height="6" rx="1.5" />
        <rect x="37" y="39" width="7" height="6" rx="1.5" />
        <rect x="15" y="50" width="7" height="6" rx="1.5" />
        <rect x="37" y="50" width="7" height="6" rx="1.5" />
      </g>
      <rect x="26" y="50" width="7" height="6" rx="1.5" fill="#E07A2F" />
      <path d="M52 64c12 0 18-8 18-18" stroke="#E07A2F" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M65 49l5-5 5 5" stroke="#E07A2F" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </>
  )
}

/** Baksidan: stora uppgifter utan delmål drar ut på tiden. */
function SamMittSkugga() {
  return (
    <>
      <Mane />
      <path d="M4 74c20-2 34-6 40-14s4-14 14-18 14-4 16-6" stroke="#2B3470" strokeWidth="10" fill="none" strokeLinecap="round" />
      <path d="M4 74c20-2 34-6 40-14s4-14 14-18 14-4 16-6" stroke="#6F78B0" strokeWidth="1.6" strokeDasharray="3 5" fill="none" strokeLinecap="round" />
      <Fig x={14} y={50} c="#6F78B0" s={0.75} />
    </>
  )
}

/* -------------------------------------- Öppenhet, nytänkande (mer) */

/** Styrkan: ser möjligheter och lär sig nytt snabbt. */
function OppMerLjus() {
  return (
    <>
      <Sol x={64} y={14} r={7} />
      <rect x="44" y="30" width="26" height="42" rx="3" fill="none" stroke="#3B4790" strokeWidth="3" />
      <path d="M47 33l14 6v30l-14 2z" fill="#3B4790" />
      <path d="M61 39l9-6v36l-9 0z" fill="#F6B73C" opacity=".55" />
      <path d="M22 14a11 11 0 0 0-6 20.2V39h12v-4.8A11 11 0 0 0 22 14z" fill="#F4B98A" />
      <rect x="16.5" y="41" width="11" height="4" rx="1.8" fill="#3B4790" />
      <path d="M18.5 26l3.5 3.5 3.5-3.5" stroke="#A8491A" strokeWidth="2" fill="none" strokeLinecap="round" />
      <g stroke="#E07A2F" strokeWidth="2.2" strokeLinecap="round">
        <path d="M22 6v3M8 24h3M33 24h3M11 13l2 2M33 13l-2 2" />
      </g>
      <path d="M8 68c8-6 16-8 30-6" stroke="#E07A2F" strokeWidth="2.4" strokeDasharray="3 5" fill="none" strokeLinecap="round" />
    </>
  )
}

/** Baksidan: tionde varvet tar emot, och idéer stannar på idéstadiet. */
function OppMerSkugga() {
  return (
    <>
      <Mane />
      <path d="M18 30c-6 0-10 4-10 9 0 4 3 7 7 8 1 4 5 6 9 6 3 0 6-1 7-3 2 2 4 3 7 3 5 0 9-4 9-9s-4-8-8-8c-1-4-5-7-10-7-4 0-7 1-9 3-1-1-1-2-2-2z" fill="#2B3470" stroke="#6F78B0" strokeWidth="2" />
      <path d="M28 32a6 6 0 0 0-3.4 11V45h6.8v-2A6 6 0 0 0 28 32z" fill="none" stroke="#F4B98A" strokeWidth="1.8" opacity=".75" />
      <circle cx="14" cy="58" r="2.4" fill="#2B3470" stroke="#6F78B0" strokeWidth="1.4" />
      <circle cx="9" cy="65" r="1.6" fill="#6F78B0" />
      <g transform="translate(58 58)">
        <path d="M-10 0a10 10 0 1 1 3 7.1" stroke="#AEB4DA" strokeWidth="2.6" fill="none" strokeLinecap="round" />
        <path d="M-9.5 9.5l2.5-2.4-3.5-1" stroke="#AEB4DA" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </>
  )
}

/* ----------------------------------------- Öppenhet, praktisk (mindre) */

/** Styrkan: lösningar som går att använda direkt. */
function OppMindreLjus() {
  return (
    <>
      <Sol />
      <rect x="10" y="44" width="46" height="26" rx="4" fill="#E07A2F" />
      <path d="M24 44v-5a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v5" fill="none" stroke="#3B4790" strokeWidth="3" />
      <path d="M10 54h46" stroke="#A8491A" strokeWidth="2" />
      <rect x="29" y="51" width="8" height="6" rx="1.5" fill="#F4B98A" />
      <g transform="rotate(-38 62 38)">
        <path d="M62 30v24" stroke="#3B4790" strokeWidth="6" strokeLinecap="round" />
        <path d="M57.5 17.5a7.5 7.5 0 1 0 9 0" stroke="#3B4790" strokeWidth="5" fill="none" strokeLinecap="round" />
      </g>
    </>
  )
}

/** Baksidan: en ny idé får vänta på sin ärliga chans. */
function OppMindreSkugga() {
  return (
    <>
      <Mane />
      <rect x="12" y="24" width="28" height="48" rx="3" fill="#2B3470" stroke="#6F78B0" strokeWidth="2" />
      <circle cx="34" cy="50" r="2" fill="#AEB4DA" />
      <path d="M40 72h34" stroke="#6F78B0" strokeWidth="2" strokeLinecap="round" />
      <path d="M58 40a7 7 0 0 0-4 12.8V56h8v-3.2A7 7 0 0 0 58 40z" fill="#F4B98A" opacity=".8" />
      <rect x="54.5" y="58" width="7" height="3" rx="1.5" fill="#AEB4DA" />
      <path d="M44 48h4M45 54h3" stroke="#AEB4DA" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="1.5 2.5" />
    </>
  )
}

/* ------------------------------------------ Öppenhet, som de flesta */

/** Styrkan: både nyfiken och jordnära. */
function OppMittLjus() {
  return (
    <>
      <Sol />
      <rect x="6" y="60" width="68" height="8" rx="4" fill="#C8E6D5" />
      <path d="M40 60V34" stroke="#3B9467" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M40 48c-12 0-16-8-16-14 8 0 16 4 16 14z" fill="#3B9467" />
      <path d="M40 42c10 0 14-6 14-12-7 0-14 3-14 12z" fill="#6CC79A" />
      <circle cx="40" cy="28" r="5" fill="#F4B98A" />
      <path d="M40 68v6M34 68l-4 6M46 68l4 6" stroke="#2F7D5B" strokeWidth="2" strokeLinecap="round" />
    </>
  )
}

/* --------------------------------- Stabilitet, lugn under press (mer) */

/** Styrkan: andra lugnar sig när de ser att du är lugn. */
function StabMerLjus() {
  return (
    <>
      <Sol stralar />
      <path d="M30 22v26" stroke="#3B4790" strokeWidth="2.4" />
      <path d="M31 24l16 22H31z" fill="#FFFFFF" stroke="#3B4790" strokeWidth="2" strokeLinejoin="round" />
      <path d="M14 50h40l-6 9H20z" fill="#E07A2F" />
      <path d="M4 64c6-4 12 4 18 0s12 4 18 0 12 4 18 0 12 4 18 0" stroke="#3B4790" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M8 72c6-3 12 3 18 0s12 3 18 0 12 3 18 0 10 3 14 0" stroke="#93A0EC" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    </>
  )
}

/** Baksidan: du kan missa att en kollega är pressad. */
function StabMerSkugga() {
  return (
    <>
      <Mane />
      <Fig x={22} y={44} c="#6F78B0" />
      <path d="M44 28c0-4 3-7 7-7 2-4 9-4 11 0 4 0 6 3 6 6s-2 5-5 5H48c-2 0-4-2-4-4z" fill="#2B3470" stroke="#6F78B0" strokeWidth="2" />
      <path d="M50 36l-2 5M56 36l-2 5M62 36l-2 5" stroke="#AEB4DA" strokeWidth="2" strokeLinecap="round" />
      <Fig x={56} y={52} c="#F4B98A" s={0.8} o={0.9} />
      <ellipse cx="40" cy="73" rx="32" ry="3" fill="#121737" />
    </>
  )
}

/* ----------------------- Stabilitet, känslig för stämningar (mindre) */

/** Styrkan: känslan för stämningar gör att problem kommer upp tidigt. */
function StabMindreLjus() {
  return (
    <>
      <Sol />
      <Fig x={18} y={44} c="#E07A2F" />
      <g stroke="#E07A2F" strokeWidth="2.4" fill="none" strokeLinecap="round">
        <path d="M30 38c3 3 3 9 0 12" />
        <path d="M35 33c5 5 5 17 0 22" opacity=".7" />
        <path d="M40 28c7 7 7 25 0 32" opacity=".45" />
      </g>
      <path d="M54 46c0-3 2-5 5-5 1.5-3 7-3 8.5 0 3 0 4.5 2 4.5 4.5S70.5 50 68 50H57c-1.5 0-3-1.5-3-4z" fill="#C9CEEA" />
      <path d="M4 70h72" stroke="#DFE3F6" strokeWidth="3" strokeLinecap="round" />
    </>
  )
}

/** Baksidan: en jobbig dag kan följa med hem. */
function StabMindreSkugga() {
  return (
    <>
      <Mane />
      <path d="M44 46l14-12 14 12v24H44z" fill="#2B3470" stroke="#6F78B0" strokeWidth="2" strokeLinejoin="round" />
      <rect x="54" y="54" width="8" height="8" rx="1.5" fill="#F4B98A" opacity=".85" />
      <Fig x={20} y={48} c="#6F78B0" s={0.85} />
      <path d="M10 28c0-3 2-5 5-5 1.5-3 7-3 8.5 0 3 0 4.5 2 4.5 4.5S26.5 32 24 32H13c-1.5 0-3-1.5-3-4z" fill="#2B3470" stroke="#6F78B0" strokeWidth="1.8" />
      <path d="M15 35l-1.5 4M20 35l-1.5 4M25 35l-1.5 4" stroke="#AEB4DA" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M32 66h8" stroke="#6F78B0" strokeWidth="2" strokeDasharray="2 3" strokeLinecap="round" />
    </>
  )
}

/* ------------------------------------------ Stabilitet, som de flesta */

/** Styrkan: du märker stämningar tidigt. */
function StabMittLjus() {
  return (
    <>
      <Sol />
      <Fig x={40} y={44} c="#3B4790" />
      <g stroke="#93A0EC" strokeWidth="2.2" fill="none" strokeLinecap="round">
        <path d="M30 38c-3 3-3 9 0 12M50 38c3 3 3 9 0 12" />
      </g>
      <Fig x={12} y={52} c="#E07A2F" s={0.7} />
      <Fig x={68} y={52} c="#2F7D5B" s={0.7} />
    </>
  )
}

/** Baksidan: långa perioder av press tar mer än du visar. */
function StabMittSkugga() {
  return (
    <>
      <Mane />
      <rect x="40" y="46" width="24" height="22" rx="4" fill="#2B3470" stroke="#6F78B0" strokeWidth="2" />
      <rect x="43" y="32" width="18" height="14" rx="3" fill="#2B3470" stroke="#6F78B0" strokeWidth="2" />
      <rect x="46" y="22" width="12" height="10" rx="2.5" fill="#2B3470" stroke="#6F78B0" strokeWidth="1.8" />
      <Fig x={28} y={44} c="#6F78B0" />
      <path d="M34 56l7-3M34 63l7 1" stroke="#AEB4DA" strokeWidth="2" strokeLinecap="round" />
      <path d="M25 45c1.5 1.5 4.5 1.5 6 0" stroke="#AEB4DA" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <ellipse cx="40" cy="73" rx="26" ry="3" fill="#121737" />
    </>
  )
}

/* ----------------------------------------------------------- färgerna */

/** Röd, i jobbet: den som får ett beslut fattat. */
function RodLjus() {
  return (
    <>
      <Sol stralar />
      <rect x="10" y="52" width="40" height="18" rx="3" fill="#FFFFFF" stroke="#DFE3F6" strokeWidth="1.5" />
      <path d="M17 61l4 4 8-8" stroke="#D4553E" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M34 59h10M34 64h7" stroke="#C9CEEA" strokeWidth="2" strokeLinecap="round" />
      <g transform="rotate(14 32 34)">
        <rect x="27" y="18" width="10" height="16" rx="4" fill="#3B4790" />
        <rect x="23" y="34" width="18" height="8" rx="2" fill="#D4553E" />
      </g>
      <path d="M22 47l-4 2M42 47l4 2" stroke="#D4553E" strokeWidth="2" strokeLinecap="round" />
    </>
  )
}

/** Röd, baksidan: du kan köra över dem som behöver längre tid. */
function RodSkugga() {
  return (
    <>
      <Mane />
      <path d="M10 40h40m-8-7 8 7-8 7" stroke="#D4553E" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity=".85" />
      <path d="M6 32h14M4 48h12" stroke="#AEB4DA" strokeWidth="2" strokeLinecap="round" opacity=".7" />
      <Fig x={60} y={54} c="#6F78B0" s={0.75} />
      <path d="M48 62h-3a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v3" fill="none" stroke="#AEB4DA" strokeWidth="1.4" />
      <circle cx="46" cy="58.5" r=".9" fill="#AEB4DA" />
      <circle cx="49" cy="58.5" r=".9" fill="#AEB4DA" />
      <ellipse cx="40" cy="74" rx="30" ry="3" fill="#121737" />
    </>
  )
}

/** Gul, i jobbet: den som får ett nytt team att prata med varandra. */
function GulLjus() {
  return (
    <>
      <Sol stralar />
      <Fig x={14} y={48} c="#3B4790" s={0.85} />
      <Fig x={40} y={44} c="#E9B330" />
      <Fig x={66} y={48} c="#93A0EC" s={0.85} />
      <Bubbla x={4} y={20} b={18} h={14} fill="#93A0EC" />
      <Bubbla x={26} y={12} b={18} h={14} fill="#F6B73C" />
      <path d="M22 30c4-4 6-4 8-4M44 26c3 0 6 1 8 4" stroke="#E9B330" strokeWidth="2" fill="none" strokeLinecap="round" strokeDasharray="2 3" />
    </>
  )
}

/** Gul, baksidan: du kan säga ja till för mycket. */
function GulSkugga() {
  return (
    <>
      <Mane />
      <rect x="22" y="14" width="22" height="12" rx="2.5" fill="#2B3470" stroke="#6F78B0" strokeWidth="1.8" transform="rotate(-6 33 20)" />
      <rect x="18" y="26" width="28" height="12" rx="2.5" fill="#2B3470" stroke="#6F78B0" strokeWidth="1.8" transform="rotate(4 32 32)" />
      <rect x="20" y="38" width="26" height="12" rx="2.5" fill="#2B3470" stroke="#6F78B0" strokeWidth="1.8" />
      <path d="M28 20l2 2 4-4M27 32l2 2 4-4M29 44l2 2 4-4" stroke="#F4B98A" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <Fig x={33} y={56} c="#6F78B0" s={0.75} />
      <ellipse cx="34" cy="74" rx="24" ry="3" fill="#121737" />
    </>
  )
}

/** Blå, i jobbet: den som ställer frågan ingen annan har ställt. */
function BlaLjus() {
  return (
    <>
      <Sol />
      <Fig x={14} y={50} c="#93A0EC" s={0.8} />
      <Fig x={66} y={50} c="#E07A2F" s={0.8} />
      <Fig x={40} y={44} c="#3F6DB5" />
      <path d="M48 46l6-12" stroke="#3F6DB5" strokeWidth="4" strokeLinecap="round" />
      <Bubbla x={22} y={10} b={24} h={20} fill="#FFFFFF" stroke="#DFE3F6" />
      <path d="M30.5 16a3.5 3.5 0 1 1 4.9 3.2c-1 .5-1.4 1.1-1.4 2.2" stroke="#E07A2F" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <circle cx="34" cy="25" r="1.4" fill="#E07A2F" />
    </>
  )
}

/** Blå, baksidan: invändningen kan komma när de andra redan bestämt sig. */
function BlaSkugga() {
  return (
    <>
      <Mane />
      <Fig x={52} y={46} c="#F4B98A" s={0.75} o={0.85} />
      <Fig x={66} y={48} c="#6F78B0" s={0.7} />
      <path d="M38 30v44" stroke="#6F78B0" strokeWidth="2.2" strokeDasharray="3 4" strokeLinecap="round" />
      <Fig x={18} y={48} c="#6F78B0" s={0.85} />
      <path d="M25 48l5-10" stroke="#6F78B0" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M31 28v5" stroke="#F4B98A" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="31" cy="36.5" r="1.3" fill="#F4B98A" />
    </>
  )
}

/** Mittemellan, i jobbet: den som kan ta rollen som saknas i gruppen. */
function MittLjus() {
  return (
    <>
      <Sol />
      <Fig x={12} y={46} c="#3B4790" s={0.8} />
      <Fig x={68} y={46} c="#2F7D5B" s={0.8} />
      <g fill="none" stroke="#E07A2F" strokeWidth="2" strokeDasharray="3 3">
        <circle cx="40" cy="40" r="8" />
        <path d="M29 68c0-10 5-15 11-15s11 5 11 15z" />
      </g>
      <Fig x={46} y={42} c="#E07A2F" s={0.85} />
    </>
  )
}

/** Mittemellan, baksidan: andra vet inte vilken sida av dig de får i dag. */
function MittSkugga() {
  return (
    <>
      <Mane />
      <defs>
        <clipPath id="pers-ts-mitt-v">
          <rect x="0" y="0" width="30" height="80" />
        </clipPath>
        <clipPath id="pers-ts-mitt-h">
          <rect x="30" y="0" width="50" height="80" />
        </clipPath>
      </defs>
      <g clipPath="url(#pers-ts-mitt-v)">
        <Fig x={30} y={42} c="#6F78B0" />
      </g>
      <g clipPath="url(#pers-ts-mitt-h)">
        <Fig x={30} y={42} c="#F4B98A" />
      </g>
      <Fig x={62} y={52} c="#6F78B0" s={0.7} />
      <path d="M58.5 32.5a3.5 3.5 0 1 1 4.9 3.2c-1 .5-1.4 1.1-1.4 2.2" stroke="#AEB4DA" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <circle cx="62" cy="41.5" r="1.3" fill="#AEB4DA" />
      <ellipse cx="40" cy="73" rx="28" ry="3" fill="#121737" />
    </>
  )
}

/* ------------------------------------------------------------ kartan */

export type Sida = 'mindre' | 'somDeFlesta' | 'mer'
export type Bildpar = readonly [Bild, Bild]

/** Vänlighet mer (gruppen, samtalet) och grön (flygplanet, flaggan) ligger i Bilder.tsx. */
export const NYA_PAR_DRAG = {
  agreeableness: { mindre: [VanRakLjus, VanRakSkugga], somDeFlesta: [VanMittLjus, FaFragorSkugga] },
  extraversion: { mindre: [UtMindreLjus, UtMindreSkugga], somDeFlesta: [UtMittLjus, UtMittSkugga], mer: [UtMerLjus, UtMerSkugga] },
  conscientiousness: { mindre: [SamMindreLjus, SamMindreSkugga], somDeFlesta: [SamMittLjus, SamMittSkugga], mer: [SamMerLjus, SamMerSkugga] },
  openness: { mindre: [OppMindreLjus, OppMindreSkugga], somDeFlesta: [OppMittLjus, FaFragorSkugga], mer: [OppMerLjus, OppMerSkugga] },
  stability: { mindre: [StabMindreLjus, StabMindreSkugga], somDeFlesta: [StabMittLjus, StabMittSkugga], mer: [StabMerLjus, StabMerSkugga] },
} as const satisfies Record<string, Partial<Record<Sida, Bildpar>>>

export const NYA_PAR_FARG = {
  rod: [RodLjus, RodSkugga],
  gul: [GulLjus, GulSkugga],
  bla: [BlaLjus, BlaSkugga],
  mittemellan: [MittLjus, MittSkugga],
} as const satisfies Record<string, Bildpar>
