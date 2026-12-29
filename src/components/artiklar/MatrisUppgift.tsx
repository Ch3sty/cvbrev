/**
 * Matris- och serieuppgifterna i testartiklarna (saas-leads beslut 3,
 * 2026-11-09): samma figurritare som testerna (grafik v3, FigurV7 och
 * LuckaV7), så att uppgifterna kan visa rotation, spegling och överlägg,
 * som tecken i en tabell inte klarade.
 *
 * Uppgifterna står i src/lib/artikelfigurer/{matriser,serier,analogier}.json, egna
 * för artiklarna och aldrig bankens (facit får inte läcka). De byggs av
 * generatorns kedja och går genom samma kontroller som banken:
 *   node scripts/v7-facit-check.mjs src/lib/artikelfigurer/matriser.json
 *   node scripts/v7-geometri-check.mjs src/lib/artikelfigurer/matriser.json
 *   node scripts/v7-facit-check.mjs --serie src/lib/artikelfigurer/serier.json
 *   node scripts/v7-geometri-check.mjs --serie src/lib/artikelfigurer/serier.json
 *
 * Figuren är aria-hidden. Uppgiften står som text i en figcaption för
 * skärmläsare (beskrivning i datafilen), och lösningen skrivs i artikeln.
 * Ingen JavaScript: komponenten renderas på servern.
 *
 *   <MatrisUppgift id="logik-u9" />   rutnätet (eller raden) och A till F
 *   <MatrisFacit id="logik-u9" />     luckan ifylld med facit, för "Visa lösning"
 */

import { cn } from '@/lib/utils'
import { FigurV7, LuckaV7, type LayeredCell } from '@/lib/logicTestV7/layered.v7'
import matriser from '@/lib/artikelfigurer/matriser.json'
import serier from '@/lib/artikelfigurer/serier.json'
import analogier from '@/lib/artikelfigurer/analogier.json'
// Omtaget v3: exemplen i skisserna c1 och c2, ordagrant som SVG (scripts/omtag/exempel-ur-skiss.mjs).
import omtagExempel from '@/lib/artikelfigurer/omtag-exempel.json'
import { ALLA_MATRISFRAGOR, BANK_VERSION, TRANINGSVERSION, valbarI, type Versionsfalt } from '@/lib/logicTestV7/selectQuestions.v7'
import { hashString, mulberry32 } from '@/lib/logicTestV7/blanda'
import { VisaLosning } from '@/components/artiklar/omtag/OmtagKomponenter'

export type Uppgift = {
  id: string
  /** 3 × 3 (matris) eller 2 × 2 (analogi) med null i luckan, eller fem figurer och luckan (serie). */
  celler: (LayeredCell | null)[]
  kolumner: number
  serie: boolean
  options: LayeredCell[]
  correctAnswer: number
  beskrivning: string
}

/** En rad i datafilerna: matris och analogi har grid, serien har rad. */
type Rad = {
  id: string
  grid?: (LayeredCell | null)[][]
  rad?: LayeredCell[]
  options: LayeredCell[]
  correctAnswer: number
  beskrivning: string
}

function tillUppgift(q: Rad): Uppgift {
  const gemensamt = { id: q.id, options: q.options, correctAnswer: q.correctAnswer, beskrivning: q.beskrivning }
  if (q.rad) return { ...gemensamt, celler: [...q.rad, null], kolumner: 6, serie: true }
  const grid = q.grid ?? []
  return { ...gemensamt, celler: grid.flat(), kolumner: grid[0]?.length ?? 3, serie: false }
}

const UPPGIFTER = new Map<string, Uppgift>(
  ([...matriser, ...analogier, ...serier] as unknown as Rad[]).map((q) => [q.id, tillUppgift(q)])
)

/**
 * Uppgifter som är tagna ur banken och får visas med facit (D4, plan v3
 * avsnitt 6 och ägarbeslut 1). Bara id:n som inte kan dras i någon
 * aktuell bankversion, varken klassiska test (BANK_VERSION) eller passen
 * och Nivåkollen (TRANINGSVERSION). Frågan ligger kvar i bankfilen med
 * pensionerad_fran, så att gamla sessioner och resultat slår upp den.
 */
export const UTTAGNA_MED_FACIT = ['v7g-q25-poly-rotate-walk'] as const

type BankFraga = { id: string; title?: string; rule?: string; grid: (LayeredCell | null)[][]; options: LayeredCell[]; correctAnswer: number } & Versionsfalt

export function uttagen(id: string): (Uppgift & { regel: string }) | null {
  if (!(UTTAGNA_MED_FACIT as readonly string[]).includes(id)) return null
  const q = (ALLA_MATRISFRAGOR as unknown as BankFraga[]).find((x) => x.id === id)
  if (!q) throw new Error(`MatrisUppgift: ${id} finns inte i banken`)
  // Spärren: en fråga som går att dra i ett rättat prov visas aldrig med facit.
  if (valbarI(q, BANK_VERSION) || valbarI(q, TRANINGSVERSION)) throw new Error(`MatrisUppgift: ${id} ligger kvar i urvalet och får inte visas med facit`)
  // Alternativen i fast, seedad ordning (banken har facit först).
  const ordning = q.options.map((_, i) => i)
  const rng = mulberry32(hashString(`artikel:${id}`))
  for (let i = ordning.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[ordning[i], ordning[j]] = [ordning[j], ordning[i]]
  }
  return {
    id: q.id,
    celler: q.grid.flat(),
    kolumner: q.grid[0]?.length ?? 3,
    serie: false,
    options: ordning.map((i) => q.options[i]),
    correctAnswer: ordning.indexOf(q.correctAnswer),
    beskrivning: `Matris med tre rader och tre kolumner där den sista rutan är tom. ${q.title ?? ''}`.trim(),
    regel: q.rule ?? '',
  }
}

export function hamta(id: string): Uppgift {
  const u = UPPGIFTER.get(id) ?? uttagen(id)
  if (!u) throw new Error(`MatrisUppgift: okänt id ${id}`)
  return u
}

const BOKSTAV = (i: number) => String.fromCharCode(65 + i)

/** Rutnätet eller raden, med luckan tom eller ifylld med facit. */
function Rutnat({ u, facit }: { u: Uppgift; facit?: LayeredCell }) {
  const ruta = (cell: LayeredCell | null) => {
    if (cell) return <FigurV7 cell={cell} />
    if (facit) {
      return (
        <span className="ratt-fylld flex h-full w-full">
          <FigurV7 cell={facit} />
        </span>
      )
    }
    return <LuckaV7 />
  }
  if (u.serie) {
    // Figurseriens remsa (globals.css .serie): tre per rad i en smal
    // kolumn, sex i en remsa när kolumnen är bred nog.
    return (
      <div className="serie-kolumn">
        <div className="rounded-2xl border border-kant bg-papper p-2.5 shadow-lyft">
          <div className="serie">
            {u.celler.map((c, i) => (
              <div key={i} className={cn('ruta', !c && !facit && 'lucka')}>
                {ruta(c)}
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }
  return (
    <div className={cn('mx-auto w-full rounded-2xl border border-kant bg-papper p-2.5 shadow-lyft', u.kolumner === 2 && 'max-w-[240px]')}>
      <div className="grid gap-px overflow-hidden bg-kant" style={{ gridTemplateColumns: `repeat(${u.kolumner}, minmax(0, 1fr))` }}>
        {u.celler.map((c, i) => (
          <div key={i} className={cn('flex aspect-square items-center justify-center', c || facit ? 'bg-papper' : 'bg-papper-2')}>
            {ruta(c)}
          </div>
        ))}
      </div>
    </div>
  )
}

/* ------------------------------------------- omtagets exempel som SVG */

export type SvgUppgift = { id: string; grid: (string | null)[][]; options: string[]; correctAnswer: number; beskrivning: string }

/**
 * Matrisexemplen ur skisserna c1 och c2 (matrigma-x2 till x10, alva-x1 till
 * x3). Ritade som skissens SVG, ordagrant, eftersom figurritaren saknar grå
 * pilspets och ramen med linjer. Kontrollerade av scripts/omtag/exempel-ur-skiss.mjs:
 * regeln ger exakt ett rätt alternativ, bankregel 1 och 2. Ingen JavaScript.
 */
export const SVG_UPPGIFTER = new Map<string, SvgUppgift>((omtagExempel as SvgUppgift[]).map((u) => [u.id, u]))

function SvgRuta({ inre }: { inre: string }) {
  // Innehållet kommer ur vår egen datafil i repot, aldrig från användare.
  return <svg viewBox="0 0 100 100" aria-hidden="true" className="h-full w-full" dangerouslySetInnerHTML={{ __html: inre }} />
}

function SvgRutnat({ u, facit }: { u: SvgUppgift; facit?: boolean }) {
  return (
    <div className="mx-auto w-full rounded-2xl border border-kant bg-papper p-2.5 shadow-lyft">
      <div className="grid gap-px overflow-hidden bg-kant" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
        {u.grid.flat().map((c, i) => (
          <div key={i} className={cn('flex aspect-square items-center justify-center p-2', c || facit ? 'bg-papper' : 'bg-papper-2')}>
            {c ? <SvgRuta inre={c} /> : facit ? (
              <span className="ratt-fylld flex h-full w-full">
                <SvgRuta inre={u.options[u.correctAnswer]} />
              </span>
            ) : (
              <LuckaV7 />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function SvgUppgiftVy({ u }: { u: SvgUppgift }) {
  return (
    <figure className="not-prose matrisyta my-6" data-matrisuppgift={u.id}>
      <div aria-hidden="true" className="mx-auto w-full max-w-[360px]">
        <SvgRutnat u={u} />
        <div className="mt-3">
          <div className="grid grid-cols-3 gap-2.5">
            {u.options.map((o, i) => (
              <div key={i} className="relative aspect-square rounded-xl border border-kant bg-papper">
                <span className="absolute left-2 top-1.5 z-10 text-[11px] font-semibold leading-4 text-ink-3">{BOKSTAV(i)}</span>
                <div className="flex h-full w-full items-center justify-center p-3">
                  <SvgRuta inre={o} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="sr-only">{u.beskrivning}</figcaption>
    </figure>
  )
}

export function MatrisUppgift({ id }: { id: string }) {
  const svg = SVG_UPPGIFTER.get(id)
  if (svg) return <SvgUppgiftVy u={svg} />
  const u = hamta(id)
  return (
    <figure className="not-prose matrisyta my-6" data-matrisuppgift={u.id}>
      <div aria-hidden="true" className={cn('mx-auto w-full', u.serie ? 'max-w-[680px]' : 'max-w-[360px]')}>
        <Rutnat u={u} />
        <div className={cn('mt-3', u.serie ? 'serie-kolumn' : '')}>
          <div className={cn(u.serie ? 'serie-alt' : u.options.length === 4 ? 'grid grid-cols-4 gap-2' : 'grid grid-cols-3 gap-2.5')}>
            {u.options.map((o, i) => (
              <div key={i} className="relative aspect-square rounded-xl border border-kant bg-papper">
                <span className="absolute left-2 top-1.5 z-10 text-[11px] font-semibold leading-4 text-ink-3">{BOKSTAV(i)}</span>
                <div className="flex h-full w-full items-center justify-center">
                  <FigurV7 cell={o} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="sr-only">{u.beskrivning}</figcaption>
    </figure>
  )
}

/**
 * En uppgift som är tagen ur banken (UTTAGNA_MED_FACIT), med alternativen
 * och lösningen bakom "Visa lösning" i serverns HTML. Lösningen är
 * uppgiftens egen regeltext ur banken.
 *
 *   <UttagenUppgift id="v7g-q25-poly-rotate-walk" />
 */
export function UttagenUppgift({ id }: { id: string }) {
  const u = uttagen(id)
  if (!u) throw new Error(`UttagenUppgift: ${id} står inte i UTTAGNA_MED_FACIT`)
  return (
    <>
      <MatrisUppgift id={id} />
      <VisaLosning>
        <p>
          <strong>Rätt svar: {BOKSTAV(u.correctAnswer)}.</strong> {u.regel}
        </p>
        <MatrisFacit id={id} />
      </VisaLosning>
    </>
  )
}

/** Lösningen i bild: luckan ifylld med facit i koppar (.ratt-fylld). */
export function MatrisFacit({ id }: { id: string }) {
  const svg = SVG_UPPGIFTER.get(id)
  if (svg)
    return (
      <div className="not-prose matrisyta my-4" aria-hidden="true" data-matrisfacit={svg.id}>
        <div className="w-full max-w-[240px]">
          <SvgRutnat u={svg} facit />
        </div>
      </div>
    )
  const u = hamta(id)
  return (
    <div className="not-prose matrisyta my-4" aria-hidden="true" data-matrisfacit={u.id}>
      <div className={cn('w-full', u.serie ? 'max-w-[440px]' : u.kolumner === 2 ? 'max-w-[180px]' : 'max-w-[240px]')}>
        <Rutnat u={u} facit={u.options[u.correctAnswer]} />
      </div>
    </div>
  )
}
