// /api/deduktiv/session
// =============================================================================
// Deduktivens sessioner i logic_test_v4_sessions (beställningen omgång 3,
// B1): test_type deduktiv-grund|avancerad|expert, meta med blandade
// alternativ, deduktiv_version och antal. Nivåspärren och dagskvoten sitter här,
// serverside, som för matriserna: grund fri, avancerad och expert kräver
// tests_above_base (testConfig.requiresFeature).
// =============================================================================
import { NextResponse } from 'next/server';
import { TEST_KVOT_MEDDELANDE } from '@/lib/quota/kvotmeddelanden';
import { cookies } from 'next/headers';
import { createServerClient } from '@/lib/supabase/server';
import { testSkrivKlient } from '@/lib/tests/skrivKlient';
import { checkTestSessionAccess } from '@/lib/tests/sessionGate';
import { checkDailyTestQuota, quotaExceededBody } from '@/lib/quota/quotaService';
import { signalQuotaWall } from '@/lib/quota/quotaWallSignal';
import { arDeduktivTestTyp, deduktivInnehall, DEDUKTIV_META, nivaForTestTyp, type DeduktivTestTyp } from '@/lib/deduktivV1/fragor.server';
import { FRAGOR_PER_SESSION, pool6 } from '@/lib/deduktivV1/select';
import { nivatest6 } from '@/lib/deduktivV1/urval6';
import { lasSeddaDeduktiva } from '@/lib/tester/sedda.server';
import { dagSthlm } from '@/lib/traning/datum';

const QUOTA_MESSAGE = TEST_KVOT_MEDDELANDE;

/** Frågorna hon inte har fått på länge först. Kan historiken inte läsas dras urvalet ur sessionens id. */
async function urval(userId: string, testType: DeduktivTestTyp): Promise<{ fragor: string[] } | null> {
  try {
    const sedda = await lasSeddaDeduktiva(testSkrivKlient(), userId);
    return { fragor: nivatest6(pool6(nivaForTestTyp(testType)), FRAGOR_PER_SESSION, `${userId}:${Date.now()}`, { sedda, idag: dagSthlm() }).map((q) => q.id) };
  } catch (e) {
    console.error('[deduktiv] sedda frågor', e);
    return null;
  }
}

export async function POST(request: Request) {
  try {
    const supabase = createServerClient({ cookies: await cookies() });
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();
    if (authError || !user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await request.json().catch(() => null);
    const testType = body?.test_type;
    if (!arDeduktivTestTyp(testType)) return NextResponse.json({ error: 'Okänd testtyp' }, { status: 400 });

    const sparr = await checkTestSessionAccess(supabase, user.id, testType);
    if (!sparr.allowed) return NextResponse.json(sparr.body, { status: 402 });

    const quota = await checkDailyTestQuota(supabase, user.id, testType);
    if (!quota.allowed) {
      signalQuotaWall(user.id, `test:${testType}`);
      return NextResponse.json(quotaExceededBody(`test:${testType}`, quota, QUOTA_MESSAGE), { status: 429 });
    }

    const rad = { user_id: user.id, answers: [], test_type: testType };
    const klient = testSkrivKlient();
    let res = await klient.from('logic_test_v4_sessions').insert({ ...rad, meta: { ...DEDUKTIV_META, ...(await urval(user.id, testType)) } }).select('*').single();
    // Saknas meta-kolumnen (migreringen alternativ_blandade inte körd) skapas
    // raden utan meta, och alternativen visas i bankens ordning.
    if (res.error && (res.error.code === 'PGRST204' || res.error.code === '42703')) {
      console.error('[deduktiv] logic_test_v4_sessions.meta saknas, sessionen skapas utan meta');
      res = await klient.from('logic_test_v4_sessions').insert(rad).select('*').single();
    }
    if (res.error || !res.data) {
      console.error('Deduktiv: kunde inte skapa sessionen', res.error);
      return NextResponse.json({ error: 'Failed to create session' }, { status: 500 });
    }
    return NextResponse.json({ session: res.data });
  } catch (error) {
    console.error('Deduktiv session:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

// GET ?id=<uuid>: en session med frågorna (och genomgången när den är avslutad).
// GET ?test_type=deduktiv-grund: användarens sessioner på testet.
export async function GET(request: Request) {
  try {
    const supabase = createServerClient({ cookies: await cookies() });
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();
    if (authError || !user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const url = new URL(request.url);
    const id = url.searchParams.get('id');
    if (id) {
      const { data: session, error } = await supabase.from('logic_test_v4_sessions').select('*').eq('id', id).eq('user_id', user.id).single();
      if (error || !session || !arDeduktivTestTyp(session.test_type)) return NextResponse.json({ error: 'Session not found' }, { status: 404 });
      return NextResponse.json({ session, ...deduktivInnehall(session) });
    }
    const testType = url.searchParams.get('test_type');
    if (!arDeduktivTestTyp(testType)) return NextResponse.json({ error: 'Okänd testtyp' }, { status: 400 });
    const { data: sessions, error } = await supabase
      .from('logic_test_v4_sessions')
      .select('*')
      .eq('user_id', user.id)
      .eq('test_type', testType)
      .order('created_at', { ascending: false });
    if (error) return NextResponse.json({ error: 'Failed to fetch sessions' }, { status: 500 });
    return NextResponse.json({ sessions });
  } catch (error) {
    console.error('Deduktiv session GET:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
