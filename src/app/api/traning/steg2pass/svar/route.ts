// /api/traning/steg2pass/svar
//
// POST {sessionId, nyckel, visat, tid, ledtrad?}
//   Rättar ett svar i ett pass i testplanens steg 2 (visat index, null för
//   "Vet inte") och svarar med rätt svar och genomgången. Ett svar per uppgift.

import { NextResponse } from 'next/server';
import { svaraSteg2Pass } from '@/lib/tester/steg2/pass.server';
import { fel, inloggad, internt, lasKropp } from '@/lib/traning/rutt.server';

export async function POST(request: Request) {
  const a = await inloggad();
  if (!a.ok) return a.svar;
  const kropp = ((await lasKropp(request)) ?? {}) as Record<string, unknown>;
  if (typeof kropp.sessionId !== 'string') return fel(400, 'session_saknas');
  try {
    const r = await svaraSteg2Pass({ admin: a.admin, userId: a.userId, sessionId: kropp.sessionId, nyckel: kropp.nyckel, visat: kropp.visat ?? null, tid: kropp.tid, ledtrad: kropp.ledtrad });
    if (!r.ok) return fel(r.status, r.fel);
    const { ok: _ok, ...data } = r;
    return NextResponse.json(data);
  } catch (e) {
    return internt(e, 'steg2pass/svar');
  }
}
