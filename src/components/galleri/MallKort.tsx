/**
 * Mallkortet (skissen del A): samma komponent i /cv-mallar,
 * /personligt-brev-mallar, stilsidorna och förhandsvisningen.
 *
 * Paret: dokumentet sidan handlar om ligger framme och det andra i samma
 * design sticker fram bakom. Klick på paret öppnar den stora
 * förhandsvisningen (MallGalleri). Formatmärket, namnet, Gratis eller
 * Premium, en rad om stilen (gratiskorten säger i stället vad gratis
 * betyder), "Använd mallen" och länken till det andra dokumentet i samma
 * design. Vi säger design, aldrig mall, om paret.
 *
 * Serverkomponent. Bilderna har fasta mått, så CLS är 0.
 */
import Link from 'next/link'
import { SmaIkon } from './GalleriIkon'
import type { DokTyp } from './data'
import './galleri.css'

export interface MallKortData {
  id: string
  namn: string
  niva: 'gratis' | 'premium'
  word: boolean
  /** Bara CV: plats för foto. Brevet har aldrig foto. */
  foto?: boolean
  familj: string
  kort: string
}

export const MALL_BILD = {
  cv: (id: string) => ({ src: `/mallar/v2/${id}-stor.webp`, w: 300, h: 424 }),
  brev: (id: string) => ({ src: `/mallar/brev/${id}.webp`, w: 480, h: 679 }),
}

/**
 * Förhandsvisningens stora bild: CV:t har en egen 900 × 1273 (scripts/mallbilder.ts
 * --xl) för skärpa på 2x och 3x. Laddas bara när dialogen öppnas, så LCP påverkas inte.
 */
export const MALL_BILD_STOR = {
  cv: (id: string) => ({
    src: `/mallar/v2/${id}-xl.webp`,
    srcSet: `/mallar/v2/${id}-stor.webp 300w, /mallar/v2/${id}-xl.webp 900w`,
    w: 900,
    h: 1273,
  }),
  brev: (id: string) => ({ src: `/mallar/brev/${id}.webp`, srcSet: undefined as string | undefined, w: 480, h: 679 }),
}

/** Vad gratis betyder, per dokument (ägarens beslut 2026-12-14 för brevet). */
export const GRATIS_RAD: Record<DokTyp, string> = {
  cv: 'Gratis nedladdning, PDF eller Word',
  brev: 'Gratis att skriva, ett brev laddar du ner gratis',
}

export function mallFiltertaggar(m: MallKortData, fram: DokTyp): string {
  return [m.niva, m.word ? 'word' : '', fram === 'cv' && m.foto ? 'foto' : '', m.familj].filter(Boolean).join(' ')
}

export function anvandMallHref(fram: DokTyp, id: string): string {
  return fram === 'cv' ? `/cv-mallar/prova?mall=${encodeURIComponent(id)}` : `/skapa-brev/start?mall=${encodeURIComponent(id)}`
}

/** Det andra dokumentet i samma design: ankaret i det andra galleriet, ingen parameter. */
export function annanDesignHref(fram: DokTyp, id: string): string {
  return fram === 'cv' ? `/personligt-brev-mallar#mall-${id}` : `/cv-mallar#mall-${id}`
}

export function MallKort({
  mall,
  fram,
  index = 0,
  prioritet = false,
  vald = false,
  anvandHref,
}: {
  mall: MallKortData
  fram: DokTyp
  /** Ordningen i rutnätet (Jobbcoachens rad läggs efter första raden med CSS order). */
  index?: number
  prioritet?: boolean
  vald?: boolean
  anvandHref?: string
}) {
  const gratis = mall.niva === 'gratis'
  const bak: DokTyp = fram === 'cv' ? 'brev' : 'cv'
  const f = MALL_BILD[fram](mall.id)
  const b = MALL_BILD[bak](mall.id)
  const laddning = prioritet ? 'eager' : 'lazy'
  return (
    <li
      id={`mall-${mall.id}`}
      className={`gk-mk ${gratis ? 'gk-mk-gratis' : ''} ${vald ? 'gk-mk-vald' : ''}`.replace(/\s+/g, ' ').trim()}
      style={{ ['--o' as string]: (index + 1) * 10 }}
      data-f={mallFiltertaggar(mall, fram)}
      data-id={mall.id}
    >
      <button type="button" className="gk-mk-par" data-forhandsvisa={mall.id} aria-label={`Förhandsvisa ${mall.namn}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="gk-bak" src={b.src} alt="" width={b.w} height={b.h} loading="lazy" decoding="async" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="gk-fram"
          src={f.src}
          alt={`${fram === 'cv' ? 'CV-mall' : 'Personligt brev mall'} ${mall.namn}`}
          width={f.w}
          height={f.h}
          loading={laddning}
          decoding="async"
        />
        <span className="gk-mk-format">
          <span>{mall.word ? 'PDF · Word' : 'PDF'}</span>
          {fram === 'cv' && mall.foto ? (
            <span title="Plats för foto">
              <SmaIkon namn="kamera" bredd={2.2} />
              Foto
            </span>
          ) : null}
        </span>
        <span className="gk-mk-forstora" aria-hidden="true">
          <SmaIkon namn="lupp" />
        </span>
      </button>
      <div className="gk-mk-rad">
        <h3>{mall.namn}</h3>
        <span className={`gk-chip ${gratis ? 'gk-chip-gratis' : 'gk-chip-prem'}`}>{gratis ? 'Gratis' : 'Premium'}</span>
      </div>
      <p className={`gk-mk-stil ${gratis ? 'gk-arlig' : ''}`.trim()}>{gratis ? GRATIS_RAD[fram] : mall.kort}</p>
      <a className="gk-knapp gk-knapp-liten gk-mk-anv" href={anvandHref ?? anvandMallHref(fram, mall.id)} rel="nofollow" data-cta-klick={fram === 'cv' ? '/cv-mallar/prova' : '/skapa-brev/start'}>
        Använd mallen
      </a>
      <Link className="gk-mk-annan" href={annanDesignHref(fram, mall.id)}>
        <SmaIkon namn={bak} bredd={2} />
        {bak === 'brev' ? 'Brev i samma design' : 'CV i samma design'}
      </Link>
    </li>
  )
}
