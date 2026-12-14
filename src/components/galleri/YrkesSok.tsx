'use client'

/**
 * Sökfältet "Sök ditt yrke" (skissen del A och D). Det filtrerar bara det
 * som redan står i serverns HTML: kort och textlänkar med data-yrke i
 * listan med id listaId döljs när de inte matchar, och branscher utan
 * träff döljs. Inga nya adresser uppstår: formuläret pekar på ankaret
 * (#yrken), fältet saknar name, så ingen ?q= kommer med.
 *
 * Förslagen under fältet visar yrket med ikon, bransch och om både CV och
 * brev finns. Pilar och Enter fungerar.
 */
import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { GalleriIkon, SmaIkon } from './GalleriIkon'
import type { SokPost } from './data'
import './galleri.css'

const normal = (s: string) => s.toLowerCase().normalize('NFC').trim()

export function YrkesSok({
  poster,
  listaId,
  ankare = '#yrken',
  etikett = 'Sök ditt yrke',
  platshallare = 'Till exempel undersköterska',
  mork = false,
  tomId,
}: {
  poster: readonly SokPost[]
  /** Behållaren vars [data-yrke] och [data-grupp] filtreras. */
  listaId: string
  /** Formulärets mål utan JavaScript: ett ankare på samma sida. */
  ankare?: `#${string}`
  etikett?: string
  platshallare?: string
  /** Fältet står på sidans mörka vägg (hjälten). */
  mork?: boolean
  /** Raden som visas när inget matchar. */
  tomId?: string
}) {
  const id = useId()
  const [q, setQ] = useState('')
  const [oppen, setOppen] = useState(false)
  const [aktiv, setAktiv] = useState(0)
  const rot = useRef<HTMLDivElement>(null)

  const s = normal(q)
  const traffar = useMemo(() => (s ? poster.filter((p) => p.ord.includes(s)) : []), [poster, s])
  const forslag = traffar.slice(0, 6)

  // Filtrera listan i serverns HTML.
  useEffect(() => {
    const lista = document.getElementById(listaId)
    if (!lista) return
    lista.classList.toggle('gk-sokning', Boolean(s))
    let totalt = 0
    lista.querySelectorAll<HTMLElement>('[data-yrke]').forEach((el) => {
      const traff = !s || (el.dataset.yrke ?? '').includes(s)
      el.hidden = !traff
      if (traff) totalt++
    })
    lista.querySelectorAll<HTMLElement>('[data-grupp]').forEach((g) => {
      g.hidden = Boolean(s) && !g.querySelector('[data-yrke]:not([hidden])')
    })
    if (tomId) {
      const tom = document.getElementById(tomId)
      if (tom) tom.hidden = !s || totalt > 0
    }
  }, [s, listaId, tomId])

  useEffect(() => {
    const stang = (e: MouseEvent) => {
      if (rot.current && !rot.current.contains(e.target as Node)) setOppen(false)
    }
    document.addEventListener('click', stang)
    return () => document.removeEventListener('click', stang)
  }, [])

  const markera = (namn: string) => {
    const j = namn.toLowerCase().indexOf(s)
    if (!s || j < 0) return namn
    return (
      <>
        {namn.slice(0, j)}
        <mark>{namn.slice(j, j + s.length)}</mark>
        {namn.slice(j + s.length)}
      </>
    )
  }

  const visaLista = oppen && s.length > 0

  return (
    <div className={`gk-sok ${mork ? 'gk-sok-mork' : ''}`.trim()} ref={rot}>
      <form
        role="search"
        action={ankare}
        onSubmit={(e) => {
          e.preventDefault()
          const valt = forslag[aktiv]
          if (valt) window.location.assign(valt.href)
          else document.getElementById(listaId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }}
      >
        <label htmlFor={`${id}-falt`}>{etikett}</label>
        <div className="gk-sok-falt">
          <SmaIkon namn="sok" bredd={2.6} />
          <input
            id={`${id}-falt`}
            type="search"
            autoComplete="off"
            placeholder={platshallare}
            value={q}
            role="combobox"
            aria-expanded={visaLista}
            aria-controls={`${id}-lista`}
            aria-autocomplete="list"
            aria-activedescendant={visaLista && forslag[aktiv] ? `${id}-f${aktiv}` : undefined}
            onChange={(e) => {
              setQ(e.target.value)
              setAktiv(0)
              setOppen(true)
            }}
            onFocus={() => setOppen(true)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault()
                setOppen(true)
                setAktiv((a) => Math.min(a + 1, Math.max(0, forslag.length - 1)))
              } else if (e.key === 'ArrowUp') {
                e.preventDefault()
                setAktiv((a) => Math.max(a - 1, 0))
              } else if (e.key === 'Escape') {
                setOppen(false)
              }
            }}
          />
          <button type="submit" className="gk-knapp gk-knapp-liten">
            Sök
          </button>
        </div>
      </form>
      {visaLista ? (
        <div className="gk-sok-lista" id={`${id}-lista`} role="listbox" aria-label="Förslag">
          {forslag.map((p, i) => (
            <a
              key={p.slug}
              id={`${id}-f${i}`}
              role="option"
              aria-selected={i === aktiv}
              href={p.href}
              data-aktiv={i === aktiv ? '' : undefined}
              onMouseEnter={() => setAktiv(i)}
            >
              <span className="gk-disk" aria-hidden="true">
                <GalleriIkon namn={p.ikon} />
              </span>
              <span>
                <b>{markera(p.namn)}</b>
                <small>{p.bransch}</small>
              </span>
              <span className="gk-sok-dok">
                <i>CV</i>
                {p.bada ? <i>Brev</i> : null}
              </span>
            </a>
          ))}
          <p>
            {traffar.length
              ? `${traffar.length} av ${poster.length} yrken. Enter öppnar det första.`
              : 'Inget yrke matchar. Prova ett närliggande yrke eller välj en bransch.'}
          </p>
        </div>
      ) : null}
    </div>
  )
}
