/** GET /admin/drift/hamta-logg: åtgärdsloggen som fil för Excel. */

import { requireSuperAdmin } from '@/lib/admin/requireSuperAdmin';
import { svenskDag } from '@/app/api/admin/oversikt/sedanIgar';
import { hamtaLogg } from '../periodData';
import { loggCsv } from '../period';

export const dynamic = 'force-dynamic';

export async function GET() {
  const auth = await requireSuperAdmin();
  if (!auth.ok) return auth.response;

  const { rader, ok } = await hamtaLogg(1000, false);
  if (!ok) return new Response('Loggen gick inte att läsa.', { status: 500 });

  return new Response(loggCsv(rader), {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="atgarder-${svenskDag(Date.now())}.csv"`,
      'Cache-Control': 'no-store',
    },
  });
}
