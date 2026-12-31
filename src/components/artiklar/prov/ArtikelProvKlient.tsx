'use client'

/**
 * Provet i artikeln, på klienten: samma kort som övningsrutan (.yt i
 * ovningar/ovningar.css, plan-ovningar-i-artiklarna-bygge-2026-12-31), utan
 * tips och lösning. Uppgifterna ritas av typens komponent ur sessionsramen,
 * med p i stället för rubriker.
 *
 *   uppgift   "Prova själv", "Uppgift 1 av 5" och bitarna, uppgiften, Svara
 *             och "Inget konto behövs.". Uppgift 1 kommer från servern i
 *             artikelns HTML (artikelns frö). Ett svar startar provet och
 *             resten följer i samma ruta.
 *   resultat  "3 av 5 rätt" och brickorna, sedan hela lösningen till en
 *             uppgift och sist kontorutan (data-cta="artikel-prov-gate").
 *
 * Inga h1 till h6 någonstans i rutan: artikelns rubrikträd ändras inte.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { facitVisat, sparrKontext } from '@/lib/analytics/sparren'
import { PROVA, brickorText } from '@/components/registrering/registrering-copy'
import Marke from '@/components/session/Marke'
import OppetFacitKort from '@/components/publikt/prov/OppetFacitKort'
import { Loften, SkapaKontoLank, SparrGoogle, Villkorsrad, type SparrData } from '@/components/publikt/prov/ProvSparr'
import { sparrLage } from '@/components/publikt/prov/ProvResultatSida'
import { provAntal, type NyProvTyp, type ProvTyp, type PublikUppgift } from '@/lib/tests/prov-typer'
import type { VnUnderlag } from '@/lib/tester/pass-typer'
import type { ProvaResultat } from '@/lib/tests/prova-lokalt'
import { LANK } from '@/components/shell/knappar'
import ProvUppgiftVy from '@/components/publikt/prov/ProvUppgiftVy'
import { franMatris, franPublika, oppenPost, varmProvet, type MatrisFraga, type ProvPost } from '@/components/publikt/prov/provPost'
import { PROV3, PROV_RAM } from '@/components/publikt/prov/prov-copy'
import { useArtikelProv, type ArtikelProvLage } from './useArtikelProv'
import { PROV_NIVAER, provAndel, provNiva, rattForHog } from './provNiva'

/** Hubbens tillval (väg a): andel rätt och nivå i resultatet, och sidan resultatet hör till. */
interface HubbVal {
  visaNiva?: boolean
  sourcePage?: string
  /**
   * Omtagets uppmaning 1 på leverantörssidorna (plan v3, 3.2): spärrens
   * rubrik blir "Spara resultatet och lägg in ditt provdatum". Utan värde som förut.
   */
  uppmaning?: 'provdatum'
}

export type { MatrisFraga }

const A = PROV_RAM.artikel
const P3 = PROV3
const TOMT: Record<string, VnUnderlag> = {}

export function MatrisProv({ slug, forsta, visaNiva, sourcePage, uppmaning }: { slug: string; forsta: MatrisFraga } & HubbVal) {
  const las = useCallback((d: Record<string, unknown>) => (Array.isArray(d.questions) ? (d.questions as MatrisFraga[]) : []), [])
  const rutnat = useCallback((q: MatrisFraga) => q.grid, [])
  const { lage, svara, omstart } = useArtikelProv<MatrisFraga>({ typ: 'matris', slug, total: 5, lasUppgifter: las, rutnatFor: rutnat })
  const forstaPost = useMemo(() => franMatris(forsta), [forsta])
  const poster = useMemo(() => lage.uppgifter.map(franMatris), [lage.uppgifter])
  return <ProvRuta typ="matris" slug={slug} lage={lage} svara={svara} omstart={omstart} forsta={forstaPost} poster={poster} deltest={[]} underlag={TOMT} visaNiva={visaNiva} sourcePage={sourcePage} uppmaning={uppmaning} />
}

export function TypProv({
  typ,
  slug,
  forsta,
  underlag: forstaUnderlag,
  visaNiva,
  sourcePage,
  uppmaning,
}: {
  typ: NyProvTyp
  slug: string
  forsta: PublikUppgift
  underlag: Record<string, VnUnderlag>
} & HubbVal) {
  const las = useCallback((d: Record<string, unknown>) => (Array.isArray(d.uppgifter) ? (d.uppgifter as PublikUppgift[]) : []), [])
  const { lage, svara, omstart, extra } = useArtikelProv<PublikUppgift>({ typ, slug, total: provAntal(typ), lasUppgifter: las })
  const extraUnderlag = extra.underlag as Record<string, VnUnderlag> | undefined
  const forstaPost = useMemo(() => franPublika([forsta], forstaUnderlag)[0], [forsta, forstaUnderlag])
  const poster = useMemo(
    () => (lage.uppgifter.length ? franPublika(lage.uppgifter, { ...forstaUnderlag, ...(extraUnderlag ?? {}) }) : []),
    [lage.uppgifter, forstaUnderlag, extraUnderlag]
  )
  const allaUnderlag = useMemo(() => ({ ...forstaUnderlag, ...(extraUnderlag ?? {}) }), [forstaUnderlag, extraUnderlag])
  const deltest = useMemo(() => (lage.uppgifter.length ? lage.uppgifter : [forsta]).map((u) => u.deltest ?? null), [lage.uppgifter, forsta])
  if (!forstaPost) return null
  return <ProvRuta typ={typ} slug={slug} lage={lage} svara={svara} omstart={omstart} forsta={forstaPost} poster={poster} deltest={deltest} underlag={allaUnderlag} visaNiva={visaNiva} sourcePage={sourcePage} uppmaning={uppmaning} />
}

/* ------------------------------------------------------------ rutan */

/** Rutans huvud: vad det är, var du är och bitarna. */
function Huvud({ titel, under, bitar, nu }: { titel: string; under: string; bitar: (string | undefined)[]; nu?: number }) {
  return (
    <div className="yt-huv" data-prov="">
      <p>
        <b>{titel}</b>
        <small aria-live="polite">{under}</small>
      </p>
      <span className="yt-bitar" aria-hidden="true">
        {bitar.map((t, k) => (
          <i key={k} data-t={t} data-nu={k === nu ? '' : undefined} />
        ))}
      </span>
    </div>
  )
}

/** När nästa uppgift eller resultatet kommer ska rutans början synas. */
function useRutanIBild(steg: string) {
  const ref = useRef<HTMLDivElement>(null)
  const forra = useRef(steg)
  useEffect(() => {
    if (forra.current === steg) return
    forra.current = steg
    const el = ref.current
    if (!el) return
    const t = el.getBoundingClientRect().top
    if (t < 76 || t > 260) window.scrollTo({ top: t + window.scrollY - 92, behavior: window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
  }, [steg])
  return ref
}

function ProvRuta<U>({
  typ,
  slug,
  lage,
  svara,
  omstart,
  forsta,
  poster,
  deltest,
  underlag,
  visaNiva,
  sourcePage,
  uppmaning,
}: {
  typ: ProvTyp
  slug: string
  underlag: Record<string, VnUnderlag>
  lage: ArtikelProvLage<U>
  svara: (s: string | number) => Promise<void>
  omstart: () => void
  forsta: ProvPost
  poster: ProvPost[]
  deltest: (string | null)[]
} & HubbVal) {
  const [vald, setVald] = useState<number | null>(null)

  const vantar = lage.fas === 'pagar' && lage.laddar && lage.index + 1 >= lage.total
  const ref = useRutanIBild(lage.fas === 'resultat' || vantar ? 'resultat' : String(lage.index))
  const delat = { typ, slug, poster, underlag, visaNiva, sourcePage, uppmaning }

  if (lage.fas === 'resultat' && lage.resultat && lage.token) {
    return (
      <div ref={ref}>
        <ProvResultatRuta {...delat} resultat={lage.resultat} token={lage.token} onOm={omstart} />
      </div>
    )
  }
  // Sista svaret är skickat och rättningen pågår: resultatets ruta står
  // direkt i sin slutliga storlek, utan tal och märken, så att artikeln
  // under rutan inte flyttar när svaret kommer (CLS 0).
  if (vantar && lage.token) {
    return (
      <div ref={ref}>
        <ProvResultatRuta {...delat} resultat={null} token={lage.token} total={lage.total} />
      </div>
    )
  }

  const post = lage.fas === 'forsta' ? forsta : (poster[lage.index] ?? forsta)
  const nr = lage.fas === 'forsta' ? 1 : lage.index + 1
  const sista = lage.fas === 'pagar' && lage.index + 1 >= lage.total
  const bekrafta = () => {
    if (vald === null || lage.laddar) return
    const v = post.varde(vald)
    setVald(null)
    void svara(v)
  }

  return (
    <div ref={ref}>
      <div className="yt" aria-busy={lage.laddar} data-prov-ruta>
        <Huvud titel={A.eyebrow} under={A.raknare(nr, lage.total)} bitar={Array.from({ length: lage.total }, (_, k) => (k < nr - 1 ? 'sedd' : undefined))} nu={nr - 1} />
        <div key={post.u.nyckel}>
          <ProvUppgiftVy
            post={post}
            nr={nr}
            antal={lage.total}
            vald={vald}
            onValj={(i) => {
              if (lage.fas === 'forsta') varmProvet()
              setVald(i)
            }}
            last={lage.laddar}
            rubrik="p"
            deltest={deltest[nr - 1]}
          />
        </div>
        {lage.fel ? (
          <p role="alert" className="yt-provfel">
            {lage.fel}
            {lage.registerHref ? (
              <>
                {' '}
                <Link href={lage.registerHref} className={LANK}>
                  {PROVA.intro.skapaKonto}
                </Link>
              </>
            ) : null}
          </p>
        ) : null}
        <div className="yt-fot">
          <button type="button" onClick={bekrafta} disabled={vald === null || lage.laddar} aria-busy={lage.laddar || undefined} className="yt-pri" data-artikel-prov-svara>
            {sista ? A.visaResultatet : A.svara}
          </button>
          <p className="yt-not" aria-live="polite">
            {lage.laddar ? (nr <= 1 ? A.startar : A.rattar) : A.fot}
          </p>
        </div>
      </div>
    </div>
  )
}

/**
 * Resultatet i artikelns provruta: talet och brickorna, hela lösningen till en
 * uppgift, och sist kontorutan med löftena, Google och villkorsraden. Inga h1
 * till h6. Medan rättningen pågår står rutan i en rimlig höjd utan tal och
 * märken.
 */
export function ProvResultatRuta({
  typ,
  slug,
  resultat,
  token,
  poster,
  underlag,
  total: totalIn,
  visaNiva = false,
  sourcePage,
  uppmaning,
  onOm,
}: {
  typ: ProvTyp
  slug: string
  visaNiva?: boolean
  sourcePage?: string
  uppmaning?: 'provdatum'
  /** Null medan rättningen pågår. */
  resultat: ProvaResultat | null
  token: string
  poster: ProvPost[]
  underlag: Record<string, VnUnderlag>
  total?: number
  /** "Gör om provet". */
  onOm?: () => void
}) {
  const total = resultat?.total ?? totalIn ?? 0
  const ktx = useMemo(() => sparrKontext({ test_kind: typ, plats: 'artikel', slug }, resultat ?? { fel: [] }), [typ, slug, resultat])
  const oppen = useMemo(() => (resultat ? oppenPost(resultat.oppet_facit, underlag) : null), [resultat, underlag])

  if (!resultat) {
    return (
      <div className="yt" data-prov-vantar="" aria-busy="true">
        <Huvud titel={P3.artikel.eyebrow(typ)} under={A.rattar} bitar={Array.from({ length: total }, () => 'sedd')} />
        <div className="invisible" aria-hidden="true">
          <p className="yt-tal">{A.huvudtal(0, total)}</p>
          {visaNiva ? <ProvNivaRad ratt={0} antal={total} /> : null}
          <p className="yt-varfor">{P3.artikel.mening('flera', [0, 1])}</p>
        </div>
        {/* Samma brickor som resultatet, med märket och ordet osynliga: ingen höjdändring (CLS 0). */}
        <ol className="yt-brickor" aria-hidden="true">
          {Array.from({ length: total }, (_, i) => (
            <li key={i} className="opacity-40">
              <b>{i + 1}</b>
              <span className="invisible">
                <Marke typ="ratt" storlek={30} fylld />
              </span>
              <span className="invisible">{P3.ratt}</span>
            </li>
          ))}
        </ol>
        {/* Minst en skärmhöjd: artikeln under rutan står utanför bild när resultatet växer fram. */}
        <div className="yt-vantar" aria-hidden="true" />
      </div>
    )
  }

  const { variant, antalFel, oppenIndex, lasta, felSet } = sparrLage(resultat)
  const d: SparrData = { typ, variant, antalFel, antal: total, ratt: resultat.score, lasta, token, ktx, sourcePage: sourcePage ?? `/artiklar/${slug}`, cta: 'artikel-prov-gate' }
  const S = P3.sparr
  return (
    <div className="yt" data-prov-resultat="" data-variant={variant}>
      <Huvud titel={P3.artikel.eyebrow(typ)} under={A.klart} bitar={Array.from({ length: total }, (_, i) => (felSet.has(i) ? 'fel' : 'ratt'))} />
      <p className="yt-tal">{A.huvudtal(resultat.score, total)}</p>
      {visaNiva ? <ProvNivaRad ratt={resultat.score} antal={total} /> : null}
      <p className="yt-varfor">{P3.artikel.mening(variant, resultat.fel)}</p>
      <ol className="yt-brickor" role="img" aria-label={brickorText(resultat.fel, total)}>
        {Array.from({ length: total }, (_, i) => {
          const ratt = !felSet.has(i)
          return (
            <li key={i} data-utfall={ratt ? 'ratt' : 'fel'} data-lista-rad={ratt ? 'ratt' : 'fel'}>
              <b>{i + 1}</b>
              <Marke typ={ratt ? 'ratt' : 'fel'} storlek={30} fylld />
              <span>{ratt ? P3.ratt : P3.fel}</span>
            </li>
          )
        })}
      </ol>

      {oppen ? (
        <div className="yt-oppen">
          <p className="yt-oppenrub">{P3.artikel.losRubrik(oppenIndex + 1)}</p>
          {variant === 'flera' ? <p className="yt-oppenliten">{P3.artikel.oppenRubrik(variant, oppenIndex + 1)}</p> : null}
          <OppetFacitKort post={oppen} nr={oppenIndex + 1} antal={total} titel={P3.artikel.oppenRubrik(variant, oppenIndex + 1)} piller={P3.artikel.oppenPiller} onSynlig={() => facitVisat(ktx, resultat.oppet_facit, token)} />
        </div>
      ) : null}

      <section aria-label={S.eyebrow} className="yt-konto" data-prova-sparr>
        <p className="yt-kontorub">{uppmaning === 'provdatum' ? S.provdatumRubrik : S.rubrik(typ, variant, antalFel, total)}</p>
        <p className="yt-kontounder">{S.under(typ, variant, lasta, total)}</p>
        <Loften typ={typ} variant={variant} ratt={resultat.score} antal={total} lasta={lasta} />
        <div className="yt-fot">
          <SkapaKontoLank d={d} position="kort" cta="artikel-prov-gate" className="yt-pri">
            {S.knapp}
          </SkapaKontoLank>
          <SparrGoogle token={token} ktx={ktx} className="prov3-google-ljus" />
        </div>
        <p className="yt-liten">{S.liten}</p>
        <Villkorsrad className="yt-liten" />
      </section>
      {onOm ? (
        <button type="button" className="yt-lank mt-4" onClick={onOm} data-artikel-prov-om>
          {A.om}
        </button>
      ) : null}
    </div>
  )
}

/* ------------------------------------------------------------ hubbens nivårad */

/**
 * Andel rätt och nivå efter provet på hubben (väg a). Nivån visas som en
 * trestegsskala med det egna steget markerat, och en rad säger vad som krävs
 * för nästa steg (regeln: ett tal förklaras).
 */
function ProvNivaRad({ ratt, antal }: { ratt: number; antal: number }) {
  const niva = provNiva(ratt, antal)
  const hog = rattForHog(antal)
  return (
    <div className="prov3-niva" data-prov-niva={niva}>
      <p className="prov3-niva-tal">
        <b>{provAndel(ratt, antal)} %</b> rätt
      </p>
      <ol className="prov3-niva-skala" aria-label={`Nivå: ${niva.toLowerCase()}`}>
        {PROV_NIVAER.map((n) => (
          <li key={n} data-aktiv={n === niva ? '' : undefined}>
            {n}
          </li>
        ))}
      </ol>
      <p className="prov3-niva-not">
        {niva === 'Hög'
          ? `Du hade ${ratt} av ${antal} rätt, och nivån räknas som hög från ${hog} rätt. Nivåkollen i kontot mäter var du står på skalan 1 till 10.`
          : `Du hade ${ratt} av ${antal} rätt. Med ${hog} rätt eller fler blir nivån hög. Nivåkollen i kontot mäter var du står på skalan 1 till 10.`}
      </p>
    </div>
  )
}
