// src/lib/email/resendTakt.ts
// Takten mot Resend för enskilda sändningar i morgonkörningen.
//
// Resend tar emot högst tio anrop i sekunden per konto. Runnern skickade tio
// rader åt gången med Promise.all, och nästa omgång startade så fort den
// förra var klar. 2026-12-02 föll fem schemalagda mejl (komigang och
// pass_dag2) med "Too many requests. You can only make 10 requests per
// second", och 2026-12-01 ett dagen_fore_provet. Två skydd:
//
//   1. skapaTakt: ett lägsta mellanrum mellan två sändningar, delat av alla
//      parallella rader i körningen. 200 ms ger högst fem i sekunden, hälften
//      av gränsen, så att utskick från appen samma sekund ryms.
//   2. skickaMedForsok: ett svar med hastighetsgränsen prövas igen efter en
//      kort väntan, högst två gånger. Andra fel prövas inte igen här; raden
//      står kvar med attempts och last_error som förut.

const vanta = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

/** Mellanrummet mellan två enskilda sändningar i morgonkörningen. */
export const SANDNING_MELLANRUM_MS = 200;
/** Nya försök när Resend svarar med hastighetsgränsen. */
export const HASTIGHET_NYA_FORSOK = 2;
/** Väntan före ett nytt försök; gränsen gäller per sekund. */
export const HASTIGHET_VANTAN_MS = 1100;

/** Är felet Resends hastighetsgräns (429)? */
export function arHastighetsfel(error: any): boolean {
  if (!error) return false;
  if (error.statusCode === 429 || error.name === 'rate_limit_exceeded') return true;
  return typeof error.message === 'string' && /too many requests/i.test(error.message);
}

/**
 * En takt som släpper fram ett anrop i taget med minst `mellanrumMs` mellan
 * starterna, även när anropen kommer parallellt. Varje anrop väntar på sin
 * egen tid i kön.
 */
export function skapaTakt(mellanrumMs: number): () => Promise<void> {
  let nasta = 0;
  return async () => {
    const nu = Date.now();
    const min = Math.max(nu, nasta);
    nasta = min + mellanrumMs;
    if (min > nu) await vanta(min - nu);
  };
}

/**
 * Kör sändningen och prövar igen efter en kort väntan om svaret är
 * hastighetsgränsen. Svarar med det sista svaret, lyckat eller inte.
 */
export async function skickaMedForsok<T extends { error: any }>(
  skicka: () => Promise<T>,
  opts: { nyaForsok?: number; vantanMs?: number; takt?: () => Promise<void> } = {}
): Promise<T> {
  const nyaForsok = opts.nyaForsok ?? HASTIGHET_NYA_FORSOK;
  const vantanMs = opts.vantanMs ?? HASTIGHET_VANTAN_MS;
  let svar: T | undefined;
  for (let forsok = 0; forsok <= nyaForsok; forsok++) {
    if (forsok > 0) await vanta(vantanMs);
    if (opts.takt) await opts.takt();
    svar = await skicka();
    if (!arHastighetsfel(svar.error)) return svar;
  }
  return svar as T;
}
