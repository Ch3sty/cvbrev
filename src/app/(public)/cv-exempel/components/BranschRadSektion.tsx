/**
 * Rådet per bransch på kategorisidan /cv-exempel/kategori/{bransch}, ur
 * artikeln cv-exempel-yrken (301 till /cv-exempel). Texten ordagrant:
 * svaret först, nyckelorden, profiltexten att fylla i och prestationerna.
 * Serverkomponent.
 */
import Link from 'next/link'
import { branschRad } from './cv-branschrad'
import '@/components/galleri/hubb.css'

export default function BranschRadSektion({ kategori }: { kategori: string }) {
  const rader = branschRad(kategori)
  if (!rader.length) return null
  return (
    <section className="gk-sekt gk-sekt-ton" id="rad">
      <div className="gk-bredd">
        <p className="gk-ey">Rekryterarens råd</p>
        <h2 className="gk-h2">Så skriver du CV:t i branschen</h2>
        <div className="gkh-rad-bransch">
          {rader.map((r) => (
            <article key={r.rubrik} className="gkh-rad-kort">
              <h3>{r.rubrik}</h3>
              <p>
                <b>Svar först:</b> {r.svar}
              </p>
              <p>
                <b>Viktiga nyckelord:</b> {r.nyckelord}.
              </p>
              <p>
                <b>Profiltext för {r.profilRubrik}</b>, byt det som står inom hakparentes mot dina egna uppgifter:
              </p>
              <blockquote className="gkh-citat">{r.profil}</blockquote>
              <p>
                <b>Prestationer att utgå från:</b>
              </p>
              <ul>
                {r.prestationer.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
              <p>
                Ett komplett CV finns i{' '}
                {r.lankar.map((l, i) => (
                  <span key={l.slug}>
                    {i > 0 ? ' och ' : null}
                    <Link href={`/cv-exempel/${l.slug}`}>CV för {l.namn}</Link>
                  </span>
                ))}
                .
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
