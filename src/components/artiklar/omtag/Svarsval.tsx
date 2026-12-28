'use client'

/**
 * Svarsvalet på övningsarket (plan v3 5.13 och skiss b7: "uppgifterna blir
 * interaktiva med lösning bakom knapp"). Alternativen står som knappar i
 * serverns HTML; klienten lägger bara till att ett klick visar rätt eller fel.
 * Lösningen ligger kvar bakom "Visa lösning" (VisaLosning). Ingen konto-spärr.
 *
 *   <Svarsval ratt="C" alternativ="21|23|24|29" />   textalternativ, A, B, C ...
 *   <Svarsval ratt="A" antal="6" />                  bokstäverna till en ritad uppgift
 *
 * Attributen är text, eftersom MDX tar bort uttryck (next-mdx-remote, blockJS).
 */

import { useId, useState } from 'react'

const BOKSTAV = (i: number) => String.fromCharCode(65 + i)

export default function Svarsval({ ratt, alternativ, antal }: { ratt: string; alternativ?: string; antal?: string }) {
  const texter = alternativ ? alternativ.split('|').map((t) => t.trim()) : null
  const n = texter ? texter.length : Math.max(2, Math.min(8, Number(antal) || 6))
  const rattIndex = ratt.trim().toUpperCase().charCodeAt(0) - 65
  const [vald, setVald] = useState<number | null>(null)
  const id = useId()
  const svarRatt = vald !== null && vald === rattIndex

  return (
    <div className="not-prose omtag-svarsval my-4" role="group" aria-labelledby={`${id}-rubrik`}>
      <p id={`${id}-rubrik`} className="mb-2 text-sm font-semibold text-slate-700">
        Välj ditt svar
      </p>
      <div className={texter ? 'grid gap-2 sm:grid-cols-2' : 'flex flex-wrap gap-2'}>
        {Array.from({ length: n }, (_, i) => {
          const markerad = vald === i
          const tillstand = markerad ? (i === rattIndex ? 'ratt' : 'fel') : undefined
          return (
            <button
              key={i}
              type="button"
              aria-pressed={markerad}
              data-svar={tillstand}
              onClick={() => setVald(i)}
              className={[
                'min-h-11 rounded-xl border-2 px-4 py-2 text-[15px] font-medium leading-5 transition-colors',
                'focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-indigo-600',
                texter ? 'w-full text-left' : 'min-w-11 text-center',
                tillstand === 'ratt'
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                  : tillstand === 'fel'
                    ? 'border-rose-600 bg-rose-50 text-rose-900'
                    : 'border-slate-300 bg-white text-slate-900 hover:border-slate-500',
              ].join(' ')}
            >
              {texter ? `${BOKSTAV(i)}. ${texter[i]}` : BOKSTAV(i)}
            </button>
          )
        })}
      </div>
      <p className="mt-2 min-h-6 text-sm font-semibold" aria-live="polite" data-svar-besked={vald === null ? undefined : svarRatt ? 'ratt' : 'fel'}>
        {vald === null ? '' : svarRatt ? `Rätt, ${BOKSTAV(rattIndex)} är rätt svar.` : 'Inte rätt. Försök igen eller öppna lösningen.'}
      </p>
    </div>
  )
}
