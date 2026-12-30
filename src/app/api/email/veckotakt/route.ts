import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { getSupabaseAdmin } from '@/lib/supabase/admin';
import { signUnsubscribe, unsubscribeSecret } from '@/lib/email/unsubscribe';
import { sparaTestInstallningar } from '@/lib/tester/installningar.server';

// GET /api/email/veckotakt?uid=<id>&sig=<hmac>&takt=varannan|aldrig
//
// Länkarna längst ner i veckomejlet. Samma signatur som avregistreringen, så
// de fungerar utan inloggning. "aldrig" är samma val som Veckans mejl i
// inställningarna (weekly_digest_opt_out). "varannan" bor bland testernas
// inställningar i profiles.test_installningar.

export const dynamic = 'force-dynamic';

function svar(rubrik: string, text: string, status = 200) {
  return new NextResponse(
    `<!doctype html><html lang="sv"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${rubrik}</title></head>` +
      `<body style="font-family:Inter,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;min-height:100dvh;margin:0;padding:16px;box-sizing:border-box;background:#1E2654">` +
      `<div style="max-width:420px;padding:32px 24px;background:#fff;border-radius:18px;text-align:center"><h1 style="margin:0 0 10px;font-size:24px;line-height:1.2;color:#17181F">${rubrik}</h1>` +
      `<p style="margin:0 0 20px;color:#4B4E5C;font-size:16px;line-height:1.55">${text}</p>` +
      `<a href="/dashboard/installningar#mejl" style="color:#17181F;font-size:15px;font-weight:600">Ändra i inställningarna</a></div></body></html>`,
    { status, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
  );
}

export async function GET(request: Request) {
  const q = new URL(request.url).searchParams;
  const uid = q.get('uid') ?? '';
  const takt = q.get('takt');
  const sig = Buffer.from(q.get('sig') ?? '');
  const vantad = Buffer.from(uid && unsubscribeSecret() ? signUnsubscribe(uid) : '');
  if (!vantad.length || sig.length !== vantad.length || !crypto.timingSafeEqual(sig, vantad) || (takt !== 'varannan' && takt !== 'aldrig')) {
    return svar('Länken fungerar inte', 'Du kan ändra hur ofta vi mejlar i inställningarna.', 400);
  }

  const admin = getSupabaseAdmin();
  const { error } = await (admin as any).from('profiles').update({ weekly_digest_opt_out: takt === 'aldrig' }).eq('id', uid);
  const sparad = takt === 'aldrig' ? true : await sparaTestInstallningar(admin as any, uid, { veckomejl_varannan: true });
  if (error || !sparad) {
    console.error('[veckotakt]', error?.message ?? 'kunde inte spara takten');
    return svar('Något gick fel', 'Försök igen om en stund.', 500);
  }
  return takt === 'aldrig'
    ? svar('Veckans mejl är avstängt', 'Du får inga fler veckomejl. Påminnelsen inför ditt provdatum kommer som vanligt.')
    : svar('Nu blir det varannan vecka', 'Vi hör av oss högst varannan vecka, och bara när vi har något nytt till dig.');
}
