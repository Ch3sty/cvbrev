/**
 * Svaret på mejlet "Fick du jobbet?". Knapparna i mejlet ledde hit från
 * början utan att sidan fanns (404 fram till 2026-12-30). Svaret sparas som en
 * händelse när länken är signerad; äldre mejl saknar signatur och visar bara
 * sidan.
 */

import crypto from 'crypto'
import type { Metadata } from 'next'
import Link from 'next/link'
import { signUnsubscribe, unsubscribeSecret } from '@/lib/email/unsubscribe'
import { getSupabaseAdmin } from '@/lib/supabase/admin'
import { KNAPP_PRIMAR_SMAL } from '@/components/shell/knappar'

export const metadata: Metadata = { title: 'Fick du jobbet?', robots: { index: false, follow: true } }

async function spara(uid: unknown, sig: unknown, svar: 'ja' | 'nej') {
  if (typeof uid !== 'string' || typeof sig !== 'string' || !unsubscribeSecret()) return
  const a = Buffer.from(sig)
  const b = Buffer.from(signUnsubscribe(uid))
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return
  try {
    const { error } = await (getSupabaseAdmin() as any).from('user_activities').insert({
      user_id: uid,
      activity_type: 'fick_jobbet',
      description: svar === 'ja' ? 'Svarade i mejlet: fick jobb' : 'Svarade i mejlet: söker fortfarande',
      metadata: { svar },
    })
    if (error) console.error('[fick-jobbet]', error.message)
  } catch (e) {
    console.error('[fick-jobbet]', e instanceof Error ? e.message : String(e))
  }
}

const NYTT = [
  { href: '/dashboard/tester', rubrik: 'Nivåkollen', text: 'Se hur du ligger till i åtta sorters rekryteringstester.' },
  { href: '/dashboard/jobbmatchning', rubrik: 'Matchade jobb', text: 'Annonser som passar ditt CV, med skälen utskrivna.' },
  { href: '/dashboard/skapa-cv', rubrik: 'CV-byggaren', text: 'Välj bland 40 mallar och ladda ner som PDF.' },
]

export default async function FickJobbet({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const sp = await searchParams
  const svar = sp.a === 'ja' || sp.a === 'nej' ? sp.a : null
  if (svar) await spara(sp.uid, sp.sig, svar)

  return (
    <main data-rum="jobb" className="min-h-[80vh] bg-golv pb-16">
      <section className="bg-vagg px-4 pb-24 pt-12 text-center text-vagg-ink sm:pt-16">
        <h1 className="mx-auto max-w-[620px] text-balance font-display text-[34px] font-extrabold leading-[1.08] sm:text-[44px]">
          {svar === 'ja' ? 'Grattis till jobbet!' : svar === 'nej' ? 'Då fortsätter vi leta' : 'Fick du jobbet?'}
        </h1>
        <p className="mx-auto mt-4 max-w-[46ch] text-base leading-6 text-vagg-mjuk">
          {svar === 'ja'
            ? 'Vad roligt att höra. Vi mejlar dig inte mer, om du inte själv kommer tillbaka.'
            : svar === 'nej'
              ? 'Tack för svaret. Här är tre saker som kan ta dig vidare.'
              : 'Ett klick räcker som svar.'}
        </p>
      </section>
      <div className="mx-auto -mt-14 max-w-[620px] px-4">
        <div className="rounded-3xl border border-[color:var(--lyft-kant)] bg-papper p-5 shadow-lyft sm:p-8">
          {svar === 'ja' ? (
            <div className="text-center">
              <p className="text-base leading-6 text-ink-1">Ska du förhandla om lönen? Räkna ut vad den blir efter skatt.</p>
              <Link href="/rakna-ut" className={`${KNAPP_PRIMAR_SMAL} mt-5`}>
                Räkna på lönen
              </Link>
            </div>
          ) : svar === 'nej' ? (
            <ul className="divide-y divide-kant">
              {NYTT.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="block py-4 hover:underline">
                    <span className="block font-display text-[19px] font-bold leading-6 text-ink-1">{n.rubrik}</span>
                    <span className="mt-1 block text-[15px] leading-[22px] text-ink-2">{n.text}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/feedback/fick-jobbet?a=ja" className={KNAPP_PRIMAR_SMAL}>
                Ja, jag fick det
              </Link>
              <Link href="/feedback/fick-jobbet?a=nej" className="inline-flex h-12 items-center rounded-xl border border-kant-stark px-5 text-[15px] font-semibold text-ink-1">
                Nej, jag söker
              </Link>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
