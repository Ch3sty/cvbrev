/**
 * Tacksidans två egna bilder (spec-tacksida-efter-kalla avsnitt 6):
 *
 *   TackTrappa   testspärrens trappa med låsen utbytta mot bockar. Grund,
 *                Avancerad med underraden "provets nivå" och flaggan med
 *                provdagen, Expert. Ingen nivåmarkör: tacksidan vet inte
 *                vilken testtyp det gäller. Trappa i TestSparr.tsx rörs inte.
 *   TackCvPanel  det liggande CV:t på väggen: filraden och poängen som ring.
 *
 * Bara SVG och CSS (tack.css). Bockarna ritas in en gång och ringen fylls,
 * utan att något ändrar storlek; ingen rörelse med prefers-reduced-motion.
 */
import type { TackCvPanel as CvPanelData, TackTrappa as TrappaData } from '@/lib/onboarding/tack'
import { IkonCv } from '@/components/illustrations/Ikoner'

function Bock() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4.5 12.5l5 5L20 6.5" pathLength={1} className="tack-bock-drag" />
    </svg>
  )
}

function Flagga() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 21V3" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M8.5 4h12l-3.5 4.5L20.5 13h-12z" fill="var(--koppar)" />
    </svg>
  )
}

export function TackTrappa({ trappa }: { trappa: TrappaData }) {
  return (
    <div className="tack-trappa-ram">
      <div className="tack-trappa" role="img" aria-label={trappa.namn}>
        <div className="tack-steg" data-steg="grund">
          <i aria-hidden="true">
            <Bock />
          </i>
          <b>Grund</b>
        </div>
        <div className="tack-steg" data-steg="avancerad">
          {trappa.flagga ? (
            <span className="tack-flagga">
              <Flagga />
              {trappa.flagga}
            </span>
          ) : null}
          <i aria-hidden="true">
            <Bock />
          </i>
          <b>Avancerad</b>
          {trappa.underrad ? <span>{trappa.underrad}</span> : null}
        </div>
        <div className="tack-steg" data-steg="expert">
          <i aria-hidden="true">
            <Bock />
          </i>
          <b>Expert</b>
        </div>
      </div>
      <div className="tack-trappa-golv" />
    </div>
  )
}

const OMKRETS = 2 * Math.PI * 40

export function TackCvPanel({ panel }: { panel: CvPanelData }) {
  const ring = panel.ring
  const fylld = ring ? (OMKRETS * ring.poang) / 100 : 0
  return (
    <div className="tack-cv">
      <div className="tack-cv-fil">
        <span className="tack-cv-ikon" aria-hidden="true">
          <IkonCv size={22} />
        </span>
        <span className="tack-cv-text">
          <b>{panel.filnamn}</b>
          {panel.uppladdat ? <span>{panel.uppladdat}</span> : null}
        </span>
      </div>
      {ring ? (
        <div className="tack-cv-poang">
          <svg className="tack-ring" viewBox="0 0 100 100" role="img" aria-label={`Läsbarhetspoäng ${ring.poang} av 100`}>
            <circle cx="50" cy="50" r="40" fill="none" stroke="var(--vagg-2)" strokeWidth="10" />
            <circle
              className="tack-ring-fyll"
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="var(--koppar)"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={`${fylld.toFixed(1)} ${OMKRETS.toFixed(1)}`}
              transform="rotate(-90 50 50)"
              style={{ ['--tack-ring-fylld' as string]: fylld.toFixed(1) }}
            />
            <text x="50" y="55" textAnchor="middle" className="tack-ring-tal">
              {ring.poang}
            </text>
            <text x="50" y="70" textAnchor="middle" className="tack-ring-av">
              av 100
            </text>
          </svg>
          <span className="tack-cv-kvar">
            <b>{ring.rubrik}</b>
            {ring.rad ? <span>{ring.rad}</span> : null}
          </span>
        </div>
      ) : null}
    </div>
  )
}
