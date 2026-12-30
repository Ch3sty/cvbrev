// src/lib/email/lifecycle/templates/skal.ts
// Skalet för mejlen i "Mejl värda att öppna": rummens väggfärg med något
// ritat, rubriken, texten och högst en stor knapp. Tabeller och inline-CSS så
// att det håller i Gmail, Outlook och Apple Mail. Kvitton och uppsägningar har
// kvar layout.ts.

import { escapeHtml } from './layout';
import { withUtm } from '../schedule';
import { signUnsubscribe, unsubscribeUrl } from '../../unsubscribe';

const SNITT = "font-family:'Schibsted Grotesk',Arial,Helvetica,sans-serif;";
const TEXT = 'font-family:Inter,Arial,Helvetica,sans-serif;';
export const VAGG = { tran: '#1E2654', jobb: '#1D4A31', cv: '#1B5455', brev: '#4A2338' } as const;
export type VaggFarg = keyof typeof VAGG;

/** Ren text in, säker HTML ut. */
export const stycke = (t: string) =>
  `<p style="margin:0 0 14px 0;${TEXT}font-size:16px;line-height:1.55;color:#17181F;">${escapeHtml(t)}</p>`;
export const styckeMedRubrik = (r: string, t: string) =>
  `<p style="margin:0 0 14px 0;${TEXT}font-size:16px;line-height:1.55;color:#17181F;"><strong>${escapeHtml(r)}</strong> ${escapeHtml(t)}</p>`;
export const vaggText = (t: string, stor = false) =>
  `<p style="margin:0;${stor ? SNITT : TEXT}font-size:${stor ? 34 : 15}px;line-height:1.25;font-weight:${stor ? 800 : 400};color:#FFFFFF;">${escapeHtml(t)}</p>`;

export function knapp(text: string, url: string, typ: string, vit = false): string {
  return `<a href="${escapeHtml(withUtm(url, typ))}" target="_blank" style="display:block;text-align:center;padding:14px 12px;border-radius:13px;${TEXT}font-size:16px;font-weight:700;text-decoration:none;${
    vit ? 'background-color:#FFFFFF;color:#17181F;border:1px solid #B9BCCB;' : 'background-color:#E27A2C;color:#1A1206;border:1px solid #E27A2C;'
  }">${escapeHtml(text)}</a>`;
}

/** Två knappar bredvid varandra. */
export const parKnappar = (a: string, b: string) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td width="50%" style="padding-right:5px;">${a}</td><td width="50%" style="padding-left:5px;">${b}</td></tr></table>`;

const ruta = (t: string, extra: string, bredd: number) =>
  `<td align="center" valign="middle" width="${bredd}" height="${bredd}" style="${extra}border-radius:10px;font-family:Arial,Helvetica,sans-serif;">${escapeHtml(t)}</td>`;

/** Talserien på väggen, med svaret i koppar. Utan svar står ett frågetecken sist. */
export function talrad(tal: readonly (number | string | null)[], facit: readonly string[] | null): string {
  // null i raden: svaret står där (talserier med ett tal i mitten). Över åtta tal delas raden på två.
  if (tal.includes(null)) {
    let k = 0;
    const alla = tal.map((t) => (t === null ? { t: facit?.[k++] ?? '?', svar: true } : { t: String(t), svar: false }));
    const per = alla.length > 8 ? Math.ceil(alla.length / 2) : alla.length;
    const bredd = per > 6 ? 36 : 44;
    const stil = `font-size:${bredd > 40 ? 18 : 15}px;font-weight:700;`;
    const rader = Array.from({ length: Math.ceil(alla.length / per) }, (_, i) => alla.slice(i * per, (i + 1) * per));
    return `<table role="presentation" align="center" cellpadding="0" cellspacing="5" border="0">${rader
      .map((rad) => `<tr>${rad.map((r) => ruta(r.t, `background-color:${r.svar ? '#E27A2C;color:#1A1206' : '#FFFFFF;color:#1E2654'};${stil}`, bredd)).join('')}</tr>`)
      .join('')}</table>`;
  }
  const b = tal.length + (facit?.length ?? 1) > 6 ? 36 : 44;
  const s = `font-size:${b > 40 ? 18 : 15}px;font-weight:700;`;
  return `<table role="presentation" align="center" cellpadding="0" cellspacing="5" border="0"><tr>${tal
    .map((t) => ruta(String(t), `background-color:#FFFFFF;color:#1E2654;${s}`, b))
    .join('')}${
    facit
      ? facit.map((f) => ruta(f, `background-color:#E27A2C;color:#1A1206;${s}`, b)).join('')
      : ruta('?', `border:2px solid #8F9AD8;color:#FFFFFF;${s}`, b)
  }</tr></table>`;
}

/** Nio rutor med tecknen ● ■ ▲. */
export function figurruta(rutor: readonly string[]): string {
  const alla = [...rutor, '?'];
  const rad = (i: number) =>
    `<tr>${alla
      .slice(i, i + 3)
      .map((r) =>
        ruta(r, r === '?' ? 'border:2px solid #8F9AD8;color:#FFFFFF;font-size:24px;font-weight:700;' : `background-color:#FFFFFF;color:#1E2654;font-size:${r.length > 2 ? 15 : 19}px;letter-spacing:1px;`, 64)
      )
      .join('')}</tr>`;
  return `<table role="presentation" align="center" cellpadding="0" cellspacing="6" border="0">${rad(0)}${rad(3)}${rad(6)}</table>`;
}

/** Fyra svar att trycka på. */
export function svarsrad(svar: readonly string[], lank: (i: number) => string, typ: string): string {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:14px;"><tr>${svar
    .map(
      (s, i) =>
        `<td width="25%" style="padding:0 4px;"><a href="${escapeHtml(withUtm(lank(i), typ))}" target="_blank" style="display:block;text-align:center;padding:16px 0;border:1px solid #B9BCCB;border-radius:12px;background-color:#FFFFFF;color:#1E2654;text-decoration:none;font-family:Arial,Helvetica,sans-serif;font-size:17px;font-weight:700;">${escapeHtml(s)}</a></td>`
    )
    .join('')}</tr></table>`;
}

const bas = () => process.env.NEXT_PUBLIC_SITE_URL || 'https://www.jobbcoach.ai';

/** Länken som ändrar hur ofta veckomejlet kommer, utan inloggning. */
export const taktUrl = (userId: string, takt: 'varannan' | 'aldrig') =>
  `${bas()}/api/email/veckotakt?uid=${encodeURIComponent(userId)}&sig=${signUnsubscribe(userId)}&takt=${takt}`;

export interface Skal {
  typ: string;
  userId: string;
  preheader: string;
  farg: VaggFarg;
  /** Färdig HTML på väggen. */
  vagg: string;
  rubrik: string;
  /** Färdig HTML under rubriken. */
  kropp: string;
  /** Varför man får mejlet. */
  darfor: string;
  /** Veckomejlen låter mottagaren välja takt. */
  takt?: boolean;
  /** Gäller betalningen: ingen avregistrering att erbjuda. */
  transaktionellt?: boolean;
}

export function ritaMejl(s: Skal): string {
  const fotLank = (url: string, t: string) => `<a href="${escapeHtml(url)}" target="_blank" style="color:#17181F;text-decoration:underline;">${t}</a>`;
  const fot = s.transaktionellt
    ? ''
    : s.takt
    ? `Vill du ha det mer sällan? ${fotLank(taktUrl(s.userId, 'varannan'), 'Varannan vecka')} eller ${fotLank(taktUrl(s.userId, 'aldrig'), 'aldrig')}.<br>${fotLank(unsubscribeUrl(s.userId), 'Avregistrera dig från alla tips')}`
    : fotLank(unsubscribeUrl(s.userId), 'Avregistrera dig');
  return `<!doctype html>
<html lang="sv"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="color-scheme" content="light only"></head>
<body style="margin:0;padding:0;background-color:#E9ECF6;-webkit-text-size-adjust:100%;">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;">${escapeHtml(s.preheader)}&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#E9ECF6;"><tr><td align="center" style="padding:20px 12px 36px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:540px;background-color:#FFFFFF;border-radius:18px;overflow:hidden;">
<tr><td style="padding:16px 22px;"><a href="${escapeHtml(withUtm('/', s.typ))}" target="_blank" style="${SNITT}font-size:17px;font-weight:800;color:#17181F;text-decoration:none;">Jobbcoach.ai</a></td></tr>
<tr><td align="center" bgcolor="${VAGG[s.farg]}" style="background-color:${VAGG[s.farg]};padding:26px 18px;">${s.vagg}</td></tr>
<tr><td style="padding:26px 22px 14px 22px;"><h1 style="margin:0 0 12px 0;${SNITT}font-size:25px;line-height:1.15;font-weight:800;color:#17181F;">${escapeHtml(s.rubrik)}</h1>${s.kropp}</td></tr>
<tr><td style="padding:14px 22px 20px 22px;border-top:1px solid #E4E6EE;"><p style="margin:0;${TEXT}font-size:13px;line-height:1.6;color:#5D6070;">${escapeHtml(s.darfor)}<br>${fot}</p></td></tr>
</table></td></tr></table></body></html>`;
}
