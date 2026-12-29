/** Små tal med bokstäver, som i vanlig text: "Två gav inget skäl". */

const ORD = ['inga', 'en', 'två', 'tre', 'fyra', 'fem', 'sex', 'sju', 'åtta', 'nio', 'tio', 'elva', 'tolv'] as const

/** 0 till 12 med bokstäver, resten med siffror. */
export function talOrd(n: number): string {
  return ORD[n] ?? n.toLocaleString('sv-SE')
}

export function storBokstav(s: string): string {
  return s.charAt(0).toUpperCase() + s.slice(1)
}
