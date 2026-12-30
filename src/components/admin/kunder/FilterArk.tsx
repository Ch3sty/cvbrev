'use client'

/** Filtret i ett ark. Knappen säger hur många kunder valet ger. */

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Sheet from '@/components/shell/Sheet'
import { KNAPP_PRIMAR_SMAL } from '@/components/shell/knappar'
import { FRAN, INNE, PAKET, PROV_DAGAR, STANDARDFILTER, kallaText, sokFranFilter, type KundFilter } from '@/lib/admin/kunder/urval'
import { FALT, KNAPP } from './delar'

function Chipval({ vald, valj, children }: { vald: boolean; valj: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={vald}
      onClick={valj}
      className={`inline-flex h-11 items-center rounded-full border px-4 text-sm font-semibold ${
        vald ? 'border-rum bg-rum text-white' : 'border-kant-stark bg-papper text-ink-1 hover:bg-papper-2'
      }`}
    >
      {children}
    </button>
  )
}

function Grupp({ rubrik, children }: { rubrik: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="text-sm font-semibold text-ink-1">{rubrik}</legend>
      <div className="mt-2 flex flex-wrap gap-2">{children}</div>
    </fieldset>
  )
}

export default function FilterArk({ filter, kallor, stang }: { filter: KundFilter; kallor: { kalla: string; antal: number }[]; stang: () => void }) {
  const router = useRouter()
  const [f, setF] = useState<KundFilter>({ ...filter, sida: 1 })
  const [antal, setAntal] = useState<number | null>(null)
  const sok = sokFranFilter(f)

  useEffect(() => {
    const avbryt = new AbortController()
    setAntal(null)
    const t = setTimeout(() => {
      fetch(`/api/admin/kunder/antal${sok}`, { signal: avbryt.signal })
        .then((r) => (r.ok ? r.json() : null))
        .then((d: { antal?: number } | null) => setAntal(typeof d?.antal === 'number' ? d.antal : null))
        .catch(() => {})
    }, 250)
    return () => {
      clearTimeout(t)
      avbryt.abort()
    }
  }, [sok])

  const visa = (nytt: KundFilter) => {
    router.push(`/admin/anvandare${sokFranFilter(nytt)}`, { scroll: false })
    stang()
  }

  return (
    <Sheet
      open
      onClose={stang}
      title="Filtrera"
      size="lg"
      footer={
        <div className="flex flex-wrap gap-2.5">
          <button type="button" onClick={() => visa(f)} className={KNAPP_PRIMAR_SMAL}>
            {antal === null ? 'Visa användare' : `Visa ${antal.toLocaleString('sv-SE')} användare`}
          </button>
          <button
            type="button"
            onClick={() => visa({ ...STANDARDFILTER, grupp: filter.grupp, sok: filter.sok, sortering: filter.sortering })}
            className={KNAPP.replace('h-11', 'h-12')}
          >
            Rensa
          </button>
        </div>
      }
    >
      <div className="flex flex-col gap-5">
        <Grupp rubrik="Paket">
          {PAKET.map((p) => (
            <Chipval key={p.nyckel} vald={f.paket === p.nyckel} valj={() => setF({ ...f, paket: f.paket === p.nyckel ? '' : p.nyckel })}>
              {p.etikett}
            </Chipval>
          ))}
        </Grupp>
        <fieldset>
          <legend className="text-sm font-semibold text-ink-1">Konto skapat</legend>
          <div className="mt-2 grid grid-cols-2 gap-3">
            <label className="block text-[13px] text-ink-2">
              Från
              <input type="date" value={f.skapatFran} max={f.skapatTill || undefined} onChange={(e) => setF({ ...f, skapatFran: e.target.value })} className={`${FALT} mt-1 h-12`} />
            </label>
            <label className="block text-[13px] text-ink-2">
              Till
              <input type="date" value={f.skapatTill} min={f.skapatFran || undefined} onChange={(e) => setF({ ...f, skapatTill: e.target.value })} className={`${FALT} mt-1 h-12`} />
            </label>
          </div>
        </fieldset>
        <Grupp rubrik="Senast inne">
          {INNE.map((p) => (
            <Chipval key={p.nyckel} vald={f.inne === p.nyckel} valj={() => setF({ ...f, inne: f.inne === p.nyckel ? '' : p.nyckel })}>
              {p.etikett}
            </Chipval>
          ))}
        </Grupp>
        <Grupp rubrik="Kom från">
          {FRAN.map((p) => (
            <Chipval key={p.nyckel} vald={f.fran === p.nyckel} valj={() => setF({ ...f, fran: f.fran === p.nyckel ? '' : p.nyckel })}>
              {p.etikett}
            </Chipval>
          ))}
        </Grupp>
        {kallor.length ? (
          <label className="block text-sm font-semibold text-ink-1">
            Ledde till kontot
            <select value={f.kalla} onChange={(e) => setF({ ...f, kalla: e.target.value })} className={`${FALT} mt-2 h-12 font-normal`}>
              <option value="">Alla sidor</option>
              {kallor.map((k) => (
                <option key={k.kalla} value={k.kalla}>
                  {`${kallaText(k.kalla)} (${k.antal})`}
                </option>
              ))}
            </select>
          </label>
        ) : null}
        <Grupp rubrik="Prov">
          <Chipval vald={f.prov} valj={() => setF({ ...f, prov: !f.prov })}>
            Inom {PROV_DAGAR} dagar
          </Chipval>
        </Grupp>
      </div>
    </Sheet>
  )
}
