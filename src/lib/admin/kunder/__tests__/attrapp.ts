/**
 * En databas i minnet för rutternas tester. Kan bara det rutterna använder:
 * läsa, skriva, ändra och den unika nyckeln i admin_actions.
 */
type Rad = Record<string, unknown>

export const ADMIN = '00000000-0000-4000-8000-000000000001'
export const KUND = '00000000-0000-4000-8000-000000000002'
export const KUND2 = '00000000-0000-4000-8000-000000000003'
export const NYCKEL = 'nyckel-1234567890'

export class Databas {
  tabeller: Record<string, Rad[]> = {}
  /** Fel per tabell och handling, till exempel { 'admin_actions.insert': {...} }. */
  fel: Record<string, { message: string; code?: string }> = {}
  skrivet: { tabell: string; vad: string; rad: unknown }[] = []
  private n = 0

  from(tabell: string) {
    const rader = (this.tabeller[tabell] ??= [])
    const villkor: ((r: Rad) => boolean)[] = []
    let vad: 'select' | 'insert' | 'update' = 'select'
    let nytt: Rad | Rad[] = {}
    const kor = () => {
      const fel = this.fel[`${tabell}.${vad}`]
      if (fel) return { data: null, error: fel }
      if (vad === 'insert') {
        const nya = (Array.isArray(nytt) ? nytt : [nytt]).map((r) => ({ id: `rad-${++this.n}`, ...r }) as Rad)
        if (tabell === 'admin_actions' && nya.some((r) => rader.some((x) => x.nyckel === r.nyckel))) {
          return { data: null, error: { message: 'duplicate key', code: '23505' } }
        }
        rader.push(...nya)
        this.skrivet.push(...nya.map((rad) => ({ tabell, vad: 'insert', rad })))
        return { data: nya, error: null }
      }
      const traffar = rader.filter((r) => villkor.every((v) => v(r)))
      if (vad === 'update') {
        for (const r of traffar) Object.assign(r, nytt)
        if (traffar.length) this.skrivet.push({ tabell, vad: 'update', rad: nytt })
      }
      return { data: traffar, error: null }
    }
    const en = async () => {
      const r = kor()
      return { ...r, data: Array.isArray(r.data) ? (r.data[0] ?? null) : null }
    }
    const led = {
      select: () => led,
      insert: (r: Rad | Rad[]) => ((vad = 'insert'), (nytt = r), led),
      update: (r: Rad) => ((vad = 'update'), (nytt = r), led),
      eq: (k: string, v: unknown) => (villkor.push((r) => r[k] === v), led),
      in: (k: string, v: unknown[]) => (villkor.push((r) => v.includes(r[k])), led),
      gt: (k: string, v: string) => (villkor.push((r) => typeof r[k] === 'string' && (r[k] as string) > v), led),
      like: (k: string, v: string) => (villkor.push((r) => String(r[k] ?? '').startsWith(v.replace('%', ''))), led),
      or: () => led,
      order: () => led,
      limit: () => led,
      single: en,
      maybeSingle: en,
      then: (ok: (v: unknown) => unknown, nej?: (e: unknown) => unknown) => Promise.resolve(kor()).then(ok, nej),
    }
    return led
  }
}

export function begaran(body: unknown, huvuden: Record<string, string> = {}): Request {
  return new Request('https://admin.example/api', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', host: 'admin.example', origin: 'https://admin.example', ...huvuden },
    body: JSON.stringify(body),
  })
}

export const medId = (id: string) => ({ params: Promise.resolve({ id }) })
