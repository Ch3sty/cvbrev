'use client';
// "Så funkar pappersvikning": ett rörligt exempel före första frågan. Eget ark
// som inte finns i banken. Texten står i HTML från början och flyttas aldrig;
// ingen rörelse förrän någon trycker, och stillbilder vid minskad rörelse.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { LosningBild, SekvensBild } from './VikPapper';
import type { ArkUtFigur, ArkVikFigur, Punkt, SpatialFigur } from './types';

export type VikForm = 'B' | 'D';

const HELT: Punkt[] = [[0, 0], [6, 0], [6, 6], [0, 6]];
const VIK: ArkVikFigur = {
  kind: 'ark-vik',
  n: 6,
  poly: HELT,
  rorlig: [[0, 0], [3, 0], [3, 6], [0, 6]],
  linje: [[3, 0], [3, 6]],
  pil: [[1.7, 3], [4.3, 3]],
};
type Ark = Pick<ArkUtFigur, 'n' | 'hal' | 'klipp'>;
export const VIK_EXEMPEL: Record<VikForm, { sekvens: SpatialFigur[]; ark: Ark }> = {
  B: {
    sekvens: [VIK, { kind: 'ark-stans', n: 6, poly: [[3, 0], [6, 0], [6, 6], [3, 6]], hal: [[1, 4]] }],
    ark: { n: 6, hal: [[1, 1], [1, 4]], klipp: [] },
  },
  D: {
    sekvens: [{ ...VIK, hal: [[1, 1], [1, 4], [4, 1]] }],
    ark: { n: 6, hal: [[1, 1], [1, 4], [4, 1]], klipp: [] },
  },
};
const TOMT: Ark = { n: 6, hal: [], klipp: [] };

const TEXT: Record<VikForm, { flik: string; steg: [string, string, string] }> = {
  B: { flik: 'Arket viks upp', steg: ['Arket viks på mitten.', 'Ett hål stansas genom båda lagren.', 'Uppvikt har arket två hål, ett på varje sida om vecket.'] },
  D: { flik: 'Arket viks ihop', steg: ['Arket har tre hål.', 'Vänster halva viks över den högra.', 'Bara hålet som går genom båda lagren är öppet. Den streckade ringen är ett täckt hål.'] },
};

const VIK_MS = 1100;
const PAUS_MS = 1100;
const SLUT = 2 * VIK_MS + 2 * PAUS_MS;
const mjuk = (x: number) => x * x * (3 - 2 * x);
const del = (ms: number, fran: number, lugn: boolean) => {
  const u = Math.min(1, Math.max(0, (ms - fran) / VIK_MS));
  return lugn ? Math.floor(u) : mjuk(u);
};

/** Bilden och steget efter ms. B: viks, stansas, viks upp. D: ligger, viks, klart. */
export function exempelLage(form: VikForm, ms: number, lugn = false): { steg: 0 | 1 | 2; bild: ReactNode } {
  const { sekvens, ark } = VIK_EXEMPEL[form];
  if (form === 'D') {
    const t = del(ms, PAUS_MS, lugn);
    return { steg: ms < PAUS_MS ? 0 : t < 1 ? 1 : 2, bild: <LosningBild form="D" sekvens={sekvens} ark={ark} t={t} /> };
  }
  const upp = VIK_MS + PAUS_MS;
  if (ms < VIK_MS) return { steg: 0, bild: <LosningBild form="D" sekvens={sekvens} ark={TOMT} t={del(ms, 0, lugn)} /> };
  if (ms < upp) return { steg: 1, bild: <SekvensBild form="B" sekvens={sekvens} i={1} /> };
  return { steg: 2, bild: <LosningBild form="B" sekvens={sekvens} ark={ark} t={del(ms, upp, lugn)} /> };
}

/** Bilden innan någon har tryckt: arket med viklinjen och pilen. */
const vilobild = (form: VikForm) => <SekvensBild form="D" sekvens={form === 'D' ? VIK_EXEMPEL.D.sekvens : [VIK]} i={0} />;

function Spelaren({ former }: { former: VikForm[] }) {
  const [form, setForm] = useState<VikForm>(former[0]);
  const [ms, setMs] = useState<number | null>(null);
  const lugn = useRef(false);
  const id = useRef(0);
  useEffect(() => () => cancelAnimationFrame(id.current), []);
  const spela = () => {
    cancelAnimationFrame(id.current);
    lugn.current = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    let start: number | null = null;
    setMs(0);
    const bild = (nu: number) => {
      start ??= nu;
      const m = Math.min(SLUT, nu - start);
      setMs(m);
      if (m < SLUT) id.current = requestAnimationFrame(bild);
    };
    id.current = requestAnimationFrame(bild);
  };
  const byt = (f: VikForm) => {
    cancelAnimationFrame(id.current);
    setMs(null);
    setForm(f);
  };
  const lage = ms === null ? null : exempelLage(form, ms, lugn.current);
  return (
    <>
      {former.length > 1 ? (
        <div role="group" aria-label="Välj exempel" className="mb-3 grid grid-cols-2 gap-1 rounded-xl bg-papper-2 p-1 sm:max-w-[320px]">
          {former.map((f) => (
            <button key={f} type="button" aria-pressed={f === form} onClick={() => byt(f)} className={`min-h-11 rounded-lg px-2 text-[14px] font-semibold ${f === form ? 'bg-papper text-ink-1 shadow-lyft' : 'text-ink-2'}`}>
              {TEXT[f].flik}
            </button>
          ))}
        </div>
      ) : null}
      <div className="flex items-start gap-4">
        <span className="block h-[124px] w-[124px] flex-shrink-0 rounded-2xl border border-kant bg-papper-2 p-1 sm:h-[156px] sm:w-[156px]">
          <svg viewBox="0 0 100 100" aria-hidden="true" className="block h-full w-full" data-exempel-bild>
            {lage ? lage.bild : vilobild(form)}
          </svg>
        </span>
        {/* Formerna ligger i samma ruta, så att bytet aldrig flyttar något (CLS 0). */}
        <span className="grid min-w-0 flex-1">
          {former.map((f) => (
            <ol key={f} aria-hidden={f !== form || undefined} className={`m-0 list-none space-y-2 p-0 [grid-area:1/1] ${f === form ? '' : 'invisible'}`}>
              {TEXT[f].steg.map((s, i) => {
                const nu = f === form && lage?.steg === i;
                return (
                  <li key={i} aria-current={nu ? 'step' : undefined} className="flex gap-2 text-[14px] leading-[19px] text-ink-1">
                    <b aria-hidden="true" className={`inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-[12px] font-semibold ${nu ? 'bg-ink-1 text-papper' : 'bg-papper-2 text-ink-2'}`}>{i + 1}</b>
                    <span>{s}</span>
                  </li>
                );
              })}
            </ol>
          ))}
        </span>
      </div>
      <button type="button" onClick={spela} className="mt-3 min-h-11 w-full rounded-xl border border-kant-stark bg-papper px-4 text-[15px] font-semibold text-ink-1 sm:w-auto sm:min-w-[200px]" data-exempel-spela>
        {ms === SLUT ? 'Visa igen' : 'Visa hur det går till'}
      </button>
    </>
  );
}

export interface VikExempelProps {
  /** Vilka riktningar testet innehåller, i den ordning de kommer. */
  former: VikForm[];
  /** Startskärmarna i appen: öppen för den som är ny på testet, annars en rad att fälla ut. */
  fallbar?: 'oppen' | 'stangd';
  className?: string;
}

export default function VikExempel({ former, fallbar, className = '' }: VikExempelProps) {
  const ram = `not-prose rounded-2xl border border-kant bg-papper text-left ${className}`;
  if (fallbar) {
    return (
      <details open={fallbar === 'oppen'} className={ram} data-vikexempel>
        <summary className="flex min-h-[52px] cursor-pointer items-center px-4 text-[15px] font-semibold text-ink-1">Så funkar pappersvikning</summary>
        <div className="px-4 pb-4">
          <Spelaren former={former} />
        </div>
      </details>
    );
  }
  return (
    <div className={`${ram} p-4`} data-vikexempel>
      <p className="m-0 mb-3 text-[15px] font-semibold leading-5 text-ink-1">Så funkar pappersvikning</p>
      <Spelaren former={former} />
    </div>
  );
}
