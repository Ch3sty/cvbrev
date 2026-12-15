/**
 * Förhandsbilden i delningsdialogen (skissen G1): bilden 1080 × 1350 i
 * liten skala, ritad i html med skissens mått i cqw. Samma texter som
 * DelningsBild, så att det man ser är det man sparar och delar.
 */

import Djur from '../Djur'
import type { DelatInnehall } from '@/lib/personlighet/delning'
import { BILD_TEXT } from './delning-copy'

export default function Forhandsbild({ innehall }: { innehall: DelatInnehall }) {
  if (innehall.kind === 'words') {
    return (
      <div className="pers-ig" data-forhand="words">
        <div className="pers-ig-inre">
          <span className="pers-ig-ey">{BILD_TEXT.ordEy}</span>
          <div className="pers-ig-ord">
            {innehall.ord.map((o) => (
              <span key={o.ord}>{o.ord}</span>
            ))}
          </div>
          <svg viewBox="0 0 260 120" aria-hidden="true" className="pers-ig-kulle">
            <path d="M0 110 C60 110 80 20 130 20 C180 20 200 110 260 110 Z" fill="#2B3470" />
            <circle cx="196" cy="96" r="12" fill="#E07A2F" />
          </svg>
          <div className="pers-ig-fot">
            <span>{BILD_TEXT.ordFotIg}</span>
            <b>{BILD_TEXT.sajt}</b>
          </div>
        </div>
      </div>
    )
  }
  return (
    <div className="pers-ig pers-ig-farg" data-farg={innehall.farg} data-forhand="color">
      <div className="pers-ig-inre">
        <span className="pers-ig-ey">{BILD_TEXT.fargEy}</span>
        <div className="pers-ig-ord">
          <span>{innehall.namn}</span>
          <span className="pers-ig-typ">{innehall.typnamn}</span>
        </div>
        <span className="pers-ig-djur">{BILD_TEXT.djur(innehall.djur)}</span>
        <Djur farg={innehall.farg} storlek={120} className="pers-ig-figur" />
        <div className="pers-ig-fot">
          <span>
            {BILD_TEXT.fargFotIg[0]}
            <br />
            {BILD_TEXT.fargFotIg[1]}
          </span>
          <b>{BILD_TEXT.sajt}</b>
        </div>
      </div>
    </div>
  )
}
