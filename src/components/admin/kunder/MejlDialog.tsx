'use client'

/** Mejl till en eller flera kunder. Alla får var sitt mejl. */

import { useState } from 'react'
import KundAvatar from '@/components/admin/ny/KundAvatar'
import AdminIkonen from '@/components/admin/ny/Ikoner'
import { antalOrd } from '@/lib/admin/kunder/lage'
import type { Mottagare } from '@/lib/admin/kunder/urval'
import DialogRam from './DialogRam'
import { FALT, KNAPP, Notis } from './delar'
import { useAtgard } from './useAtgard'

const namnet = (m: Mottagare) => m.namn?.trim() || m.epost || 'Utan namn'

export default function MejlDialog({ till, stang }: { till: Mottagare[]; stang: () => void }) {
  const flera = till.length > 1
  const [kvar, setKvar] = useState(() => till.filter((m) => !m.avbojt && m.epost))
  const [amne, setAmne] = useState('')
  const [text, setText] = useState('')
  const [granska, setGranska] = useState<string | null>(null)
  const [klart, setKlart] = useState<{ skickade: number; misslyckade: number; loggFel: boolean } | null>(null)
  const { kor, vantar, fel } = useAtgard()
  const borttagna = till.filter((m) => m.avbojt || !m.epost).length
  const ifyllt = amne.trim().length > 0 && text.trim().length > 0

  const skicka = async (bara: boolean) => {
    const r = await kor('/api/admin/kunder/mejl', { ids: kvar.map((m) => m.id), amne, text, ...(bara ? { granska: true } : {}) })
    if (!r.ok) return
    if (bara) setGranska(typeof r.data.html === 'string' ? r.data.html : null)
    else {
      setKlart({
        skickade: Number(r.data.skickade ?? 0),
        misslyckade: Array.isArray(r.data.misslyckade) ? r.data.misslyckade.length : 0,
        loggFel: r.data.loggFel === true,
      })
    }
  }

  if (klart) {
    return (
      <DialogRam titel={klart.skickade === 1 ? 'Mejlet är skickat' : `${klart.skickade} mejl är skickade`} stang={stang}>
        {klart.misslyckade ? <Notis>{klart.misslyckade} mejl gick inte iväg. Skicka till dem igen om en stund.</Notis> : null}
        {klart.loggFel ? <Notis>Utskicket sparades inte i kundens historik.</Notis> : null}
        <p className="text-sm leading-[21px] text-ink-2">Svar kommer till support@jobbcoach.ai.</p>
      </DialogRam>
    )
  }

  if (kvar.length === 0 && borttagna === till.length) {
    return (
      <DialogRam
        titel="Skicka mejl"
        text={flera ? 'Ingen av kunderna kan få mejl. De har tackat nej eller saknar adress.' : till[0]?.epost ? 'Kunden har tackat nej till mejl från oss.' : 'Kontot har ingen e-postadress.'}
        stang={stang}
      />
    )
  }

  if (granska !== null) {
    return (
      <DialogRam
        titel={amne}
        text={`Så här ser mejlet ut för ${namnet(kvar[0])}.`}
        stang={() => setGranska(null)}
        stor
        vantar={vantar}
        fel={fel}
        gor={{ text: kvar.length > 1 ? `Skicka till ${antalOrd(kvar.length)}` : 'Skicka mejlet', kor: () => void skicka(false) }}
      >
        <iframe title="Förhandsgranskning" sandbox="" srcDoc={granska} className="h-[50dvh] w-full rounded-xl border border-kant bg-white" />
      </DialogRam>
    )
  }

  return (
    <DialogRam
      titel={flera ? `Mejla ${antalOrd(kvar.length)} ${kvar.length === 1 ? 'kund' : 'kunder'}` : 'Skicka mejl'}
      text={flera ? 'Alla får var sitt mejl. De ser inte varandra.' : `Går till ${namnet(kvar[0] ?? till[0])}.`}
      stang={stang}
      stor
      vantar={vantar}
      fel={fel}
      extra={
        <button type="button" disabled={vantar || !ifyllt || kvar.length === 0} onClick={() => void skicka(true)} className={KNAPP}>
          Förhandsgranska
        </button>
      }
      gor={{
        text: kvar.length > 1 ? `Skicka till ${antalOrd(kvar.length)}` : 'Skicka mejlet',
        av: !ifyllt || kvar.length === 0,
        kor: () => void skicka(false),
      }}
    >
      {flera ? (
        <ul className="flex max-h-44 flex-wrap gap-2 overflow-y-auto">
          {kvar.map((m) => (
            <li key={m.id} className="flex h-10 items-center gap-2 rounded-full bg-papper-2 pl-1.5 pr-1">
              <KundAvatar id={m.id} namn={m.namn} epost={m.epost} storlek={28} />
              <span className="max-w-[160px] truncate text-sm font-semibold text-ink-1">{m.namn?.trim().split(/\s+/)[0] || m.epost}</span>
              <button
                type="button"
                aria-label={`Ta bort ${namnet(m)}`}
                onClick={() => setKvar((k) => k.filter((x) => x.id !== m.id))}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-3 hover:bg-kant hover:text-ink-1"
              >
                <AdminIkonen namn="kryss" size={16} />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      {borttagna ? (
        <p className="text-[13px] leading-[18px] text-ink-2">
          {borttagna === 1 ? 'En kund är borttagen' : `${borttagna} kunder är borttagna`} från listan, för att de har tackat nej till mejl eller saknar adress.
        </p>
      ) : null}
      <label className="block text-sm font-semibold text-ink-1">
        Ämne
        <input value={amne} onChange={(e) => setAmne(e.target.value)} maxLength={120} className={`${FALT} mt-1.5 h-12 font-normal`} />
      </label>
      <label className="block text-sm font-semibold text-ink-1">
        Mejlet
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={5000}
          rows={7}
          className={`${FALT} mt-1.5 py-3 font-normal leading-[22px]`}
        />
        <span className="mt-1.5 block text-[13px] font-normal text-ink-2">Mejlet börjar med Hej och kundens förnamn.</span>
      </label>
    </DialogRam>
  )
}
