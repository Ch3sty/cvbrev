/**
 * "Var jobben finns för [yrket]" på yrkessidorna (/cv-exempel/[yrke] och
 * /personligt-brev-exempel/[yrke]), ägarbeslut 2026-10-13 efter konceptet
 * docs/design/koncept-jobbkartan-2026-10-13.html punkt 4, och datablocket ur
 * SEO-avstämningen 2026-12-14 (5.3): hur många som arbetar i yrket, de största
 * länen, andelen kvinnor och män och medellönen, med källraden synlig och
 * länken "Lediga jobb och lön för {plural} på Jobbkartan".
 *
 * Serverkomponent utan klientkod: kartan är förenklad SVG ritad här, datan läses på servern
 * (src/lib/jobbkartan/yrkesFigur.ts) och stilen står i yrkeskarta.css, inte i jobbkartan.css.
 * Sidor utan säker yrkeskod (yrkesKoppling.ts) får ingenting. Kartan visas bara när något
 * län sticker ut; talen visas för alla kopplade yrken. Klicket på länken mäts av
 * TeaserMatare, som ritar inget och bara lyssnar på data-matning.
 */
import Rum from '@/components/publikt/Rum'
import { miniKarta, yrkesFigur, yrkesTal } from '@/lib/jobbkartan/yrkesFigur'
import { datumILopptext } from '@/lib/seo/granskare'
import TeaserMatare from './TeaserMatare'
import './yrkeskarta.css'

/** "a, b och c". */
function uppraknad(delar: string[]): string {
  return delar.length < 2 ? delar.join('') : `${delar.slice(0, -1).join(', ')} och ${delar[delar.length - 1]}`
}

export default function YrkesKarta({ slug, page }: { slug: string; page: string }) {
  const t = yrkesTal(slug)
  if (!t) return null
  const f = yrkesFigur(slug)
  const karta = f ? miniKarta() : null
  const versal = t.plural.charAt(0).toUpperCase() + t.plural.slice(1)
  return (
    <Rum rum="jobb" yta="ton" className="yk" aria-labelledby="yk-rubrik">
      <div className={`pub-wrap yk-g ${f ? '' : 'yk-utan-karta'}`.trim()}>
        <div className="yk-huvud">
          <p className="pub-kick">Jobbkartan</p>
          <h2 className="pub-h2" id="yk-rubrik">
            {`Så många arbetar som ${t.plural} i Sverige`}
          </h2>
        </div>
        <div className="yk-kropp">
          <p className="yk-tal">
            <b>{t.antal}</b>
            <span>{`anställda ${t.ar}, varav ${t.kvinnor} procent kvinnor och ${t.man} procent män`}</span>
          </p>
          <p className="yk-rad">{`Flest arbetar i ${uppraknad(t.storstaLan.map((l) => `${l.namn} (${l.antal})`))}.`}</p>
          {f ? <p className="yk-rad">{`Räknat mot länets storlek är yrket vanligast i ${f.toppLan}, ${f.toppKvot} gånger landets snitt.`}</p> : null}
          {t.lon ? (
            <p className="yk-tal">
              <b>{`${t.lon.kr} kr`}</b>
              <span>{`medellön i månaden i hela landet ${t.lon.ar}`}</span>
            </p>
          ) : null}
        </div>
        <div className="yk-fotdel">
          <p className="yk-fot">
            {(f ? `Färgen visar hur stor del av länets anställda som arbetar som ${t.plural}, jämfört med hela landet. ` : '') +
              `Källa: SCB, yrkesregistret ${t.ar}${t.lon ? ` och lönestrukturstatistiken ${t.lon.ar}` : ''}, hämtat ${datumILopptext(t.hamtad)}.`}
          </p>
          <a className="pub-lank yk-lank" href={t.href} data-matning="jobbkartan-teaser">
            {`Lediga jobb och lön för ${t.plural} på Jobbkartan`}
          </a>
        </div>
        {f && karta ? (
          <figure className="yk-figur">
            <svg
              className="yk-karta"
              viewBox={karta.viewBox}
              role="img"
              aria-label={`Karta över länen. ${versal} är vanligast i ${f.toppLan}, ${f.toppKvot} gånger landets snitt.`}
            >
              {karta.lan.map((l) => (
                <path key={l.kod} className={`yk-k${f.steg[l.kod] ?? 0}`} d={l.d} />
              ))}
            </svg>
            <figcaption className="yk-skala">
              <span>Ovanligare</span>
              <span className="yk-ramp" aria-hidden="true">
                <i className="yk-k1" />
                <i className="yk-k2" />
                <i className="yk-k3" />
                <i className="yk-k4" />
                <i className="yk-k5" />
              </span>
              <span>Vanligare</span>
            </figcaption>
          </figure>
        ) : null}
      </div>
      <TeaserMatare page={page} />
    </Rum>
  )
}
