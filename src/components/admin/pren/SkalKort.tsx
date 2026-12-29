/** Därför slutar de: antalet per skäl med samma bilder som kunden såg. Server component. */

import {
  IlluCancelAnvanderInte,
  IlluCancelFickJobb,
  IlluCancelForDyrt,
  IlluCancelSaknarFunktion,
} from '@/components/illustrations/CancelIllustrations'
import LyftKort from '@/components/rum/LyftKort'
import { skalMening, type SkalData } from './skal'
import SvarArk from './SvarArk'

const BILD = {
  anvander_inte: IlluCancelAnvanderInte,
  fick_jobb: IlluCancelFickJobb,
  for_dyrt: IlluCancelForDyrt,
  saknar_funktion: IlluCancelSaknarFunktion,
} as const

export function SkalBild({ nyckel, className }: { nyckel: string | null; className?: string }) {
  const B = BILD[nyckel as keyof typeof BILD]
  return B ? <B className={className} /> : null
}

export default function SkalKort({ data }: { data: SkalData }) {
  return (
    <LyftKort label="Därför slutar de" utanOverlapp className="lg:-mt-[30px] lg:p-7">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0">
          <h2 className="font-display text-[22px] font-extrabold leading-[27px] tracking-[-.02em] text-ink-1 lg:text-[28px] lg:leading-[34px]">
            Därför slutar de
          </h2>
          <p className="mt-1 max-w-[62ch] text-[15px] leading-[22px] text-ink-2">{skalMening(data)}</p>
        </div>
        <div className="order-last shrink-0 lg:order-none">
          <SvarArk data={{ svar: data.svar, avbrutna: data.avbrutna, utanSkal: data.utanSkal, utanSkalKonton: data.utanSkalKonton }} />
        </div>
      </div>
      <ul className="mt-5 grid grid-cols-2 gap-2.5 xl:grid-cols-4 lg:gap-3.5">
        {data.perSkal.map((s, i) => (
          <li key={s.nyckel} className={`flex items-center gap-3 rounded-2xl p-3 lg:gap-[18px] lg:p-5 ${i === 0 && s.antal ? 'bg-ton text-ton-ink' : 'bg-papper-2 text-ink-1'}`}>
            <SkalBild nyckel={s.nyckel} className="h-9 w-9 shrink-0 lg:h-14 lg:w-14" />
            <div className="min-w-0">
              <p className="font-display text-[28px] font-extrabold leading-8 text-ink-1 lg:text-[40px] lg:leading-[44px]">{s.antal}</p>
              <p className="text-[13px] leading-[18px] text-ink-2 lg:text-[15px]">{s.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </LyftKort>
  )
}
