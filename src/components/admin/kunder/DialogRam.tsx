'use client'

import type { ReactNode } from 'react'
import Sheet from '@/components/shell/Sheet'
import { KNAPP_PRIMAR_SMAL } from '@/components/shell/knappar'
import { KNAPP, KNAPP_ROD, Notis } from './delar'

export interface DialogRamProps {
  titel: string
  text?: string
  children?: ReactNode
  stang: () => void
  /** Knappen som gör det. Utelämnas när det är klart. */
  gor?: { text: string; kor: () => void; av?: boolean; rod?: boolean }
  extra?: ReactNode
  vantar?: boolean
  fel?: string | null
  stor?: boolean
}

/** Dialogen för en åtgärd: vad som händer, valen, felet och knappen. */
export default function DialogRam({ titel, text, children, stang, gor, extra, vantar, fel, stor }: DialogRamProps) {
  return (
    <Sheet
      open
      onClose={vantar ? () => {} : stang}
      title={titel}
      description={text}
      size={stor ? 'lg' : 'md'}
      footer={
        <div className="flex flex-col-reverse gap-2.5 sm:flex-row sm:items-center sm:justify-end">
          <button type="button" onClick={stang} disabled={vantar} className={KNAPP}>
            {gor ? 'Avbryt' : 'Stäng'}
          </button>
          {extra}
          {gor ? (
            <button
              type="button"
              onClick={gor.kor}
              disabled={vantar || gor.av}
              aria-busy={vantar || undefined}
              className={gor.rod ? KNAPP_ROD : KNAPP_PRIMAR_SMAL}
            >
              {vantar ? 'Vänta' : gor.text}
            </button>
          ) : null}
        </div>
      }
    >
      <div className="flex flex-col gap-4">
        {children}
        {fel ? <Notis ton="rod">{fel}</Notis> : null}
      </div>
    </Sheet>
  )
}

/** Ett val i dialogen: stor yta, vald i rummets färg. */
export function Val({
  typ = 'radio',
  namn,
  vald,
  valj,
  titel,
  text,
  className,
}: {
  typ?: 'radio' | 'checkbox'
  namn: string
  vald: boolean
  valj: () => void
  titel: string
  text?: string
  className?: string
}) {
  return (
    <label
      className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border-2 px-4 py-2.5 focus-within:ring-2 focus-within:ring-[color:var(--rum)] focus-within:ring-offset-2 ${
        vald ? 'border-rum bg-ton' : 'border-kant bg-papper hover:border-kant-stark'
      } ${className ?? ''}`}
    >
      <input type={typ} name={namn} checked={vald} onChange={valj} className="sr-only" />
      <span
        aria-hidden="true"
        className={`flex h-5 w-5 shrink-0 items-center justify-center border-2 ${typ === 'radio' ? 'rounded-full' : 'rounded-md'} ${
          vald ? 'border-rum' : 'border-ink-3'
        } ${vald && typ === 'checkbox' ? 'bg-rum' : ''}`}
      >
        {vald ? (
          typ === 'radio' ? (
            <span className="h-2.5 w-2.5 rounded-full bg-rum" />
          ) : (
            <Bock />
          )
        ) : null}
      </span>
      <span className="min-w-0">
        <span className="block text-[15px] font-semibold leading-5 text-ink-1">{titel}</span>
        {text ? <span className="block text-[13px] leading-[18px] text-ink-2">{text}</span> : null}
      </span>
    </label>
  )
}

export function Bock({ size = 12 }: { size?: number }) {
  return (
    <svg viewBox="0 0 12 12" width={size} height={size} fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M2.5 6.2l2.4 2.4 4.6-5" />
    </svg>
  )
}
