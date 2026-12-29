// src/lib/admin/kunder/csv.ts
//
// Kundlistan som CSV. Semikolon och BOM, så att svensk Excel öppnar den rätt.
//
// Namn och e-post skriver kunden själv. Ett namn som börjar med =, +, - eller
// @ körs annars som en formel när filen öppnas, så sådana celler får en
// apostrof först.

import { arTyst, franText, kallaText, paketNamnForKund, radEtikett, slutdatum, type KundRad } from './urval'
import { dagISverige } from './urval'

export function csvCell(v: string | number | null | undefined): string {
  let s = v === null || v === undefined ? '' : String(v)
  if (typeof v !== 'number' && /^[\s\u0000-\u001f]*[=+\-@＝＋－＠|%]/.test(s)) s = `'${s}`
  if (/^[\t\r\n]/.test(s)) s = `'${s}`
  return `"${s.replace(/"/g, '""')}"`
}

const RUBRIKER = [
  'Namn',
  'E-post',
  'Paket',
  'Läge',
  'Förnyas eller slutar',
  'Konto skapat',
  'Senast inne',
  'Tyst',
  'Kom från',
  'Sida',
  'Provdatum',
  'CV',
  'Brev',
  'Tackat nej till mejl',
]

export function kunderSomCsv(rader: readonly KundRad[], nu: number): string {
  const dag = (iso: string | null) => (iso ? dagISverige(iso) : '')
  const ut = [RUBRIKER.map(csvCell).join(';')]
  for (const r of rader) {
    ut.push(
      [
        r.namn,
        r.epost,
        paketNamnForKund(r, nu),
        radEtikett(r, nu).text,
        dag(slutdatum(r, nu)),
        dag(r.skapad),
        dag(r.senast),
        arTyst(r, nu) ? 'ja' : 'nej',
        franText(r),
        kallaText(r.kalla),
        r.provdatum,
        r.cv,
        r.brev,
        r.avbojt ? 'ja' : 'nej',
      ]
        .map(csvCell)
        .join(';')
    )
  }
  return `\uFEFF${ut.join('\r\n')}\r\n`
}
