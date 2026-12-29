/** Frågorna som användare har rapporterat och som ingen har hanterat än. Server component. */

import Link from 'next/link'
import LyftKort from '@/components/rum/LyftKort'
import { KNAPP_PRIMAR, LANK } from '@/components/shell/knappar'
import { datumKort } from '@/lib/admin/tomt'
import { storBokstav, talOrd } from '../pren/ord'
import FragaFigur from './FragaFigur'
import { ORSAK_TEXT, type GranskaFraga } from './berakning'

const VISA = 6
const href = (f: GranskaFraga) => `/admin/fragor?rapport=${f.id}`

function rubrik(fragor: GranskaFraga[] | null): { titel: string; text: string } {
  if (!fragor) return { titel: 'Rapporterna gick inte att läsa', text: 'Databasen svarade inte. Ladda om sidan om en stund.' }
  const n = fragor.length
  if (!n) return { titel: 'Inga frågor att granska', text: 'Alla rapporter från användarna är hanterade.' }
  const facit = fragor.filter((f) => f.orsak === 'ratt_svar_fel').length
  const forsta = n === 1 ? 'En användare säger att något är fel.' : 'Användare har rapporterat dem.'
  const andra = n === 1 ? (facit ? ' Det gäller facit.' : '') : facit ? ` ${storBokstav(talOrd(facit))} av dem gäller facit.` : ' Ingen gäller facit.'
  return { titel: `${storBokstav(talOrd(n))} ${n === 1 ? 'fråga' : 'frågor'} att granska`, text: forsta + andra }
}

export default function GranskaKort({ fragor, typNamn }: { fragor: GranskaFraga[] | null; typNamn: Record<string, string> }) {
  const { titel, text } = rubrik(fragor)
  const alla = fragor ?? []
  return (
    <LyftKort label="Frågor att granska" className="lg:p-7">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="font-display text-[22px] font-extrabold leading-[27px] tracking-[-.02em] text-ink-1 lg:text-[28px] lg:leading-[34px]">{titel}</h2>
          <p className="mt-1 text-[15px] leading-[22px] text-ink-2">{text}</p>
        </div>
        {alla[0] ? (
          <Link href={href(alla[0])} className={`${KNAPP_PRIMAR} shrink-0 lg:w-auto`}>
            Granska nästa
          </Link>
        ) : null}
      </div>
      {alla.length ? (
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {alla.slice(0, VISA).map((f, i) => (
            <li key={f.q_id}>
              <Link href={href(f)} className={`flex h-full items-center gap-4 rounded-2xl p-3 lg:p-4 ${f.orsak === 'ratt_svar_fel' ? 'bg-ton' : 'bg-papper-2'}`}>
                <FragaFigur kind={f.test_kind} nr={i} className="h-14 w-14 shrink-0 lg:h-[84px] lg:w-[84px]" />
                <span className="min-w-0">
                  <span className="block font-display text-lg font-bold leading-6 text-ink-1">{ORSAK_TEXT[f.orsak] ?? f.orsak}</span>
                  <span className="block text-[15px] leading-[22px] text-ink-2">{typNamn[f.test_kind] ?? f.test_kind}</span>
                  <span className="block text-[13px] leading-[18px] text-ink-2">
                    {datumKort(f.created_at)}
                    {f.antal > 1 ? `, ${f.antal} rapporter` : ''}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : null}
      <Link href="/admin/fragor?flik=rapporter#flikar" className={`${LANK} mt-3 inline-flex min-h-11 items-center`}>
        Se alla rapporter
      </Link>
    </LyftKort>
  )
}
