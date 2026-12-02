/**
 * Registreringstrattens val och cookie (docs/design/profil-registrering-spec-2026-09-24.md,
 * Del B, "Komponent-API").
 *
 * Enda källan till mappningen val → spår, paket och landning. Klientsäker och
 * serversäker: ren data och rena funktioner, ingen JSX, ingen env.
 *
 * Valet styr aldrig vad som syns (saas-leads villkor 1). Det läses bara av
 * /dashboard/valkommen, Kom igång och hemskärmens ordning.
 */

import { SALD_PLAN, isPlanKey, saljbarPlan, type PlanKey } from '@/lib/plans/plans'

export type SignupIntent = 'cv' | 'brev' | 'tester' | 'intervju' | 'jobb'

/** Ordningen i steg 1: den ordning folk söker jobb. */
export const INTENT_ORDNING: readonly SignupIntent[] = ['cv', 'brev', 'tester', 'intervju', 'jobb']

/** Ikonens namn, översatt till en komponent i ValSteg. Håller filen fri från JSX. */
export type IkonNamn = 'cv' | 'brev' | 'test' | 'intervju' | 'jobb'

export const INTENTS: Record<
  SignupIntent,
  {
    track: 'cv' | 'tester' | 'allt'
    /**
     * Paketet som säljs. Bara Jobbcoach Premium säljs (spec-rummen 17.3),
     * så det är all_month för alla val; valet styr spåret och landningen,
     * aldrig priset.
     */
    plan: PlanKey
    /** Valets verktyg, dit ett nytt konto med valet landar direkt efter kontot. */
    landning: string
    ikon: IkonNamn
  }
> = {
  cv: { track: 'cv', plan: SALD_PLAN, landning: '/dashboard/skapa-cv?fran=registrering', ikon: 'cv' },
  brev: { track: 'cv', plan: SALD_PLAN, landning: '/dashboard/skapa-brev', ikon: 'brev' },
  tester: { track: 'tester', plan: SALD_PLAN, landning: '/dashboard/tester', ikon: 'test' },
  intervju: { track: 'tester', plan: SALD_PLAN, landning: '/dashboard/intervju', ikon: 'intervju' },
  jobb: { track: 'allt', plan: SALD_PLAN, landning: '/dashboard/jobbmatchning', ikon: 'jobb' },
}

export function lasIntent(v: unknown): SignupIntent | null {
  return typeof v === 'string' && (INTENT_ORDNING as readonly string[]).includes(v)
    ? (v as SignupIntent)
    : null
}

/* ------------------------------------------------------------ ingången */

export type SignupEntry = 'header' | 'meny' | 'login' | 'verktyg' | 'pris' | 'smakprov' | 'direkt' | 'cv_prova'

const ENTRIES: readonly SignupEntry[] = ['header', 'meny', 'login', 'verktyg', 'pris', 'smakprov', 'direkt', 'cv_prova']

export function lasEntry(v: unknown): SignupEntry | null {
  return typeof v === 'string' && (ENTRIES as readonly string[]).includes(v) ? (v as SignupEntry) : null
}

/** sessionStorage-nyckeln som headern, menyn och inloggningen skriver vid klick. */
export const ENTRY_STORAGE_KEY = 'jc_signup_entry'

/* ------------------------------------------------------------ smakproven */

export type SmakprovTyp = 'intervju' | 'personlighet' | 'test' | 'draft' | 'cv_start'

export const SMAKPROV_TYPER: readonly SmakprovTyp[] = ['intervju', 'personlighet', 'test', 'draft', 'cv_start']

export interface Smakprov {
  typ: SmakprovTyp
  token: string
}

const UUID = /^[0-9a-f-]{36}$/i
/** Brevutkast och testprov bär egna tokenformer; bara säkra tecken släpps igenom. */
const TOKEN = /^[A-Za-z0-9_-]{8,128}$/
/** CV-starten är "{yrke}:{mall}". */
const CV_START = /^[a-z0-9-]{0,80}:[a-z0-9-]{1,80}$/i

export function giltigtSmakprov(typ: SmakprovTyp, token: string | null | undefined): boolean {
  if (!token) return false
  if (typ === 'intervju' || typ === 'personlighet') return UUID.test(token)
  if (typ === 'cv_start') return CV_START.test(token)
  return TOKEN.test(token) || UUID.test(token)
}

/** Första giltiga smakprovet i adressen, i samma ordning som hämtkedjan. */
export function smakprovUrParams(get: (namn: string) => string | null | undefined): Smakprov | null {
  for (const typ of ['draft', 'cv_start', 'test', 'intervju', 'personlighet'] as const) {
    const token = get(typ)
    if (token && giltigtSmakprov(typ, token)) return { typ, token }
  }
  return null
}

/* ------------------------------------------------------------ redirect */

/** Bara relativa sökvägar inom appen, aldrig protokollrelativa. */
export function sakerRedirect(raw: unknown): string | null {
  if (typeof raw !== 'string' || !raw) return null
  if (!raw.startsWith('/') || raw.startsWith('//') || raw.startsWith('/\\')) return null
  if (raw === '/dashboard' || raw === '/dashboard/' || raw.startsWith('/dashboard/valkommen')) return null
  if (raw.startsWith('/register') || raw.startsWith('/login')) return null
  return raw
}

/* ------------------------------------------------------------ cookien */

/**
 * Cookien som bär tratten genom Google och till valkommen-sidan. Namn
 * jc_signup, SameSite=Lax, Path=/, Max-Age 3600, inte httpOnly (klienten
 * skriver den före signUp och före Google). Innehåll URI-kodad JSON.
 *
 * Utöver specens tre fält bär den smakprovet, paketet och redirecten, så att
 * alla fem ingångar fungerar genom Googles redirect (designfilen: "intent,
 * entry, token-typ").
 */
export const SIGNUP_COOKIE = 'jc_signup'
export const SIGNUP_COOKIE_MAX_AGE = 3600

export interface SignupCookie {
  intent: SignupIntent | null
  entry: SignupEntry
  skipped: boolean
  /**
   * Fick hon se frågan "Vad vill du börja med?" i registreringen? Sedan
   * 2026-11-08 visas den bara via Ändra på ?borja=. Utelämnad räknas som
   * sann (cookies från före ändringen). Falsk: frågan ställs i spårvalet.
   */
  fragaVisad?: boolean
  smakprov?: Smakprov | null
  paket?: PlanKey | null
  redirect?: string | null
  /** Mejlvalet i registreringen. Utelämnat: rutan fanns inte. */
  erbjudanden?: boolean
}

export function serialiseraSignupCookie(c: SignupCookie): string {
  return encodeURIComponent(JSON.stringify(c))
}

/** Tålig mot skräp: allt ogiltigt blir null eller standardvärdet. */
export function lasSignupCookie(raw: string | null | undefined): SignupCookie | null {
  if (!raw) return null
  let data: unknown
  try {
    data = JSON.parse(decodeURIComponent(raw))
  } catch {
    try {
      data = JSON.parse(raw)
    } catch {
      return null
    }
  }
  if (!data || typeof data !== 'object' || Array.isArray(data)) return null
  const d = data as Record<string, unknown>
  const sp = d.smakprov as Record<string, unknown> | null | undefined
  const typ = sp && typeof sp.typ === 'string' && (SMAKPROV_TYPER as readonly string[]).includes(sp.typ)
    ? (sp.typ as SmakprovTyp)
    : null
  const token = sp && typeof sp.token === 'string' ? sp.token : null
  return {
    intent: lasIntent(d.intent),
    entry: lasEntry(d.entry) ?? 'direkt',
    skipped: d.skipped === true,
    ...(d.fragaVisad === false ? { fragaVisad: false } : {}),
    smakprov: typ && token && giltigtSmakprov(typ, token) ? { typ, token } : null,
    paket: isPlanKey(d.paket) ? d.paket : null,
    redirect: sakerRedirect(d.redirect),
    ...(typeof d.erbjudanden === 'boolean' ? { erbjudanden: d.erbjudanden } : {}),
  }
}

/** Skriver cookien i webbläsaren. Tyst om document saknas. */
export function skrivSignupCookie(c: SignupCookie): void {
  if (typeof document === 'undefined') return
  const secure = typeof location !== 'undefined' && location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${SIGNUP_COOKIE}=${serialiseraSignupCookie(c)}; Path=/; Max-Age=${SIGNUP_COOKIE_MAX_AGE}; SameSite=Lax${secure}`
}

export function rensaSignupCookie(): void {
  if (typeof document === 'undefined') return
  document.cookie = `${SIGNUP_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`
}

/* ------------------------------------------------------------ registreringens läge */

export type RegisterLage = 'tratt' | 'konto' | 'smakprov' | 'paket' | 'redirect'

export interface RegisterIngang {
  lage: RegisterLage
  intent: SignupIntent | null
  smakprov: Smakprov | null
  paket: PlanKey | null
  redirect: string | null
}

/**
 * Landningstabellen för /register (designfilen, "Samma adress, fler vägar
 * in"). Smakprov går före allt: hon var mitt i något. Sedan redirect, paket,
 * valet ur ?borja= och sist den bara tratten.
 */
export function registerIngang(get: (namn: string) => string | null | undefined): RegisterIngang {
  const smakprov = smakprovUrParams(get)
  const redirect = sakerRedirect(get('redirect'))
  const paketRaw = get('paket')
  const paket = isPlanKey(paketRaw) ? paketRaw : null
  const intent = lasIntent(get('borja'))
  const lage: RegisterLage = smakprov
    ? 'smakprov'
    : redirect
      ? 'redirect'
      : paket
        ? 'paket'
        : intent
          ? 'konto'
          : 'tratt'
  return { lage, intent: lage === 'konto' || lage === 'tratt' ? intent : null, smakprov, paket, redirect }
}

/** Ingången utan sessionStorage: adressen och föregående sida. */
export function harledEntry(
  ingang: Pick<RegisterIngang, 'lage'>,
  sparad: string | null,
  referrerPath: string | null
): SignupEntry {
  if (ingang.lage === 'smakprov') return 'smakprov'
  if (ingang.lage === 'paket') return 'pris'
  if (ingang.lage === 'konto') return 'verktyg'
  const s = lasEntry(sparad)
  if (s) return s
  if (referrerPath) {
    if (referrerPath.startsWith('/verktyg') || referrerPath.startsWith('/cv-mallar')) return 'verktyg'
    if (referrerPath.startsWith('/priser')) return 'pris'
    if (referrerPath.startsWith('/login')) return 'login'
  }
  return 'direkt'
}

/* ------------------------------------------------------------ valkommen */

/**
 * Parametern som öppnade frågan "Vad vill du börja med?" i spårvalet
 * (släpp 3, 2026-12-02 11.45). Frågan är borttagen samma dag
 * (beslut-landning-utan-fraga); valj-spar/page.tsx skickar adresser med
 * ?fraga=1 utan paket och plats vidare till hemskärmen.
 */
export const FRAGA_PARAM = 'fraga'

/** Hemskärmen, dit ett nytt konto utan val och utan testsignal landar. */
export const HEM_PATH = '/dashboard'

export type Landningsgren =
  | { via: 'redirect'; destination: string }
  | { via: 'paket'; destination: string }
  | { via: 'val'; intent: SignupIntent; destination: string }
  | { via: 'kalla'; destination: string }
  | { via: 'hem'; destination: string }

/** Det vi vet om besökaren före kontot utan att ha frågat (beslut-landning-utan-fraga avsnitt 1). */
export interface LandningsKant {
  /**
   * Hon kom för testerna: ett valt test i jc_provkalla, attributionens
   * landing_cluster test, eller en landing_path under /verktyg/rekryteringstester.
   */
  testKalla?: boolean
}

/**
 * Vart valkommen-sidan skickar ett nytt konto när hämtkedjan inte gav något
 * (beslut-landning-utan-fraga 2026-12-02; registreringens steg 3 och
 * frågan "Vad vill du börja med?" är borta):
 *
 *   redirect  dit hon bad om att komma
 *   paket     köpsteget, bara för den som bett om köp (?paket=)
 *   val       valets verktyg direkt (?borja=, valt genom klicket)
 *   kalla     testerna, när vi redan vet att hon kom för dem
 *   hem       hemskärmen, för alla andra
 *
 * Ingen fråga och ingen prisskärm för den som inte bett om köp. Grenarna
 * kalla och hem sparar inget val: hon har inte valt.
 */
export function landningsgren(c: SignupCookie | null, sparvalPath: string, kant: LandningsKant = {}): Landningsgren {
  if (c?.redirect) return { via: 'redirect', destination: c.redirect }
  if (c?.paket) {
    // Ett osålt paket i en gammal länk leder till det som säljs. Platsen
    // följer med till kassan: prissidan om hon kom därifrån, annars
    // registreringen.
    const plats = c.entry === 'pris' ? 'priser' : 'registrering'
    return {
      via: 'paket',
      destination: `${sparvalPath}?paket=${saljbarPlan(c.paket)}&steg=kop&plats=${plats}`,
    }
  }
  if (c?.intent) return { via: 'val', intent: c.intent, destination: INTENTS[c.intent].landning }
  if (kant.testKalla) return { via: 'kalla', destination: INTENTS.tester.landning }
  return { via: 'hem', destination: HEM_PATH }
}

/* ------------------------------------------------------------ Google-callbacken */

/**
 * Vart /auth/callback skickar efter Googles redirect. Nytt konto: alltid
 * valkommen-sidan när next är /dashboard eller valkommen, annars next (hon
 * bad om en sida). Befintligt konto som kom från registreringen (next är
 * valkommen): till valkommen bara om ett smakprov väntar på att hämtas hem,
 * annars dit cookien säger, annars hemskärmen.
 */
export function googleCallbackMal(input: {
  isNewAccount: boolean
  next: string
  cookie: SignupCookie | null
  valkommenPath: string
}): string {
  const { isNewAccount, next, cookie, valkommenPath } = input
  const tillValkommen = next === '/dashboard' || next === valkommenPath
  if (isNewAccount) return tillValkommen ? valkommenPath : next
  if (next !== valkommenPath) return next
  if (cookie?.smakprov) return valkommenPath
  return cookie?.redirect ?? '/dashboard'
}

/* ------------------------------------------------------------ redan inloggad */

/**
 * Vart /register skickar den som redan är inloggad (H3, 2026-11-14). Sex av
 * tio misslyckade lösenordsregistreringar på 28 dagar var samma inloggade
 * konto som fick formuläret efter provet och skrev in sin egen adress
 * (user_already_exists). Formuläret visas därför bara för den som inte är
 * inloggad, och den inloggade går dit registreringen ändå skulle leda:
 * smakprovet hämtas hem på valkommen-sidan, annars redirecten, köpsteget,
 * valets verktyg eller hemskärmen.
 */
export function inloggadFranRegister(
  ingang: Pick<RegisterIngang, 'smakprov' | 'redirect' | 'paket' | 'intent'>,
  vagar: { valkommenPath: string; sparvalPath: string }
): string {
  const { smakprov, redirect, paket, intent } = ingang
  if (smakprov) return `${vagar.valkommenPath}?${smakprov.typ}=${encodeURIComponent(smakprov.token)}`
  if (redirect) return redirect
  if (paket) return `${vagar.sparvalPath}?paket=${encodeURIComponent(paket)}&steg=kop`
  if (intent) return INTENTS[intent].landning
  return '/dashboard'
}
