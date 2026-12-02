/**
 * Premium-ön och prisraden (kit.css: .premium, .pris, .bockar). Premium är
 * sidans mörkaste ton med kopparklack, aldrig svart. Namn, pris och period
 * läses ur plans.ts. Kampanjpriset följer med av sig självt genom
 * KampanjVarianter, som i dag.
 *
 * Ordinarie läge (beslut-ordinarie-premium-v2, släpp 2, 2026-12-02): "en
 * biljett, två lägen". Vardagen är prissidans lapp i papper (ob-o, ett val
 * per anrop), kampanjen är natten i kampanj.css. Lappens topp och talong
 * ritas genom KampanjVarianter med bara den ordinarie varianten, så att de
 * döljs under en kampanj och står utan omslag efter. Skissens regler står
 * sist i v3.css under "ORDINARIE LÄGET AV SÄLJYTORNA".
 */

import Link from 'next/link'
import type { ReactNode } from 'react'
import { PLAN_BY_KEY, SALD_PLAN, paketNamn } from '@/lib/plans/plans'
import { KampanjPris, KampanjVarianter } from '@/components/kampanj/Kampanj'
import { LAPP } from '@/components/pricing/paket-copy'
import { Bocklista } from './Bitar'
import { Ikon } from './Ikon'
import { knappKlass } from './Knapp'

const DELAR = ['tran', 'cv', 'brev', 'jobb'] as const

/**
 * "149 kr i månaden" stort. uppsagning lägger till ", säg upp när du vill".
 * paPapper ger bläck i stället för vitt (på ett kort eller golvet).
 *
 * `form="ob"` ger lappens prisrad: beloppet, perioden och pillen
 * ("Ingen bindningstid", med uppsagning "Säg upp när du vill"). `vagg` ritar
 * samma rad i ljus text direkt på en vägg (artikelns slutkort). Utan `form`
 * är raden som förut (/cv-mallar, prissidans sista ö).
 */
export function PrisRad({
  uppsagning,
  paPapper,
  utanUppsagningIKampanj,
  form,
  vagg,
  className = '',
}: {
  uppsagning?: boolean
  paPapper?: boolean
  /** Kampanjmärkets sedan-rad utan "Säg upp när du vill." (prislappen har den redan i toppen). */
  utanUppsagningIKampanj?: boolean
  /** Lappens form i ordinarie läge. Kampanjvarianten är densamma i båda formerna. */
  form?: 'ob'
  /** Med form="ob": raden står direkt på en vägg, i ljus text. */
  vagg?: boolean
  className?: string
}) {
  const plan = PLAN_BY_KEY[SALD_PLAN]
  const ord =
    form === 'ob' ? (
      <span className={`ob ob-stor${vagg ? ' ob-vagg' : ''}`}>
        <span className="ob-prisrad">
          <span className="ob-belopp">{plan.amount} kr</span>{' '}
          <span className="ob-bredvid">
            <span className="ob-period">{plan.suffix}</span>{' '}
            <span className="ob-pill">{uppsagning ? LAPP.villkor : LAPP.pill}</span>
          </span>
        </span>
      </span>
    ) : (
      <>
        {plan.amount} kr
        {/* Mellanrummet för textutdrag och skärmläsare; synligt står marginalen, som förut. */}
        <span className="sr-only"> </span>
        <small>
          {plan.suffix}
          {uppsagning ? ', säg upp när du vill' : ''}
        </small>
      </>
    )
  return (
    <p className={`p3-pris ${paPapper ? 'p3-pa-papper' : ''} ${className}`.replace(/\s+/g, ' ').trim()}>
      <KampanjVarianter ord={ord} kampanj={(k) => <KampanjPris k={k} utanUppsagning={utanUppsagningIKampanj} />} />
    </p>
  )
}

/** De fyra delarna som remsa, utan klack och utan knappform (aria-hidden: namnen står i text intill). */
export function DelRemsa() {
  return (
    <span className="ob-remsa" aria-hidden="true">
      {DELAR.map((del) => (
        <span key={del} data-del={del}>
          <Ikon namn={del} />
        </span>
      ))}
    </span>
  )
}

/** Lappens topp: namnet och villkoret. Bara i ordinarie läge. */
function LappTopp() {
  return (
    <KampanjVarianter
      som="div"
      ord={
        <div className="ob-topp">
          <b>{paketNamn(SALD_PLAN)}</b>{' '}
          <span>{LAPP.villkor}</span>
        </div>
      }
    />
  )
}

/** Lappens talong under perforeringen: de fyra delarna. Bara i ordinarie läge. */
function LappTalong() {
  return (
    <KampanjVarianter
      som="div"
      ord={
        <div className="ob-delar">
          <span className="ob-lage">{LAPP.delarEtikett}</span>{' '}
          <DelRemsa />
          <span className="ob-namn">{LAPP.delarNamn}</span>
        </div>
      }
    />
  )
}

export function PremiumO({
  id,
  etikett = paketNamn(SALD_PLAN),
  rubrik,
  rubrikNiva = 'h2',
  text,
  pris = true,
  uppsagning,
  knapp,
  not,
  punkter,
  lapp,
  gratis,
  vagrad,
  vagnot,
  children,
  className = '',
}: {
  id?: string
  /** Standard: "Jobbcoach Premium" ur plans.ts. */
  etikett?: ReactNode
  rubrik: ReactNode
  rubrikNiva?: 'h2' | 'h3' | 'p'
  text?: ReactNode
  /** Priset stort (standard). */
  pris?: boolean
  uppsagning?: boolean
  /** En länk ({ text, href }, ritas som kopparknapp) eller ett eget element (köpknappen). */
  knapp?: ReactNode | { text: ReactNode; href: string; dataCta?: string }
  /** Liten rad under knappen ("Kortbetalning via Stripe. Kvitto på mejl."). */
  not?: ReactNode
  /** Bocklistan till höger på dator. */
  punkter?: readonly ReactNode[]
  /**
   * Lappen i ordinarie läge (ob-o): toppen, priset, knappen och talongen
   * med de fyra delarna. Knappen i lappen köper alltid.
   */
  lapp?: boolean
  /**
   * Med lapp: ytans huvudhandling är gratis (verktygssidorna). Knappraden
   * står då utanför lappen, under texten, och lappen är en liten prislapp
   * utan knapp och utan länk, med listan under sig (ob-gratis).
   */
  gratis?: boolean
  /** Med lapp: sidans egna länkar till vänster, utanför lappen (LinkedIn). */
  vagrad?: ReactNode
  /** Med lapp: en not under vägraden, till vänster. */
  vagnot?: ReactNode
  children?: ReactNode
  className?: string
}) {
  const Rubrik = rubrikNiva
  const knappEl =
    knapp && typeof knapp === 'object' && 'href' in (knapp as object) ? (
      <Link className={knappKlass({})} href={(knapp as { href: string }).href} data-cta={(knapp as { dataCta?: string }).dataCta}>
        {(knapp as { text: ReactNode }).text}
      </Link>
    ) : (
      (knapp as ReactNode)
    )
  const knappIKop = lapp && gratis ? null : knappEl
  const klass = ['p3-premium', pris ? 'km-yta' : '', lapp ? 'ob-o' : '', lapp && gratis ? 'ob-gratis' : '', className]
    .filter(Boolean)
    .join(' ')

  const kop =
    pris || knappIKop || not ? (
      // Köpdelen i en egen ram, som blir biljetten i kampanjläge (kampanj.css)
      // och lappen i ordinarie läge (ob-o i v3.css).
      <div className="p3-premium-kop">
        {lapp ? <LappTopp /> : null}
        {pris ? <PrisRad uppsagning={lapp ? false : uppsagning} form={lapp ? 'ob' : undefined} /> : null}
        {knappIKop ? <div className="p3-knapprad">{knappIKop}</div> : null}
        {pris ? <KampanjVarianter som="div" kampanj={(k) => <p className="p3-liten">{k.copy.prisFotnot}</p>} /> : null}
        {not ? <p className="p3-liten">{not}</p> : null}
        {lapp ? <LappTalong /> : null}
      </div>
    ) : null

  const lista = punkter?.length ? <Bocklista punkter={punkter} /> : null

  return (
    <div id={id} className={klass}>
      <div className={`p3-premium-rad ${punkter?.length ? 'p3-med-lista' : ''}`.trim()}>
        <div className="p3-premium-text">
          {etikett ? <p className="p3-ey">{etikett}</p> : null}
          <Rubrik className="p3-h2">{rubrik}</Rubrik>
          {text ? <p style={{ fontSize: 17 }}>{text}</p> : null}
          {lapp && gratis && knappEl ? <div className="p3-knapprad">{knappEl}</div> : null}
          {lapp && vagrad ? <div className="ob-vagrad">{vagrad}</div> : null}
          {lapp && vagnot ? <p className="p3-liten ob-vagnot">{vagnot}</p> : null}
          {lapp && gratis ? null : kop}
          {children}
        </div>
        {lapp && gratis ? (
          <div className="ob-sida">
            {kop}
            {lista}
          </div>
        ) : (
          lista
        )}
      </div>
    </div>
  )
}
