/**
 * Gör ett React-träd av svg-element till en svg-sträng, utan react-dom.
 * Delningsbilderna (satori) ritar djuren som en bild ur strängen, eftersom
 * satori inte löser upp funktionskomponenter inuti en svg.
 *
 * Bara det djuren använder: element, fragment, funktionskomponenter,
 * attribut i camelCase (strokeWidth blir stroke-width) och text.
 */

import { Fragment, isValidElement, type ReactNode } from 'react'

const BEHALL = new Set(['viewBox', 'preserveAspectRatio'])

function attributNamn(k: string): string {
  if (BEHALL.has(k)) return k
  if (k === 'className') return 'class'
  return k.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)
}

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

export function svgStrang(nod: ReactNode): string {
  if (nod === null || nod === undefined || typeof nod === 'boolean') return ''
  if (typeof nod === 'string' || typeof nod === 'number') return esc(String(nod))
  if (Array.isArray(nod)) return nod.map(svgStrang).join('')
  if (!isValidElement(nod)) return ''
  const { type } = nod
  const props = (nod.props ?? {}) as Record<string, unknown> & { children?: ReactNode }
  if (type === Fragment) return svgStrang(props.children)
  if (typeof type === 'function') return svgStrang((type as (p: unknown) => ReactNode)(props))
  if (typeof type !== 'string') return ''
  let attr = ''
  for (const [k, v] of Object.entries(props)) {
    if (k === 'children' || k === 'key' || k === 'ref' || v === undefined || v === null || v === false) continue
    if (k === 'aria-hidden' || k === 'focusable') continue
    attr += ` ${attributNamn(k)}="${esc(String(v))}"`
  }
  if (type === 'svg' && !('xmlns' in props)) attr += ' xmlns="http://www.w3.org/2000/svg"'
  return `<${type}${attr}>${svgStrang(props.children)}</${type}>`
}

export function svgDataUri(nod: ReactNode): string {
  return `data:image/svg+xml;base64,${Buffer.from(svgStrang(nod), 'utf8').toString('base64')}`
}
