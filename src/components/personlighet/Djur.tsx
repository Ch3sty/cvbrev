/**
 * Djuren till färgerna, ritade av ur skissen
 * (docs/design/skiss-personlighet-resultat-2026-12-15.html, symbolerna
 * fig-rod, fig-gul, fig-gron och fig-bla). Inte nyritade, inte förenklade.
 *
 * Röd lejonet, gul uttern, grön golden retrievern, blå bävern. Mittemellan
 * är alla fyra tillsammans, inget femte djur.
 *
 * Används bara där färgen får visas: med konto. Före kontot ritas
 * FargkortSuddat, som aldrig vet vilken färg personen har.
 */

import type { Farg } from '@/lib/personlighet/typer'

function Lejon() {
  return (
    <>
      <ellipse cx="60" cy="111" rx="32" ry="5" fill="rgba(0,0,0,.13)" />
      <path d="M80 104 C96 104 102 92 98 80" stroke="#C04A35" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M98 82 C92 78 94 70 100 70 C106 72 106 80 98 82 Z" fill="#8E2B1A" />
      <path d="M38 110 C34 92 40 78 50 72 L70 72 C80 78 86 92 82 110 Z" fill="#C04A35" />
      <path d="M50 110 C49 98 53 88 60 86 C67 88 71 98 70 110 Z" fill="#F2A08E" />
      <ellipse cx="48" cy="108" rx="8.5" ry="5" fill="#E4765F" /><ellipse cx="72" cy="108" rx="8.5" ry="5" fill="#E4765F" />
      <path d="M45 106 v4 M48 105.5 v4.5 M75 106 v4 M72 105.5 v4.5" stroke="#B4432F" strokeWidth="1.4" strokeLinecap="round" />
      <g fill="#A93A27">
      <circle cx="60" cy="56" r="31" />
      <circle cx="60" cy="24" r="11" /><circle cx="76" cy="28" r="11" /><circle cx="88" cy="40" r="11" /><circle cx="92" cy="56" r="11" /><circle cx="88" cy="72" r="11" /><circle cx="76" cy="84" r="11" />
      <circle cx="60" cy="88" r="11" /><circle cx="44" cy="84" r="11" /><circle cx="32" cy="72" r="11" /><circle cx="28" cy="56" r="11" /><circle cx="32" cy="40" r="11" /><circle cx="44" cy="28" r="11" />
      </g>
      <circle cx="60" cy="56" r="27" fill="#C04A35" />
      <circle cx="42" cy="37" r="7.5" fill="#D4553E" /><circle cx="42" cy="37" r="3.6" fill="#F2A08E" />
      <circle cx="78" cy="37" r="7.5" fill="#D4553E" /><circle cx="78" cy="37" r="3.6" fill="#F2A08E" />
      <path d="M40 56 C40 43 49 36 60 36 C71 36 80 43 80 56 C80 70 71 79 60 79 C49 79 40 70 40 56 Z" fill="#E4765F" />
      <path d="M53 38 C56 37 64 37 67 38 C65 46 63 52 60 55 C57 52 55 46 53 38 Z" fill="#EC8E78" />
      <ellipse cx="53.5" cy="68" rx="7.5" ry="6" fill="#F7C9BD" /><ellipse cx="66.5" cy="68" rx="7.5" ry="6" fill="#F7C9BD" />
      <path d="M54.5 61 L65.5 61 Q60 68.5 54.5 61 Z" fill="#8E2B1A" />
      <path d="M53 74 Q60 79 67 74" stroke="#3A0F08" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <circle cx="51.5" cy="54" r="4.4" fill="#3A0F08" /><circle cx="68.5" cy="54" r="4.4" fill="#3A0F08" />
      <circle cx="53" cy="52.5" r="1.5" fill="#fff" /><circle cx="70" cy="52.5" r="1.5" fill="#fff" />
      <path d="M46 47.5 q5 -2 10 -0.5 M74 47.5 q-5 -2 -10 -0.5" stroke="#3A0F08" strokeWidth="2.8" fill="none" strokeLinecap="round" />
      <circle cx="44" cy="63" r="3.6" fill="#F2A08E" /><circle cx="76" cy="63" r="3.6" fill="#F2A08E" />
    </>
  )
}

function Utter() {
  return (
    <>
      <ellipse cx="60" cy="111" rx="30" ry="5" fill="rgba(0,0,0,.13)" />
      <path d="M72 108 C94 112 110 100 110 84 C104 94 92 98 76 96 Z" fill="#C9931C" />
      <path d="M41 110 C36 90 39 70 47 62 L73 62 C81 70 84 90 79 110 Z" fill="#E9B330" />
      <path d="M48 110 C47 94 52 80 60 78 C68 80 73 94 72 110 Z" fill="#F8DE8E" />
      <ellipse cx="48" cy="108" rx="8" ry="4.6" fill="#C9931C" /><ellipse cx="72" cy="108" rx="8" ry="4.6" fill="#C9931C" />
      <path d="M45 80 C49 88 55 90 60 88" stroke="#E9B330" strokeWidth="8" fill="none" strokeLinecap="round" />
      <ellipse cx="62" cy="86" rx="5.5" ry="4.2" fill="#8FA0B8" /><ellipse cx="60.5" cy="84.8" rx="2" ry="1" fill="#fff" opacity=".6" /><circle cx="57" cy="89" r="3.6" fill="#C9931C" />
      <path d="M76 78 C86 72 92 62 90 50" stroke="#E9B330" strokeWidth="8" fill="none" strokeLinecap="round" />
      <circle cx="90" cy="47" r="5.6" fill="#C9931C" />
      <path d="M87.5 43 v-2.5 M90.5 42 v-2.5 M93.5 43 v-2.5" stroke="#C9931C" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="36" cy="42" r="5.5" fill="#C9931C" /><circle cx="36" cy="42" r="2.6" fill="#F2A07A" />
      <circle cx="84" cy="42" r="5.5" fill="#C9931C" /><circle cx="84" cy="42" r="2.6" fill="#F2A07A" />
      <path d="M48 64 C50 74 70 74 72 64 Z" fill="#FFF1C9" />
      <ellipse cx="60" cy="51" rx="28" ry="19" fill="#E9B330" />
      <path d="M50 31 C55 29 65 29 70 31 C67 38 64 42 60 43 C56 42 53 38 50 31 Z" fill="#F3CB62" />
      <path d="M42 58 C44 50 52 49 60 49 C68 49 76 50 78 58 C77 66 69 70 60 70 C51 70 43 66 42 58 Z" fill="#FFF1C9" />
      <path d="M54 53.5 C54 50.5 66 50.5 66 53.5 C66 57 62 59 60 59 C58 59 54 57 54 53.5 Z" fill="#3A2A05" />
      <ellipse cx="58" cy="52.6" rx="2" ry="1" fill="#fff" opacity=".7" />
      <path d="M60 59 v2.5 M60 61.5 C57 66 52 65 51.5 62 M60 61.5 C63 66 68 65 68.5 62" stroke="#3A2A05" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <path d="M46 60 l-11 -2 M46 63 l-10 2 M74 60 l11 -2 M74 63 l10 2" stroke="#C9931C" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="50" cy="45" r="4.2" fill="#3A2A05" /><circle cx="70" cy="45" r="4.2" fill="#3A2A05" />
      <circle cx="51.4" cy="43.5" r="1.4" fill="#fff" /><circle cx="71.4" cy="43.5" r="1.4" fill="#fff" />
      <circle cx="42" cy="54" r="3.6" fill="#F2A07A" opacity=".65" /><circle cx="78" cy="54" r="3.6" fill="#F2A07A" opacity=".65" />
    </>
  )
}

function Golden() {
  return (
    <>
      <ellipse cx="60" cy="111" rx="33" ry="5" fill="rgba(0,0,0,.13)" />
      <path d="M80 101 C98 100 108 86 104 70 C102 68 99 69 99 72 C99 84 92 91 79 92 Z" fill="#3B9467" />
      <path d="M35 110 C31 94 42 82 60 82 C78 82 89 94 85 110 Z" fill="#2F7D55" />
      <path d="M47 110 C46 98 51 88 60 86 C69 88 74 98 73 110 Z" fill="#5BB487" />
      <ellipse cx="47" cy="108" rx="8" ry="4.6" fill="#3B9467" /><ellipse cx="73" cy="108" rx="8" ry="4.6" fill="#3B9467" />
      <g transform="rotate(-8 60 84)">
      <path d="M37 52 C37 38 47 31 60 31 C73 31 83 38 83 52 C83 67 76 79 60 81 C44 79 37 67 37 52 Z" fill="#3B9467" />
      <path d="M51 33 C55 31 65 31 69 33 C67 41 64 46 60 48 C56 46 53 41 51 33 Z" fill="#5BB487" />
      <path d="M44 38 C32 37 25 48 27 64 C28 74 37 77 41 70 C46 61 48 48 44 38 Z" fill="#2F7D55" />
      <path d="M76 38 C88 37 95 48 93 64 C92 74 83 77 79 70 C74 61 72 48 76 38 Z" fill="#2F7D55" />
      <path d="M33 60 C34 66 36 69 39 69 M87 60 C86 66 84 69 81 69" stroke="#1E5C3D" strokeWidth="1.6" fill="none" strokeLinecap="round" opacity=".6" />
      <ellipse cx="60" cy="66" rx="15" ry="11" fill="#D5EEDF" />
      <path d="M55 72 C55 82 65 82 65 72 Z" fill="#F2A7A0" />
      <path d="M60 73 v5" stroke="#E07F78" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M51 69 C55 74 58 73 60 70 C62 73 65 74 69 69" stroke="#0F2C1D" strokeWidth="2.3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="60" cy="61" rx="6.2" ry="4.4" fill="#0F2C1D" />
      <ellipse cx="58.2" cy="59.8" rx="2" ry="1.1" fill="#fff" opacity=".8" />
      <circle cx="50" cy="51" r="4.5" fill="#0F2C1D" /><circle cx="70" cy="51" r="4.5" fill="#0F2C1D" />
      <circle cx="51.6" cy="49.4" r="1.6" fill="#fff" /><circle cx="71.6" cy="49.4" r="1.6" fill="#fff" />
      <path d="M45 44 q5 -3 9 -1 M75 44 q-5 -3 -9 -1" stroke="#1E5C3D" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <circle cx="45" cy="62" r="3.6" fill="#F2A7A0" opacity=".7" /><circle cx="75" cy="62" r="3.6" fill="#F2A7A0" opacity=".7" />
      </g>
    </>
  )
}

function Baver() {
  return (
    <>
      <ellipse cx="60" cy="111" rx="32" ry="5" fill="rgba(0,0,0,.13)" />
      <g transform="rotate(-18 92 100)">
      <ellipse cx="92" cy="100" rx="17" ry="9" fill="#24497F" />
      <path d="M80 96 L104 104 M80 104 L104 96 M86 93 L86 107 M92 92 L92 108 M98 93 L98 107" stroke="#3F6DB5" strokeWidth="1.4" opacity=".8" />
      </g>
      <path d="M33 110 C27 88 38 68 60 68 C82 68 93 88 87 110 Z" fill="#3F6DB5" />
      <ellipse cx="60" cy="95" rx="18" ry="15" fill="#9DB8E3" />
      <ellipse cx="47" cy="108" rx="9" ry="5" fill="#24497F" /><ellipse cx="73" cy="108" rx="9" ry="5" fill="#24497F" />
      <ellipse cx="45" cy="90" rx="5" ry="4" fill="#5D88CC" /><ellipse cx="75" cy="90" rx="5" ry="4" fill="#5D88CC" />
      <circle cx="39" cy="33" r="6.5" fill="#2F5596" /><circle cx="39" cy="33" r="3" fill="#9DB8E3" />
      <circle cx="81" cy="33" r="6.5" fill="#2F5596" /><circle cx="81" cy="33" r="3" fill="#9DB8E3" />
      <ellipse cx="60" cy="50" rx="26" ry="23" fill="#3F6DB5" />
      <path d="M51 29 C55 27 65 27 69 29 C67 36 64 40 60 41 C56 40 53 36 51 29 Z" fill="#5D88CC" />
      <ellipse cx="60" cy="61" rx="15" ry="10.5" fill="#CFDDF3" />
      <rect x="55" y="63" width="10" height="10" rx="2" fill="#FFFFFF" stroke="#9DB8E3" strokeWidth="1" />
      <path d="M60 63.5 v9" stroke="#9DB8E3" strokeWidth="1.2" />
      <path d="M50 61 C54 65 57 64 60 62 C63 64 66 65 70 61" stroke="#0D1F3D" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="60" cy="56" rx="6" ry="4.2" fill="#0D1F3D" />
      <ellipse cx="58.2" cy="54.9" rx="2" ry="1" fill="#fff" opacity=".7" />
      <path d="M46 60 l-11 -2 M46 63 l-10 2 M74 60 l11 -2 M74 63 l10 2" stroke="#7C9BCF" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="50" cy="46" r="4.3" fill="#0D1F3D" /><circle cx="70" cy="46" r="4.3" fill="#0D1F3D" />
      <path d="M45 39.5 q5 -2.5 10 0 M65 39.5 q5 -2.5 10 0" stroke="#24497F" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <circle cx="51.5" cy="44.5" r="1.5" fill="#fff" /><circle cx="71.5" cy="44.5" r="1.5" fill="#fff" />
      <circle cx="43" cy="55" r="3.6" fill="#F2A7A0" opacity=".5" /><circle cx="77" cy="55" r="3.6" fill="#F2A7A0" opacity=".5" />
    </>
  )
}

const FIGUR: Record<Farg, () => React.ReactElement> = { rod: Lejon, gul: Utter, gron: Golden, bla: Baver }

export interface DjurProps {
  /** Färgen, eller mittemellan (alla fyra). */
  farg: Farg | 'mittemellan'
  storlek?: number
  className?: string
}

/** Ett djur i en egen svg, 120 × 120 i vyn. Dekorativt: namnet står alltid i texten bredvid. */
export default function Djur({ farg, storlek = 76, className }: DjurProps) {
  if (farg === 'mittemellan') {
    return (
      <svg viewBox="0 0 120 120" width={storlek} height={storlek} className={className} aria-hidden="true" focusable="false">
        <svg x="2" y="2" width="58" height="58" viewBox="0 0 120 120"><Golden /></svg>
        <svg x="60" y="2" width="58" height="58" viewBox="0 0 120 120"><Utter /></svg>
        <svg x="2" y="60" width="58" height="58" viewBox="0 0 120 120"><Baver /></svg>
        <svg x="60" y="60" width="58" height="58" viewBox="0 0 120 120"><Lejon /></svg>
      </svg>
    )
  }
  const Figur = FIGUR[farg]
  return (
    <svg viewBox="0 0 120 120" width={storlek} height={storlek} className={className} aria-hidden="true" focusable="false">
      <Figur />
    </svg>
  )
}

/** De fyra djuren i snabbtestets ingång (B0), utan färgens betydelse. */
export function AllaDjur({ className }: { className?: string }) {
  return (
    <>
      <svg x="8" y="10" width="46" height="46" viewBox="0 0 120 120" className={className}><Golden /></svg>
      <svg x="58" y="10" width="46" height="46" viewBox="0 0 120 120" className={className}><Utter /></svg>
      <svg x="8" y="60" width="46" height="46" viewBox="0 0 120 120" className={className}><Baver /></svg>
      <svg x="58" y="60" width="46" height="46" viewBox="0 0 120 120" className={className}><Lejon /></svg>
    </>
  )
}
