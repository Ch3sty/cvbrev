// src/lib/email/fragaRapportMejl.ts
//
// Mejlet till oss när någon rapporterar en testfråga (ägarens önskemål
// 2026-12-29: "Rapporterna om testfrågorna behöver jag också få till mig").
// Ett mejl per rapport, med länk rakt in i granskningen i adminen. Mejlet
// nämner aldrig vem som rapporterade; det syns i adminen.

import { Resend } from 'resend';
import { AVSANDARE, mottagare } from '@/app/api/contact/kontakt';
import { RAPPORT_COPY, type FragaRapport, type RapportTestKind } from '@/lib/traning/fragaRapport';
import { escapeHtml, siteUrl } from './lifecycle/templates/layout';

const TESTNAMN: Record<RapportTestKind, string> = {
  matris: 'Matriser',
  verbal: 'Verbalt',
  numerisk: 'Numeriskt',
  figurserie: 'Figurserier',
  deduktiv: 'Deduktivt',
  talserie: 'Talserier',
  spatial: 'Spatialt',
  ordforrad: 'Ordförråd',
};

/** id är null när rapporten inte gick att spara. Då bär mejlet hela innehållet. */
export function genereraFragaRapportMejl(r: FragaRapport, id: string | null): { subject: string; html: string } {
  const orsak = RAPPORT_COPY.orsak[r.orsak];
  const rad = (etikett: string, varde: string) =>
    `<tr><td style="padding:4px 12px 4px 0;color:#64748B;vertical-align:top;">${etikett}</td><td style="padding:4px 0;color:#0F172A;">${escapeHtml(varde)}</td></tr>`;
  const lank = `${siteUrl()}/admin/fragor${id ? `?rapport=${encodeURIComponent(id)}` : ''}`;
  return {
    subject: `Rapporterad testfråga: ${orsak} (${TESTNAMN[r.test_kind]})`,
    html: `<!doctype html><html lang="sv"><head><meta charset="utf-8"></head>
<body style="margin:0;padding:24px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#0F172A;">
<p style="margin:0 0 12px 0;">En användare har rapporterat en testfråga.</p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 16px 0;">
${rad('Vad är fel', orsak)}
${rad('Test', TESTNAMN[r.test_kind])}
${rad('Fråga', r.q_id)}
${rad('Kommentar', r.kommentar ?? 'Ingen kommentar')}
</table>
${id ? '' : '<p style="margin:0 0 12px 0;">Rapporten gick inte att spara, så den finns bara i det här mejlet.</p>'}
<p style="margin:0;"><a href="${lank}" style="color:#EA580C;">${id ? 'Granska frågan' : 'Öppna testfrågorna'}</a></p>
</body></html>`,
  };
}

/** Best effort: ett fel loggas men når aldrig den som rapporterade. */
export async function skickaFragaRapportMejl(r: FragaRapport, id: string | null): Promise<boolean> {
  try {
    const nyckel = process.env.RESEND_API_KEY;
    if (!nyckel) {
      console.error('fragaRapportMejl: RESEND_API_KEY saknas');
      return false;
    }
    const { error } = await new Resend(nyckel).emails.send({
      from: AVSANDARE,
      to: [mottagare()],
      ...genereraFragaRapportMejl(r, id),
      tags: [{ name: 'type', value: 'fraga_rapport' }],
    });
    if (error) console.error('fragaRapportMejl: misslyckades', error);
    return !error;
  } catch (error) {
    console.error('fragaRapportMejl: föll', error);
    return false;
  }
}
