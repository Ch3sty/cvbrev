/**
 * Översiktens kurva: löpande intäkt per dag, punkten i dag och en streckad
 * trappa för det som redan är uppsagt.
 *
 * Ren SVG på servern, så att den står på plats i första bilden. Två mått,
 * ett för dator och ett för mobil, för att texten ska ha samma storlek i
 * båda. Dagar före mätstarten ritas aldrig (vy.ts, kurvSerie).
 */

import {
  datumSmal,
  datumUt,
  flyttaDag,
  dagarMellan,
  kurvForm,
  type KurvMatt,
  type KurvPunkt,
  type SlutSteg,
} from '@/app/api/admin/oversikt/vy';

export interface MrrDiagramProps {
  serie: KurvPunkt[];
  steg: SlutSteg[];
  /** Dagen då den sista uppsagda slutar. */
  horisont: string | null;
  className?: string;
}

const DATOR: KurvMatt = { bredd: 780, hojd: 300, vanster: 40, hoger: 770, topp: 46, botten: 256 };
const MOBIL: KurvMatt = { bredd: 350, hojd: 176, vanster: 4, hoger: 344, topp: 26, botten: 140 };

const kr = (n: number) => `${Math.round(n).toLocaleString('sv-SE')} kr`;
const RUBRIK = { fontFamily: 'var(--font-display), Inter, system-ui, sans-serif', fontWeight: 700 } as const;

function Kurva({ serie, steg, horisont, matt, id, className }: MrrDiagramProps & { matt: KurvMatt; id: string }) {
  const f = kurvForm(serie, steg, horisont, matt);
  if (!f) return null;
  const mobil = matt === MOBIL;
  const forst = serie[0].dag;
  const nu = serie[serie.length - 1];
  const sistaSlut = steg.length ? [...steg].sort((a, b) => a.dag.localeCompare(b.dag))[steg.length - 1].dag : null;

  // Etiketterna under axeln. En som skulle krocka med en granne utelämnas.
  const etiketter: Array<{ x: number; text: string; ankare: 'start' | 'middle' | 'end'; stark?: boolean }> = [];
  const lagg = (dag: string, text: string, stark = false, fast?: 'end') => {
    const x = f.x(dag);
    const ankare = fast ?? (x < matt.vanster + 24 ? 'start' : x > matt.hoger - 24 ? 'end' : 'middle');
    // På mobil slutar "I dag" vid punkten, så att slutdatumet får plats efter.
    if (etiketter.every((e) => Math.abs(e.x - x) >= (mobil ? 46 : 58))) etiketter.push({ x, text, ankare, stark });
  };
  lagg(forst, datumSmal(forst));
  if (mobil) lagg(nu.dag, 'I dag', true, 'end');
  if (horisont && horisont > nu.dag) lagg(horisont, datumSmal(horisont));
  if (!mobil) {
    const spann = dagarMellan(forst, nu.dag);
    if (!horisont) lagg(nu.dag, 'I dag', true);
    for (const del of [1 / 3, 2 / 3]) {
      const dag = flyttaDag(forst, Math.round(spann * del));
      lagg(dag, datumSmal(dag));
    }
  }

  const beskrivning =
    `Löpande intäkt per månad från ${datumUt(forst)} till i dag, ${kr(serie[0].kr)} till ${kr(nu.kr)}.` +
    (f.slut && sistaSlut ? ` Uppsagt gör att ${kr(f.slut.kr)} är kvar den ${datumUt(sistaSlut)}.` : '');

  return (
    <svg
      viewBox={`0 0 ${matt.bredd} ${matt.hojd}`}
      width={matt.bredd}
      height={matt.hojd}
      role="img"
      aria-label={beskrivning}
      className={`h-auto w-full ${className ?? ''}`}
    >
      <defs>
        <linearGradient id={`${id}-yta`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--koppar)', stopOpacity: 0.42 }} />
          <stop offset="1" style={{ stopColor: 'var(--koppar)', stopOpacity: 0 }} />
        </linearGradient>
        <radialGradient id={`${id}-sken`}>
          <stop offset="0" style={{ stopColor: 'var(--koppar-ljus)', stopOpacity: 0.6 }} />
          <stop offset="1" style={{ stopColor: 'var(--koppar)', stopOpacity: 0 }} />
        </radialGradient>
      </defs>

      {mobil
        ? null
        : f.rutnat.map((g) => (
            <g key={g.y}>
              <line x1={matt.vanster} x2={matt.hoger} y1={g.y} y2={g.y} style={{ stroke: 'var(--vagg-kant)' }} />
              <text x={0} y={g.y + 4} fontSize={12} style={{ fill: 'var(--vagg-mjuk)' }}>
                {g.text}
              </text>
            </g>
          ))}

      <path d={f.yta} fill={`url(#${id}-yta)`} />
      <path
        d={f.linje}
        fill="none"
        strokeWidth={3}
        strokeLinejoin="round"
        strokeLinecap="round"
        style={{ stroke: 'var(--koppar)' }}
      />
      {f.prognos ? (
        <path
          d={f.prognos}
          fill="none"
          strokeWidth={2.5}
          strokeDasharray="3 6"
          strokeLinecap="round"
          style={{ stroke: 'var(--koppar-ljus)' }}
        />
      ) : null}
      <circle cx={f.nu.x} cy={f.nu.y} r={20} fill={`url(#${id}-sken)`} />
      <circle cx={f.nu.x} cy={f.nu.y} r={mobil ? 5 : 7} style={{ fill: 'var(--koppar)' }} />

      {mobil ? null : (
        <>
          <text
            x={f.nu.x - 12}
            y={f.nu.y - 16}
            textAnchor="end"
            fontSize={16}
            style={{ ...RUBRIK, fill: 'var(--vagg-ink)' }}
          >
            I dag {kr(nu.kr)}
          </text>
          {f.slut ? (
            <text
              x={f.slut.x}
              y={f.slut.y + (f.slut.y > matt.botten - 30 ? -12 : 26)}
              textAnchor="end"
              fontSize={16}
              style={{ ...RUBRIK, fill: 'var(--koppar-ljus)' }}
            >
              {kr(f.slut.kr)}
            </text>
          ) : null}
        </>
      )}

      {etiketter.map((e) => (
        <text
          key={e.text}
          x={e.x}
          y={matt.hojd - 14}
          textAnchor={e.ankare}
          fontSize={13}
          style={{ fill: e.stark ? 'var(--vagg-ink)' : 'var(--vagg-mjuk)' }}
        >
          {e.text}
        </text>
      ))}
    </svg>
  );
}

export default function MrrDiagram({ className, ...p }: MrrDiagramProps) {
  if (p.serie.length < 2) {
    return (
      <div className={`flex h-[176px] items-center lg:h-[270px] ${className ?? ''}`}>
        <p className="text-sm text-vagg-mjuk">Kurvan ritas när det finns två dagar med siffror från Stripe.</p>
      </div>
    );
  }
  return (
    <div className={className}>
      <Kurva {...p} matt={MOBIL} id="intakt-m" className="lg:hidden" />
      <Kurva {...p} matt={DATOR} id="intakt-d" className="hidden lg:block" />
    </div>
  );
}
