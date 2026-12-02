'use client'

/**
 * Registreringens steg på klienten (Del B). Läget kommer från servern ur
 * adressen:
 *
 *   tratt     bar /register: kontot direkt, som om frågan hoppats över.
 *             Fråga 1 ("Vad vill du börja med?") togs bort 2026-11-08 när
 *             kill-regeln slog till (61 till 65 procent tapp). Kontot landar
 *             på hemskärmen, eller i testerna för den som kom för dem
 *             (landningsgren, beslut-landning-utan-fraga 2026-12-02).
 *   konto     ?borja=: steg 2 direkt med valraden och Ändra, som leder till
 *             valet med det förvalda markerat
 *   smakprov  ett enda steg, kontot i smakprovsform
 *   paket     bara kontot, utan valrad (köpsteget kommer efter)
 *   redirect  bara kontot, utan valrad
 *
 * Ingången (header, meny, login, verktyg, pris, smakprov, direkt) läses här
 * ur sessionStorage och föregående sida.
 */

import { useCallback, useEffect, useRef, useState } from 'react'
import { capture } from '@/lib/analytics/events'
import { getSignupAnalyticsContext } from '@/lib/analytics/attribution'
import { sparaProvkallaUrAdress } from '@/lib/analytics/provkalla'
import RegisterKontoSteg, { loggaInHref, type NioRader } from './RegisterKontoSteg'
import type { ProvResultat } from '@/lib/tests/prov-resultat.server'
import ValSteg from './ValSteg'
import {
  ENTRY_STORAGE_KEY,
  harledEntry,
  type RegisterIngang,
  type SignupEntry,
  type SignupIntent,
} from './intent'

function lasIngang(ingang: RegisterIngang): SignupEntry {
  let sparad: string | null = null
  try {
    sparad = sessionStorage.getItem(ENTRY_STORAGE_KEY)
    sessionStorage.removeItem(ENTRY_STORAGE_KEY)
  } catch {
    /* privat läge */
  }
  let referrerPath: string | null = null
  try {
    if (document.referrer) {
      const u = new URL(document.referrer)
      if (u.origin === window.location.origin) referrerPath = u.pathname
    }
  } catch {
    /* ogiltig referrer */
  }
  return harledEntry(ingang, sparad, referrerPath)
}

type Steg = 'val' | 'konto'

export default function RegisterFlode({
  ingang,
  provResultat = null,
  nio,
}: {
  ingang: RegisterIngang
  /** Provets resultat ur servern (bara antal rätt, totalt och felens positioner). */
  provResultat?: ProvResultat | null
  /** Nio-raderna för panelerna, ritade på servern (S1, S3). */
  nio?: NioRader
}) {
  // Bara ?borja= har ett val att ändra. Bar /register går direkt till
  // kontot och frågan ställs efteråt i spårvalet.
  const harVal = ingang.lage === 'konto'
  const [steg, setSteg] = useState<Steg>('konto')
  const [intent, setIntent] = useState<SignupIntent | null>(ingang.intent)
  const [skipped, setSkipped] = useState(ingang.lage === 'tratt')
  const [fragaVisad, setFragaVisad] = useState(false)
  const [entry, setEntry] = useState<SignupEntry>('direkt')
  const entryRef = useRef<SignupEntry | null>(null)
  const sedda = useRef(new Set<Steg>())
  // Efter provet skickas signup_flow_viewed först när panelen med
  // resultatet är renderad (skissen 2026-11-09), så att måttet mäter samma
  // skärm som förut fast med panelen.
  const [panelKlar, setPanelKlar] = useState(ingang.smakprov?.typ !== 'test')
  const panelRenderad = useCallback(() => setPanelKlar(true), [])

  // Ingången läses en gång, efter mount (sessionStorage och referrer finns
  // inte på servern).
  useEffect(() => {
    if (entryRef.current) return
    const e = lasIngang(ingang)
    entryRef.current = e
    // ?mitt_test= från testsidans kort och artiklarna (provkalla.ts).
    sparaProvkallaUrAdress(window.location.search, 'artikel')
    setEntry(e)
    if (ingang.lage === 'konto' && ingang.intent) {
      capture('signup_intent_selected', { intent: ingang.intent, preset: true, skipped: false })
    }
  }, [ingang])

  // signup_flow_viewed en gång per besök på steget.
  useEffect(() => {
    const e = entryRef.current
    if (!e || !panelKlar || sedda.current.has(steg)) return
    sedda.current.add(steg)
    capture('signup_flow_viewed', {
      step: steg,
      entry: e,
      preset_intent: ingang.intent,
      ...getSignupAnalyticsContext(),
    })
  }, [steg, entry, ingang.intent, panelKlar])

  const fortsatt = useCallback((valt: SignupIntent) => {
    setIntent(valt)
    setSkipped(false)
    capture('signup_intent_selected', { intent: valt, preset: false, skipped: false })
    setSteg('konto')
  }, [])

  const hoppaOver = useCallback(() => {
    setIntent(null)
    setSkipped(true)
    capture('signup_intent_selected', { intent: null, preset: false, skipped: true })
    setSteg('konto')
  }, [])

  useEffect(() => {
    if (steg === 'val') setFragaVisad(true)
  }, [steg])

  if (steg === 'val' && harVal) {
    return (
      <ValSteg
        forval={intent}
        onFortsatt={fortsatt}
        onHoppaOver={hoppaOver}
        loginHref={loggaInHref({ intent: null })}
      />
    )
  }

  return (
    <RegisterKontoSteg
      lage={ingang.lage}
      intent={intent}
      smakprov={ingang.smakprov}
      paket={ingang.paket}
      redirect={ingang.redirect}
      entry={entry}
      skipped={skipped}
      fragaVisad={fragaVisad || ingang.lage !== 'tratt'}
      visaSteg={harVal}
      onAndraVal={harVal ? () => setSteg('val') : undefined}
      provResultat={provResultat}
      nio={nio}
      onPanelRenderad={panelRenderad}
    />
  )
}
