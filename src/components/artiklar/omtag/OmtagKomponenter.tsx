/**
 * MDX-komponenterna för omtaget av testklustret (plan v3, 3.1). API:t står i
 * docs/rapporter/omtag-v3-komponenter-2026-12-28.md. Alla är
 * serverkomponenter: innehållet står i serverns HTML, också lösningen bakom
 * "Visa lösning" (Google indexerar innehåll i hopfällda element).
 *
 * MDX tar bort JavaScript-uttryck i attribut (next-mdx-remote 6, blockJS),
 * så alla attribut är text. Listor skrivs med lodstreck: "Tid|30 min|12 min".
 */

import type { ReactNode } from 'react'
import { LosningSummary } from './Ovning'
import { LosningVakt } from './OvningSvar'

/* ------------------------------------------------------------ Visa lösning */

/**
 * En lösning bakom "Visa lösning", som <details> i serverns HTML. Bara för
 * fasta exempeluppgifter byggda utanför de rättade bankerna, aldrig i provrutan.
 *
 *   <VisaLosning>
 *
 *   **Svar: C.** Regeln är ...
 *
 *   </VisaLosning>
 */
export function VisaLosning({ children, knapp = 'Visa lösning', slug = '' }: { children: ReactNode; knapp?: string; slug?: string }) {
  // Övningskortets knapp och lösningsyta (våg B, uppgiftsvisning-gemensam-plan-2026-12-29):
  // summary som kloss med chevron, texten exakt "Visa lösning" i serverns HTML
  // (V6). "Dölj lösning" sätter LosningVakt i öppet läge.
  return (
    <details className="omtag-losning prov-rum ov-losning ov-fri" data-losning="">
      <LosningSummary text={knapp} />
      <div className="ov-los-kropp">
        {children}
        <LosningVakt slug={slug} />
      </div>
    </details>
  )
}

/* ------------------------------------------------------------ Faktatabell */

const dela = (s: string | undefined): string[] => (s ? s.split('|').map((x) => x.trim()) : [])

/**
 * Faktatabell med källa per rad (plan v3, 3.1 punkt 3). Sista kolumnen är
 * alltid Källa och länkas när href finns.
 *
 *   <FaktaTabell kolumner="Uppgift|Klassisk|Adaptive Matrigma" beskrivning="Matrigma i siffror">
 *   <FaktaRad varden="Tid|40 minuter|12 minuter" kalla="Assessio" href="https://assessio.com/aptitude/" />
 *   </FaktaTabell>
 */
export function FaktaTabell({
  kolumner,
  beskrivning,
  children,
}: {
  kolumner: string
  /** Tabellens caption, för skärmläsare och som citerbar etikett. Valfri. */
  beskrivning?: string
  children: ReactNode
}) {
  const kol = dela(kolumner)
  return (
    <div className="overflow-x-auto my-6">
      <table className="w-full">
        {beskrivning ? <caption className="sr-only">{beskrivning}</caption> : null}
        <thead>
          <tr>
            {kol.map((k) => (
              <th key={k} scope="col">
                {k}
              </th>
            ))}
            <th scope="col">Källa</th>
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  )
}

/** En rad i FaktaTabell. Första värdet blir radens rubrikcell. */
export function FaktaRad({ varden, kalla, href }: { varden: string; kalla: string; href?: string }) {
  const v = dela(varden)
  return (
    <tr>
      {v.map((x, i) =>
        i === 0 ? (
          <th key={i} scope="row">
            {x}
          </th>
        ) : (
          <td key={i}>{x}</td>
        )
      )}
      <td>
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer">
            {kalla}
          </a>
        ) : (
          kalla
        )}
      </td>
    </tr>
  )
}

/* ------------------------------------------------------------ Fördelning */

/**
 * Egen data som figur (plan v3, 3.1 och 3.3): staplar ritade på servern och
 * en hel mening under som går att citera fristående, sedan metodraden.
 *
 *   <Fordelning
 *     etiketter="0 rätt|1 rätt|2 rätt|3 rätt|4 rätt|5 rätt"
 *     varden="42|48|172|231|355|288"
 *     enhet="prov"
 *     mening="Av 1 136 gratisprov ... fick 25,4 procent alla fem rätt (14 oktober till 27 december 2026)."
 *     metod="Gratisprov utan konto. Samma person kan ha gjort provet flera gånger. ..."
 *   />
 */
export function Fordelning({
  etiketter,
  varden,
  enhet = 'prov',
  mening,
  metod,
}: {
  etiketter: string
  varden: string
  enhet?: string
  mening: string
  metod?: string
}) {
  const e = dela(etiketter)
  const v = dela(varden).map((x) => Number(x.replace(/\s/g, '').replace(',', '.')))
  const max = Math.max(1, ...v.filter((x) => Number.isFinite(x)))
  const summa = v.reduce((a, b) => a + (Number.isFinite(b) ? b : 0), 0)
  return (
    <figure className="not-prose omtag-fordelning my-6 rounded-xl border border-slate-200 bg-white p-4">
      <table className="w-full border-separate border-spacing-y-1 text-sm">
        <caption className="sr-only">{mening}</caption>
        <thead className="sr-only">
          <tr>
            <th scope="col">Utfall</th>
            <th scope="col">Antal {enhet}</th>
            <th scope="col">Andel</th>
          </tr>
        </thead>
        <tbody>
          {e.map((etikett, i) => {
            const n = v[i] ?? 0
            const andel = summa > 0 ? Math.round((n / summa) * 1000) / 10 : 0
            return (
              <tr key={etikett}>
                <th scope="row" className="w-20 whitespace-nowrap pr-3 text-left font-medium">
                  {etikett}
                </th>
                <td className="w-full">
                  <span className="block h-5 rounded bg-indigo-500" style={{ width: `${Math.max(1, (n / max) * 100)}%` }} aria-hidden="true" />
                </td>
                <td className="whitespace-nowrap pl-3 text-right tabular-nums">
                  {n.toLocaleString('sv-SE')} {enhet}, {andel.toLocaleString('sv-SE')} %
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <figcaption className="mt-3 text-[15px] leading-6 text-slate-800">{mening}</figcaption>
      {metod ? <p className="mt-2 text-[13px] leading-5 text-slate-600">{metod}</p> : null}
    </figure>
  )
}
