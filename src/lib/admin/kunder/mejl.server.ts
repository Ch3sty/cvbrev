// src/lib/admin/kunder/mejl.server.ts
//
// Mejl från adminen till en eller flera kunder. Samma mall som övriga mejl
// från sajten, samma avsändare och samma utskick mot Resend (skickaOmgang).
// Alla får var sitt mejl. Den som tackat nej hoppas alltid över.

import 'server-only'
import { Resend } from 'resend'
import { avregistreraErbjudandenUrl, kampanjHuvuden } from '@/lib/email/campaign-kampanj'
import { giltigMejladress, skickaOmgang } from '@/lib/email/omgang'
import { escapeHtml, firstName, paragraph, renderLayout } from '@/lib/email/lifecycle/templates/layout'
import type { Admin } from './rutt.server'

const FROM = 'Jobbcoach.ai <noreply@jobbcoach.ai>'
/** noreply tar inte emot svar, så kundens svar går till supporten. */
const SVAR_TILL = 'support@jobbcoach.ai'
const PAUS_MS = 700

export const ADMIN_MEJL_TYP = 'admin_mejl'
/** Fler än så är en kampanj och hör hemma i kampanjutskicket. */
export const MAX_MOTTAGARE = 50
export const MAX_AMNE = 120
export const MAX_TEXT = 5000

export interface MejlMottagare {
  id: string
  email: string
  full_name: string | null
}

/** En rad, utan styrtecken. */
export function rensaAmne(v: unknown): string {
  // eslint-disable-next-line no-control-regex
  return typeof v === 'string' ? v.replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, MAX_AMNE) : ''
}

export function byggMejl(m: MejlMottagare, amne: string, text: string): string {
  const namn = firstName(m.full_name)
  const stycken = text
    .trim()
    .split(/\n\s*\n/)
    .map((s) => paragraph(escapeHtml(s.trim()).replace(/\n/g, '<br>')))
    .join('')
  return renderLayout({
    type: ADMIN_MEJL_TYP,
    userId: m.id,
    preheader: text.trim().replace(/\s+/g, ' ').slice(0, 110) || amne,
    body: `${paragraph(namn ? `Hej ${namn}!` : 'Hej!')}${stycken}`,
    unsubscribe: { url: avregistreraErbjudandenUrl(m.id), label: 'Avregistrera dig' },
  })
}

export interface Mottagarlista {
  skicka: MejlMottagare[]
  avbojda: string[]
  utanAdress: string[]
}

/** Vilka av kontona som får mejlet. Läses på nytt vid varje utskick. */
export async function lasMottagare(admin: Admin, ids: string[]): Promise<Mottagarlista> {
  const { data, error } = await admin
    .from('profiles')
    .select('id, email, full_name, quota_emails_opt_out, erbjudanden_mejl')
    .in('id', ids)
  if (error) throw new Error(error.message)
  const ut: Mottagarlista = { skicka: [], avbojda: [], utanAdress: [] }
  const sedda = new Set<string>()
  for (const p of (data ?? []) as Array<
    MejlMottagare & { quota_emails_opt_out: boolean | null; erbjudanden_mejl: boolean | null }
  >) {
    const adress = p.email?.trim().toLowerCase()
    if (p.quota_emails_opt_out === true || p.erbjudanden_mejl === false) ut.avbojda.push(p.id)
    else if (!giltigMejladress(p.email) || sedda.has(adress)) ut.utanAdress.push(p.id)
    else {
      sedda.add(adress)
      ut.skicka.push({ id: p.id, email: p.email, full_name: p.full_name })
    }
  }
  return ut
}

export interface MejlUtfall {
  skickade: number
  misslyckade: string[]
  /** Mejlen gick iväg men syns inte i kundens historik. */
  loggFel: boolean
}

export async function skickaMejl(admin: Admin, till: MejlMottagare[], amne: string, text: string): Promise<MejlUtfall> {
  const resend = new Resend(process.env.RESEND_API_KEY)
  const mejl = till.map((m) => ({
    from: FROM,
    to: [m.email],
    replyTo: SVAR_TILL,
    subject: amne,
    html: byggMejl(m, amne, text),
    headers: kampanjHuvuden(m.id),
  }))
  // Taket är 50, så allt ryms i ett anrop till Resend (högst 100).
  const svar = await skickaOmgang(resend, mejl, PAUS_MS, 'Adminmejl')
  const rader = till.flatMap((m, i) =>
    svar[i]?.ok
      ? [{ resend_id: svar[i].id, user_id: m.id, email_type: ADMIN_MEJL_TYP, feature: 'admin', recipient: m.email, subject: amne }]
      : []
  )
  if (rader.length === 0) throw new Error('Resend tog inte emot mejlet')
  const { error } = await admin.from('email_log').insert(rader)
  if (error) console.error('[admin/kunder] email_log:', error.message)
  return { skickade: rader.length, misslyckade: till.filter((_, i) => !svar[i]?.ok).map((m) => m.id), loggFel: Boolean(error) }
}

/** Betalningslänken till den nekade fakturan. Rör betalningen, så avböjda utskick gäller inte. */
export async function skickaBetalningslank(admin: Admin, m: MejlMottagare, lank: { url: string; belopp: number }): Promise<void> {
  const amne = 'Betalningen gick inte igenom'
  const kr = `${(lank.belopp / 100).toLocaleString('sv-SE')} kr`
  const namn = firstName(m.full_name)
  const html = renderLayout({
    type: 'admin_betalningslank',
    userId: m.id,
    preheader: `Betala ${kr} så fortsätter Premium som vanligt.`,
    transactional: true,
    body:
      paragraph(namn ? `Hej ${namn}!` : 'Hej!') +
      paragraph(`Vi kunde inte dra ${kr} från ditt kort. Det händer ofta när ett kort har gått ut eller spärrats.`) +
      paragraph(
        `<a href="${escapeHtml(lank.url)}" target="_blank" style="color:#B45309;font-weight:600;">Betala ${kr}</a> och välj ett annat kort om du vill, så fortsätter Premium som vanligt.`
      ) +
      paragraph('Vill du inte fortsätta? Svara på mejlet så avslutar vi prenumerationen.'),
  })
  const resend = new Resend(process.env.RESEND_API_KEY)
  const { data, error } = await resend.emails.send({ from: FROM, to: [m.email], replyTo: SVAR_TILL, subject: amne, html })
  if (error) throw new Error(error.message)
  const { error: e } = await admin.from('email_log').insert({
    resend_id: data?.id ?? null,
    user_id: m.id,
    email_type: 'admin_betalningslank',
    feature: 'admin',
    recipient: m.email,
    subject: amne,
  })
  if (e) console.error('[admin/kunder] email_log:', e.message)
}
