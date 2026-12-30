'use client'

/**
 * Kundlistan: raderna, markeringen och förhandspanelen på dator.
 *
 * På dator väljer ett klick på raden kunden i panelen, och ett klick till
 * öppnar kundkortet. På mobil öppnar raden kundkortet direkt. Raden är alltid
 * en länk, så den går att öppna i en ny flik.
 */

import Link from 'next/link'
import { useEffect, useState, type MouseEvent } from 'react'
import { useRouter } from 'next/navigation'
import Sheet from '@/components/shell/Sheet'
import AdminIkonen, { type IkonNamn } from '@/components/admin/ny/Ikoner'
import KundAvatar from '@/components/admin/ny/KundAvatar'
import { KNAPP_PRIMAR, KNAPP_PRIMAR_SMAL } from '@/components/shell/knappar'
import { antalOrd, datumLangt, testOrd } from '@/lib/admin/kunder/lage'
import {
  MAX_DAGAR_KONTON,
  SORTERINGAR,
  antalFilter,
  arTidigare,
  betalar,
  dagarTill,
  narMedTid,
  narVar,
  franText,
  kallaText,
  prisKronor,
  radEtikett,
  slutdatum,
  sokFranFilter,
  type KundFilter,
  type ListRad,
  type Mottagare,
} from '@/lib/admin/kunder/urval'
import DialogRam, { Bock } from './DialogRam'
import { DagarVal } from './Dialoger'
import FilterArk from './FilterArk'
import MejlDialog from './MejlDialog'
import SokFalt from './SokFalt'
import { KNAPP, KortRubrik, Notis, Pill, Tal, VeckoStaplar } from './delar'
import { useAtgard } from './useAtgard'

export interface ListanProps {
  rader: ListRad[]
  markerbara: Mottagare[]
  total: number
  sida: number
  antalSidor: number
  filter: KundFilter
  kallor: { kalla: string; antal: number }[]
  rubrik: string
  /** Listan står under diagrammen i stället för direkt under väggen. */
  utanOverlapp?: boolean
  /** Serverns tid, så att datumen blir samma i webbläsaren. */
  nu: number
}

const namnet = (r: Mottagare) => r.namn?.trim() || r.epost || 'Utan namn'

export default function Listan({ rader, markerbara, total, sida, antalSidor, filter, kallor, rubrik, utanOverlapp, nu }: ListanProps) {
  const router = useRouter()
  const [valdId, setValdId] = useState<string | null>(null)
  const [markerar, setMarkerar] = useState(false)
  const [markerade, setMarkerade] = useState<Map<string, Mottagare>>(new Map())
  const [ark, setArk] = useState<'filter' | 'sortera' | 'mejl' | 'dagar' | 'enmejl' | null>(null)

  const sok = sokFranFilter(filter)
  const urval = sokFranFilter({ ...filter, sida: 1 })
  // Ett nytt filter börjar om: annars kan någon utanför urvalet få mejlet.
  // Bläddring behåller markeringen.
  useEffect(() => {
    setMarkerade(new Map())
    setValdId(null)
  }, [urval])

  const vald = rader.find((r) => r.id === valdId) ?? rader[0] ?? null
  const kort = (id: string) => `/admin/anvandare/${id}${sok ? `?lista=${encodeURIComponent(sok.slice(1))}` : ''}`
  const antalVal = antalFilter(filter)
  const lista = [...markerade.values()]

  const vaxla = (r: Mottagare) =>
    setMarkerade((m) => {
      const n = new Map(m)
      if (n.has(r.id)) n.delete(r.id)
      else n.set(r.id, r)
      return n
    })

  const klick = (e: MouseEvent, id: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    if (!window.matchMedia('(min-width: 1024px)').matches || vald?.id === id) return
    e.preventDefault()
    setValdId(id)
  }

  const klar = () => {
    setArk(null)
    setMarkerar(false)
    setMarkerade(new Map())
    router.refresh()
  }

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-5 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_364px]">
      <section aria-label="Användare" className={`relative z-[2] rounded-2xl border border-[color:var(--lyft-kant)] bg-papper p-4 shadow-lyft lg:p-7 ${utanOverlapp ? '' : '-mt-[30px]'}`}>
        {markerar ? (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 aria-live="polite" className="font-display text-kort-t text-ink-1">
              {lista.length === 1 ? '1 markerad' : `${lista.length} markerade`}
            </h2>
            <div className="flex gap-2.5">
              {markerbara.length > 0 && lista.length < markerbara.length ? (
                <button type="button" className={KNAPP} onClick={() => setMarkerade(new Map(markerbara.map((m) => [m.id, m])))}>
                  {markerbara.length < total ? `Markera de ${markerbara.length} första` : `Markera alla ${total}`}
                </button>
              ) : null}
              <button
                type="button"
                className={KNAPP}
                onClick={() => {
                  setMarkerar(false)
                  setMarkerade(new Map())
                }}
              >
                Klar
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="hidden lg:block">
              <KortRubrik>{rubrik}</KortRubrik>
            </div>
            <div className="flex w-full gap-2 max-lg:[&>*]:flex-1 lg:w-auto lg:gap-2.5">
              <button type="button" className={`${KNAPP} order-3 !px-3 lg:order-none lg:!px-4`} disabled={rader.length === 0} onClick={() => setMarkerar(true)}>
                <span className="lg:hidden">Markera</span>
                <span className="hidden lg:inline">Markera flera</span>
              </button>
              <button type="button" className={`${KNAPP} !px-3 lg:!px-4`} onClick={() => setArk('filter')}>
                Filtrera
                {antalVal ? (
                  <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-rum px-1.5 text-xs text-white">
                    {antalVal}
                    <span className="sr-only"> valda</span>
                  </span>
                ) : null}
              </button>
              <button type="button" className={`${KNAPP} !px-3 lg:!px-4`} onClick={() => setArk('sortera')}>
                Sortera
              </button>
              <a href={`/api/admin/kunder/export${sok}`} download className={`${KNAPP} !hidden lg:!inline-flex`}>
                Ladda ner
              </a>
            </div>
          </div>
        )}

        <div className="mt-4">
          <SokFalt sok={filter.sok} />
        </div>

        {rader.length === 0 ? (
          <Tomt sok={filter.sok} filtrerat={antalVal > 0 || filter.grupp !== 'alla'} />
        ) : (
          <>
          <div aria-hidden={markerar || undefined} className="mt-4 hidden items-center gap-4 text-[13px] text-ink-2 md:flex">
            <span className="flex-1">Användare</span>
            <Kolumn namn="Skapat" sortering="skapad" filter={filter} />
            <Kolumn namn="Senast inne" sortering="senast" filter={filter} />
            <span className="w-[124px] text-right">Paket</span>
          </div>
          <ul className="mt-3 md:mt-1 max-lg:divide-y max-lg:divide-kant lg:-mx-4">
            {rader.map((r) => {
              const e = radEtikett(r, nu)
              const aktiv = !markerar && vald?.id === r.id
              const innehall = (
                <>
                  <KundAvatar id={r.id} namn={r.namn} epost={r.epost} storlek={44} />
                  <span className="min-w-0 flex-1 text-left">
                    <span className="block truncate font-display text-[17px] font-bold leading-[22px] text-ink-1">{namnet(r)}</span>
                    {r.namn && r.epost ? <span className="block truncate text-sm leading-5 text-ink-2">{r.epost}</span> : null}
                    <span className="block truncate text-[13px] leading-[18px] text-ink-2 md:hidden">
                      {[r.skapad ? `Skapat ${narVar(r.skapad, nu).toLowerCase()}` : null, r.senast ? `inne ${narVar(r.senast, nu).toLowerCase()}` : null].filter(Boolean).join(', ')}
                    </span>
                  </span>
                  <span className="hidden w-[92px] shrink-0 text-left text-sm text-ink-1 md:block">{r.skapad ? narVar(r.skapad, nu) : 'Okänt'}</span>
                  <span className="hidden w-[92px] shrink-0 text-left text-sm text-ink-1 md:block">{r.senast ? narVar(r.senast, nu) : 'Aldrig'}</span>
                  <span className="flex shrink-0 justify-end sm:min-w-[124px]">
                    <Pill e={e} />
                  </span>
                </>
              )
              if (markerar) {
                const pa = markerade.has(r.id)
                return (
                  <li key={r.id}>
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={pa}
                      aria-label={namnet(r)}
                      onClick={() => vaxla(r)}
                      className={`flex min-h-[68px] w-full items-center gap-3 rounded-xl py-2.5 lg:gap-4 lg:px-4 ${pa ? 'bg-ton max-lg:px-2' : 'lg:hover:bg-papper-2'}`}
                    >
                      <span
                        aria-hidden="true"
                        className={`flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-md border-2 ${pa ? 'border-rum bg-rum' : 'border-ink-3'}`}
                      >
                        {pa ? <Bock size={14} /> : null}
                      </span>
                      {innehall}
                    </button>
                  </li>
                )
              }
              return (
                <li key={r.id}>
                  <Link
                    href={kort(r.id)}
                    prefetch={false}
                    onClick={(ev) => klick(ev, r.id)}
                    aria-current={aktiv ? 'true' : undefined}
                    className={`flex min-h-[68px] items-center gap-3 rounded-xl py-2.5 lg:gap-4 lg:px-4 ${aktiv ? 'lg:bg-ton' : 'lg:hover:bg-papper-2'}`}
                  >
                    {innehall}
                  </Link>
                </li>
              )
            })}
          </ul>
          </>
        )}

        {rader.length > 0 ? (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="max-w-[52ch] text-[13px] leading-[18px] text-ink-2">
              <span className="md:hidden">Datumet visar nästa betalning eller sista dagen (rött). Orange: betalar men har inte varit inne på två veckor.</span>
              <span className="hidden md:inline">Orange: betalar men har inte varit inne på minst två veckor.</span>
            </p>
            {antalSidor > 1 ? (
              <nav aria-label="Sidor" className="flex items-center gap-2.5">
                {sida > 1 ? (
                  <Link href={`/admin/anvandare${sokFranFilter({ ...filter, sida: sida - 1 })}`} prefetch={false} className={KNAPP}>
                    Föregående
                  </Link>
                ) : null}
                <span className="text-sm text-ink-2">
                  {sida} av {antalSidor}
                </span>
                {sida < antalSidor ? (
                  <Link href={`/admin/anvandare${sokFranFilter({ ...filter, sida: sida + 1 })}`} prefetch={false} className={KNAPP}>
                    Nästa
                  </Link>
                ) : null}
              </nav>
            ) : null}
          </div>
        ) : null}

        {markerar ? (
          <div className="sticky bottom-0 z-10 lg:-bottom-10 -mx-4 mt-4 flex flex-wrap gap-2.5 rounded-b-2xl border-t border-kant bg-papper px-4 py-3 lg:-mx-7 lg:px-7">
            <button type="button" disabled={lista.length === 0} onClick={() => setArk('mejl')} className={KNAPP_PRIMAR_SMAL}>
              {lista.length ? `Mejla ${antalOrd(lista.length)}` : 'Mejla'}
            </button>
            <button type="button" disabled={lista.length === 0} onClick={() => setArk('dagar')} className={KNAPP.replace('h-11', 'h-12')}>
              Ge fler dagar
            </button>
            {lista.length ? (
              <a href={`/api/admin/kunder/export?ids=${lista.map((m) => m.id).join(',')}`} download className={KNAPP.replace('h-11', 'h-12')}>
                Ladda ner
              </a>
            ) : null}
          </div>
        ) : null}
      </section>

      {vald && !markerar ? (
        <Panel r={vald} nu={nu} utanOverlapp={utanOverlapp} href={kort(vald.id)} mejla={() => setArk('enmejl')} />
      ) : (
        <div className="hidden lg:block" />
      )}

      {ark === 'filter' ? <FilterArk filter={filter} kallor={kallor} stang={() => setArk(null)} /> : null}
      {ark === 'sortera' ? (
        <Sheet open onClose={() => setArk(null)} title="Sortera">
          <ul className="flex flex-col gap-1">
            {SORTERINGAR.map((s) => (
              <li key={s.nyckel}>
                <Link
                  href={`/admin/anvandare${sokFranFilter({ ...filter, sortering: s.nyckel, sida: 1 })}`}
                  scroll={false}
                  onClick={() => setArk(null)}
                  aria-current={filter.sortering === s.nyckel ? 'true' : undefined}
                  className={`flex min-h-12 items-center rounded-xl px-4 text-[15px] font-semibold ${
                    filter.sortering === s.nyckel ? 'bg-ton text-ton-ink' : 'text-ink-1 hover:bg-papper-2'
                  }`}
                >
                  {s.etikett}
                </Link>
              </li>
            ))}
          </ul>
        </Sheet>
      ) : null}
      {ark === 'mejl' ? <MejlDialog till={lista} stang={klar} /> : null}
      {ark === 'enmejl' && vald ? <MejlDialog till={[vald]} stang={() => setArk(null)} /> : null}
      {ark === 'dagar' ? <DagarTillFlera till={lista} avbryt={() => setArk(null)} klar={klar} /> : null}
    </div>
  )
}

function Tomt({ sok, filtrerat }: { sok: string; filtrerat: boolean }) {
  return (
    <div className="flex flex-col items-center py-14 text-center">
      <span className="flex h-20 w-20 items-center justify-center rounded-full bg-ton text-ton-ink">
        <AdminIkonen namn={sok ? 'sok' : 'kunder'} size={34} />
      </span>
      <p className="mt-4 font-display text-kort-t text-ink-1">{sok ? `Ingen användare matchar ”${sok}”` : 'Inga användare här just nu'}</p>
      <p className="mt-1 max-w-[40ch] text-sm leading-[21px] text-ink-2">
        {sok ? 'Prova en del av namnet eller adressen.' : filtrerat ? 'Ta bort ett filter för att se fler.' : 'Nya konton hamnar här direkt.'}
      </p>
      {sok || filtrerat ? (
        <Link href="/admin/anvandare" className={`${KNAPP} mt-5`}>
          Visa alla användare
        </Link>
      ) : null}
    </div>
  )
}

function Kolumn({ namn, sortering, filter }: { namn: string; sortering: KundFilter['sortering']; filter: KundFilter }) {
  const vald = filter.sortering === sortering
  return (
    <Link
      href={`/admin/anvandare${sokFranFilter({ ...filter, sortering, sida: 1 })}`}
      prefetch={false}
      scroll={false}
      title={`Sortera på ${namn.toLowerCase()}`}
      aria-current={vald ? 'true' : undefined}
      className={`inline-flex min-h-11 w-[92px] shrink-0 items-center gap-1 whitespace-nowrap hover:text-ink-1 ${vald ? 'font-semibold text-ink-1' : ''}`}
    >
      {namn}
      {vald ? <span aria-hidden="true">↓</span> : null}
    </Link>
  )
}

function Panel({ r, nu, href, mejla, utanOverlapp }: { r: ListRad; nu: number; utanOverlapp?: boolean; href: string; mejla: () => void }) {
  const kund = betalar(r, nu)
  const slut = slutdatum(r, nu)
  const pris = prisKronor(r, nu)
  const sedan = kund ? (r.kundSedan ?? null) : null
  const n = sedan ? Math.max(1, -dagarTill(sedan, nu)) : 0
  const under = sedan
    ? `Betalande i ${n} ${n === 1 ? 'dag' : 'dagar'}`
    : arTidigare(r, nu)
      ? 'Har betalat tidigare'
      : r.skapad
        ? `Konto sedan ${datumLangt(r.skapad)}`
        : 'Konto'
  const fran = franText(r)
  const sida = kallaText(r.kalla)

  const rader: { ikon: IkonNamn; titel: string; text: string | null }[] = []
  if (fran || sida) rader.push({ ikon: 'trafik', titel: fran ? `Kom från ${fran}` : (sida as string), text: fran ? sida : null })
  if (r.skal && !(kund && !r.uppsagd)) rader.push({ ikon: 'pren', titel: r.skal, text: 'Skälet till uppsägningen' })
  if (r.provdatum) rader.push({ ikon: 'flagga', titel: `Prov den ${datumLangt(r.provdatum)}`, text: null })
  rader.push({
    ikon: 'klocka',
    titel: r.senast ? `Inne senast: ${narMedTid(r.senast, nu).toLowerCase()}` : 'Har inte varit inne',
    text: r.senasteTest ? `Senaste testet: ${testOrd(r.senasteTest.typ, 1).replace(/^ett? /, '')}` : null,
  })
  if (r.skapad) rader.push({ ikon: 'kunder', titel: `Skapade kontot: ${narMedTid(r.skapad, nu).toLowerCase()}`, text: null })

  return (
    <aside aria-label={namnet(r)} className={`sticky top-6 z-[2] hidden overflow-hidden rounded-2xl border border-[color:var(--lyft-kant)] bg-papper shadow-lyft lg:block ${utanOverlapp ? '' : '-mt-[30px]'}`}>
      <div className="flex items-center gap-4 bg-[linear-gradient(160deg,var(--vagg-2),var(--vagg-3))] p-6">
        <KundAvatar id={r.id} namn={r.namn} epost={r.epost} storlek={56} />
        <div className="min-w-0">
          <p className="truncate font-display text-kort-t text-vagg-ink">{namnet(r)}</p>
          <p className="text-sm text-vagg-mjuk">{under}</p>
        </div>
      </div>
      <div className="p-6">
        <div className="grid grid-cols-3 gap-3">
          <Tal tal={r.antalTester} ord={r.antalTester === 1 ? 'test' : 'tester'} />
          {slut ? <Tal tal={Math.max(0, dagarTill(slut, nu))} ord="dagar kvar" /> : <Tal tal={r.cv} ord="CV" />}
          {pris !== null ? <Tal tal={pris} ord="kronor" /> : <Tal tal={r.brev} ord="brev" />}
        </div>
        <ul className="mt-5 flex flex-col gap-3">
          {rader.map((x) => (
            <li key={x.titel} className="flex items-start gap-3">
              <AdminIkonen namn={x.ikon} size={22} className="mt-0.5 text-rum" />
              <span className="min-w-0">
                <span className="block text-sm font-semibold leading-5 text-ink-1">{x.titel}</span>
                {x.text ? <span className="block text-[13px] leading-[18px] text-ink-2">{x.text}</span> : null}
              </span>
            </li>
          ))}
        </ul>
        {r.antalTester ? (
          <div className="mt-5">
            <p className="text-[13px] leading-[18px] text-ink-2">Tester per vecka, åtta veckor</p>
            <VeckoStaplar veckor={r.veckor} className="mt-2" />
          </div>
        ) : null}
        <div className="mt-5 flex flex-col gap-2.5">
          <Link href={href} className={KNAPP_PRIMAR}>
            Öppna användaren
          </Link>
          <button type="button" onClick={mejla} className={`${KNAPP} w-full`}>
            Skicka mejl
          </button>
        </div>
      </div>
    </aside>
  )
}

function DagarTillFlera({ till, avbryt, klar }: { till: Mottagare[]; avbryt: () => void; klar: () => void }) {
  const [dagar, setDagar] = useState(14)
  const [utfall, setUtfall] = useState<{ klara: number; misslyckade: { id: string; fel: string }[] } | null>(null)
  const { kor, vantar, fel } = useAtgard({ nyttForsok: false })
  const forManga = till.length > MAX_DAGAR_KONTON
  const namn = new Map(till.map((m) => [m.id, namnet(m)]))

  if (utfall) {
    return (
      <DialogRam titel={`${utfall.klara} av ${till.length} har fått ${dagar} dagar`} stang={klar}>
        {utfall.misslyckade.length ? (
          <Notis>
            <ul className="flex flex-col gap-1.5">
              {utfall.misslyckade.map((m) => (
                <li key={m.id}>
                  <span className="font-semibold">{namn.get(m.id) ?? 'Okänt konto'}</span>: {m.fel}
                </li>
              ))}
            </ul>
          </Notis>
        ) : (
          <p className="text-sm text-ink-2">Alla har fått sina dagar.</p>
        )}
      </DialogRam>
    )
  }
  return (
    <DialogRam
      titel="Ge fler dagar"
      text={`${antalOrd(till.length).replace(/^./, (c) => c.toUpperCase())} användare får Premium längre. Den som betalar får nästa betalning flyttad.`}
      stang={avbryt}
      vantar={vantar}
      fel={fel}
      gor={{
        text: `Ge ${dagar} dagar`,
        av: forManga,
        kor: async () => {
          const r = await kor('/api/admin/users/bulk', { ids: till.map((m) => m.id), dagar })
          if (!r.ok) return
          setUtfall({
            klara: Array.isArray(r.data.klara) ? r.data.klara.length : 0,
            misslyckade: Array.isArray(r.data.misslyckade) ? (r.data.misslyckade as { id: string; fel: string }[]) : [],
          })
        },
      }}
    >
      {forManga ? <Notis>Högst {MAX_DAGAR_KONTON} användare åt gången. Avmarkera några.</Notis> : <DagarVal dagar={dagar} setDagar={setDagar} />}
    </DialogRam>
  )
}
