/**
 * Delningsbilderna (skissen G2 och G3): länkkortet 1200 × 630 för LinkedIn
 * och förhandsvisningar, Instagrambilden 1080 × 1350 och Stories 1080 ×
 * 1920 med samma uppställning och mer luft. Ritas av satori (next/og), så
 * bara flex och inline-stilar. Måtten är skissens cqw räknade i pixlar.
 *
 * Två motiv: polorden på testets indigo, eller färgen och djuret på
 * färgens egen ljusa ton. Inget namn, inga nivåer, inga mätare, inga tal.
 * Big Five står aldrig på korten.
 */

import Djur from '../Djur'
import type { BildFormat, DelatInnehall } from '@/lib/personlighet/delning'
import type { Farg } from '@/lib/personlighet/typer'
import { svgDataUri } from './svgStrang'
import { BILD_TEXT } from './delning-copy'


const INDIGO = { bg: '#1B2246', text: '#F5F6FC', ey: '#F4B98A', andra: '#F4B98A', fot: '#AEB4DA', kulle: '#2B3470' }

/** Färgens ljusa ton (skissen .og.farg för grön, samma mönster för de andra). */
export const FARG_TON: Record<Farg | 'mittemellan', { bg: string; text: string; namn: string; typ: string; under: string }> = {
  gron: { bg: '#E7F4EC', text: '#12301F', namn: '#1E5C3D', typ: '#2F7D55', under: '#3B6E52' },
  rod: { bg: '#FBEAE5', text: '#3A140C', namn: '#8E2B1A', typ: '#B4432F', under: '#8A4A3E' },
  gul: { bg: '#FCF4DC', text: '#33240A', namn: '#7A5608', typ: '#99700F', under: '#7D6528' },
  bla: { bg: '#E7EEF9', text: '#10213F', namn: '#23447A', typ: '#3F6DB5', under: '#4A6390' },
  mittemellan: { bg: '#F1EFF6', text: '#1C1C24', namn: '#3C3C46', typ: '#5B5B6B', under: '#5B5B6B' },
}

const DISP = 'Schibsted Grotesk'

/** Långa polord ("Känslig för stämningar") får en mindre storlek så att tre ryms. */
function ordSkala(ord: string[]): number {
  const langst = Math.max(...ord.map((o) => o.length))
  return langst > 16 ? 0.72 : langst > 12 ? 0.86 : 1
}

function Kulle({ bredd, hojd, lank }: { bredd: number; hojd: number; lank: boolean }) {
  // Skissens kulle med prickarna (G2) och den enkla kullen med en prick (G3).
  const svg = lank ? (
    <svg viewBox="0 0 260 200">
      <path d="M0 190 C60 190 80 40 130 40 C180 40 200 190 260 190 Z" fill={INDIGO.kulle} />
      <circle cx="70" cy="110" r="22" fill="#E07A2F" />
      <circle cx="150" cy="58" r="22" fill="#F4B98A" />
      <circle cx="205" cy="140" r="22" fill="#93A0EC" />
    </svg>
  ) : (
    <svg viewBox="0 0 260 120">
      <path d="M0 110 C60 110 80 20 130 20 C180 20 200 110 260 110 Z" fill={INDIGO.kulle} />
      <circle cx="196" cy="96" r="12" fill="#E07A2F" />
    </svg>
  )
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={svgDataUri(svg)} width={bredd} height={hojd} alt="" />
}

function DjurBild({ farg, storlek }: { farg: Farg | 'mittemellan'; storlek: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={svgDataUri(<Djur farg={farg} storlek={120} />)} width={storlek} height={storlek} alt="" />
}

export default function DelningsBild({ innehall, format }: { innehall: DelatInnehall; format: BildFormat }) {
  return format === 'link' ? <Lankkort innehall={innehall} /> : <Staende innehall={innehall} story={format === '9x16'} />
}

/** G2: 1200 × 630. 1 cqw i skissen = 12 px. */
function Lankkort({ innehall }: { innehall: DelatInnehall }) {
  const ord = innehall.kind === 'words'
  const ton = ord ? null : FARG_TON[innehall.farg]
  const bg = ton ? ton.bg : INDIGO.bg
  const text = ton ? ton.text : INDIGO.text
  const fot = ton ? ton.under : INDIGO.fot
  const rader = ord ? innehall.ord.map((o) => o.ord) : [innehall.namn, innehall.typnamn]
  const skala = ord ? ordSkala(rader) : ordSkala([innehall.typnamn])
  return (
    <div style={{ width: 1200, height: 630, display: 'flex', flexDirection: 'column', background: bg, color: text, fontFamily: DISP, padding: '66px 72px 54px' }}>
      <div style={{ display: 'flex', flex: 1, alignItems: 'center', gap: 36 }}>
        <div style={{ display: 'flex', flexDirection: 'column', width: 610 }}>
          <div style={{ display: 'flex', fontSize: 23, fontWeight: 800, letterSpacing: 2.8, textTransform: 'uppercase', color: ton ? ton.namn : INDIGO.ey }}>
            {ord ? BILD_TEXT.ordEy : BILD_TEXT.fargEy}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', marginTop: 19 }}>
            {rader.map((r, i) => (
              <div
                key={r}
                style={{
                  display: 'flex',
                  fontSize: Math.round(79 * skala),
                  fontWeight: 800,
                  lineHeight: 1,
                  letterSpacing: -2.4 * skala,
                  color: ton ? (i === 0 ? ton.namn : ton.typ) : i === 1 ? INDIGO.andra : INDIGO.text,
                }}
              >
                {r}
              </div>
            ))}
          </div>
          {!ord ? (
            <div style={{ display: 'flex', marginTop: 17, fontSize: 34, fontWeight: 800, color: ton?.under }}>{BILD_TEXT.djur(innehall.djur)}</div>
          ) : null}
        </div>
        <div style={{ display: 'flex', flex: 1, justifyContent: 'center' }}>
          {ord ? <Kulle bredd={430} hojd={331} lank /> : <DjurBild farg={innehall.farg} storlek={360} />}
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 20, fontWeight: 500, color: fot }}>
        <span>{ord ? BILD_TEXT.ordFotLank : BILD_TEXT.fargFot}</span>
        <span style={{ fontSize: 28, fontWeight: 800, color: text }}>{BILD_TEXT.sajt}</span>
      </div>
    </div>
  )
}

/** G3: 1080 × 1350, och Stories 1080 × 1920 med mer luft. 1 cqw = 10,8 px. */
function Staende({ innehall, story }: { innehall: DelatInnehall; story: boolean }) {
  const ord = innehall.kind === 'words'
  const ton = ord ? null : FARG_TON[innehall.farg]
  const bg = ton ? ton.bg : INDIGO.bg
  const text = ton ? ton.text : INDIGO.text
  const fot = ton ? ton.under : INDIGO.fot
  const hojd = story ? 1920 : 1350
  const rader = ord ? innehall.ord.map((o) => o.ord) : [innehall.namn]
  const skala = ord ? ordSkala(rader) : 1
  return (
    <div
      style={{
        width: 1080,
        height: hojd,
        display: 'flex',
        flexDirection: 'column',
        background: bg,
        color: text,
        fontFamily: DISP,
        padding: story ? '220px 86px 200px' : '97px 86px',
        gap: story ? 48 : 32,
      }}
    >
      <div style={{ display: 'flex', fontSize: 39, fontWeight: 800, letterSpacing: 4.7, textTransform: 'uppercase', color: ton ? ton.namn : INDIGO.ey }}>
        {ord ? BILD_TEXT.ordEy : BILD_TEXT.fargEy}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {rader.map((r, i) => (
          <div
            key={r}
            style={{
              display: 'flex',
              fontSize: Math.round(135 * skala),
              fontWeight: 800,
              lineHeight: 1,
              letterSpacing: -4 * skala,
              color: ton ? ton.namn : i === 1 ? INDIGO.andra : INDIGO.text,
            }}
          >
            {r}
          </div>
        ))}
        {!ord ? (
          <div style={{ display: 'flex', fontSize: Math.round(119 * ordSkala([innehall.typnamn])), fontWeight: 800, lineHeight: 1, letterSpacing: -3.5, color: ton?.typ }}>
            {innehall.typnamn}
          </div>
        ) : null}
      </div>
      {!ord ? <div style={{ display: 'flex', fontSize: 54, fontWeight: 800, color: ton?.under }}>{BILD_TEXT.djur(innehall.djur)}</div> : null}
      <div style={{ display: 'flex', flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        {ord ? <Kulle bredd={908} hojd={419} lank={false} /> : <DjurBild farg={innehall.farg} storlek={story ? 560 : 454} />}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', fontSize: 35, fontWeight: 500, color: fot }}>
        {ord ? (
          <span>{BILD_TEXT.ordFotIg}</span>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span>{BILD_TEXT.fargFotIg[0]}</span>
            <span>{BILD_TEXT.fargFotIg[1]}</span>
          </div>
        )}
        <span style={{ fontSize: 48, fontWeight: 800, color: text }}>{BILD_TEXT.sajt}</span>
      </div>
    </div>
  )
}
