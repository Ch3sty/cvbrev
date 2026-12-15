/**
 * Bilderna i resultatet, ritade av ur skissens symboler
 * (docs/design/skiss-personlighet-resultat-2026-12-15.html: d-*, sc-mote,
 * ts-grupp, ts-vanta, ts-landa, ts-flagga, il-*, i-* och Premiumkortets
 * hjältebild). Inte nyritade, inte förenklade. Ren svg, serverrenderbar,
 * med fasta mått så att inget flyttar sig (CLS 0).
 *
 * Skissen har ritat bildparet för ljus och skugga till Vänlighet (omtänksam
 * sida) och till grön. Övriga personlighetsdrag på var sida och övriga färger
 * är ritade i samma formspråk i LjusSkugga.tsx (P4). Varje personlighetsdrag
 * har ett par per sida, eftersom styrkan och baksidan är olika texter åt
 * olika håll.
 */

import type { Farg, Faktor } from '@/lib/personlighet/typer'
import { NYA_PAR_DRAG, NYA_PAR_FARG, type Bildpar, type Sida } from './LjusSkugga'

type P = { storlek?: number; className?: string }

/* ------------------------------------------------------------ ikoner */

export function IkonInfo({ storlek = 20, className }: P) {
  return (
    <svg width={storlek} height={storlek} viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M12 11v6M12 7.5v.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

export function IkonX({ storlek = 18 }: P) {
  return (
    <svg width={storlek} height={storlek} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

export function IkonPil({ storlek = 18 }: P) {
  return (
    <svg width={storlek} height={storlek} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function IkonDela({ storlek = 20 }: P) {
  return (
    <svg width={storlek} height={storlek} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="18" cy="5" r="3" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="6" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="18" cy="19" r="3" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M8.6 10.5l6.8-4M8.6 13.5l6.8 4" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

export function IkonLins({ storlek = 15 }: P) {
  return (
    <svg width={storlek} height={storlek} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <path d="M15.5 15.5L21 21" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M8 10.5h5M10.5 8v5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function IkonNed({ storlek = 16, className }: P) {
  return (
    <svg width={storlek} height={storlek} viewBox="0 0 24 24" aria-hidden="true" className={className}>
      <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function IkonBock({ storlek = 16 }: P) {
  return (
    <svg width={storlek} height={storlek} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="currentColor" opacity=".15" />
      <path d="M7 12.5l3.2 3.2L17 9" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function IkonKarta({ storlek = 18 }: P) {
  return (
    <svg width={storlek} height={storlek} viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="5" height="5" rx="1.3" fill="currentColor" />
      <rect x="9.5" y="3" width="5" height="5" rx="1.3" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <rect x="16" y="3" width="5" height="5" rx="1.3" fill="currentColor" />
      <rect x="3" y="9.5" width="5" height="5" rx="1.3" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="1.3" fill="currentColor" />
      <rect x="16" y="9.5" width="5" height="5" rx="1.3" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <rect x="3" y="16" width="5" height="5" rx="1.3" fill="currentColor" />
      <rect x="9.5" y="16" width="5" height="5" rx="1.3" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <rect x="16" y="16" width="5" height="5" rx="1.3" fill="currentColor" />
    </svg>
  )
}

/** Exempelrapporten (skissens i-pdf, H4b). */
export function IkonPdf({ storlek = 16 }: P) {
  return (
    <svg width={storlek} height={storlek} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 2h8l5 5v15H6z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M14 2v5h5M9 13h6M9 17h6" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

/** Så ser en rekryterare dig (skissens i-rekryt, kortet H3). */
export function IkonRekryt({ storlek = 34 }: P) {
  return (
    <svg width={storlek} height={storlek} viewBox="0 0 32 32" aria-hidden="true">
      <rect x="4" y="5" width="17" height="22" rx="3" fill="#DFE3F6" />
      <circle cx="12.5" cy="12" r="3.2" fill="#3B4790" />
      <path d="M7.5 21c0-3 2.2-5 5-5s5 2 5 5z" fill="#3B4790" />
      <circle cx="21" cy="19" r="6.5" fill="none" stroke="#E07A2F" strokeWidth="2.8" />
      <path d="M25.8 23.8l3.6 3.6" stroke="#E07A2F" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

/** Här är din profil en styrka (skissens i-styrka, kortet H3). */
export function IkonStyrka({ storlek = 34 }: P) {
  return (
    <svg width={storlek} height={storlek} viewBox="0 0 32 32" aria-hidden="true">
      <rect x="4" y="10" width="24" height="17" rx="4" fill="#2F7D5B" />
      <path d="M12 10V7.5A2.5 2.5 0 0 1 14.5 5h3A2.5 2.5 0 0 1 20 7.5V10" fill="none" stroke="#2F7D5B" strokeWidth="2.6" />
      <path d="M16 13.5l1.6 3.3 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.5 3.6-.5z" fill="#F6B73C" />
    </svg>
  )
}

/* ------------------------------------------------- personlighetsdragen */

export function DragIkon({ faktor, storlek = 30 }: { faktor: Faktor } & P) {
  return (
    <svg width={storlek} height={storlek} viewBox="0 0 32 32" aria-hidden="true">
      {faktor === 'agreeableness' ? (
        <>
          <path d="M16 27s-10-6-10-13a5.5 5.5 0 0 1 10-3 5.5 5.5 0 0 1 10 3c0 7-10 13-10 13z" fill="#E07A2F" />
          <path d="M16 27s-10-6-10-13a5.5 5.5 0 0 1 10-3" fill="#F4B98A" />
        </>
      ) : faktor === 'extraversion' ? (
        <>
          <circle cx="16" cy="16" r="11" fill="#DFE3F6" />
          <path d="M10 18c2 3 10 3 12 0" stroke="#3B4790" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M10.5 13.5h3M18.5 13.5h3" stroke="#3B4790" strokeWidth="2.5" strokeLinecap="round" />
        </>
      ) : faktor === 'conscientiousness' ? (
        <>
          <rect x="6" y="5" width="20" height="23" rx="4" fill="#3B4790" />
          <rect x="11" y="3" width="10" height="5" rx="2" fill="#E07A2F" />
          <path d="M10 15l3 3 6-6" stroke="#fff" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M10 23h12" stroke="#93A0EC" strokeWidth="2.4" strokeLinecap="round" />
        </>
      ) : faktor === 'openness' ? (
        <>
          <path d="M16 4a9 9 0 0 0-5 16.5V24h10v-3.5A9 9 0 0 0 16 4z" fill="#F4B98A" />
          <rect x="11.5" y="25" width="9" height="3.5" rx="1.5" fill="#3B4790" />
          <path d="M13 15l3 3 3-3" stroke="#A8491A" strokeWidth="2" fill="none" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="16" cy="16" r="12" fill="#DFE3F6" />
          <path d="M6 19c3-3 6 3 10 0s7 3 10 0" stroke="#3B4790" strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <path d="M8 13c3-2 6 2 8 0s5 2 8 0" stroke="#93A0EC" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        </>
      )}
    </svg>
  )
}

/** Scenen i "I jobbet" (sc-mote). */
export function ScenMote({ storlek = 76 }: P) {
  return (
    <svg width={storlek} height={storlek} viewBox="0 0 80 80" aria-hidden="true">
      <rect x="4" y="4" width="72" height="72" rx="18" fill="#FFFFFF" />
      <ellipse cx="40" cy="58" rx="28" ry="8" fill="#DFE3F6" />
      <circle cx="20" cy="38" r="7" fill="#93A0EC" />
      <path d="M11 56c0-7 4-11 9-11s9 4 9 11z" fill="#93A0EC" />
      <circle cx="60" cy="38" r="7" fill="#3B4790" />
      <path d="M51 56c0-7 4-11 9-11s9 4 9 11z" fill="#3B4790" />
      <circle cx="40" cy="34" r="8" fill="#E07A2F" />
      <path d="M30 55c0-8 4-12 10-12s10 4 10 12z" fill="#E07A2F" />
      <path d="M44 12h22a5 5 0 0 1 5 5v9a5 5 0 0 1-5 5h-12l-6 5v-5h-4a5 5 0 0 1-5-5v-9a5 5 0 0 1 5-5z" fill="#1B2246" />
      <path d="M52 18.5a3.5 3.5 0 1 1 5 3.2c-1 .5-1.5 1.1-1.5 2.3" stroke="#F4B98A" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <circle cx="55.5" cy="27.3" r="1.3" fill="#F4B98A" />
    </svg>
  )
}

function TsGrupp() {
  return (
    <>
      <circle cx="58" cy="20" r="11" fill="#F6B73C" />
      <g stroke="#F6B73C" strokeWidth="3" strokeLinecap="round">
        <path d="M58 3v4M58 33v4M41 20h4M71 20h4M46 8l3 3M67 29l3 3M70 8l-3 3M49 29l-3 3" />
      </g>
      <circle cx="18" cy="46" r="7" fill="#3B4790" />
      <path d="M8 70c0-9 4-14 10-14s10 5 10 14z" fill="#3B4790" />
      <circle cx="40" cy="44" r="8" fill="#E07A2F" />
      <path d="M29 70c0-10 5-15 11-15s11 5 11 15z" fill="#E07A2F" />
      <circle cx="62" cy="46" r="7" fill="#2F7D5B" />
      <path d="M52 70c0-9 4-14 10-14s10 5 10 14z" fill="#2F7D5B" />
      <path d="M40 31c-3-4-9-2-8 2 1 3 8 7 8 7s7-4 8-7c1-4-5-6-8-2z" fill="#D4553E" />
    </>
  )
}

function TsVanta() {
  return (
    <>
      <path d="M62 8a12 12 0 1 0 10 18 10 10 0 0 1-10-18z" fill="#F5F6FC" />
      <circle cx="44" cy="10" r="1.6" fill="#AEB4DA" />
      <circle cx="36" cy="22" r="1.2" fill="#AEB4DA" />
      <circle cx="75" cy="40" r="1.3" fill="#AEB4DA" />
      <path d="M10 34h38a7 7 0 0 1 7 7v14a7 7 0 0 1-7 7H28l-9 8v-8h-9a7 7 0 0 1-7-7V41a7 7 0 0 1 7-7z" fill="#2B3470" stroke="#6F78B0" strokeWidth="2" />
      <circle cx="20" cy="48" r="3" fill="#6F78B0" />
      <circle cx="30" cy="48" r="3" fill="#6F78B0" />
      <circle cx="40" cy="48" r="3" fill="#6F78B0" />
      <g transform="translate(58 46)">
        <path d="M0 0h16M0 26h16" stroke="#F4B98A" strokeWidth="3" strokeLinecap="round" />
        <path d="M2 1c0 8 12 8 12 12S2 17 2 25h12c0-8-12-8-12-12S14 9 14 1z" fill="none" stroke="#F4B98A" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M5 22h6l-3-3z" fill="#F4B98A" />
      </g>
    </>
  )
}

function TsLanda() {
  return (
    <>
      <circle cx="62" cy="16" r="9" fill="#F6B73C" />
      <path d="M8 22c14 2 22 14 30 26" stroke="#2F7D5B" strokeWidth="2.4" strokeDasharray="3 5" fill="none" strokeLinecap="round" />
      <path d="M2 14l20 4-6 4 1 8-4-6-6 2z" fill="#FFFFFF" stroke="#2F7D5B" strokeWidth="2" strokeLinejoin="round" />
      <rect x="22" y="58" width="52" height="8" rx="4" fill="#C8E6D5" />
      <circle cx="56" cy="38" r="8" fill="#3B9467" />
      <path d="M45 58c0-9 5-13 11-13s11 4 11 13z" fill="#3B9467" />
      <path d="M65 42l7-7" stroke="#3B9467" strokeWidth="5" strokeLinecap="round" />
      <circle cx="38" cy="52" r="5" fill="#E07A2F" />
    </>
  )
}

function TsFlagga() {
  return (
    <>
      <path d="M64 8a11 11 0 1 0 9 17 9 9 0 0 1-9-17z" fill="#F5F6FC" />
      <circle cx="46" cy="12" r="1.5" fill="#AEB4DA" />
      <circle cx="74" cy="36" r="1.2" fill="#AEB4DA" />
      <path d="M14 22c8-4 14 4 22 0s12 2 12 2v18s-4-6-12-2-14-4-22 0z" fill="#F5F6FC" />
      <path d="M14 20v52" stroke="#AEB4DA" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M50 56l6-9 6 9 6-9" stroke="#D4553E" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity=".85" />
      <ellipse cx="44" cy="72" rx="30" ry="3" fill="#121737" />
    </>
  )
}

/** Bildparet för ljus och skugga, där skissen har ritat det. */
/** Bildparet för ljus och skugga per personlighetsdrag och sida: alla femton. */
export const LJUS_SKUGGA_DRAG: Record<Faktor, Record<Sida, Bildpar>> = {
  ...NYA_PAR_DRAG,
  agreeableness: { ...NYA_PAR_DRAG.agreeableness, mer: [TsGrupp, TsVanta] },
}
/** Bildparet per färg och för mittemellan: alla fem. */
export const LJUS_SKUGGA_FARG: Record<Farg | 'mittemellan', Bildpar> = {
  ...NYA_PAR_FARG,
  gron: [TsLanda, TsFlagga],
}

export function LjusSkuggaBild({ drag, dragSida, farg, sida }: { drag?: Faktor; dragSida?: Sida; farg?: Farg | 'mittemellan'; sida: 0 | 1 }) {
  const par = drag && dragSida ? LJUS_SKUGGA_DRAG[drag][dragSida] : farg ? LJUS_SKUGGA_FARG[farg] : undefined
  if (!par) return null
  const Bild = par[sida]
  return (
    <svg className="pers-ts-bild" width="78" height="78" viewBox="0 0 80 80" aria-hidden="true">
      <Bild />
    </svg>
  )
}

/** Vågen mellan ljus och skugga. */
export function TsVag() {
  return (
    <div className="pers-ts-vag" aria-hidden="true">
      <svg viewBox="0 0 380 18" preserveAspectRatio="none">
        <path d="M0 9 C 40 0, 70 18, 110 9 S 180 0, 220 9 S 290 18, 330 9 S 370 2, 380 6 L380 18 L0 18 Z" fill="var(--vagg-2)" />
      </svg>
    </div>
  )
}

/* ------------------------------------------- Premiumlöftenas bilder */

export type LofteBild = 'fraga' | 'yrken' | 'skiljer' | 'grans' | 'rapport'

export function LofteIllustration({ bild }: { bild: LofteBild }) {
  return (
    <svg className="pers-lf-ill" width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#93A0EC" opacity=".22" />
      {bild === 'fraga' ? (
        <>
          <path d="M30 14h22a6 6 0 0 1 6 6v13a6 6 0 0 1-6 6h-3v7l-8-7H30a6 6 0 0 1-6-6V20a6 6 0 0 1 6-6z" fill="#93A0EC" />
          <circle cx="35" cy="26.5" r="2.2" fill="#3B4790" />
          <circle cx="42" cy="26.5" r="2.2" fill="#3B4790" />
          <circle cx="49" cy="26.5" r="2.2" fill="#3B4790" />
          <path d="M10 26h22a6 6 0 0 1 6 6v13a6 6 0 0 1-6 6H20l-8 7v-7h-2a6 6 0 0 1-6-6V32a6 6 0 0 1 6-6z" fill="#F5F6FC" stroke="#DFE3F6" strokeWidth="1.5" />
          <path d="M16.5 34.5a4.5 4.5 0 1 1 6.3 4.1c-1.3.6-1.8 1.4-1.8 2.7" stroke="#E07A2F" strokeWidth="3" fill="none" strokeLinecap="round" />
          <circle cx="21" cy="46.2" r="1.9" fill="#E07A2F" />
        </>
      ) : bild === 'yrken' ? (
        <>
          <g transform="rotate(-6 30 38)">
            <rect x="8" y="20" width="44" height="36" rx="7" fill="#F5F6FC" stroke="#DFE3F6" strokeWidth="1.5" />
            <rect x="13" y="25" width="10" height="8" rx="2.5" fill="#6CC79A" />
            <rect x="25" y="25" width="10" height="8" rx="2.5" fill="#DFE3F6" />
            <rect x="37" y="25" width="10" height="8" rx="2.5" fill="#6CC79A" />
            <rect x="13" y="35" width="10" height="8" rx="2.5" fill="#DFE3F6" />
            <rect x="25" y="35" width="10" height="8" rx="2.5" fill="#6CC79A" />
            <rect x="37" y="35" width="10" height="8" rx="2.5" fill="#F4B98A" />
            <rect x="13" y="45" width="10" height="7" rx="2.5" fill="#6CC79A" />
            <rect x="25" y="45" width="10" height="7" rx="2.5" fill="#DFE3F6" />
            <rect x="37" y="45" width="10" height="7" rx="2.5" fill="#DFE3F6" />
          </g>
          <path d="M47 6c-6 0-10 4.4-10 9.6C37 23 47 32 47 32s10-9 10-16.4C57 10.4 53 6 47 6z" fill="#E07A2F" />
          <circle cx="47" cy="15.6" r="4" fill="#F5F6FC" />
        </>
      ) : bild === 'skiljer' ? (
        <>
          <circle cx="21" cy="30" r="7" fill="#93A0EC" />
          <path d="M9 56c0-10 5-16 12-16s12 6 12 16z" fill="#93A0EC" />
          <circle cx="43" cy="30" r="7" fill="#E07A2F" />
          <path d="M31 56c0-10 5-16 12-16s12 6 12 16z" fill="#E07A2F" />
          <path d="M28 12h-12m4-4-4 4 4 4" stroke="#F5F6FC" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M36 12h12m-4-4 4 4-4 4" stroke="#F4B98A" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M32 6v12" stroke="#DFE3F6" strokeWidth="2" strokeDasharray="2 2.5" />
        </>
      ) : bild === 'grans' ? (
        <>
          <rect x="6" y="18" width="46" height="32" rx="7" fill="#F5F6FC" stroke="#DFE3F6" strokeWidth="1.5" />
          <path d="M10 42c8 0 10-16 19-16s11 16 19 16z" fill="#DFE3F6" />
          <path d="M29 23v20" stroke="#93A0EC" strokeWidth="2" strokeDasharray="2.5 2.5" />
          <rect x="22" y="39" width="12" height="6" rx="3" fill="#F4B98A" />
          <circle cx="27" cy="42" r="3.2" fill="#E07A2F" />
          <circle cx="46" cy="40" r="10" fill="none" stroke="#E07A2F" strokeWidth="3.5" />
          <path d="M53.5 47.5l6 6" stroke="#E07A2F" strokeWidth="4.5" strokeLinecap="round" />
        </>
      ) : (
        <>
          <rect x="12" y="10" width="30" height="40" rx="4" fill="#2B3470" stroke="#6F78B0" strokeWidth="1.5" transform="rotate(-9 27 30)" />
          <rect x="22" y="12" width="32" height="44" rx="4" fill="#FFFFFF" stroke="#DFE3F6" strokeWidth="1.5" />
          <rect x="22" y="12" width="32" height="6" rx="3" fill="#E07A2F" />
          <rect x="27" y="23" width="18" height="3.5" rx="1.75" fill="#1B2246" />
          <path d="M27 40c4 0 5-9 11-9s7 9 11 9z" fill="#DFE3F6" />
          <circle cx="40" cy="38.5" r="2.4" fill="#E07A2F" />
          <rect x="27" y="44" width="22" height="2.6" rx="1.3" fill="#DAD7D0" />
          <rect x="27" y="49" width="15" height="2.6" rx="1.3" fill="#DAD7D0" />
          <path d="M46 12v12l3-2.4 3 2.4V12z" fill="#3B4790" />
        </>
      )}
    </svg>
  )
}

/** Premiumkortets hjältebild (C6). */
export function PremiumHjalte() {
  return (
    <svg className="pers-pk2-hero" width="360" height="150" viewBox="0 0 360 150" aria-hidden="true">
      <ellipse cx="180" cy="140" rx="160" ry="8" fill="rgba(0,0,0,.18)" />
      <g transform="translate(14 26) rotate(-6 50 50)">
        <rect width="112" height="78" rx="14" fill="#F5F6FC" />
        <rect x="12" y="12" width="46" height="9" rx="4.5" fill="#DFE3F6" />
        <rect x="12" y="30" width="86" height="7" rx="3.5" fill="#1B2246" />
        <rect x="12" y="42" width="64" height="7" rx="3.5" fill="#1B2246" />
        <rect x="12" y="58" width="76" height="6" rx="3" fill="#C9CEEA" />
      </g>
      <g transform="translate(30 70) rotate(4 50 30)">
        <rect width="104" height="62" rx="14" fill="#FFFFFF" stroke="#DFE3F6" strokeWidth="2" />
        <rect x="12" y="12" width="40" height="8" rx="4" fill="#FBE3D0" />
        <rect x="12" y="28" width="78" height="7" rx="3.5" fill="#1B2246" />
        <rect x="12" y="40" width="54" height="6" rx="3" fill="#C9CEEA" />
      </g>
      <g transform="translate(110 14)">
        <circle cx="16" cy="16" r="16" fill="#F4B98A" />
        <text x="16" y="23" textAnchor="middle" fontFamily="Schibsted Grotesk, sans-serif" fontWeight="900" fontSize="20" fill="#1A1206">
          ?
        </text>
      </g>
      <g transform="translate(150 18) rotate(-4 50 60)">
        <rect x="10" y="6" width="84" height="116" rx="6" fill="#2B3470" />
        <rect width="84" height="116" rx="6" fill="#FFFFFF" />
        <rect width="84" height="10" rx="3" fill="#E07A2F" />
        <rect x="10" y="20" width="44" height="7" rx="3" fill="#1B2246" />
        <path d="M10 56 C24 56 30 36 42 36 C54 36 60 56 74 56 Z" fill="#E4E7F4" />
        <rect x="30" y="51" width="24" height="5" rx="2.5" fill="rgba(224,122,47,.4)" />
        <circle cx="42" cy="53.5" r="3.5" fill="#E07A2F" />
        <rect x="10" y="66" width="62" height="4" rx="2" fill="#DAD7D0" />
        <rect x="10" y="74" width="50" height="4" rx="2" fill="#DAD7D0" />
        <rect x="10" y="86" width="64" height="20" rx="4" fill="#EEF0F9" />
      </g>
      <g transform="translate(262 22)">
        <g fill="rgba(255,255,255,.12)">
          <rect x="0" y="0" width="22" height="22" rx="5" />
          <rect x="26" y="0" width="22" height="22" rx="5" />
          <rect x="52" y="0" width="22" height="22" rx="5" />
          <rect x="0" y="26" width="22" height="22" rx="5" />
          <rect x="26" y="26" width="22" height="22" rx="5" />
          <rect x="52" y="26" width="22" height="22" rx="5" />
          <rect x="0" y="52" width="22" height="22" rx="5" />
          <rect x="26" y="52" width="22" height="22" rx="5" />
          <rect x="52" y="52" width="22" height="22" rx="5" />
          <rect x="0" y="78" width="22" height="22" rx="5" />
          <rect x="26" y="78" width="22" height="22" rx="5" />
          <rect x="52" y="78" width="22" height="22" rx="5" />
        </g>
        <rect x="0" y="0" width="22" height="22" rx="5" fill="#6CC79A" />
        <rect x="52" y="0" width="22" height="22" rx="5" fill="#6CC79A" />
        <rect x="26" y="26" width="22" height="22" rx="5" fill="#6CC79A" />
        <rect x="0" y="52" width="22" height="22" rx="5" fill="#6CC79A" />
        <rect x="52" y="52" width="22" height="22" rx="5" fill="#F4B98A" />
        <rect x="26" y="78" width="22" height="22" rx="5" fill="#6CC79A" />
        <path d="M6 11l4 4 7-8" stroke="#1B2246" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  )
}

/** Batteriet i Det här ger och tar energi (D3). */
export function Batteri() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="7" width="16" height="10" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2" />
      <rect x="5.5" y="9.5" width="11" height="5" rx="1" fill="currentColor" />
      <path d="M21 10.5v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
