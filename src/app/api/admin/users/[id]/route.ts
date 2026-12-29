/**
 * DELETE /api/admin/users/[id] { nyckel, epost }
 *
 * Tar bort ett konto för gott, samma väg som när användaren raderar sig
 * själv (raderaKonto): prenumerationen avslutas i Stripe först, sedan filer,
 * rader och kontot. Svarar inte Stripe rörs ingenting, så att ingen
 * fortsätter betala för ett konto som inte finns.
 *
 * epost är adressen adminen skrev i dialogen och jämförs här, inte bara i
 * webbläsaren. Ett konto utan adress bekräftas med kontots första åtta tecken.
 */
import { NextResponse, type NextRequest } from 'next/server'
import { medLogg } from '@/lib/admin/atgardslogg.server'
import { rensaAdminCache } from '@/lib/admin/kunder/cache.server'
import { fel, kundVakt, loggFel } from '@/lib/admin/kunder/rutt.server'
import { raderaKonto, type RaderaResultat } from '@/lib/konto/raderaKonto.server'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const v = await kundVakt(request, params)
  if (!v.ok) return v.svar
  const skrivet = typeof v.body.epost === 'string' ? v.body.epost.trim().toLowerCase() : ''
  if (skrivet !== (v.kund.epost?.trim() || v.kund.id.slice(0, 8)).toLowerCase()) {
    return fel(400, 'Adressen stämmer inte. Kontot är kvar.')
  }

  let resultat: RaderaResultat | null = null
  const u = await medLogg(
    v.admin,
    { adminId: v.adminId, typ: 'radera', userId: v.kund.id, beskrivning: 'Raderade kontot', nyckel: v.nyckel },
    async () => {
      // Utan opts: adminens radering ger ingen avslutsrad (beslut-mejl-och-radering 2c punkt 4).
      const r = await raderaKonto(v.admin, v.kund.id)
      resultat = r
      if (!r.ok) throw new Error(r.detalj)
      return true
    }
  )
  if (!u.ok) {
    const r = resultat as RaderaResultat | null
    if (u.fel !== 'atgard') return loggFel(u, '')
    return r && !r.ok && r.fel === 'stripe'
      ? fel(502, `Prenumerationen kunde inte avslutas i Stripe, så kontot är kvar. Försök igen. (${u.detalj})`)
      : fel(500, `Kontot kunde inte tas bort helt. Försök igen. (${u.detalj})`)
  }
  rensaAdminCache()
  return NextResponse.json({ ok: true })
}
