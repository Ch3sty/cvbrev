/**
 * Bilden av en fråga till mejlet Genomgången: rutorna på väggen och rätt svar
 * i kopparram. Mejlprogram visar inte SVG, därför PNG. Adressen är signerad
 * (figurlank.ts) och innehåller inget om personen.
 */

import crypto from 'crypto'
import { ImageResponse } from 'next/og'
import type { ReactElement } from 'react'
import { signeraFigur } from '@/lib/email/figurlank'
import { unsubscribeSecret } from '@/lib/email/unsubscribe'
import { BANK_FOR_RUTT, hittaFraga } from '@/lib/logicTestV7/fragor.server'
import { cell, figurer } from '@/lib/figurserierV1/f6/genomgang'
import { hittaFigurFraga } from '@/lib/figurserierV1/fragor.server'
import { SvgLayeredCell, type LayeredCell } from '@/lib/logicTestV7/layered.v7'
import { hittaSpatial } from '@/lib/spatialV1/fragor.server'
import { SpatialFigurElement } from '@/lib/spatialV1/ritare'

export const dynamic = 'force-dynamic'

const RUTA = 150
const LUFT = 12

/** Rutorna i ordning. Den sista är rätt svar, om inte `svar` säger en annan plats (eller svaret är ord). */
function celler(sort: string, id: string): { rutor: ReactElement[]; kolumner: number; utanSvar?: boolean; svar?: number } | null {
  const lager = (l: LayeredCell[]) => l.map((cell, i) => <SvgLayeredCell key={i} cell={cell} />)
  if (sort === 'matris') {
    const q = hittaFraga(BANK_FOR_RUTT.prov, id) as { grid: (LayeredCell | null)[][]; options: LayeredCell[]; correctAnswer: number } | undefined
    if (!q) return null
    return { rutor: lager([...q.grid.flat().filter((c): c is LayeredCell => c !== null), q.options[q.correctAnswer]]), kolumner: q.grid[0].length }
  }
  if (sort === 'spatial') {
    const q = hittaSpatial(id)
    if (!q) return null
    // Kan tärningarna vara lika: svaret är ord och står i mejlets text, bilden visar tärningarna var för sig.
    if (q.referens?.kind === 'kub-rad') {
      const { vyer } = q.referens
      return { rutor: vyer.map((v, i) => <SpatialFigurElement key={i} fig={{ kind: 'kub', ...v }} />), kolumner: vyer.length, utanSvar: true }
    }
    // Form D visar vikningen steg för steg, form B vikningen och stansningen, A och C figuren man jämför med.
    const fore = q.hopvikning?.length ? q.hopvikning.slice(0, -1) : (q.sekvens ?? (q.referens ? [q.referens] : []))
    const figurer = [...fore, q.options[q.correctAnswer]]
    return { rutor: figurer.map((fig, i) => <SpatialFigurElement key={i} fig={fig} />), kolumner: figurer.length === 3 ? 3 : 2 }
  }
  const q = sort === 'figurserie' ? hittaFigurFraga(id) : undefined
  // Bankversion 6: hela raden med den rätta figuren på sin plats, eller de nio figurerna med den som inte hör dit.
  if (q?.fraga6) {
    const alla = figurer(q.fraga6).map((s) => cell(q.fraga6!, s))
    return { rutor: lager(alla), kolumner: alla.length === 8 ? 4 : 3, svar: q.fraga6.rad ? q.fraga6.svar! : q.fraga6.lucka! }
  }
  if (!q || q.form === 'bryter') return null
  return { rutor: lager([...q.rad, q.options[q.correctAnswer]]), kolumner: 3 }
}

export async function GET(request: Request, { params }: { params: Promise<{ sort: string; id: string }> }) {
  const { sort, id } = await params
  const sig = Buffer.from(new URL(request.url).searchParams.get('s') ?? '')
  const vantad = Buffer.from(signeraFigur(sort, id))
  if (!unsubscribeSecret() || sig.length !== vantad.length || !crypto.timingSafeEqual(sig, vantad)) {
    return new Response('Finns inte', { status: 404 })
  }
  const c = celler(sort, id)
  if (!c) return new Response('Finns inte', { status: 404 })

  const { renderToStaticMarkup } = await import('react-dom/server')
  const alla = c.rutor
  const bredd = c.kolumner * RUTA + (c.kolumner + 1) * LUFT
  const hojd = Math.ceil(alla.length / c.kolumner) * (RUTA + LUFT) + LUFT
  const svg: ReactElement = (
    <svg xmlns="http://www.w3.org/2000/svg" width={bredd} height={hojd} viewBox={`0 0 ${bredd} ${hojd}`}>
      {alla.map((cell, i) => {
        const sist = !c.utanSvar && i === (c.svar ?? alla.length - 1)
        return (
          <g key={i} transform={`translate(${LUFT + (i % c.kolumner) * (RUTA + LUFT)} ${LUFT + Math.floor(i / c.kolumner) * (RUTA + LUFT)})`}>
            <rect width={RUTA} height={RUTA} rx={16} fill="#FFFFFF" stroke={sist ? '#E27A2C' : '#FFFFFF'} strokeWidth={sist ? 8 : 0} />
            <svg x={RUTA * 0.1} y={RUTA * 0.1} width={RUTA * 0.8} height={RUTA * 0.8} viewBox="0 0 100 100">
              {cell}
            </svg>
          </g>
        )
      })}
    </svg>
  )
  const data = `data:image/svg+xml;base64,${Buffer.from(renderToStaticMarkup(svg)).toString('base64')}`
  return new ImageResponse(
    (
      <div style={{ display: 'flex', width: '100%', height: '100%', background: '#1E2654' }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={data} width={bredd} height={hojd} alt="" />
      </div>
    ),
    { width: bredd, height: hojd, headers: { 'Cache-Control': 'public, max-age=31536000, immutable' } }
  )
}
