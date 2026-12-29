/**
 * POST /api/admin/users/[id]/losenord { nyckel }
 *
 * Skickar samma återställningslänk som "Glömt lösenordet" till kontots
 * adress. Länken visas aldrig för adminen, och lösenord sätts aldrig här.
 */
import { NextResponse, type NextRequest } from 'next/server'
import { Resend } from 'resend'
import { medLogg } from '@/lib/admin/atgardslogg.server'
import { kundVakt, loggFel } from '@/lib/admin/kunder/rutt.server'
import { generatePasswordResetEmailHTML, generatePasswordResetEmailText } from '@/lib/email/password-reset-email-generator'
import { escapeHtml } from '@/lib/email/lifecycle/templates/layout'

export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const v = await kundVakt(request, params, { egetOk: true })
  if (!v.ok) return v.svar

  const u = await medLogg(
    v.admin,
    { adminId: v.adminId, typ: 'losenordslank', userId: v.kund.id, beskrivning: 'Skickade en ny lösenordslänk', nyckel: v.nyckel },
    async () => {
      // Inloggningens adress, som kan skilja sig från profilens.
      const { data: konto, error: kontoFel } = await v.admin.auth.admin.getUserById(v.kund.id)
      const epost = konto?.user?.email
      if (kontoFel || !epost) throw new Error('Kontot har ingen e-postadress att logga in med')

      const bas = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.jobbcoach.ai'
      const { data, error } = await v.admin.auth.admin.generateLink({
        type: 'recovery',
        email: epost,
        options: { redirectTo: `${bas}/auth/reset-password` },
      })
      const hash = data?.properties?.hashed_token
      if (error || !hash) throw new Error('Länken kunde inte skapas')

      const resetUrl = `${bas}/auth/confirm?token_hash=${hash}&type=recovery&redirect_to=/auth/reset-password`
      const namn = v.kund.namn?.trim() || 'användare'
      const { error: mejlFel } = await new Resend(process.env.RESEND_API_KEY).emails.send({
        from: 'Jobbcoach.ai <noreply@jobbcoach.ai>',
        to: epost,
        subject: 'Återställ ditt lösenord - Jobbcoach.ai',
        html: generatePasswordResetEmailHTML({ userEmail: escapeHtml(epost), userName: escapeHtml(namn), resetUrl }),
        text: generatePasswordResetEmailText({ userEmail: epost, userName: namn, resetUrl }),
      })
      if (mejlFel) throw new Error('Mejlet kunde inte skickas')
      return true
    }
  )
  if (!u.ok) return loggFel(u, 'Länken skickades inte.')
  return NextResponse.json({ ok: true })
}
