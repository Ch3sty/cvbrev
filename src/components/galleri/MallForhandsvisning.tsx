'use client'

/**
 * Den stora förhandsvisningen i ett mallgalleri (brevskissen version 4,
 * "Stor förhandsvisning"). Klick på ett mallkorts par (data-forhandsvisa)
 * öppnar en dialog: bilden fyller rutan, växeln visar det andra dokumentet
 * i samma design, pilarna bläddrar genom de mallar som filtret visar, och
 * knapparna leder in i flödet. Ingen egen adress, ingen indexerbar text.
 */
import { useCallback, useEffect, useRef, useState } from 'react'
import { SmaIkon } from './GalleriIkon'
import { MALL_BILD_STOR, anvandMallHref, type MallKortData } from './MallKort'
import type { DokTyp } from './data'
import './galleri.css'

export function MallForhandsvisning({
  listaId,
  fram,
  mallar,
  familjNamn,
}: {
  listaId: string
  fram: DokTyp
  mallar: readonly MallKortData[]
  familjNamn: Record<string, string>
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const [id, setId] = useState<string | null>(null)
  const [visa, setVisa] = useState<DokTyp>(fram)
  const [ordning, setOrdning] = useState<string[]>([])

  const synliga = useCallback(() => {
    const lista = document.getElementById(listaId)
    if (!lista) return mallar.map((m) => m.id)
    return Array.from(lista.querySelectorAll<HTMLElement>('[data-forhandsvisa]'))
      .filter((b) => !b.closest('[hidden]'))
      .map((b) => b.dataset.forhandsvisa!)
  }, [listaId, mallar])

  useEffect(() => {
    const lista = document.getElementById(listaId)
    if (!lista) return
    const klick = (e: MouseEvent) => {
      const knapp = (e.target as HTMLElement).closest<HTMLElement>('[data-forhandsvisa]')
      if (!knapp) return
      e.preventDefault()
      setOrdning(synliga())
      setVisa(fram)
      setId(knapp.dataset.forhandsvisa!)
    }
    lista.addEventListener('click', klick)
    return () => lista.removeEventListener('click', klick)
  }, [listaId, fram, synliga])

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (id && !d.open) d.showModal()
    if (!id && d.open) d.close()
  }, [id])

  const m = mallar.find((x) => x.id === id)
  const pos = id ? ordning.indexOf(id) : -1
  const steg = (n: number) => {
    if (!ordning.length || pos < 0) return
    setId(ordning[(pos + n + ordning.length) % ordning.length])
  }
  const gratis = m?.niva === 'gratis'
  const annan: DokTyp = fram === 'cv' ? 'brev' : 'cv'
  const bild = m ? MALL_BILD_STOR[visa](m.id) : null

  return (
    <dialog
      ref={ref}
      className="gk-fh"
      aria-label={m ? `Förhandsvisning av ${m.namn}` : 'Förhandsvisning'}
      onClose={() => setId(null)}
      onClick={(e) => {
        if (e.target === ref.current) setId(null)
      }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') steg(1)
        if (e.key === 'ArrowLeft') steg(-1)
      }}
    >
      {m && bild ? (
        <div className="gk-fh-in">
          <div className="gk-fh-topp">
            <div className="gk-fh-vaxel" role="group" aria-label="Dokument">
              <button type="button" aria-pressed={visa === fram} onClick={() => setVisa(fram)}>
                {fram === 'cv' ? 'CV:t' : 'Brevet'}
              </button>
              <button type="button" aria-pressed={visa === annan} onClick={() => setVisa(annan)}>
                {annan === 'cv' ? 'CV i samma design' : 'Brev i samma design'}
              </button>
            </div>
            <button type="button" className="gk-fh-stang" aria-label="Stäng" onClick={() => setId(null)}>
              <SmaIkon namn="kryss" bredd={2.6} />
            </button>
          </div>
          <div className="gk-fh-grid">
            <div className="gk-fh-blad">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={bild.src}
                src={bild.src}
                srcSet={bild.srcSet}
                sizes={bild.srcSet ? '(min-width: 900px) 420px, calc(100vw - 120px)' : undefined}
                alt={`${visa === 'cv' ? 'CV-mall' : 'Personligt brev mall'} ${m.namn}`}
                width={bild.w}
                height={bild.h}
              />
              <button type="button" className="gk-fh-pil gk-v" aria-label="Föregående mall" onClick={() => steg(-1)}>
                <SmaIkon namn="pilV" bredd={2.6} />
              </button>
              <button type="button" className="gk-fh-pil gk-h" aria-label="Nästa mall" onClick={() => steg(1)}>
                <SmaIkon namn="pilH" bredd={2.6} />
              </button>
            </div>
            <div className="gk-fh-info">
              <p className="gk-fh-raknare">
                {pos + 1} av {ordning.length}
              </p>
              <h3>{m.namn}</h3>
              <div className="gk-fh-chips">
                <span className={`gk-chip ${gratis ? 'gk-chip-gratis' : 'gk-chip-prem'}`}>{gratis ? 'Gratis' : 'Premium'}</span>
                <span className="gk-chip gk-chip-ton">{m.word ? 'PDF · Word' : 'PDF'}</span>
                {familjNamn[m.familj] ? <span className="gk-chip gk-chip-ton">{familjNamn[m.familj]}</span> : null}
              </div>
              <p>
                {m.kort}. {fram === 'cv' ? 'Brevet' : 'CV:t'} i {m.namn} får samma namnhuvud, typsnitt och färg.
              </p>
              <div className="gk-fh-knappar">
                <a className="gk-knapp" href={anvandMallHref(fram, m.id)} rel="nofollow">
                  Använd {m.namn}
                  <SmaIkon namn="pil" bredd={2.6} />
                </a>
                <a className="gk-knapp gk-knapp-vit" href={anvandMallHref(annan, m.id)} rel="nofollow">
                  <SmaIkon namn={annan} bredd={2} />
                  {annan === 'cv' ? 'CV i samma design' : 'Brev i samma design'}
                </a>
              </div>
              <p className="gk-fh-fot">{arligRad(fram, m)}</p>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  )
}

/** Raden i klartext under knapparna (skissen del E, "Ärligt"). */
export function arligRad(fram: DokTyp, m: Pick<MallKortData, 'namn' | 'niva'>): string {
  const gratis = m.niva === 'gratis'
  if (fram === 'brev') {
    return gratis
      ? `${m.namn} är gratis att skriva och spara brev i, och ett brev per konto laddar du ner gratis som PDF eller Word. Fler nedladdningar ingår i Premium.`
      : `${m.namn} ingår i Premium. Du provar mallen med ditt eget brev innan du bestämmer dig.`
  }
  return gratis
    ? `${m.namn} är gratis. Du laddar ner CV:t som PDF eller Word, en fil per konto, utan kortuppgift.`
    : `${m.namn} ingår i Premium. Du ser ditt eget CV i ${m.namn} innan du bestämmer dig.`
}
