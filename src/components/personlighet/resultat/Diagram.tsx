/**
 * Resultatets diagram, ritade av ur skissens skript (skillnad, plan) och
 * C2:s figur, här som ren svg så att de serverrenderas och aldrig flyttar
 * sig. Inga tal skrivs ut: punkterna har bara läge.
 */

import { COPY } from './resultat-copy'

const X0 = -2.6
const X1 = 2.6
const phi = (z: number) => Math.exp((-z * z) / 2)

/**
 * Det som skiljer dig (D1, C6 löfte 3): personlighetsdraget som fylld punkt,
 * delen som ring, ett mjukt band mellan dem. Etiketterna står på samma sida
 * som punkten de hör till.
 */
export function Skillnad({
  zDrag,
  zDel,
  dragNamn,
  delNamn,
  dragEtikett = COPY.skiljer.dragEtikett,
  delEtikett = COPY.skiljer.delEtikett,
  skala = true,
}: {
  zDrag: number
  zDel: number
  dragNamn: string
  delNamn: string
  dragEtikett?: string
  delEtikett?: string
  skala?: boolean
}) {
  const W = 320
  const H = 52
  const bas = H - 13
  const topp = 4
  const sx = (v: number) => 8 + ((Math.max(X0, Math.min(X1, v)) - X0) / (X1 - X0)) * (W - 16)
  let d = `M${sx(X0)} ${bas}`
  for (let i = 0; i <= 52; i++) {
    const v = X0 + i * 0.1
    d += ` L${sx(v).toFixed(1)} ${(bas - phi(v) * (bas - topp)).toFixed(1)}`
  }
  d += ` L${sx(X1)} ${bas} Z`
  const a = Math.min(zDrag, zDel)
  const b = Math.max(zDrag, zDel)
  const drag = (
    <span className={`pers-sk-et ${zDrag > zDel ? 'pers-sk-et-h' : ''}`.trim()} key="drag">
      <small>
        <i className="pers-sk-mark pers-sk-mark-drag" />
        {dragEtikett}
      </small>
      <b>{dragNamn}</b>
    </span>
  )
  const del = (
    <span className={`pers-sk-et ${zDel > zDrag ? 'pers-sk-et-h' : ''}`.trim()} key="del">
      <small>
        <i className="pers-sk-mark pers-sk-mark-del" />
        {delEtikett}
      </small>
      <b>{delNamn}</b>
    </span>
  )
  return (
    <div className="pers-skillnad" data-skillnad="">
      <div className="pers-sk-etik">{zDrag < zDel ? [drag, del] : [del, drag]}</div>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={COPY.skiljer.aria(dragNamn, delNamn, zDrag > 0, zDel > 0)}>
        <path d={d} fill="var(--pers-kurva)" />
        {[-0.5, 0.5].map((g) => (
          <line key={g} x1={sx(g)} x2={sx(g)} y1={topp + 4} y2={bas} stroke="var(--papper)" strokeWidth={2} />
        ))}
        <line x1={sx(X0)} x2={sx(X1)} y1={bas} y2={bas} stroke="var(--kant-stark)" strokeWidth={2} strokeLinecap="round" />
        <rect x={sx(a)} y={bas - 6} width={Math.max(0, sx(b) - sx(a))} height={12} rx={6} fill="var(--pers-spann)" />
        <circle cx={sx(zDel)} cy={bas} r={7.5} fill="var(--papper)" stroke="#E07A2F" strokeWidth={3.5} />
        <circle cx={sx(zDrag)} cy={bas} r={9} fill="#E07A2F" stroke="var(--papper)" strokeWidth={3} />
      </svg>
      {skala ? (
        <div className="pers-sk-skala">
          {COPY.skiljer.skala.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      ) : null}
    </div>
  )
}

/** Färgplanet (E1 till E3): utåtriktning vågrätt, omtanke lodrätt. */
export function Fargplan({ zE, zA, band }: { zE: number; zA: number; band: number }) {
  const S = 300
  const c = S / 2
  const k = 52
  const L = 2.5
  const ext = L * k
  const px = (v: number) => c + v * k
  const py = (v: number) => c - v * k
  const mx = px(Math.max(-L + 0.2, Math.min(L - 0.2, zE)))
  const my = py(Math.max(-L + 0.2, Math.min(L - 0.2, zA)))
  const A = COPY.farg.planAxlar
  return (
    <svg className="pers-plan" viewBox={`0 0 ${S} ${S}`} role="img" aria-label={COPY.farg.planAria}>
      <rect x={c - ext} y={c - ext} width={ext} height={ext} fill="var(--pers-gron-mjuk)" />
      <rect x={c} y={c - ext} width={ext} height={ext} fill="var(--pers-gul-mjuk)" />
      <rect x={c - ext} y={c} width={ext} height={ext} fill="var(--pers-bla-mjuk)" />
      <rect x={c} y={c} width={ext} height={ext} fill="var(--pers-rod-mjuk)" />
      <text x={c - ext + 12} y={c - ext + 22} fill="var(--pers-gron-ink)" fontSize="14" fontWeight="800" textAnchor="start">
        Grön
      </text>
      <text x={c + ext - 12} y={c - ext + 22} fill="var(--pers-gul-ink)" fontSize="14" fontWeight="800" textAnchor="end">
        Gul
      </text>
      <text x={c - ext + 12} y={c + ext - 12} fill="var(--pers-bla-ink)" fontSize="14" fontWeight="800" textAnchor="start">
        Blå
      </text>
      <text x={c + ext - 12} y={c + ext - 12} fill="var(--pers-rod-ink)" fontSize="14" fontWeight="800" textAnchor="end">
        Röd
      </text>
      <line x1={c - ext} x2={c + ext} y1={c} y2={c} stroke="var(--kant-stark)" strokeWidth={1.5} />
      <line y1={c - ext} y2={c + ext} x1={c} x2={c} stroke="var(--kant-stark)" strokeWidth={1.5} />
      <circle cx={c} cy={c} r={0.5 * k} fill="var(--papper)" fillOpacity={0.7} stroke="var(--ink-3)" strokeWidth={1.5} strokeDasharray="4 4" />
      <text x={c} y={12} fill="var(--ink-2)" fontSize="11.5" fontWeight="600" textAnchor="middle">
        {A.upp}
      </text>
      <text x={c} y={S - 4} fill="var(--ink-2)" fontSize="11.5" fontWeight="600" textAnchor="middle">
        {A.ner}
      </text>
      <text x={4} y={c - 8} fill="var(--ink-2)" fontSize="11.5" fontWeight="600" textAnchor="start">
        {A.vanster}
      </text>
      <text x={S - 4} y={c - 8} fill="var(--ink-2)" fontSize="11.5" fontWeight="600" textAnchor="end">
        {A.hoger}
      </text>
      <circle cx={mx} cy={my} r={band * k} fill="var(--pers-spann)" />
      <circle cx={mx} cy={my} r={10} fill="#E07A2F" stroke="var(--papper)" strokeWidth={3} />
      <text x={mx} y={my - 16} fill="var(--ink-1)" fontSize="12.5" fontWeight="700" textAnchor="middle">
        {COPY.farg.planDu}
      </text>
    </svg>
  )
}

/** C2: ditt svar läggs mot andras svar. */
export function JamforFigur() {
  const R = COPY.rekryterare
  return (
    <svg className="pers-jamfor" viewBox="0 0 340 140" role="img" aria-label={R.bildAria}>
      <path d="M10 100 C80 100 110 20 170 20 C230 20 260 100 330 100 Z" fill="var(--pers-kurva)" />
      <line x1="10" y1="100" x2="330" y2="100" stroke="var(--kant-stark)" strokeWidth="2" />
      <circle cx="248" cy="100" r="9" fill="#E07A2F" stroke="var(--papper)" strokeWidth="3" />
      <text x="248" y="80" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink-1)">
        {R.du}
      </text>
      {/* Klammern under mittfältet med etiketten i kortens eyebrow-stil, i stället för en text som flyter i ytan. */}
      <path d="M122 110V115H218V110M170 115V119" fill="none" stroke="var(--ton-ink)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <text x="170" y="134" textAnchor="middle" fontSize="11" fontWeight="700" letterSpacing="1.2" fill="var(--ton-ink)">
        {R.jobbsokare.toLocaleUpperCase('sv-SE')}
      </text>
    </svg>
  )
}
