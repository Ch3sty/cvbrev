'use client';
// Tärningarnas genomgång: vridningen (eller vikningen) på det mörka brädet och
// metodens tre steg. Samma delar i testet, "Så funkar tärningarna" och
// artiklarnas lösningar. Visas bara efter svaret, eller för egna exempel.
//
// Scenen och stegen står på olika ställen (brädet och domen), så läget delas
// per uppgift i en liten lagring i modulen. All text räknas ur tärningarna.
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import {
  RUNT_HORNET, TRE_PAR, VRIDNINGAR, beskrivNat, beskrivTarning, delvis, forklara, forklaraNat, gemensamma, iKropp, kanVaraLika,
  krockar, ritaKropp, ritaVikning, rorelse, vikIhop, vy, type Metod, type Sida, type Ton, type Vy,
} from './tarning';
import type { KubNatCell, SpatialFigur, VisadSpatial } from './types';

/** En jämförelse: tärningen (eller den utvikta) som rör sig, och den den jämförs med. */
export interface TarningPar {
  a: Vy | KubNatCell[];
  b: Vy;
  A: string;
  B: string;
  /** Knappens text när det finns flera jämförelser: "1 och 2: olika". */
  flik: string;
}

type Visad = Pick<VisadSpatial, 'tarning' | 'referens' | 'options'>;
const BOKSTAV = 'ABCD';
/** Frågan är en tärningsfråga som genomgången kan visa, även de äldre med fyra svar. */
export const arTarning = (v: Visad) => !!v.tarning || v.referens?.kind === 'kub';

export function tarningPar(v: Visad, ratt: number): TarningPar[] {
  const r = v.referens;
  if (r?.kind === 'kub-rad')
    return (r.vyer.length === 2 ? [TRE_PAR[0]] : TRE_PAR).map(([i, j]) => ({
      a: r.vyer[i], b: r.vyer[j], A: `tärning ${i + 1}`, B: `tärning ${j + 1}`,
      flik: `${i + 1} och ${j + 1}: ${kanVaraLika(r.vyer[i], r.vyer[j]) ? 'kan vara lika' : 'olika'}`,
    }));
  if (r?.kind !== 'kub' && r?.kind !== 'kub-nat') return [];
  return (v.options as SpatialFigur[]).flatMap((o, i) =>
    o.kind === 'kub'
      ? [{ a: r.kind === 'kub' ? r : r.celler, b: o, A: r.kind === 'kub' ? 'den första' : 'utvikt', B: `alternativ ${BOKSTAV[i]}`, flik: `${BOKSTAV[i]}: ${i === ratt ? 'rätt' : 'fel'}` }]
      : []
  );
}

/** Jämförelsen som visas först: hennes svar när det går att peka på, annars den rätta. */
export function startPar(v: Visad, valt: number | null, ratt: number): number {
  if (v.tarning === 'par') return 0;
  if (v.tarning === 'tre') return ratt < 3 ? ratt : valt !== null && valt < 3 ? valt : 0;
  return valt ?? ratt;
}

interface Rorelse { nat: KubNatCell[] | null; f: Metod; Q: ReturnType<typeof rorelse>['Q']; kropp: Sida[]; lika: Ton; krock: Ton; gissad: boolean }
export function berakna(p: TarningPar): Rorelse {
  const nat = Array.isArray(p.a) ? p.a : null;
  const n = nat ? forklaraNat(nat, p.b, p.B) : null;
  const m = n ? { Q: n.Q, kropp: vikIhop(nat!) } : rorelse(p.a as Vy, p.b);
  const f = n ?? forklara(p.a as Vy, p.b, p.A, p.B);
  return { nat, f, ...m, lika: Object.fromEntries(f.gemensamma.map((s) => [s, 'lika'])), krock: krockar(m.kropp, m.Q, p.b), gissad: m.kropp.some((x) => x.gissad) };
}

/* ------------------------------------------------------------------- Läget */

interface Lage { par: number | null; steg: number | null; spela: boolean; varv: number }
const TOMT: Lage = { par: null, steg: null, spela: false, varv: 0 };
const lagen = new Map<string, Lage>();
const lyssnare = new Set<() => void>();
const prenumerera = (f: () => void) => {
  lyssnare.add(f);
  return () => void lyssnare.delete(f);
};
const satt = (nyckel: string, del: Partial<Lage>) => {
  const l = lagen.get(nyckel) ?? TOMT;
  lagen.set(nyckel, { ...l, ...del, varv: l.varv + 1 });
  lyssnare.forEach((f) => f());
};
const useLage = (nyckel: string) => useSyncExternalStore(prenumerera, () => lagen.get(nyckel) ?? TOMT, () => TOMT);

/* ------------------------------------------------------------------ Bilden */

/** En tärning i eget svg-skal, ur ritarens färdiga markup. */
export function TarningSvg({ html, text, className = '' }: { html: string; text: string; className?: string }) {
  return <svg viewBox="0 0 100 100" role="img" aria-label={text} className={`block h-full w-full overflow-visible ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}

const stor = (t: string) => t[0].toUpperCase() + t.slice(1);
const mjuk = (x: number) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2);

export interface TarningVal {
  nyckel: string;
  par: TarningPar[];
  start: number;
}

/**
 * Brädets innehåll efter svaret: de två tärningarna, knappen och reglaget.
 * `ytan` ger bildytans mått, så att bytet från frågan inte flyttar något.
 * `auto` spelar en gång när scenen dyker upp (direkt efter svaret).
 */
export function TarningScen({ nyckel, par, start, auto = false, ytan = '' }: TarningVal & { auto?: boolean; ytan?: string }) {
  const lage = useLage(nyckel);
  const p = par[lage.par ?? start] ?? par[0];
  const m = useMemo(() => berakna(p), [p]);
  const [t, setT] = useState(0);
  const ram = useRef(0);
  const drag = useRef<{ x: number; t: number } | null>(null);
  const verb = m.nat ? 'Vik ihop' : 'Vrid';

  const stoppa = useCallback(() => cancelAnimationFrame(ram.current), []);
  const spela = useCallback(() => {
    stoppa();
    if (typeof matchMedia !== 'function' || matchMedia('(prefers-reduced-motion: reduce)').matches) return setT(1);
    let fran: number | null = null;
    const tid = m.nat ? 2600 : 1900;
    const bild = (nu: number) => {
      fran ??= nu;
      const x = Math.min(1, (nu - fran) / tid);
      setT(mjuk(x));
      if (x < 1) ram.current = requestAnimationFrame(bild);
    };
    setT(0);
    ram.current = requestAnimationFrame(bild);
  }, [m, stoppa]);

  useEffect(() => {
    if (lage.steg !== null) {
      stoppa();
      setT(m.nat ? 1 : 0);
    } else if (lage.spela || (auto && lage.varv === 0)) spela();
    return stoppa;
    // Spelas om när hon väljer jämförelse eller steg, inte när auto ändras.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nyckel, lage.varv]);
  useEffect(() => () => void lagen.delete(nyckel), [nyckel]);

  const slut = t > 0.995;
  const fel: Ton = Object.fromEntries(m.f.brott.map((s) => [s, 'fel']));
  const steg = lage.steg;
  let ton: Ton = slut ? { ...m.lika, ...m.krock } : m.lika;
  let bage = '';
  if (steg !== null) {
    const sista = steg === m.f.steg.length - 1;
    ton = !m.nat && sista && steg > 0 && !m.f.lika ? { ...m.lika, ...fel } : ton;
    if (steg === 1 && gemensamma(m.nat ? vy(m.kropp, m.Q) : (p.a as Vy), p.b).length > 1) bage = RUNT_HORNET;
  }
  const flytta = (v: number) => {
    stoppa();
    if (steg !== null) satt(nyckel, { steg: null, spela: false });
    setT(v);
  };
  const a = m.nat ? ritaVikning(m.nat, m.Q, t, ton) : ritaKropp(m.kropp, delvis(m.Q, t), ton);
  return (
    <div data-tarning-scen data-t={Math.round(t * 100) / 100}>
      <div className={`flex items-center justify-center gap-1 ${ytan}`}>
        <figure
          className={`m-0 min-w-0 cursor-grab touch-pan-y select-none ${m.nat ? 'flex-[1.15]' : 'flex-1'}`}
          onPointerDown={(e) => {
            drag.current = { x: e.clientX, t };
            e.currentTarget.setPointerCapture?.(e.pointerId);
          }}
          onPointerMove={(e) => {
            const d = drag.current;
            if (d && Math.abs(e.clientX - d.x) > 3) flytta(Math.max(0, Math.min(1, d.t + (e.clientX - d.x) / 180)));
          }}
          onPointerUp={() => (drag.current = null)}
          onPointerCancel={() => (drag.current = null)}
        >
          <span className="mx-auto block aspect-square max-h-full w-full max-w-[250px]">
            <TarningSvg html={a + (t === 0 || m.nat ? bage : '')} text={m.nat ? beskrivNat(m.nat) : beskrivTarning(p.a as Vy)} />
          </span>
          <figcaption className="tarn-namn">{stor(p.A)}</figcaption>
        </figure>
        <figure className="m-0 min-w-0 flex-1">
          <span className="mx-auto block aspect-square max-h-full w-full max-w-[250px]">
            <TarningSvg html={ritaKropp(iKropp(p.b), undefined, ton) + bage} text={beskrivTarning(p.b)} />
          </span>
          <figcaption className="tarn-namn">{stor(p.B)}</figcaption>
        </figure>
      </div>
      <div className={`flex h-11 items-center gap-3 ${ytan ? '' : 'mt-2'}`}>
        <button type="button" className="tarn-knapp" onClick={() => (lage.steg !== null ? satt(nyckel, { steg: null, spela: true }) : spela())} data-tarning-spela>
          {slut ? `${verb} igen` : verb}
        </button>
        <input type="range" min={0} max={100} value={Math.round(t * 100)} onChange={(e) => flytta(Number(e.target.value) / 100)} aria-label={`${verb} ${p.A}`} className="tarn-reglage" />
      </div>
    </div>
  );
}

/** Metodens steg i ord. Ett tryck visar steget på tärningarna. */
export function TarningSteg({ nyckel, par, start }: TarningVal) {
  const lage = useLage(nyckel);
  const nu = lage.par ?? start;
  const m = useMemo(() => berakna(par[nu] ?? par[0]), [par, nu]);
  return (
    <div className="flex flex-col" data-tarning-steg>
      {par.length > 1 ? (
        <div role="group" aria-label="Jämför" className="mb-2 flex flex-wrap gap-1.5">
          {par.map((p, i) => (
            <button key={i} type="button" aria-pressed={i === nu} onClick={() => satt(nyckel, { par: i, steg: null, spela: true })} className="tarn-flik">
              {p.flik}
            </button>
          ))}
        </div>
      ) : null}
      <ol className="m-0 grid list-none gap-1 p-0">
        {m.f.steg.map(([rubrik, text], i) => (
          <li key={i} className="m-0">
            <button type="button" aria-pressed={lage.steg === i} onClick={() => satt(nyckel, { steg: i })} className="tarn-steg">
              <b>{rubrik}</b>
              <span>{text}</span>
            </button>
          </li>
        ))}
      </ol>
      <p className="m-0 mt-1.5 px-3 text-[15px] font-bold leading-[21px]" data-tarning-slut={m.f.lika ? 'lika' : 'olika'}>
        {m.f.slut}
      </p>
      {m.gissad ? <p className="m-0 mt-1 px-3 text-[13px] leading-[18px] opacity-80">Bleka symboler är sidor som ingen av bilderna visar. De är bara exempel.</p> : null}
    </div>
  );
}

/** Brädet och stegen tillsammans, där de inte har egna platser. */
export function TarningGenomgang({ auto = false, brett = false, ...val }: TarningVal & { auto?: boolean; brett?: boolean }) {
  return (
    <div className={`not-prose grid gap-3 text-ink-1 ${brett ? 'sm:grid-cols-2 sm:items-center sm:gap-5' : ''}`} data-tarning-genomgang>
      <div className="tarn-brade">
        <TarningScen {...val} auto={auto} />
      </div>
      <TarningSteg {...val} />
    </div>
  );
}

/* --------------------------------------------------- Exemplet före provet */

const K = (symbol: Sida['s'], riktning: 0 | 1 | 2 | 3 = 0) => ({ symbol, riktning });
const EX_A: Vy = { t: K('pil', 3), r: K('ring'), l: K('fkvadrat') };
/** Egen tärning, finns inte i banken. */
const EX_KROPP: Sida[] = [
  ...iKropp(EX_A),
  { n: [0, 0, -1], s: 'kors', upp: [1, 0, 0] },
  { n: [1, 0, 0], s: 'triangel', upp: [0, 0, 1] },
  { n: [0, 1, 0], s: 'prick', upp: [0, 0, 1] },
];
const EX_Q = VRIDNINGAR.find((Q) => gemensamma(EX_A, vy(EX_KROPP, Q)).join() === 'pil,ring')!;
export const TARNING_EXEMPEL: TarningPar[] = [{ a: EX_A, b: vy(EX_KROPP, EX_Q), A: 'tärning 1', B: 'tärning 2', flik: '' }];

export interface TarningExempelProps {
  fallbar?: 'oppen' | 'stangd';
  className?: string;
}

/** "Så funkar tärningarna": samma tre steg varje gång, innan första frågan. */
export default function TarningExempel({ fallbar, className = '' }: TarningExempelProps) {
  const ram = `not-prose rounded-2xl border border-kant bg-papper text-left ${className}`;
  const rubrik = 'Så funkar tärningarna';
  const kropp: ReactNode = (
    <>
      <p className="m-0 mb-3 text-[14px] leading-[20px] text-ink-2">Varje tärning har sex olika symboler. Du ser tre av dem. Gå igenom samma tre steg varje gång.</p>
      <TarningGenomgang nyckel="exempel" par={TARNING_EXEMPEL} start={0} brett />
    </>
  );
  if (fallbar)
    return (
      <details open={fallbar === 'oppen'} className={ram} data-tarningexempel>
        <summary className="flex min-h-[52px] cursor-pointer items-center px-4 text-[15px] font-semibold text-ink-1">{rubrik}</summary>
        <div className="px-4 pb-4">{kropp}</div>
      </details>
    );
  return (
    <div className={`${ram} p-4`} data-tarningexempel>
      <p className="m-0 mb-1 text-[15px] font-semibold leading-5 text-ink-1">{rubrik}</p>
      {kropp}
    </div>
  );
}
