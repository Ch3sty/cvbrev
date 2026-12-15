/**
 * Avsändarkortet i slutet av artikeln, före FAQ (docs/design/redaktionen-2026-12,
 * skissens del B). Samma plats som förut: märket, "Redaktionen på jobbcoach.ai",
 * en mening ur policyn, rättelseraden när frontmatter har rattelser, tre datum
 * och länken "Så arbetar redaktionen". Inga källor: de står redan i artikeln.
 *
 * "Senast ändrad" visas bara när frontmatter har updated (ägarbeslut 3).
 * Inga rubrikelement, så att rubrikträdet är oförändrat.
 */

import Link from 'next/link'
import { REDAKTIONEN } from '@/lib/seo/granskare'
import RedaktionsMarke, { Bock, Penna, Pil } from './RedaktionsMarke'

export type SignaturRattelse = { datum: string; datumText: string; text: string }

export default function Signatur({
  publicerad,
  publiceradText,
  uppdaterad,
  uppdateradText,
  granskad,
  granskadText,
  rattelser = [],
}: {
  publicerad: string
  publiceradText: string
  uppdaterad?: string
  uppdateradText?: string
  granskad: string
  granskadText: string
  rattelser?: SignaturRattelse[]
}) {
  return (
    <aside className="not-prose ib-signatur" aria-label="Om artikeln">
      <div className="ib-signatur-h">
        <RedaktionsMarke className="ib-marke" storlek={52} />
        <div>
          <b>{REDAKTIONEN.namn}</b>
          <span>{REDAKTIONEN.mening}</span>
        </div>
      </div>
      {rattelser.map((r) => (
        <div key={`${r.datum}-${r.text}`} className="ib-ratt">
          <i>
            <Penna />
          </i>
          <div>
            <small>
              Rättat <time dateTime={r.datum}>{r.datumText}</time>
            </small>
            <p>{r.text}</p>
          </div>
        </div>
      ))}
      <dl className="ib-datum">
        <div>
          <dt>Publicerad</dt>
          <dd>
            <time dateTime={publicerad}>{publiceradText}</time>
          </dd>
        </div>
        {uppdaterad && uppdateradText ? (
          <div>
            <dt>Senast ändrad</dt>
            <dd>
              <time dateTime={uppdaterad}>{uppdateradText}</time>
            </dd>
          </div>
        ) : null}
        <div className="ib-datum-gr">
          <dt>Senast granskad</dt>
          <dd>
            <i>
              <Bock />
            </i>
            <time dateTime={granskad}>{granskadText}</time>
          </dd>
        </div>
      </dl>
      <Link className="ib-signatur-lank" href={REDAKTIONEN.href}>
        {REDAKTIONEN.lank}
        <Pil />
      </Link>
    </aside>
  )
}
