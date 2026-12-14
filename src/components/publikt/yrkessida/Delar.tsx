/**
 * Yrkessidans serverdelar (skissen gallerisystem vy E): förtroenderaden,
 * växeln, raden som skiljer närliggande yrken åt, grannyrkena och de block
 * som flyttade in från /cv-mallar/{yrke}. Alla står i serverns HTML och tar
 * yrket som argument.
 */
import Link from 'next/link'
import { YrkesKort, galleriYrken, type DokTyp } from '@/components/galleri'
import { KATEGORIER, type KategoriSlug } from '@/app/(public)/exempel/components/exempel-data'
import { GRANSKARE_RAD, datumILopptext } from '@/lib/seo/granskare'
import { YRKES_PAR } from '@/lib/seo/yrkessida-text'
import type { YrkesContent } from '@/app/(public)/cv-mallar/yrkesmall-content'
import { Sektion } from '@/components/publikt/v3'
import './yrkessida.css'

/** "Granskad av redaktionen på jobbcoach.ai · Senast uppdaterad 15 december 2026". */
export function Fortroenderad({ datum }: { datum: string }) {
  return (
    <p className="ys-tillit">
      <span>{GRANSKARE_RAD}</span>
      <span aria-hidden="true"> · </span>
      <span>
        Senast uppdaterad <time dateTime={datum}>{datumILopptext(datum)}</time>
      </span>
    </p>
  )
}

/** Växeln: två rena länkar, ingen ?mall=. Mallen följer med i webbläsaren (mallval.ts). */
export function Vaxel({ typ, slug, person }: { typ: DokTyp; slug: string; person?: string }) {
  return (
    <div className="ys-vaxel">
      <nav className="ys-vx" aria-label="Dokument">
        {typ === 'cv' ? (
          <span aria-current="page">CV</span>
        ) : (
          <Link href={`/cv-exempel/${slug}`}>CV</Link>
        )}
        {typ === 'brev' ? (
          <span aria-current="page">Personligt brev</span>
        ) : (
          <Link href={`/personligt-brev-exempel/${slug}`}>Personligt brev</Link>
        )}
      </nav>
      {person ? (
        <p className="ys-vx-person">
          Samma person i båda: <b>{person}</b>
        </p>
      ) : null}
    </div>
  )
}

function ankare(typ: DokTyp, namn: string): string {
  const liten = /[A-ZÅÄÖ]{2}/.test(namn) ? namn : namn.charAt(0).toLowerCase() + namn.slice(1)
  return `${typ === 'cv' ? 'CV för' : 'Personligt brev för'} ${liten}`
}

/** Raden som skiljer närliggande yrken åt (5.1), med grannen i ankartexten. */
export function ParRad({ typ, slug }: { typ: DokTyp; slug: string }) {
  const par = YRKES_PAR[slug]
  if (!par) return null
  const yrken = galleriYrken(typ)
  const lankar = par.till.map((s) => yrken.find((y) => y.slug === s)).filter((y): y is NonNullable<typeof y> => !!y)
  return (
    <div className="ys-par">
      <p>{par.text}</p>
      {lankar.length ? (
        <p className="ys-par-lankar">
          {lankar.map((y) => (
            <Link key={y.slug} className="p3-lank" href={`${typ === 'cv' ? '/cv-exempel' : '/personligt-brev-exempel'}/${y.slug}`}>
              {ankare(typ, y.namn)}
            </Link>
          ))}
        </p>
      ) : null}
    </div>
  )
}

/** Yrkets bransch ur galleriets data, för brödsmulan och grannyrkena. */
export function yrketsKategori(typ: DokTyp, slug: string): { slug: KategoriSlug; namn: string } | null {
  const y = galleriYrken(typ).find((x) => x.slug === slug)
  const k = y ? KATEGORIER.find((x) => x.slug === y.kategori) : undefined
  return k ? { slug: k.slug, namn: k.namn } : null
}

/** Sex yrken i samma bransch, mest sökta först, med ankartexten på kortet. */
export function Grannyrken({ typ, slug }: { typ: DokTyp; slug: string }) {
  const kat = yrketsKategori(typ, slug)
  if (!kat) return null
  const grannar = galleriYrken(typ)
    .filter((y) => y.kategori === kat.slug && y.slug !== slug)
    .slice(0, 6)
  if (!grannar.length) return null
  const bas = typ === 'cv' ? '/cv-exempel' : '/personligt-brev-exempel'
  const kategoriLiten = kat.namn.charAt(0).toLowerCase() + kat.namn.slice(1)
  return (
    <Sektion botten="papper" className="ys-grannar">
      <h2 className="p3-h2">{`${typ === 'cv' ? 'CV för fler yrken' : 'Personligt brev för fler yrken'} inom ${kategoriLiten}`}</h2>
      <ul className="ys-grannar-rad">
        {grannar.map((y) => (
          <li key={y.slug}>
            <YrkesKort typ={typ} yrke={y} />
          </li>
        ))}
      </ul>
      <p>
        <Link className="p3-lank" href={`${bas}/kategori/${kat.slug}`}>
          {`Alla exempel inom ${kategoriLiten}`}
        </Link>
      </p>
    </Sektion>
  )
}

function normalisera(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFC')
    .replace(/[^\p{L}\p{N}]+/gu, ' ')
    .trim()
}

/**
 * Det som flyttade in från /cv-mallar/{yrke} (avstämningen 2.1 punkt 8 och
 * 5.2): rekryterarens tips och det som ska synas i ett block, arbetsuppgifter,
 * kompetenser, profiltext, termer och system, utbildningsvägar, arbetsgivare,
 * delarna i CV:t, checklistan och rekryteringssystemen. Varje block har yrket
 * i sin H2. Tips som redan står bland exempelsidans skrivtips visas inte två gånger.
 */
export function YrkesInnehall({ yrke, innehall, tipsRubriker }: { yrke: string; innehall: YrkesContent; tipsRubriker: string[] }) {
  const visade = new Set(tipsRubriker.map(normalisera))
  const letar: { rubrik: string; text: string }[] = []
  for (const t of innehall.rekryterarTipsen) {
    if (visade.has(normalisera(t.rubrik))) continue
    visade.add(normalisera(t.rubrik))
    letar.push(t)
  }
  for (const v of innehall.viktigtAttTankaPa ?? []) {
    if (visade.has(normalisera(v.title))) continue
    visade.add(normalisera(v.title))
    letar.push({ rubrik: v.title, text: v.description })
  }
  const k = innehall.kompetenser
  return (
    <Sektion botten="papper" className="ys-inne" id="om-yrket">
      <div className="ys-block ys-bred">
        <h2 className="p3-h2">{`Det här letar rekryteraren efter i ett CV för ${yrke}`}</h2>
        <ul className="ys-tips">
          {letar.map((t) => (
            <li key={t.rubrik}>
              <b>{t.rubrik}</b>
              <span>{t.text}</span>
            </li>
          ))}
        </ul>
      </div>

      {innehall.arbetsuppgifter?.length ? (
        <div className="ys-block ys-bred">
          <h2 className="p3-h2">{`Arbetsuppgifter att beskriva i ett CV för ${yrke}`}</h2>
          <div className="ys-kol">
            {innehall.arbetsuppgifter.map((u) => (
              <div key={u.rubrik}>
                <h3 className="p3-h3">{u.rubrik}</h3>
                <ul>
                  {u.punkter.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      <div className="ys-block">
        <h2 className="p3-h2">{`Kompetenser i ett CV för ${yrke}`}</h2>
        <h3 className="p3-h3">Yrkeskunnande</h3>
        <ul className="ys-chips">
          {k.tekniska.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <h3 className="p3-h3">Personliga egenskaper</h3>
        <ul className="ys-chips">
          {k.personliga.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>

      <div className="ys-block">
        <h2 className="p3-h2">{`Profiltext i ett CV för ${yrke}`}</h2>
        <blockquote className="ys-citat">{innehall.profilExempel}</blockquote>
        <p>{innehall.profilTips}</p>
      </div>

      {innehall.branschtermer?.length ? (
        <div className="ys-block ys-bred">
          <h2 className="p3-h2">{`Termer och system för ${yrke}`}</h2>
          <div className="ys-kol">
            {innehall.branschtermer.map((g) => (
              <div key={g.kategori}>
                <h3 className="p3-h3">{g.kategori}</h3>
                <dl className="ys-term">
                  {g.termer.map((t) => (
                    <div key={t.term}>
                      <dt>{t.term}</dt>
                      <dd>{t.forklaring}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {innehall.utbildningsvagar?.length ? (
        <div className="ys-block">
          <h2 className="p3-h2">{`Utbildningsvägar för ${yrke}`}</h2>
          <ol className="ys-steg">
            {innehall.utbildningsvagar.map((u) => (
              <li key={u.rubrik}>
                <b>{u.rubrik}</b>
                <span>{u.beskrivning}</span>
              </li>
            ))}
          </ol>
        </div>
      ) : null}

      {innehall.typiskaArbetsgivare?.length ? (
        <div className="ys-block">
          <h2 className="p3-h2">{`Typiska arbetsgivare för ${yrke}`}</h2>
          <ul className="ys-ag">
            {innehall.typiskaArbetsgivare.map((a) => (
              <li key={a.kategori}>
                <b>{a.kategori}</b>
                <span>{a.exempel.join(', ')}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {innehall.sektionTips.length ? (
        <div className="ys-block ys-bred">
          <h2 className="p3-h2">{`Så fyller du i varje del av ett CV för ${yrke}`}</h2>
          <dl className="ys-term">
            {innehall.sektionTips.map((s) => (
              <div key={s.sektion}>
                <dt>{s.sektion}</dt>
                <dd>{s.tips}</dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}

      {innehall.checklista.length ? (
        <div className="ys-block">
          <h2 className="p3-h2">{`Checklista för ett CV för ${yrke}`}</h2>
          <ul className="ys-bockar">
            {innehall.checklista.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {innehall.atsInfo ? (
        <div className="ys-block">
          <h2 className="p3-h2">{`Så läser rekryteringssystemen ett CV för ${yrke}`}</h2>
          <p>{innehall.atsInfo}</p>
        </div>
      ) : null}
    </Sektion>
  )
}

/** "Gäller även hemtjänst": synonymerna utan egen sida (avstämningen 2.2 punkt 9), ur galleriets data. */
export function Synonymer({ typ, slug }: { typ: DokTyp; slug: string }) {
  const syn = galleriYrken(typ).find((y) => y.slug === slug)?.synonymer ?? []
  if (!syn.length) return null
  const lista = syn.length < 2 ? syn[0] : `${syn.slice(0, -1).join(', ')} och ${syn[syn.length - 1]}`
  return <p className="ys-synonymer">{`Gäller även ${lista}.`}</p>
}
