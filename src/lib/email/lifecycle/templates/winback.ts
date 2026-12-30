// src/lib/email/lifecycle/templates/winback.ts
// "Fick du jobbet?" efter 30 dagar utan besök. En enda gång, och det sista
// mejlet: spärren (../sparr.ts) håller tyst efter det tills personen är
// tillbaka. winback_14 ("Ditt CV ligger kvar") är borttaget 2026-12-30.

import type { LifecycleEmail } from '../types';
import { signUnsubscribe } from '../../unsubscribe';
import { hasPremiumNow } from './helpers';
import { knapp, parKnappar, ritaMejl, stycke, vaggText } from './skal';

export const WINBACK_30_TYPE = 'winback_30';
export const BORTA_DAGAR = 30;

export const winback30: LifecycleEmail = {
  type: WINBACK_30_TYPE,
  tips: true,
  shouldSend: async (ctx) => {
    const senast = ctx.profile.last_active;
    if (senast && Date.now() - Date.parse(senast) < BORTA_DAGAR * 86400000) return false;
    if (hasPremiumNow(ctx.profile)) return false;
    const { data, error } = await (ctx.admin as any)
      .from('email_log').select('id').eq('user_id', ctx.userId).like('email_type', `${WINBACK_30_TYPE}%`).limit(1);
    if (error) throw error;
    return (data ?? []).length === 0;
  },
  render: (ctx) => {
    const preheader = 'Ett klick räcker som svar.';
    const lank = (a: 'ja' | 'nej') => `/feedback/fick-jobbet?a=${a}&uid=${encodeURIComponent(ctx.userId)}&sig=${signUnsubscribe(ctx.userId)}`;
    return {
      subject: 'Fick du jobbet?',
      preheader,
      html: ritaMejl({
        typ: WINBACK_30_TYPE,
        userId: ctx.userId,
        preheader,
        farg: 'brev',
        vagg: vaggText('Vi hoppas att det gick bra', true),
        rubrik: 'Fick du jobbet?',
        kropp:
          stycke('Det var en månad sedan du var här. Det här är det sista vi skickar, om du inte själv kommer tillbaka.') +
          parKnappar(knapp('Ja, jag fick det', lank('ja'), WINBACK_30_TYPE), knapp('Nej, jag söker', lank('nej'), WINBACK_30_TYPE, true)) +
          `<div style="height:14px;line-height:14px;">&nbsp;</div>` +
          stycke('Svarar du nej visar vi tre saker som kan hjälpa dig vidare.'),
        darfor: 'Du får det här en enda gång.',
      }),
    };
  },
};
