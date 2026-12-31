'use client'

/**
 * Övningsrutan i testartiklarna: en övning i taget, med pilar och framsteg.
 * Alla övningar står i serverns HTML. CSS visar den som är vald, och redan
 * innan skripten laddat den som adressen pekar på (#ovning-3). Utan
 * JavaScript visas alla under varandra (noscript i Ovningar.tsx).
 */
import { Fragment, useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { RubrikTaggProvider } from '@/components/tests/RubrikTagg'
import { StegOrdProvider } from '@/components/session/StegOrd'
import { capture } from '@/lib/analytics/events'
import { OvLageProvider, type Lage } from './delar'

const STEGORD = { nasta: 'Nästa steg i lösningen', igen: 'Visa lösningen igen' }
const ANKARE = /^#ovning-(\d+)$/

export interface OvPost {
  id: string
  namn: string
  tips: string
  /** Uppgiftens sort i mätningen. */
  typ: string
}

function Pil({ hoger }: { hoger?: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={hoger ? 'M9 5l7 7-7 7' : 'M15 5l-7 7 7 7'} />
    </svg>
  )
}

export default function OvningarKlient({ slug, poster, tillProv, ovningar }: { slug: string; poster: OvPost[]; tillProv: string | null; ovningar: ReactNode[] }) {
  const n = poster.length
  const rot = useRef<HTMLDivElement>(null)
  const titel = useRef<HTMLParagraphElement>(null)
  const [i, setI] = useState(0)
  const [igang, setIgang] = useState(false)
  const [lagen, setLagen] = useState<Record<number, Lage>>({})
  const lagenNu = useRef(lagen)
  lagenNu.current = lagen
  const [ut, setUt] = useState<Record<number, string>>({})
  // En övning som redan är besvarad börjar om när läsaren kommer tillbaka.
  const [omgang, setOmgang] = useState<Record<number, number>>({})

  const gaTill = useCallback(
    (k: number, kalla: 'kort' | 'pil' | 'nasta') => {
      if (k < 0 || k >= n) return
      setI(k)
      if (lagenNu.current[k]) {
        setLagen((x) => ({ ...x, [k]: '' }))
        setOmgang((x) => ({ ...x, [k]: (x[k] ?? 0) + 1 }))
      }
      capture('example_opened', { slug, uppgift_id: poster[k].id, kalla })
      requestAnimationFrame(() => {
        const el = rot.current?.closest<HTMLElement>('.yt') ?? rot.current
        if (!el) return
        const t = el.getBoundingClientRect().top
        if (t < 76 || t > 260) window.scrollTo({ top: t + window.scrollY - 92, behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
        titel.current?.focus({ preventScroll: true })
      })
    },
    [n, poster, slug]
  )

  useEffect(() => {
    const franAdress = () => {
      const m = ANKARE.exec(window.location.hash)
      return m && Number(m[1]) >= 1 && Number(m[1]) <= n ? Number(m[1]) - 1 : null
    }
    const forst = franAdress()
    if (forst !== null) {
      setI(forst)
      rot.current?.closest('.yt')?.scrollIntoView?.({ block: 'start' })
    }
    setIgang(true)
    const onHash = () => {
      const k = franAdress()
      if (k !== null) gaTill(k, 'kort')
    }
    // "Gör övningen" i korten och i texten. En vanlig länk utan skript.
    const onKlick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as Element | null)?.closest?.('a[href^="#ovning-"]')
      const m = a ? ANKARE.exec(a.getAttribute('href')!) : null
      if (!m) return
      e.preventDefault()
      gaTill(Number(m[1]) - 1, 'kort')
    }
    window.addEventListener('hashchange', onHash)
    // I fångstfasen: annars hinner sidans länkkomponent byta adress själv.
    document.addEventListener('click', onKlick, true)
    return () => {
      window.removeEventListener('hashchange', onHash)
      document.removeEventListener('click', onKlick, true)
    }
  }, [gaTill, n])

  const satt = useCallback((k: number, l: Lage, u: string) => {
    setLagen((x) => ({ ...x, [k]: l }))
    setUt((x) => ({ ...x, [k]: u }))
  }, [])

  const ctx = useMemo(
    () =>
      poster.map((p, k) => ({
        id: p.id,
        slug,
        tips: p.tips,
        lage: lagen[k] ?? ('' as Lage),
        sist: k === n - 1,
        tillProv,
        svara: (ratt: boolean) => {
          satt(k, 'svar', ratt ? 'ratt' : 'fel')
          capture('example_task_answered', { slug, uppgift_id: p.id, ratt, typ: p.typ })
        },
        visa: () => {
          satt(k, 'visa', 'sedd')
          capture('example_solution_opened', { slug, uppgift_id: p.id, efter_svar: false })
        },
        nasta: () => gaTill(k === n - 1 ? 0 : k + 1, 'nasta'),
        om: () => {
          setLagen((x) => ({ ...x, [k]: '' }))
          setOmgang((x) => ({ ...x, [k]: (x[k] ?? 0) + 1 }))
        },
        bro: () => capture('example_bridge_clicked', { slug, uppgift_id: p.id }),
      })),
    [poster, lagen, n, slug, tillProv, satt, gaTill]
  )

  return (
    <RubrikTaggProvider value="p">
      <StegOrdProvider value={STEGORD}>
        <div ref={rot} className="yt-kropp" data-fore={igang ? undefined : ''}>
          <div className="yt-huv">
            <p ref={titel} tabIndex={-1}>
              <b>{poster[i].namn}</b>
              <small>
                Övning {i + 1} av {n}
                <span>, med lösning</span>
              </small>
            </p>
            <span className="yt-bitar" aria-hidden="true">
              {poster.map((p, k) => (
                <i key={p.id} data-t={ut[k]} data-nu={k === i ? '' : undefined} />
              ))}
            </span>
            <span className="yt-pilar">
              <button type="button" aria-label="Föregående övning" disabled={i === 0} onClick={() => gaTill(i - 1, 'pil')}>
                <Pil />
              </button>
              <button type="button" aria-label="Nästa övning" disabled={i === n - 1} onClick={() => gaTill(i + 1, 'pil')}>
                <Pil hoger />
              </button>
            </span>
          </div>
          {poster.map((p, k) => (
            <div key={p.id} id={`ovning-${k + 1}`} className="yt-ov" data-nu={k === i ? '' : undefined} data-lage={lagen[k] || undefined} data-ovning={p.id} role="group" aria-label={`Övning ${k + 1}: ${p.namn}`}>
              <p className="yt-ovnamn">
                {k + 1}. {p.namn}
              </p>
              <OvLageProvider value={ctx[k]}>
                <Fragment key={omgang[k] ?? 0}>{ovningar[k]}</Fragment>
              </OvLageProvider>
            </div>
          ))}
        </div>
      </StegOrdProvider>
    </RubrikTaggProvider>
  )
}
