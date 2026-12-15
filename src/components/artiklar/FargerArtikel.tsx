/**
 * Färgerna i artiklarna om personlighet och färg
 * (docs/plan-artiklar-personlighet-2026-12.md, kod 0): färgkortet med djur
 * och länk, de fyra korten i ett rutnät och kartan med de två
 * personlighetsdragen. Serverkomponenter utan klientkod.
 *
 * Texterna kommer ur innehållet (innehall-farg-och-delar.md), aldrig skrivna
 * här, så att artikeln och resultatet säger samma sak. Ordregeln gäller:
 * färgen säger aldrig noggrann, strukturerad eller pålitlig.
 */

import Link from 'next/link'
import { FARGER } from '@/lib/personlighet/innehall'
import type { Farg } from '@/lib/personlighet/typer'
import Djur from '@/components/personlighet/Djur'

const ORDNING: Farg[] = ['rod', 'gul', 'gron', 'bla']

/** Färgsidornas adresser. Hubben länkar hit med färgens namn som ankare. */
export const FARGSIDA: Record<Farg, string> = {
  rod: '/artiklar/rod-personlighet',
  gul: '/artiklar/gul-personlighet',
  gron: '/artiklar/gron-personlighet',
  bla: '/artiklar/bla-personlighet',
}

const MJUK: Record<Farg, string> = {
  rod: 'var(--pers-rod-mjuk)',
  gul: 'var(--pers-gul-mjuk)',
  gron: 'var(--pers-gron-mjuk)',
  bla: 'var(--pers-bla-mjuk)',
}
const INK: Record<Farg, string> = {
  rod: 'var(--pers-rod-ink)',
  gul: 'var(--pers-gul-ink)',
  gron: 'var(--pers-gron-ink)',
  bla: 'var(--pers-bla-ink)',
}

function arFarg(v: string | undefined): v is Farg {
  return v === 'rod' || v === 'gul' || v === 'gron' || v === 'bla'
}

export interface FargkortArtikelProps {
  farg: string
  /**
   * Visa länken till färgens sida. I MDX tar next-mdx-remote bort uttryck som
   * lank={false}, så skriv lank="nej" där; strängen "false" räknas också.
   */
  lank?: boolean | string
  /**
   * Sidans slug, satt av artikelsidan. Kortet länkar aldrig till sidan det
   * står på, oavsett lank.
   */
  aktuellSlug?: string
}

function visaLank(lank: boolean | string | undefined): boolean {
  if (lank === undefined || lank === true) return true
  if (lank === false) return false
  return !['false', 'nej', 'av'].includes(lank.trim().toLowerCase())
}

/** Ett färgkort: djuret, färgen med typnamnet, djuret i ord och kortraden. */
export function FargkortArtikel({ farg, lank, aktuellSlug }: FargkortArtikelProps) {
  if (!arFarg(farg)) return null
  const t = FARGER[farg]
  const egenSida = aktuellSlug !== undefined && FARGSIDA[farg] === `/artiklar/${aktuellSlug}`
  const medLank = visaLank(lank) && !egenSida
  return (
    <div
      className="not-prose flex h-full flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-start"
      style={{ background: MJUK[farg] }}
      data-fargkort-artikel={farg}
    >
      <Djur farg={farg} storlek={84} className="shrink-0" />
      <div className="min-w-0 flex-1">
        <p className="m-0 text-xl font-extrabold leading-tight" style={{ color: INK[farg] }}>
          {t.namn}, {t.typnamn}
        </p>
        <p className="m-0 mt-1 text-sm text-slate-700">
          Djur: <b>{t.djurObestamd.toLowerCase()}</b>
        </p>
        <p className="m-0 mt-2 text-[15px] leading-snug text-slate-800">{t.kort}</p>
        <p className="m-0 mt-2 text-sm text-slate-700">
          <span className="font-semibold">I jobbet:</span> {t.iJobbet}
        </p>
        {medLank ? (
          <p className="m-0 mt-3 text-sm font-semibold">
            <Link href={FARGSIDA[farg]} style={{ color: INK[farg] }} className="underline underline-offset-2">
              {t.namn.toLowerCase()} personlighet
            </Link>
          </p>
        ) : null}
      </div>
    </div>
  )
}

/** De fyra färgkorten i ordningen röd, gul, grön, blå. */
export function FargerOversikt() {
  return (
    <div className="not-prose my-8 grid gap-4 sm:grid-cols-2">
      {ORDNING.map((f) => (
        <FargkortArtikel key={f} farg={f} />
      ))}
    </div>
  )
}

export interface FargKartaProps {
  /** Färgen som lyfts fram. Utan värde är alla fyra lika starka. */
  markera?: string
}

/**
 * Kartan: Utåtriktning vågrätt, Vänlighet lodrätt (rak nedåt, omtänksam
 * uppåt), fyra fält och mittzonen. Samma indelning som färgen räknas med
 * (src/lib/personlighet/farg.ts): kvadranten avgör färgen, nära mitten blir
 * det mittemellan, nära en axel två färger.
 */
export function FargKarta({ markera }: FargKartaProps) {
  const m = arFarg(markera) ? markera : null
  const fält: { farg: Farg; x: number; y: number }[] = [
    { farg: 'gron', x: 40, y: 20 },
    { farg: 'gul', x: 200, y: 20 },
    { farg: 'bla', x: 40, y: 180 },
    { farg: 'rod', x: 200, y: 180 },
  ]
  const titel = m
    ? `Karta över färgerna där ${FARGER[m].namn.toLowerCase()} är markerad: utåtriktning vågrätt, rak eller omtänksam lodrätt, och en mittzon`
    : 'Karta över de fyra färgerna: utåtriktning vågrätt, rak eller omtänksam lodrätt, och en mittzon där profilen blir mittemellan'
  return (
    <figure className="not-prose my-8">
      <svg viewBox="0 0 400 400" className="mx-auto block h-auto w-full max-w-[440px]" role="img" aria-label={titel}>
        <title>{titel}</title>
        {fält.map(({ farg, x, y }) => {
          const nedtonad = m !== null && m !== farg
          return (
            <g key={farg} opacity={nedtonad ? 0.35 : 1}>
              <rect x={x} y={y} width={160} height={160} rx={18} fill={MJUK[farg]} stroke={m === farg ? INK[farg] : 'none'} strokeWidth={3} />
              <text x={x + 80} y={y + (y < 100 ? 34 : 140)} textAnchor="middle" fontSize="17" fontWeight="800" fill={INK[farg]}>
                {FARGER[farg].namn}
              </text>
              <text x={x + 80} y={y + (y < 100 ? 54 : 120)} textAnchor="middle" fontSize="12.5" fill={INK[farg]}>
                {FARGER[farg].typnamn}
              </text>
            </g>
          )
        })}
        {/* Axlarna */}
        <line x1="30" y1="200" x2="370" y2="200" stroke="#57534E" strokeWidth="1.5" />
        <line x1="200" y1="10" x2="200" y2="350" stroke="#57534E" strokeWidth="1.5" />
        <path d="M370 200 l-9 -5 v10 z M30 200 l9 -5 v10 z M200 10 l-5 9 h10 z M200 350 l-5 -9 h10 z" fill="#57534E" />
        {/* Mittzonen */}
        <circle cx="200" cy="200" r="46" fill="#FFFFFF" fillOpacity="0.85" stroke="#78716C" strokeDasharray="4 4" strokeWidth="1.5" />
        <text x="200" y="197" textAnchor="middle" fontSize="12" fontWeight="700" fill="#44403C">Mitt-</text>
        <text x="200" y="212" textAnchor="middle" fontSize="12" fontWeight="700" fill="#44403C">emellan</text>
        {/* Axeletiketter */}
        <text x="370" y="372" textAnchor="end" fontSize="13" fontWeight="700" fill="#44403C">Utåtriktad →</text>
        <text x="30" y="372" textAnchor="start" fontSize="13" fontWeight="700" fill="#44403C">← Eftertänksam</text>
        <text x="200" y="392" textAnchor="middle" fontSize="12" fill="#57534E">Utåtriktning</text>
        <text x="14" y="200" textAnchor="middle" fontSize="12" fill="#57534E" transform="rotate(-90 14 200)">Vänlighet</text>
        <text x="386" y="104" textAnchor="middle" fontSize="13" fontWeight="700" fill="#44403C" transform="rotate(90 386 104)">Omtänksam ↑</text>
        <text x="386" y="290" textAnchor="middle" fontSize="13" fontWeight="700" fill="#44403C" transform="rotate(90 386 290)">↓ Rak</text>
      </svg>
      <figcaption className="mt-3 text-center text-sm text-slate-600">
        Färgen ur två personlighetsdrag. Nära mitten blir det mittemellan, nära en axel två färger.
      </figcaption>
    </figure>
  )
}
