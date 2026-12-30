'use client'

/**
 * Dialogerna på kundkortet och i listan. Varje dialog monteras när den
 * öppnas, så att valen och nyckeln alltid är nya.
 */

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { datumKort, kronor } from '@/lib/admin/tomt'
import { datumLangt } from '@/lib/admin/kunder/lage'
import type { Lage } from '@/lib/admin/kunder/lage'
import type { Betalning } from '@/lib/admin/kunder/stripe.server'
import DialogRam, { Val } from './DialogRam'
import { FALT, Notis } from './delar'
import { useAtgard } from './useAtgard'

export interface DialogKund {
  id: string
  namn: string
  epost: string | null
  avbojt: boolean
  lage: Lage
  /** Nästa dragning eller sista dagen. */
  slut: string | null
}

interface Props {
  kund: DialogKund
  stang: () => void
}

const bas = (id: string) => `/api/admin/users/${id}`

/** "49,50" eller "49.5" till öre. Null när det inte är ett belopp. */
export function oreAv(text: string): number | null {
  const t = text.replace(/\s|kr/gi, '').replace(',', '.')
  if (!/^\d{1,6}(\.\d{1,2})?$/.test(t)) return null
  return Math.round(Number(t) * 100)
}
const iKronor = (ore: number) => (ore % 100 === 0 ? kronor(ore) : `${(ore / 100).toLocaleString('sv-SE', { minimumFractionDigits: 2 })} kr`)

export function AterbetalaDialog({ kund, stang, kop }: Props & { kop: Betalning }) {
  const kvar = kop.belopp - kop.aterbetalt
  const harPremium = kund.lage !== 'gratis' && kund.lage !== 'tidigare'
  const [hela, setHela] = useState(true)
  const [text, setText] = useState('')
  const [avsluta, setAvsluta] = useState(harPremium)
  const [klart, setKlart] = useState<{ belopp: number; vantar: boolean; avslutat: boolean | null; detalj?: string } | null>(null)
  const { kor, vantar, fel } = useAtgard()

  const belopp = hela ? kvar : oreAv(text)
  const giltigt = belopp !== null && belopp > 0 && belopp <= kvar

  if (klart) {
    return klart.avslutat === false ? (
      <FortsattAvsluta kund={kund} stang={stang} belopp={klart.belopp} detalj={klart.detalj} />
    ) : (
      <DialogRam titel="Pengarna är på väg" stang={stang}>
        <p className="text-sm leading-[21px] text-ink-2">
          {iKronor(klart.belopp)} betalas tillbaka till samma kort eller konto som användaren betalade med. Det tar oftast fem till tio dagar.
          {klart.avslutat ? ' Premium är avslutat.' : ''}
        </p>
      </DialogRam>
    )
  }

  return (
    <DialogRam
      titel="Betala tillbaka"
      text={`${kund.namn} betalade ${iKronor(kop.belopp)} den ${datumLangt(kop.tid)}.`}
      stang={stang}
      vantar={vantar}
      fel={fel}
      gor={{
        text: giltigt ? `Betala tillbaka ${iKronor(belopp)}` : 'Betala tillbaka',
        av: !giltigt,
        kor: async () => {
          const r = await kor(`${bas(kund.id)}/aterbetala`, {
            kop: kop.id,
            belopp,
            redanAterbetalt: kop.aterbetalt,
            avsluta: harPremium && avsluta,
          })
          if (r.ok) {
            setKlart({
              belopp: Number(r.data.aterbetalt ?? belopp),
              vantar: r.data.vantar === true,
              avslutat: typeof r.data.avslutat === 'boolean' ? r.data.avslutat : null,
              detalj: typeof r.data.detalj === 'string' ? r.data.detalj : undefined,
            })
          }
        },
      }}
    >
      {kop.aterbetalt > 0 ? <Notis>{iKronor(kop.aterbetalt)} är redan återbetalt av köpet.</Notis> : null}
      <fieldset className="grid grid-cols-2 gap-2.5">
        <legend className="sr-only">Belopp</legend>
        <Val
          namn="belopp"
          vald={hela}
          valj={() => {
            setHela(true)
            setAvsluta(harPremium)
          }}
          titel={kop.aterbetalt > 0 ? 'Resten' : 'Hela beloppet'}
          text={iKronor(kvar)}
        />
        <Val
          namn="belopp"
          vald={!hela}
          valj={() => {
            setHela(false)
            setAvsluta(false)
          }}
          titel="En del"
          text="Skriv belopp"
        />
      </fieldset>
      {!hela ? (
        <label className="block text-sm font-semibold text-ink-1">
          Belopp i kronor
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            inputMode="decimal"
            autoFocus
            className={`${FALT} mt-1.5 h-12 font-normal`}
          />
          {text && !giltigt ? <span className="mt-1.5 block text-[13px] font-normal text-fel">Högst {iKronor(kvar)}.</span> : null}
        </label>
      ) : null}
      {harPremium ? (
        <Val
          typ="checkbox"
          namn="avsluta"
          vald={avsluta}
          valj={() => setAvsluta(!avsluta)}
          titel="Avsluta Premium samtidigt"
          text="Användaren förlorar tillgången direkt"
        />
      ) : null}
    </DialogRam>
  )
}

/** Pengarna är återbetalda men Premium lever. Fortsättningen rör aldrig pengarna. */
function FortsattAvsluta({ kund, stang, belopp, detalj }: Props & { belopp: number; detalj?: string }) {
  const { kor, vantar, fel } = useAtgard()
  const [klart, setKlart] = useState(false)
  return (
    <DialogRam
      titel={klart ? 'Premium är avslutat' : 'Premium är inte avslutat'}
      stang={stang}
      vantar={vantar}
      fel={fel}
      gor={
        klart
          ? undefined
          : {
              text: 'Avsluta Premium',
              kor: async () => {
                if ((await kor(`${bas(kund.id)}/avsluta`, { direkt: true })).ok) setKlart(true)
              },
            }
      }
    >
      {klart ? (
        <p className="text-sm leading-[21px] text-ink-2">Användaren dras inte igen.</p>
      ) : (
        <Notis>
          {iKronor(belopp)} är återbetalt, men prenumerationen lever fortfarande och användaren kan dras igen. Avsluta den nu. Pengarna betalas inte tillbaka en gång till.
          {detalj ? <span className="mt-1.5 block text-[13px] text-ink-2">{detalj}</span> : null}
        </Notis>
      )}
    </DialogRam>
  )
}

export function AvslutaDialog({ kund, stang }: Props) {
  // Den som redan slutar, har ett dagspass eller inte har betalat kan bara avslutas nu.
  const baraNu = kund.lage !== 'betalar'
  const [direkt, setDirekt] = useState(baraNu)
  const { kor, vantar, fel } = useAtgard()
  return (
    <DialogRam
      titel="Avsluta åt användaren"
      text="Inga pengar betalas tillbaka. Det gör du under Köp och kvitton."
      stang={stang}
      vantar={vantar}
      fel={fel}
      gor={{
        text: direkt ? 'Avsluta nu' : 'Säg upp',
        kor: async () => {
          if ((await kor(`${bas(kund.id)}/avsluta`, { direkt })).ok) stang()
        },
      }}
    >
      <fieldset className="flex flex-col gap-2.5">
        <legend className="sr-only">När</legend>
        {!baraNu ? (
          <Val
            namn="nar"
            vald={!direkt}
            valj={() => setDirekt(false)}
            titel={kund.slut ? `Den ${datumLangt(kund.slut)}` : 'När perioden tar slut'}
            text="Användaren har kvar Premium till dess och dras inte igen"
          />
        ) : null}
        <Val namn="nar" vald={direkt} valj={() => setDirekt(true)} titel="Nu" text="Användaren förlorar tillgången direkt" />
      </fieldset>
    </DialogRam>
  )
}

export function AngraDialog({ kund, stang, pris }: Props & { pris: number | null }) {
  const [hur, setHur] = useState('')
  const [varning, setVarning] = useState<string | null>(null)
  const { kor, vantar, fel } = useAtgard()
  if (varning) {
    return (
      <DialogRam titel="Prenumerationen fortsätter" stang={stang}>
        <Notis>{varning}</Notis>
      </DialogRam>
    )
  }
  return (
    <DialogRam
      titel="Användaren ångrar sig"
      text={`Prenumerationen fortsätter${pris ? `, och ${pris} kr dras` : ' och förnyas'}${kund.slut ? ` den ${datumLangt(kund.slut)}` : ''}. Gör det bara när användaren själv har bett om det.`}
      stang={stang}
      vantar={vantar}
      fel={fel}
      gor={{
        text: 'Fortsätt prenumerationen',
        av: hur.trim().length < 5,
        kor: async () => {
          const r = await kor(`${bas(kund.id)}/angra`, { hur })
          if (!r.ok) return
          if (typeof r.data.varning === 'string') setVarning(r.data.varning)
          else stang()
        },
      }}
    >
      <label className="block text-sm font-semibold text-ink-1">
        Hur bad användaren om det?
        <input
          value={hur}
          onChange={(e) => setHur(e.target.value)}
          maxLength={500}
          placeholder="Mejl den 29 december"
          className={`${FALT} mt-1.5 h-12 font-normal`}
        />
        <span className="mt-1.5 block text-[13px] font-normal text-ink-2">Sparas som en anteckning på kontot.</span>
      </label>
    </DialogRam>
  )
}

const plusDagar = (iso: string | null, n: number) => {
  const fran = Math.max(iso ? Date.parse(iso) : 0, Date.now())
  return new Date(fran + n * 86_400_000).toISOString()
}

export function DagarDialog({ kund, stang }: Props) {
  const [dagar, setDagar] = useState(14)
  const { kor, vantar, fel } = useAtgard({ nyttForsok: false })
  const bas0 = kund.lage === 'misslyckad' || kund.lage === 'tidigare' || kund.lage === 'gratis' ? null : kund.slut
  const nu: Record<Lage, string> = {
    betalar: kund.slut ? `Nästa betalning är den ${datumLangt(kund.slut)} och flyttas fram.` : 'Nästa betalning flyttas fram.',
    uppsagd: kund.slut ? `Sista dagen är nu den ${datumLangt(kund.slut)}.` : 'Sista dagen flyttas fram.',
    misslyckad: 'Användaren får Premium under dagarna. Den obetalda fakturan finns kvar.',
    dagspass: 'Dagarna läggs efter dagspasset.',
    bonus: kund.slut ? `Har Premium till den ${datumLangt(kund.slut)}.` : 'Kontot har Premium utan slutdatum.',
    tidigare: 'Användaren får Premium igen från i dag.',
    gratis: 'Användaren får Premium från i dag.',
  }
  return (
    <DialogRam
      titel="Ge fler dagar"
      text={nu[kund.lage]}
      stang={stang}
      vantar={vantar}
      fel={fel}
      gor={{
        text: `Ge ${dagar} dagar`,
        av: kund.lage === 'bonus' && !kund.slut,
        kor: async () => {
          if ((await kor(`${bas(kund.id)}/dagar`, { dagar })).ok) stang()
        },
      }}
    >
      <DagarVal dagar={dagar} setDagar={setDagar} fran={bas0} />
      <p className="text-[13px] leading-[18px] text-ink-2">
        {kund.lage === 'betalar' ? 'Användaren betalar inget för de extra dagarna. Därefter dras priset som vanligt.' : 'Användaren betalar inget för de extra dagarna.'}
      </p>
    </DialogRam>
  )
}

export function DagarVal({ dagar, setDagar, fran }: { dagar: number; setDagar: (n: number) => void; fran?: string | null }) {
  return (
    <fieldset className="grid grid-cols-1 gap-2.5 min-[400px]:grid-cols-3">
      <legend className="sr-only">Antal dagar</legend>
      {[7, 14, 30].map((n) => (
        <Val
          key={n}
          namn="dagar"
          vald={dagar === n}
          valj={() => setDagar(n)}
          titel={`${n} dagar`}
          text={fran === undefined ? undefined : `Till ${datumKort(plusDagar(fran, n))}`}
          className="!px-3"
        />
      ))}
    </fieldset>
  )
}

export function LosenordDialog({ kund, stang }: Props) {
  const [klart, setKlart] = useState(false)
  const { kor, vantar, fel } = useAtgard()
  return (
    <DialogRam
      titel={klart ? 'Länken är skickad' : 'Skicka ny lösenordslänk'}
      text={
        klart
          ? 'Användaren väljer ett nytt lösenord via länken i mejlet.'
          : `Ett mejl med en länk går till ${kund.epost ?? 'kontots adress'}. Det gamla lösenordet gäller tills användaren har valt ett nytt.`
      }
      stang={stang}
      vantar={vantar}
      fel={fel}
      gor={
        klart
          ? undefined
          : {
              text: 'Skicka länken',
              kor: async () => {
                if ((await kor(`${bas(kund.id)}/losenord`, {})).ok) setKlart(true)
              },
            }
      }
    />
  )
}

export function BetalningslankDialog({ kund, stang }: Props) {
  const [klart, setKlart] = useState(false)
  const { kor, vantar, fel } = useAtgard()
  return (
    <DialogRam
      titel={klart ? 'Mejlet är skickat' : 'Mejla betalningslänk'}
      text={
        klart
          ? 'Användaren kan betala fakturan och byta kort via länken.'
          : `${kund.namn} får ett mejl med en länk till den obetalda fakturan, där det också går att byta kort.`
      }
      stang={stang}
      vantar={vantar}
      fel={fel}
      gor={
        klart
          ? undefined
          : {
              text: 'Skicka mejlet',
              kor: async () => {
                if ((await kor(`${bas(kund.id)}/betalningslank`, {})).ok) setKlart(true)
              },
            }
      }
    />
  )
}

/** Hämtar filen genom en POST, så att hämtningen kan loggas med sin nyckel. */
export function UppgifterDialog({ kund, stang }: Props) {
  const [vantar, setVantar] = useState(false)
  const [fel, setFel] = useState<string | null>(null)
  const [saknas, setSaknas] = useState<number | null>(null)
  const hamta = async () => {
    setVantar(true)
    setFel(null)
    try {
      const svar = await fetch(`${bas(kund.id)}/uppgifter`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nyckel: crypto.randomUUID() }),
      })
      if (!svar.ok) {
        const d = (await svar.json().catch(() => ({}))) as { error?: string }
        setFel(d.error ?? 'Uppgifterna kunde inte hämtas.')
        return
      }
      const url = URL.createObjectURL(await svar.blob())
      const a = document.createElement('a')
      a.href = url
      a.download = `uppgifter-${kund.id.slice(0, 8)}.json`
      a.click()
      setTimeout(() => URL.revokeObjectURL(url), 10_000)
      setSaknas(Number(svar.headers.get('X-Saknas') ?? 0))
    } catch {
      setFel('Hämtningen avbröts. Försök igen.')
    } finally {
      setVantar(false)
    }
  }
  return (
    <DialogRam
      titel={saknas === null ? 'Hämta uppgifter' : 'Filen är hämtad'}
      text={
        saknas === null
          ? 'Du får en fil med det som är sparat om kontot: profil, CV, brev, tester, mejl och betalningar. Skicka den bara till användaren själv.'
          : undefined
      }
      stang={stang}
      vantar={vantar}
      fel={fel}
      gor={saknas === null ? { text: 'Hämta filen', kor: hamta } : undefined}
    >
      {saknas ? (
        <Notis>Filen är inte komplett. {saknas === 1 ? 'En del' : `${saknas} delar`} gick inte att läsa och står längst ner i filen. Hämta den igen innan du skickar den.</Notis>
      ) : saknas === 0 ? (
        <p className="text-sm leading-[21px] text-ink-2">Uppladdade filer och besöksstatistik ingår inte. Det står också i filen.</p>
      ) : null}
    </DialogRam>
  )
}

export function RaderaDialog({ kund, stang, tillbaka }: Props & { tillbaka: string }) {
  const router = useRouter()
  const [skrivet, setSkrivet] = useState('')
  const { kor, vantar, fel } = useAtgard()
  const facit = kund.epost?.trim() || kund.id.slice(0, 8)
  const stammer = skrivet.trim().toLowerCase() === facit.toLowerCase()
  return (
    <DialogRam
      titel="Radera konto"
      text="CV, brev, tester och anteckningar försvinner för gott. Prenumerationen avslutas i Stripe först, och användaren förlorar resten av tiden."
      stang={stang}
      vantar={vantar}
      fel={fel}
      gor={{
        text: 'Radera för gott',
        rod: true,
        av: !stammer,
        kor: async () => {
          const r = await kor(bas(kund.id), { epost: skrivet }, 'DELETE')
          if (r.ok) router.push(tillbaka)
        },
      }}
    >
      <label className="block text-sm font-semibold text-ink-1">
        {kund.epost ? 'Skriv användarens e-post för att bekräfta' : `Kontot saknar e-post. Skriv ${facit} för att bekräfta`}
        <input
          value={skrivet}
          onChange={(e) => setSkrivet(e.target.value)}
          autoComplete="off"
          autoCapitalize="none"
          spellCheck={false}
          placeholder={facit}
          className={`${FALT} mt-1.5 h-12 font-normal`}
        />
      </label>
    </DialogRam>
  )
}

