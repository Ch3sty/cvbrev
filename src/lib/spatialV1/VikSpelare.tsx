'use client';
// Lösningen i rörelse: arket viks upp (form B) eller ihop (form D). Bara efter
// facit. Ingen rörelse förrän någon trycker; vid minskad rörelse byts bilden stegvis.
import { useCallback, useEffect, useRef, useState } from 'react';
import { LosningBild } from './VikPapper';
import type { ArkUtFigur, SpatialFigur } from './types';

const VIK_MS = 900;
const PAUS_MS = 450;
const mjuk = (x: number) => x * x * (3 - 2 * x);

/** Läget t efter ms millisekunder, med paus mellan vikningarna. */
export function vikTid(ms: number, antal: number, lugn = false): number {
  const i = Math.floor(ms / (VIK_MS + PAUS_MS));
  if (i >= antal) return antal;
  const u = Math.min(1, (ms - i * (VIK_MS + PAUS_MS)) / VIK_MS);
  return i + (lugn ? Math.floor(u) : mjuk(u));
}

export function useVikning(antal: number) {
  const [t, setT] = useState<number | null>(null);
  const id = useRef(0);
  const stoppa = useCallback(() => cancelAnimationFrame(id.current), []);
  useEffect(() => stoppa, [stoppa]);
  const spela = useCallback(() => {
    stoppa();
    const lugn = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    let start: number | null = null;
    setT(0);
    const bild = (nu: number) => {
      start ??= nu;
      const v = vikTid(nu - start, antal, lugn);
      setT(v);
      if (v < antal) id.current = requestAnimationFrame(bild);
    };
    id.current = requestAnimationFrame(bild);
  }, [antal, stoppa]);
  const stang = useCallback(() => {
    stoppa();
    setT(null);
  }, [stoppa]);
  return { t, klar: t === antal, spela, stang };
}

export function VikRorelse({ form, sekvens, ark, t }: { form: 'B' | 'D'; sekvens: SpatialFigur[]; ark: Pick<ArkUtFigur, 'n' | 'hal' | 'klipp'>; t: number }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="block h-full w-full" data-vik-t={Math.round(t * 100) / 100}>
      <LosningBild form={form} sekvens={sekvens} ark={ark} t={t} />
    </svg>
  );
}
export const spelaText = (form: 'B' | 'D') => (form === 'B' ? 'Vik upp arket' : 'Vik ihop arket');

/** Fristående spelare, i artiklarnas lösningar. */
export default function VikSpelare({ form, sekvens, ark }: { form: 'B' | 'D'; sekvens: SpatialFigur[]; ark: Pick<ArkUtFigur, 'n' | 'hal' | 'klipp'> }) {
  const antal = sekvens.filter((f) => f.kind === 'ark-vik').length;
  const { t, klar, spela } = useVikning(antal);
  return (
    <div className="not-prose my-4 flex flex-wrap items-center gap-4" data-vikspelare>
      <span className="block h-[180px] w-[180px] rounded-2xl border border-kant bg-papper-2 p-1">
        <VikRorelse form={form} sekvens={sekvens} ark={ark} t={t ?? 0} />
      </span>
      <button type="button" onClick={spela} className="min-h-11 rounded-xl border border-kant bg-papper px-4 text-[15px] font-semibold text-ink-1">
        {klar ? 'Spela igen' : spelaText(form)}
      </button>
    </div>
  );
}
