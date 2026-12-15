/** "Personlighetsrapport-2026-12-14.pdf": datumet i svensk tid, aldrig namnet (spec P5). */
export function rapportFilnamn(iso: string | null, nu: Date = new Date()): string {
  const d = iso ? new Date(iso) : nu
  const dag = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Stockholm', year: 'numeric', month: '2-digit', day: '2-digit' }).format(
    Number.isNaN(d.getTime()) ? nu : d
  )
  return `Personlighetsrapport-${dag}.pdf`
}
