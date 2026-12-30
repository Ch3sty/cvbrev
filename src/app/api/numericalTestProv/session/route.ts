import { UNDERLAG_META } from '@/lib/tester/underlagVersion';
import { PROV_TOTAL_QUESTIONS6, selectProvPassagesForSession } from '@/lib/numericalTestProv/selectProv';
import { vnGenomgang } from '@/lib/tester/vn-nivatest.server';
import { randomUUID } from 'crypto';
import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { createServerClient } from '@/lib/supabase/server';
import { testSkrivKlient } from '@/lib/tests/skrivKlient';
import { checkTestSessionAccess } from '@/lib/tests/sessionGate';
import { checkProvAllowance, PROV_TEST_TYPES } from '@/lib/prov/allowance';

const TEST_TYPE = PROV_TEST_TYPES.numerisk;

export async function POST() {
  try {
    const cookieStore = await cookies();
    const supabase = createServerClient({ cookies: cookieStore });

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Nivåspärren, serverside. Grundnivån är fri, allt över den kräver
    // tests_above_base och provläget test_exam_mode
    // (docs/plan-paket-och-onboarding.md avsnitt 4). Kortet i hubben stoppar
    // bara ett klick, inte en direktnavigering till startsidan.
    const sparr = await checkTestSessionAccess(supabase, user.id, TEST_TYPE);
    if (!sparr.allowed) {
      return NextResponse.json(sparr.body, { status: 402 });
    }

    const allowance = await checkProvAllowance(supabase, user.id, TEST_TYPE);
    if (!allowance.allowed) {
      return NextResponse.json(
        { error: 'prov_rate_limited', nextAvailableAt: allowance.nextAvailableAt },
        { status: 429 }
      );
    }

    const { data: session, error: createError } = await testSkrivKlient()
      .from('logic_test_v4_sessions')
      .insert({ user_id: user.id, test_type: TEST_TYPE, answers: [], meta: { ...UNDERLAG_META, antal: PROV_TOTAL_QUESTIONS6, delar: selectProvPassagesForSession(randomUUID(), UNDERLAG_META.underlag_version).map((p) => p.id) } })
      .select()
      .single();

    if (createError) {
      console.error('Error creating numeric prov session:', createError);
      return NextResponse.json({ error: 'Failed to create session' }, { status: 500 });
    }

    return NextResponse.json({ session });
  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const cookieStore = await cookies();
    const supabase = createServerClient({ cookies: cookieStore });

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const url = new URL(request.url);
    const sessionId = url.searchParams.get('id');

    // ?id=<uuid> hämtar en enskild session (för att återuppta pågående test).
    if (sessionId) {
      const { data: session, error: fetchError } = await supabase
        .from('logic_test_v4_sessions')
        .select('*')
        .eq('id', sessionId)
        .eq('user_id', user.id)
        .single();

      if (fetchError || !session) {
        return NextResponse.json({ error: 'Session not found' }, { status: 404 });
      }

      return NextResponse.json({ session, ...(session.completed_at ? { genomgang: vnGenomgang('numeriskt-test-prov', session.id, session.meta, session.answers) } : {}) });
    }

    const { data: sessions, error: fetchError } = await supabase
      .from('logic_test_v4_sessions')
      .select('*')
      .eq('user_id', user.id)
      .eq('test_type', TEST_TYPE)
      .order('created_at', { ascending: false });

    if (fetchError) {
      console.error('Error fetching numeric prov sessions:', fetchError);
      return NextResponse.json({ error: 'Failed to fetch sessions' }, { status: 500 });
    }

    return NextResponse.json({ sessions });
  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
