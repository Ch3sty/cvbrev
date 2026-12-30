// src/lib/email/lifecycle/templates/conversion.ts
// Engångsköp som gått ut (plan D4).

import { SALD_PLAN, paketMedPris } from '@/lib/plans/plans';
import type { LifecycleEmail } from '../types';
import { renderLayout, heading, paragraph, firstName } from './layout';
import { hasPremiumNow } from './helpers';

function greet(fullName: string | null): string {
  const name = firstName(fullName);
  return name ? `Hej ${name},` : 'Hej,';
}

/** Ett engångsköp har löpt ut. Kort, inget tjat. */
export const onetimeExpired: LifecycleEmail = {
  type: 'onetime_expired',
  shouldSend: async (ctx) => !hasPremiumNow(ctx.profile),
  render: (ctx) => {
    const subject = 'Din period är slut. Vill du förlänga?';
    const preheader = 'Allt du skapat ligger kvar på kontot.';
    return {
      subject,
      preheader,
      html: renderLayout({
        type: 'onetime_expired',
        userId: ctx.userId,
        preheader,
        body:
          heading('Din period är slut') +
          paragraph(`${greet(ctx.profile.full_name)} ditt köp har löpt ut och kontot är tillbaka på gratisnivån.`) +
          paragraph(
            `Allt du skapat ligger kvar och går att läsa och kopiera. Söker du fortfarande ingår allt i ${paketMedPris(SALD_PLAN)}, och du säger upp när du vill.`
          ),
        ctaLabel: 'Förläng min tillgång',
        ctaUrl: '/dashboard/profil/prenumeration',
      }),
    };
  },
};
