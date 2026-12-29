'use client'

/** En knapp som öppnar en av kundkortets dialoger. */

import { useCallback, useState, type ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import type { Betalning } from '@/lib/admin/kunder/stripe.server'
import {
  AngraDialog,
  AterbetalaDialog,
  AvslutaDialog,
  BetalningslankDialog,
  DagarDialog,
  LosenordDialog,
  RaderaDialog,
  UppgifterDialog,
  type DialogKund,
} from './Dialoger'
import MejlDialog from './MejlDialog'

export type Dialogval =
  | { typ: 'mejl' | 'dagar' | 'losenord' | 'uppgifter' | 'avsluta' | 'betalningslank' }
  | { typ: 'angra'; pris: number | null }
  | { typ: 'aterbetala'; kop: Betalning }
  | { typ: 'radera'; tillbaka: string }

export default function Atgardsknapp({
  kund,
  val,
  className,
  label,
  children,
}: {
  kund: DialogKund
  val: Dialogval
  className: string
  label?: string
  children: ReactNode
}) {
  const [oppen, setOppen] = useState(false)
  const router = useRouter()
  const stang = useCallback(() => {
    setOppen(false)
    // Kortet läses om, så att det visar det som gäller efter åtgärden.
    router.refresh()
  }, [router])

  return (
    <>
      <button type="button" aria-label={label} aria-haspopup="dialog" onClick={() => setOppen(true)} className={className}>
        {children}
      </button>
      {oppen ? <Dialogen kund={kund} val={val} stang={stang} /> : null}
    </>
  )
}

function Dialogen({ kund, val, stang }: { kund: DialogKund; val: Dialogval; stang: () => void }) {
  switch (val.typ) {
    case 'mejl':
      return <MejlDialog till={[kund]} stang={stang} />
    case 'dagar':
      return <DagarDialog kund={kund} stang={stang} />
    case 'losenord':
      return <LosenordDialog kund={kund} stang={stang} />
    case 'uppgifter':
      return <UppgifterDialog kund={kund} stang={stang} />
    case 'avsluta':
      return <AvslutaDialog kund={kund} stang={stang} />
    case 'betalningslank':
      return <BetalningslankDialog kund={kund} stang={stang} />
    case 'angra':
      return <AngraDialog kund={kund} stang={stang} pris={val.pris} />
    case 'aterbetala':
      return <AterbetalaDialog kund={kund} stang={stang} kop={val.kop} />
    case 'radera':
      return <RaderaDialog kund={kund} stang={stang} tillbaka={val.tillbaka} />
  }
}
