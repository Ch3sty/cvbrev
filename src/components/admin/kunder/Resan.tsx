/** Kundens resa på väggen: vågrät på dator, lodrät på mobil. */

import { datumKort } from '@/lib/admin/tomt'
import type { Steg } from '@/lib/admin/kunder/lage'

type Punkt = Steg | 'idag'

const NU_STIL = { background: 'var(--koppar-ljus)', boxShadow: '0 0 0 6px color-mix(in srgb, var(--koppar) 35%, transparent), 0 0 22px 8px color-mix(in srgb, var(--koppar) 45%, transparent)' }
const PRICKAR = { backgroundImage: 'linear-gradient(90deg, var(--vagg-svag) 50%, transparent 50%)', backgroundSize: '10px 3px' }
const PRICKAR_NER = { backgroundImage: 'linear-gradient(180deg, var(--vagg-svag) 50%, transparent 50%)', backgroundSize: '3px 10px' }

function Prick({ p }: { p: Punkt }) {
  if (p === 'idag') return <span className="block h-3 w-3 rounded-full" style={NU_STIL} />
  if (p.kommande) return <span className="block h-[21px] w-[21px] rounded-full border-[3px] border-vagg-mjuk bg-vagg" />
  return <span className={`block h-[22px] w-[22px] rounded-full ${p.ring ? 'border-4 border-koppar bg-vagg' : 'bg-koppar'}`} />
}

export default function Resan({ steg }: { steg: Steg[] }) {
  const medIdag = (lista: Steg[]): Punkt[] => [...lista.filter((s) => !s.kommande), 'idag', ...lista.filter((s) => s.kommande)]
  const bred = medIdag(steg.filter((s) => !s.baraMobil))
  const lang = medIdag(steg)
  const kommande = (p: Punkt | undefined) => p !== undefined && p !== 'idag' && p.kommande

  return (
    <>
      <ol aria-label="Användarens resa" className="hidden pb-7 pt-8 md:flex">
        {bred.map((p, i) => {
          const nasta = bred[i + 1]
          return (
            <li key={i} className={`relative min-w-0 text-center ${p === 'idag' ? 'flex-[.6]' : 'flex-1'}`}>
              {i > 0 ? (
                <span aria-hidden="true" className={`absolute left-0 right-1/2 top-[25px] h-[3px] ${kommande(p) ? '' : 'bg-koppar'}`} style={kommande(p) ? PRICKAR : undefined} />
              ) : null}
              {nasta ? (
                <span aria-hidden="true" className={`absolute left-1/2 right-0 top-[25px] h-[3px] ${kommande(nasta) ? '' : 'bg-koppar'}`} style={kommande(nasta) ? PRICKAR : undefined} />
              ) : null}
              {p === 'idag' ? <span className="absolute inset-x-0 -top-4 text-[13px] text-koppar-ljus">I dag</span> : null}
              <span aria-hidden="true" className="relative flex h-[52px] items-center justify-center">
                <Prick p={p} />
              </span>
              {p === 'idag' ? null : (
                <>
                  <span className="block text-[15px] font-semibold leading-5 text-vagg-ink">{p.namn}</span>
                  <span className="block text-[13px] leading-5 text-vagg-mjuk">{datumKort(p.tid)}</span>
                </>
              )}
            </li>
          )
        })}
      </ol>

      <ol aria-label="Användarens resa" className="py-5 md:hidden">
        {lang.map((p, i) => {
          const nasta = lang[i + 1]
          return (
            <li key={i} className="relative flex min-h-11 items-center gap-4">
              {i > 0 ? (
                <span aria-hidden="true" className={`absolute bottom-1/2 left-[10px] top-0 w-[3px] ${kommande(p) ? '' : 'bg-koppar'}`} style={kommande(p) ? PRICKAR_NER : undefined} />
              ) : null}
              {nasta ? (
                <span aria-hidden="true" className={`absolute bottom-0 left-[10px] top-1/2 w-[3px] ${kommande(nasta) ? '' : 'bg-koppar'}`} style={kommande(nasta) ? PRICKAR_NER : undefined} />
              ) : null}
              <span aria-hidden="true" className="relative flex w-[23px] shrink-0 justify-center">
                <Prick p={p} />
              </span>
              {p === 'idag' ? (
                <span className="text-sm text-koppar-ljus">I dag</span>
              ) : (
                <span className="flex min-w-0 flex-1 items-baseline justify-between gap-3">
                  <span className="text-[15px] font-semibold text-vagg-ink">{p.namn}</span>
                  <span className="shrink-0 text-[13px] text-vagg-mjuk">{datumKort(p.tid)}</span>
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </>
  )
}
