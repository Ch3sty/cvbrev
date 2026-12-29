/**
 * POST /api/admin/fragor/rapporter  { ids, utfall, nyckel }
 *
 * Markerar rapporterna på en fråga som hanterade. Själva frågan ändras inte.
 */

import { NextResponse } from 'next/server';
import { requireSuperAdmin } from '@/lib/admin/requireSuperAdmin';
import { getSupabaseAdmin } from '@/lib/supabase/admin';
import { medLogg } from '@/lib/admin/atgardslogg.server';
import { lasHanteradBody } from '@/components/admin/tester/berakning';

export const dynamic = 'force-dynamic';

const fel = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(request: Request) {
  const vakt = await requireSuperAdmin();
  if (!vakt.ok) return vakt.response;

  const body = lasHanteradBody(await request.json().catch(() => null));
  if (!body) return fel('Välj hur det blev och försök igen.', 400);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const admin = getSupabaseAdmin() as any;
  const { data, error } = await admin.from('fraga_rapporter').select('id, q_id, hanterad_at').in('id', body.ids);
  if (error) {
    console.error('[admin/fragor/rapporter] läsningen:', error.message);
    return fel('Rapporten gick inte att läsa. Inget är sparat.', 500);
  }
  const rader = (data ?? []) as { id: string; q_id: string; hanterad_at: string | null }[];
  if (!rader.length) return fel('Rapporten finns inte längre.', 404);
  if (new Set(rader.map((r) => r.q_id)).size > 1) return fel('Rapporterna gäller olika frågor.', 400);
  const oppna = rader.filter((r) => !r.hanterad_at).map((r) => r.id);
  if (!oppna.length) return fel('Rapporten är redan klar. Ladda om sidan.', 409);

  const svar = await medLogg(
    admin,
    {
      adminId: vakt.userId,
      typ: 'rapport_hanterad',
      beskrivning: 'Markerade en rapporterad fråga som hanterad',
      metadata: { q_id: rader[0].q_id, utfall: body.utfall, antal: oppna.length },
      nyckel: body.nyckel,
    },
    async () => {
      const { data: skrivna, error: e } = await admin
        .from('fraga_rapporter')
        .update({ hanterad_at: new Date().toISOString(), hanterad_utfall: body.utfall })
        .in('id', oppna)
        .is('hanterad_at', null)
        .select('id');
      if (e) throw new Error(e.message);
      if (!skrivna?.length) throw new Error('ingen rad ändrades');
      return skrivna.length as number;
    }
  );

  if (svar.ok) return NextResponse.json({ ok: true, antal: svar.varde });
  if (svar.fel === 'dubbel') return fel('Trycket är redan registrerat. Ladda om sidan.', 409);
  if (svar.fel === 'logg') return fel('Loggen gick inte att skriva, så inget ändrades.', 503);
  return fel('Rapporten gick inte att ändra. Inget är sparat.', 500);
}
