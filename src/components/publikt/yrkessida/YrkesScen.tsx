'use client'

/**
 * Exemplet och mallarna på yrkessidan (skissen gallerisystem vy E, "Hela
 * sidan"). Till vänster exemplet i en ram med fast A4-proportion, till höger
 * "CV-mall för {yrke}" med sex mallar, "Visa alla" och knappen "Använd
 * exemplet i {mall}", och under dem rekryterarens kommentarer.
 *
 * SEO (avstämningen 2.2):
 *  - Exemplet är serverns text (children) och står kvar i HTML:en. Ett byte
 *    av mall ritar samma text i en iframe ovanpå; texten i sidan ändras inte.
 *  - Ramen har fast proportion, så höjden ändras inte när mallen byts (CLS 0).
 *  - Ingen adress med ?mall=. Valet ligger i webbläsaren (mallval.ts).
 *  - Miniatyrerna har tom alt; mallens namn står i knappens text. Panelen med
 *    alla mallar ritas först vid klick och har ingen egen adress.
 */
import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { capture } from '@/lib/analytics/events'
import { sattMall, useValdMall } from './mallval'
import { arligRad } from '@/components/galleri/MallForhandsvisning'
import type { PubliktBrevFalt } from '@/components/publikt/brevvisare/visare-data'

export interface ScenMall {
  id: string
  namn: string
  niva: 'gratis' | 'premium'
  word: boolean
  bild: string
  bredd: number
  hojd: number
}

/** Länken in i flödet med mallen. Basen har redan sitt frågetecken. */
export function anvandHref(bas: string, mall: string): string {
  return `${bas}&mall=${encodeURIComponent(mall)}`
}

export default function YrkesScen({
  typ,
  slug,
  rubrik,
  ingress,
  mallar,
  urval,
  forval,
  exempel,
  anvandBas,
  fot,
  noter,
  children,
}: {
  typ: 'cv' | 'brev'
  slug: string
  /** H2: "CV-mall för undersköterska". */
  rubrik: string
  ingress: string
  /** Alla mallar i katalogens ordning. */
  mallar: ScenMall[]
  /** De sex som syns direkt, Linne och Björk först. */
  urval: string[]
  forval: string
  /* eslint-disable-next-line @typescript-eslint/no-explicit-any */
  exempel: any
  anvandBas: string
  fot: ReactNode
  noter: ReactNode
  /** Exemplet som serverns text, satt som förvalsmallen. */
  children: ReactNode
}) {
  const ids = useMemo(() => mallar.map((m) => m.id), [mallar])
  const vald = useValdMall(forval, ids)
  const [alla, setAlla] = useState(false)
  const [ritad, setRitad] = useState<{ id: string; html: string } | null>(null)
  const m = mallar.find((x) => x.id === vald) ?? mallar[0]
  const visaRitad = vald !== forval && ritad?.id === vald

  useEffect(() => {
    if (vald === forval) return
    let aktiv = true
    import('./rita').then((r) => {
      if (!aktiv) return
      const html = typ === 'cv' ? r.ritaCv(exempel, vald) : r.ritaBrev(exempel as PubliktBrevFalt, vald)
      setRitad({ id: vald, html })
    })
    return () => {
      aktiv = false
    }
  }, [vald, forval, typ, exempel])

  const valj = (id: string, hur: 'miniatyr' | 'kant') => {
    if (id === vald) return
    sattMall(id)
    capture('mallvisning_mall_bytt', { slug, template: id, typ, hur })
  }

  const knapp = (x: ScenMall, hur: 'miniatyr' | 'kant') => (
    <button type="button" className="ys-mall" aria-pressed={x.id === vald} onClick={() => valj(x.id, hur)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={x.bild} alt="" width={x.bredd} height={x.hojd} loading="lazy" decoding="async" />
      <span className="ys-mall-namn">{x.namn}</span>
      <span className={`ys-chip ${x.niva === 'gratis' ? 'ys-chip-gratis' : ''}`.trim()}>{x.niva === 'gratis' ? 'Gratis' : 'Premium'}</span>
      <span className="ys-mall-fmt">{x.word ? 'PDF · Word' : 'PDF'}</span>
    </button>
  )

  const ovriga = mallar.filter((x) => !urval.includes(x.id))
  const href = anvandHref(anvandBas, m.id)

  return (
    <div className="ys-grid">
      <div className="ys-vanster">
        <div className="ys-ram" data-mall={vald}>
          <div className="ys-papper" hidden={visaRitad}>
            {children}
          </div>
          {visaRitad ? (
            <iframe className="ys-iframe" srcDoc={ritad!.html} title={`${typ === 'cv' ? 'CV:t' : 'Brevet'} i mallen ${m.namn}`} />
          ) : null}
        </div>
        <div className="ys-fot">{fot}</div>
      </div>
      <div className="ys-hoger">
        <section className="ys-panel" id="mallar" aria-labelledby="ys-mallar-rubrik">
          <p className="p3-ey">Mallarna</p>
          <h2 className="p3-h3 ys-rubrik" id="ys-mallar-rubrik">
            {rubrik}
          </h2>
          <p className="ys-ingress">{ingress}</p>
          <ul className="ys-urval">
            {urval
              .map((id) => mallar.find((x) => x.id === id))
              .filter((x): x is ScenMall => !!x)
              .map((x) => (
                <li key={x.id}>{knapp(x, 'miniatyr')}</li>
              ))}
          </ul>
          <button type="button" className="ys-alla-knapp" aria-expanded={alla} aria-controls="ys-alla" onClick={() => setAlla((v) => !v)}>
            {alla ? 'Visa färre mallar' : `Visa alla ${mallar.length} mallar`}
          </button>
          {alla ? (
            <ul className="ys-urval ys-alla" id="ys-alla">
              {ovriga.map((x) => (
                <li key={x.id}>{knapp(x, 'kant')}</li>
              ))}
            </ul>
          ) : null}
          <div className="ys-vald">
            <p className="ys-vald-rad">
              <span>Vald mall</span> <b>{m.namn}</b>
            </p>
            <a className="p3-knapp p3-knapp-bred" href={href} data-cta-klick={href}>
              {`Använd exemplet i ${m.namn}`}
            </a>
            <p className="ys-arlig">{arligRad(typ, m)}</p>
          </div>
        </section>
        {noter}
      </div>
    </div>
  )
}

/** Hjältens knapp: samma mall och samma adress som panelens knapp. */
export function AnvandKnapp({ anvandBas, forval, mallar }: { anvandBas: string; forval: string; mallar: Pick<ScenMall, 'id' | 'namn'>[] }) {
  const ids = useMemo(() => mallar.map((m) => m.id), [mallar])
  const vald = useValdMall(forval, ids)
  const m = mallar.find((x) => x.id === vald) ?? mallar[0]
  const href = anvandHref(anvandBas, m.id)
  return (
    <a className="p3-knapp" href={href} data-cta-klick={href} data-primar="">
      {`Använd exemplet i ${m.namn}`}
    </a>
  )
}
