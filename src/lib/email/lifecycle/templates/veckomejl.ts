// src/lib/email/lifecycle/templates/veckomejl.ts
// Veckans uppgift, Första uppgiften, Veckans jobb och Före dragningen.
// Urvalet görs i ../veckomejl.ts. Metadata på raden bär innehållet, så att
// det som valdes också är det som skickas.

import type { LifecycleContext, LifecycleEmail } from '../types';
import { uppgift, type Veckouppgift } from '@/lib/veckouppgift/bank';
import { PLAN_BY_KEY, SALD_PLAN, isPlanKey } from '@/lib/plans/plans';
import { figurruta, knapp, parKnappar, ritaMejl, stycke, svarsrad, talrad, vaggText } from './skal';
import { escapeHtml } from './layout';
import { isPayingNow } from './helpers';

export const VECKANS_UPPGIFT_TYPE = 'veckans_uppgift';
export const FORSTA_UPPGIFTEN_TYPE = 'forsta_uppgiften';
export const VECKANS_JOBB_TYPE = 'veckans_jobb';
export const FORE_DRAGNINGEN_TYPE = 'fore_dragningen';

/**
 * Ägaren 2026-12-30: "vi kan ha mailet, men det ska inte skickas förens det
 * har blivit ett problem eller vi har råd att bli av med betalande användare."
 * Avstängt. Sätt till true för att börja skicka beskedet tre dagar före
 * dragningen. Det gamla mejlet dagen före (paket_fornyas) är borttaget.
 */
export const FORE_DRAGNINGEN_PA = false;

const lasUppgift = (ctx: LifecycleContext): Veckouppgift | null =>
  typeof ctx.metadata.uppgift === 'string' ? uppgift(ctx.metadata.uppgift) : null;

const uppgiftVagg = (u: Veckouppgift) => (u.sort === 'figur' ? figurruta(u.rutor) : talrad(u.tal, null));
const uppgiftSvar = (u: Veckouppgift, typ: string) => svarsrad(u.svar, (i) => `/uppgift/${u.id}?svar=${i}`, typ);

export const veckansUppgiftMejl: LifecycleEmail = {
  type: VECKANS_UPPGIFT_TYPE,
  tips: 'vecka',
  shouldSend: async (ctx) => ctx.profile.weekly_digest_opt_out !== true && lasUppgift(ctx) !== null,
  render: (ctx) => {
    const u = lasUppgift(ctx)!;
    const preheader = 'Tar en minut. Du ser direkt om du har rätt.';
    return {
      subject: u.sort === 'figur' ? 'Veckans uppgift: vad saknas i rutan?' : `Veckans uppgift: ${u.tal.join(', ')} och sedan?`,
      preheader,
      html: ritaMejl({
        typ: VECKANS_UPPGIFT_TYPE,
        userId: ctx.userId,
        preheader,
        farg: 'tran',
        vagg: uppgiftVagg(u),
        rubrik: u.sort === 'figur' ? 'Vilken ruta passar?' : 'Vilket tal kommer sedan?',
        kropp: uppgiftSvar(u, VECKANS_UPPGIFT_TYPE) + stycke('Tryck på ditt svar, så ser du om det stämmer och varför. Du behöver inte logga in.'),
        darfor: 'Du får det här för att du har övat på tester hos oss.',
        takt: true,
      }),
    };
  },
};

export const forstaUppgiftenMejl: LifecycleEmail = {
  type: FORSTA_UPPGIFTEN_TYPE,
  tips: 'vecka',
  shouldSend: async (ctx) => ctx.profile.weekly_digest_opt_out !== true && lasUppgift(ctx) !== null,
  render: (ctx) => {
    const u = lasUppgift(ctx)!;
    const preheader = 'En riktig uppgift av den sort som finns i rekryteringstester.';
    return {
      subject: 'Klarar du den här på en minut?',
      preheader,
      html: ritaMejl({
        typ: FORSTA_UPPGIFTEN_TYPE,
        userId: ctx.userId,
        preheader,
        farg: 'tran',
        vagg: uppgiftVagg(u),
        rubrik: u.sort === 'figur' ? 'Vilken ruta passar?' : 'Vilket tal kommer sedan?',
        kropp:
          uppgiftSvar(u, FORSTA_UPPGIFTEN_TYPE) +
          stycke('Så här kan en uppgift se ut i ett rekryteringstest. Tryck på ditt svar, så får du förklaringen direkt.') +
          stycke('Vill du veta hur du ligger till? Nivåkollen är gratis och finns för åtta sorters tester.') +
          knapp('Gör Nivåkollen', '/dashboard/tester', FORSTA_UPPGIFTEN_TYPE, true),
        darfor: 'Du får det här en gång, för att du skapade ett konto hos oss.',
        takt: true,
      }),
    };
  },
};

export interface MejlJobb {
  id: string;
  rubrik: string;
  arbetsgivare: string;
  ort: string | null;
  skal: string;
  /** "Sista dag 14 januari". */
  sista: string | null;
  url: string | null;
}

const lasJobb = (ctx: LifecycleContext): MejlJobb[] => (Array.isArray(ctx.metadata.jobb) ? (ctx.metadata.jobb as MejlJobb[]) : []);
const ANTAL = ['', 'Ett nytt', 'Två nya', 'Tre nya'];

export const veckansJobbMejl: LifecycleEmail = {
  type: VECKANS_JOBB_TYPE,
  tips: 'vecka',
  shouldSend: async (ctx) => ctx.profile.weekly_digest_opt_out !== true && lasJobb(ctx).length >= 2,
  render: (ctx) => {
    const jobb = lasJobb(ctx).slice(0, 3);
    const forsta = jobb[0];
    const preheader = `${forsta.rubrik}${forsta.ort ? ` i ${forsta.ort}` : ''} och ${jobb.length === 2 ? 'en' : 'två'} till.`;
    const rad = (j: MejlJobb) => {
      const titel = `<span style="font-size:17px;font-weight:700;color:#17181F;text-decoration:underline;">${escapeHtml(j.rubrik)}</span>`;
      const lank = j.url && /^https?:\/\//.test(j.url) ? `<a href="${escapeHtml(j.url)}" target="_blank" style="color:#17181F;">${titel}</a>` : titel;
      return `<tr><td style="padding:13px 15px;background-color:#FFFFFF;border-radius:12px;font-family:Inter,Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5;color:#4B4E5C;">${lank}<br>${escapeHtml(
        [j.arbetsgivare, j.ort].filter(Boolean).join(', ')
      )}<br>${escapeHtml([j.skal, j.sista].filter(Boolean).join('. '))}</td></tr>`;
    };
    return {
      subject: `${ANTAL[jobb.length]} jobb som passar ditt CV`,
      preheader,
      html: ritaMejl({
        typ: VECKANS_JOBB_TYPE,
        userId: ctx.userId,
        preheader,
        farg: 'jobb',
        vagg: `<table role="presentation" width="100%" cellpadding="0" cellspacing="8" border="0">${jobb.map(rad).join('')}</table>`,
        rubrik: 'De här kom in i veckan',
        kropp:
          stycke('Tryck på en titel för att läsa annonsen. Jobb du redan har sparat eller sökt är borträknade.') +
          knapp('Se alla matchade jobb', '/dashboard/jobbmatchning', VECKANS_JOBB_TYPE),
        darfor: 'Du får det här för att du har ett CV som vi matchar mot jobb.',
        takt: true,
      }),
    };
  },
};

/* --------------------------------------------------------- före dragningen */

const TZ = 'Europe/Stockholm';

export const foreDragningenMejl: LifecycleEmail = {
  type: FORE_DRAGNINGEN_TYPE,
  transactional: true,
  shouldSend: async (ctx) => FORE_DRAGNINGEN_PA && isPayingNow(ctx.profile) && Boolean(ctx.profile.current_period_end),
  render: (ctx) => {
    const plan = isPlanKey(ctx.metadata.planKey) ? ctx.metadata.planKey : SALD_PLAN;
    const belopp = PLAN_BY_KEY[plan].amount;
    const dras = new Date(ctx.profile.current_period_end!);
    const dag = new Intl.DateTimeFormat('sv-SE', { weekday: 'long', timeZone: TZ }).format(dras);
    const datum = new Intl.DateTimeFormat('sv-SE', { day: 'numeric', month: 'long', timeZone: TZ }).format(dras);
    const senast = ctx.profile.last_active ? new Date(ctx.profile.last_active) : null;
    const borta = senast ? Math.floor((dras.getTime() - senast.getTime()) / 86400000) : null;
    const lange = borta !== null && borta >= 14;
    const senastText = senast ? new Intl.DateTimeFormat('sv-SE', { day: 'numeric', month: 'long', timeZone: TZ }).format(senast) : null;
    const preheader = lange ? `Du har inte varit inne sedan ${senastText}.` : `Dras ${datum}.`;
    return {
      subject: `${belopp} kr dras på ${dag}. Vill du fortsätta?`,
      preheader,
      html: ritaMejl({
        typ: FORE_DRAGNINGEN_TYPE,
        userId: ctx.userId,
        preheader,
        farg: 'cv',
        vagg: vaggText(`${belopp} kr`, true) + vaggText(`dras ${datum}`),
        rubrik: lange ? `Du har inte varit inne sedan ${senastText}` : 'Snart börjar en ny period',
        kropp:
          stycke('Behöver du inte Premium just nu kan du avsluta här, så dras inget. Vill du fortsätta behöver du inte göra något.') +
          parKnappar(knapp('Avsluta', '/dashboard/profil/prenumeration', FORE_DRAGNINGEN_TYPE, true), knapp('Fortsätt', '/dashboard', FORE_DRAGNINGEN_TYPE, true)),
        darfor: 'Det här gäller din betalning.',
        transaktionellt: true,
      }),
    };
  },
};
