// Ritaren för vikt papper. Hål och klipp är riktiga öppningar (evenodd), så att
// ytan bakom syns i alla teman. Färgerna kommer ur --pap-* med reservvärden.
import React from 'react';
import { arketVid, genomAlla, halRand, halmitt, heltArk, inomPoly, kanter, ruthorn, vikningar, type Lager } from './vikt';
import type { ArkStansFigur, ArkUtFigur, ArkVikFigur, Punkt, Ruta, SpatialFigur } from './types';

const M = 9; // luften runt arket i viewBox 100
const r2 = (x: number) => Math.round(x * 100) / 100;
export const papperSkala = (n: number) => (100 - 2 * M) / n;
export const papperPunkt = (n: number) => (p: Punkt): Punkt => [r2(M + p[0] * papperSkala(n)), r2(M + p[1] * papperSkala(n))];
export const papperHalR = (n: number) => (n > 4 ? 4 : 5.2);
/** Få och långa streck, jämnt delade runt ringen, så att den syns också när bilden är liten. */
const ringStreck = (radie: number) => {
  const varv = 2 * Math.PI * radie;
  const del = varv / Math.round(varv / 4.6);
  return `${r2(del * 0.6)} ${r2(del * 0.4)}`;
};
const FRAM = 'var(--pap-fram, #FFFFFF)';
const BAK = 'var(--pap-bak, #AAB4EE)';
const INK = 'var(--pap-ink, #1B2246)';
const STRECK = 'var(--pap-streck, #8E98D8)';
const TACKT = 'var(--pap-tackt, #1B2246)';
const PIL = 'var(--pap-pil, #E8590C)';

export function PapperFigur({ n, lager, linje, pil, plats = true }: { n: number; lager: Lager[]; linje?: [Punkt, Punkt]; pil?: [Punkt, Punkt]; plats?: boolean }) {
  const t = papperPunkt(n);
  const r = papperHalR(n) / papperSkala(n);
  const rorelse = lager.some((o) => o.vands);
  const bana = (P: Punkt[]) => `M${P.map((p) => t(p).join(' ')).join('L')}Z`;
  return (
    <>
      {plats ? <rect x={M} y={M} width={100 - 2 * M} height={100 - 2 * M} fill="none" stroke={STRECK} strokeWidth={1.6} strokeDasharray="3.4 3.4" /> : null}
      {lager.map((o, i) => {
        // I vila är ett hål öppet bara när det går genom alla lager; annars täcks det och ritas som en streckad ring utan öppning.
        const oppna = o.hal.filter((h) => rorelse || genomAlla(lager, h));
        const rander = oppna.map((h) => bana(halRand(o, h, r))).join('');
        return (
          <React.Fragment key={i}>
            <path d={[bana(o.poly), ...o.klipp.map(bana), rander].join('')} fill={o.bak ? BAK : FRAM} fillRule="evenodd" />
            <path d={kanter(o).map(([a, b]) => `M${t(a).join(' ')}L${t(b).join(' ')}`).join('')} fill="none" stroke={INK} strokeWidth={2.2} strokeLinecap="round" />
            {o.hal.map((h, j) =>
              oppna.includes(h) ? (
                <path key={j} d={bana(halRand(o, h, r))} fill="none" stroke={INK} strokeWidth={1.8} strokeLinejoin="round" data-hal="genom" />
              ) : (
                <circle key={j} cx={t(h)[0]} cy={t(h)[1]} r={papperHalR(n) - 0.4} fill="none" stroke={TACKT} strokeWidth={1.8} strokeDasharray={ringStreck(papperHalR(n) - 0.4)} data-hal="tackt" />
              )
            )}
          </React.Fragment>
        );
      })}
      {linje ? <line x1={t(linje[0])[0]} y1={t(linje[0])[1]} x2={t(linje[1])[0]} y2={t(linje[1])[1]} stroke={PIL} strokeWidth={2.2} strokeDasharray="4 3" /> : null}
      {pil ? <Pil pil={pil} n={n} undvik={lager.flatMap((o) => o.hal)} /> : null}
    </>
  );
}

/** Pilen i en båge åt den sida där den inte korsar något hål, annars rak. */
function Pil({ pil, n, undvik }: { pil: [Punkt, Punkt]; n: number; undvik: Punkt[] }) {
  const t = papperPunkt(n);
  const [a, b] = pil.map(t);
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const hal = undvik.map(t);
  const q = (B: number): Punkt => [(a[0] + b[0]) / 2 - dy * B, (a[1] + b[1]) / 2 + dx * B];
  const fri = (B: number) => {
    const c = q(B);
    let min = Infinity;
    for (let i = 0; i <= 20; i++) {
      const u = i / 20;
      const p = [(1 - u) ** 2 * a[0] + 2 * u * (1 - u) * c[0] + u * u * b[0], (1 - u) ** 2 * a[1] + 2 * u * (1 - u) * c[1] + u * u * b[1]];
      for (const h of hal) min = Math.min(min, Math.hypot(p[0] - h[0], p[1] - h[1]));
    }
    return min;
  };
  const B = [0.28, -0.28, 0].map((x) => ({ x, d: fri(x) })).sort((u, v) => Number(v.d > 9) - Number(u.d > 9) || 0)[0].x;
  const c = q(B);
  const l = Math.hypot(b[0] - c[0], b[1] - c[1]);
  const u: Punkt = [(b[0] - c[0]) / l, (b[1] - c[1]) / l];
  const e: Punkt = [b[0] - u[0] * 6, b[1] - u[1] * 6];
  return (
    <>
      <path d={`M${a.join(' ')}Q${c.map(r2).join(' ')} ${e.map(r2).join(' ')}`} fill="none" stroke={PIL} strokeWidth={3} strokeLinecap="round" />
      <path d={`M${b.join(' ')}L${r2(e[0] - u[1] * 4.6)} ${r2(e[1] + u[0] * 4.6)}L${r2(e[0] + u[1] * 4.6)} ${r2(e[1] - u[0] * 4.6)}Z`} fill={PIL} stroke={PIL} strokeWidth={1} strokeLinejoin="round" />
    </>
  );
}

const medOppningar = (L: Lager[], hal: Ruta[] = [], klipp: Ruta[] = []): Lager[] =>
  L.map((o) => ({ ...o, hal: hal.map(halmitt).filter((h) => inomPoly(o.poly, h)), klipp: klipp.filter((k) => inomPoly(o.poly, halmitt(k))).map(ruthorn) }));


/**
 * Sekvensen i uppgiften, en bild per ruta. Form B: resultatet av varje vikning,
 * sist det stansade arket. Form D: läget före varje vikning med viklinjen;
 * hålen bara i den första bilden, som i dag, så att svaret inte avslöjas.
 */
export function SekvensBild({ form, sekvens, i }: { form: 'B' | 'D'; sekvens: SpatialFigur[]; i: number }) {
  const f = sekvens[i] as ArkVikFigur | ArkStansFigur;
  const vik = vikningar(sekvens);
  const tomt = heltArk(f.n);
  if (form === 'D') {
    const v = f as ArkVikFigur;
    return <PapperFigur n={v.n} lager={medOppningar(arketVid(tomt, vik, i), v.hal, v.klipp)} linje={v.linje} pil={v.pil} />;
  }
  if (f.kind === 'ark-vik') return <PapperFigur n={f.n} lager={arketVid(tomt, vik, i + 1)} pil={f.pil} />;
  return <PapperFigur n={f.n} lager={medOppningar(arketVid(tomt, vik, vik.length), f.hal, f.klipp)} />;
}

/** Lösningen vid tiden t: form B viks upp (0 vikt, sist helt ark), form D viks ihop. */
export function LosningBild({ form, sekvens, ark, t }: { form: 'B' | 'D'; sekvens: SpatialFigur[]; ark: Pick<ArkUtFigur, 'n' | 'hal' | 'klipp'>; t: number }) {
  const vik = vikningar(sekvens);
  return <PapperFigur n={ark.n} lager={arketVid(heltArk(ark.n, ark.hal, ark.klipp), vik, form === 'B' ? vik.length - t : t)} />;
}
