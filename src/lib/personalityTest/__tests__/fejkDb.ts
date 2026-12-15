/**
 * En liten Supabase-dubbel för tester av personlighetsflödet: tabeller som
 * arrayer, filtren eq, in, is, not(…, 'is', null), order, limit, range och
 * single/maybeSingle, samt insert och update. Inget annat.
 */

type Rad = Record<string, unknown>

export function fejkDb(tabeller: Record<string, Rad[]>) {
  const logg: string[] = []
  let nyttId = 0
  function from(tabell: string) {
    const rader = (tabeller[tabell] ??= [])
    const filter: Array<(r: Rad) => boolean> = []
    let op: 'select' | 'insert' | 'update' = 'select'
    let payload: Rad | null = null
    let ordning: { k: string; asc: boolean } | null = null
    let grans: number | null = null
    const traffar = () => {
      let t = rader.filter((r) => filter.every((f) => f(r)))
      if (ordning) {
        const { k, asc } = ordning
        t = [...t].sort((a, b) => (String(a[k]) < String(b[k]) ? -1 : 1) * (asc ? 1 : -1))
      }
      return grans === null ? t : t.slice(0, grans)
    }
    const kor = (): { data: unknown; error: null } => {
      if (op === 'insert') {
        const rad = { id: `ny-${++nyttId}`, created_at: new Date().toISOString(), completed_at: null, ...payload }
        rader.push(rad)
        logg.push(`insert ${tabell}`)
        return { data: [rad], error: null }
      }
      if (op === 'update') {
        const t = traffar()
        for (const r of t) Object.assign(r, payload)
        logg.push(`update ${tabell} ${t.length}`)
        return { data: t, error: null }
      }
      return { data: traffar(), error: null }
    }
    const b: any = {
      select: () => b,
      insert: (p: Rad) => ((op = 'insert'), (payload = p), b),
      update: (p: Rad) => ((op = 'update'), (payload = p), b),
      eq: (k: string, v: unknown) => (filter.push((r) => r[k] === v), b),
      in: (k: string, v: unknown[]) => (filter.push((r) => v.includes(r[k])), b),
      is: (k: string, v: unknown) => (filter.push((r) => (r[k] ?? null) === v), b),
      not: (k: string, _op: string, v: unknown) => (filter.push((r) => (r[k] ?? null) !== v), b),
      order: (k: string, o?: { ascending?: boolean }) => ((ordning = { k, asc: o?.ascending !== false }), b),
      limit: (n: number) => ((grans = n), b),
      range: (a: number, z: number) => ((grans = z + 1), b),
      maybeSingle: async () => {
        const { data } = kor()
        return { data: (data as Rad[])[0] ?? null, error: null }
      },
      single: async () => {
        const { data } = kor()
        const r = (data as Rad[])[0]
        return r ? { data: r, error: null } : { data: null, error: { message: 'no rows' } }
      },
      then: (res: (v: unknown) => unknown, rej?: (e: unknown) => unknown) => Promise.resolve(kor()).then(res, rej),
    }
    return b
  }
  return { klient: { from, rpc: async () => ({ data: [], error: null }) } as any, tabeller, logg }
}
