'use client';

/**
 * Profilen mot de sex kravprofilerna i hela testets resultat (plan
 * personlighetstest 8.1, svepet 2026-12-14). Samma kravprofiler och samma
 * utfall i ord som i det hämtade provet (kravUtfall i smakprov-tolkning), på
 * samma BigFiveScores. Aldrig procent.
 */
import { Briefcase } from '@/components/illustrations/RumIkoner';
import { KRAVPROFILER, kravUtfall } from '@/lib/personlighet/smakprov-tolkning';
import type { BigFiveScores } from '@/lib/personalityTest/types';

export default function KravprofilerCard({ scores }: { scores: BigFiveScores }) {
  return (
    <section className="steg s3 overflow-hidden rounded-2xl border border-kant bg-papper" data-kravprofiler>
      <div className="p-5 sm:p-7">
        <div className="mb-4 flex items-start gap-3">
          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-papper-2 text-ink-1">
            <Briefcase className="h-5 w-5" strokeWidth={2.25} />
          </div>
          <div>
            <div className="mb-0.5 text-ey uppercase text-ink-3">Profilen mot sex kravprofiler</div>
            <h2 className="font-display text-lg font-bold leading-tight text-ink-1 sm:text-xl">
              Så möter profilen vanliga roller
            </h2>
          </div>
        </div>

        <ul className="divide-y divide-kant">
          {KRAVPROFILER.map((k) => (
            <li key={k.namn} className="py-3">
              <p className="text-sm font-semibold text-ink-1 sm:text-base">{k.namn}</p>
              <p className="text-xs text-ink-3 sm:text-sm">{k.vagerTungt}</p>
              <p className="mt-1 text-sm font-medium text-ink-1">{kravUtfall(scores, k)}</p>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs leading-relaxed text-ink-3 sm:text-sm">
          Där profilen inte möter kravet kommer ofta en fråga på intervjun. Det är inget hinder, men ha ett exempel redo.
        </p>
      </div>
    </section>
  );
}
