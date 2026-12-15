import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { createServerClient } from '@/lib/supabase/server';
import { testSkrivKlient } from '@/lib/tests/skrivKlient';
import { checkTestSessionAccess } from '@/lib/tests/sessionGate';
import { skapaPersonlighetSession } from '@/lib/personalityTest/skapaSession.server';

type TestType = 'personlighet-grund' | 'personlighet-avancerad';

function isValidTestType(value: unknown): value is TestType {
  return value === 'personlighet-grund' || value === 'personlighet-avancerad';
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const testType = body?.testType;

    if (!isValidTestType(testType)) {
      return NextResponse.json({ error: 'Invalid testType' }, { status: 400 });
    }

    const cookieStore = await cookies();
    const supabase = createServerClient({ cookies: cookieStore });

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Nivåspärren, serverside. Grundnivån är fri, den fördjupade kräver
    // tests_above_base (docs/plan-paket-och-onboarding.md avsnitt 4).
    const sparr = await checkTestSessionAccess(supabase, user.id, testType);
    if (!sparr.allowed) {
      return NextResponse.json(sparr.body, { status: 402 });
    }

    // Alla nya grundsessioner är grund-v2. Med franSnabbtest följer provets
    // 20 svar med om provet är kontots och högst 90 dagar gammalt
    // (docs/plan-personlighet-resultat-2026-12.md avsnitt 4.3).
    const franSnabbtest = typeof body?.franSnabbtest === 'string' ? body.franSnabbtest : null;
    const svar = await skapaPersonlighetSession(testSkrivKlient(), user.id, testType, franSnabbtest);
    if (!svar.ok) {
      return NextResponse.json({ error: svar.fel }, { status: svar.status });
    }
    const session = svar.session;

    return NextResponse.json({ session });
  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET(request: Request) {
  try {
    const url = new URL(request.url);
    const testType = url.searchParams.get('testType');

    const cookieStore = await cookies();
    const supabase = createServerClient({ cookies: cookieStore });

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    let query = supabase
      .from('personality_test_sessions')
      .select('id, test_type, scores, time_spent, completed_at, started_at')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (isValidTestType(testType)) {
      query = query.eq('test_type', testType);
    }

    const { data: sessions, error: fetchError } = await query;

    if (fetchError) {
      console.error('Error fetching personality sessions:', fetchError);
      return NextResponse.json(
        { error: 'Failed to fetch sessions' },
        { status: 500 }
      );
    }

    return NextResponse.json({ sessions: sessions ?? [] });
  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
