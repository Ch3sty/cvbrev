// src/lib/email/lifecycle/registry.ts
// Alla livscykelmail på ett ställe. Runnern slår upp email_type här.
//
// Reverse trial-sekvensen rt_day0 till rt_day10 är borta (ägarens beslut 3 i
// docs/plan-paket-och-onboarding.md), och veckoserien cv_day1 till test_day7
// föll med veckoprogrammet (docs/design/spec-onboarding-2026-09-22.html).
//
// Sedan 2026-12-30 ("Mejl värda att öppna") finns bara mejl som ger något i
// sig, och alla passerar spärren i sparr.ts. Borttagna: komigang,
// vecka_utan_datum, winback_14, weekly_digest, quota_wall, cancel_followup och
// paket_fornyas. Rader av de typerna som ligger kvar i kön avbryts som
// unknown_email_type.
//
// Kampanjen "Vi ändrar gratisnivån" är pensionerad 2026-11-22 (beslut-mejl-och-radering 1c); en kvarglömd rad avbryts som unknown_email_type.

import type { LifecycleEmail } from './types';
import { winback30 } from './templates/winback';
import { onetimeExpired } from './templates/conversion';
import { paymentFailed, cancelImmediate } from './templates/transactional';
import { uppsagtGallerUt, kvittoMejl } from './templates/vecka';
import { passDag2Mejl, dagenForeProvetMejl } from './templates/traning';
import { foreDragningenMejl, forstaUppgiftenMejl, veckansJobbMejl, veckansUppgiftMejl } from './templates/veckomejl';

const ALL: LifecycleEmail[] = [
  passDag2Mejl,
  dagenForeProvetMejl,
  veckansUppgiftMejl,
  forstaUppgiftenMejl,
  veckansJobbMejl,
  winback30,
  // Avstängt tills ägaren säger till: FORE_DRAGNINGEN_PA i templates/veckomejl.ts.
  foreDragningenMejl,
  uppsagtGallerUt,
  kvittoMejl,
  onetimeExpired,
  paymentFailed,
  cancelImmediate,
];

export const LIFECYCLE_EMAILS: Record<string, LifecycleEmail> = Object.fromEntries(
  ALL.map((email) => [email.type, email])
);

/**
 * Mejlen får dagen som suffix (veckans_uppgift_2027-01-05), så att
 * unique-indexet aldrig släpper igenom två samma dag. Kvittot får i stället
 * Stripe-eventets id. Runnern hittar basmallen här.
 */
export function resolveLifecycleEmail(emailType: string): LifecycleEmail | null {
  const direct = LIFECYCLE_EMAILS[emailType];
  if (direct) return direct;

  const daySuffix = emailType.match(/^(.+)_\d{4}-\d{2}-\d{2}$/);
  if (daySuffix && LIFECYCLE_EMAILS[daySuffix[1]]) {
    return LIFECYCLE_EMAILS[daySuffix[1]];
  }

  // Kvittot får Stripe-eventets id som suffix (receipt_evt_1UJ...): ett per
  // betalning, aldrig två för samma event även när Stripe skickar det igen.
  const eventSuffix = emailType.match(/^(.+)_evt_[A-Za-z0-9]+$/);
  if (eventSuffix && LIFECYCLE_EMAILS[eventSuffix[1]]) {
    return LIFECYCLE_EMAILS[eventSuffix[1]];
  }
  return null;
}
