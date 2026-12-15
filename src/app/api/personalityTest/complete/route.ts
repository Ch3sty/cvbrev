import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { createServerClient } from '@/lib/supabase/server';
import { testSkrivKlient } from '@/lib/tests/skrivKlient';
import { unikaSvar, SVARSNYCKLAR } from '@/lib/tests/sparaSvar';
import { bankForSession } from '@/lib/personalityTest/bank';
import { raknaForSession } from '@/lib/personlighet/resultat.server';
import { computeScores, isComplete } from '@/lib/personalityTest/scoring';
import type { PersonalityAnswer } from '@/lib/personalityTest/types';
import { logPremiumUsage } from '@/lib/premium/logPremiumUsage';
import { markeraTestBricka } from '@/lib/onboarding/komigang-server';

/** Den enda testnivån som ligger bakom Premium (se testCatalog.ts). */
const PREMIUM_LOCKED_TEST = 'personlighet-avancerad';

export async function POST(request: Request) {
  try {
    const { sessionId } = await request.json();
    if (!sessionId) {
      return NextResponse.json({ error: 'Missing sessionId' }, { status: 400 });
    }

    const cookieStore = await cookies();
    const supabase = createServerClient({ cookies: cookieStore });

    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { data: session, error: fetchError } = await supabase
      .from('personality_test_sessions')
      .select('*')
      .eq('id', sessionId)
      .eq('user_id', user.id)
      .single();

    if (fetchError || !session) {
      return NextResponse.json({ error: 'Session not found' }, { status: 404 });
    }

    if (session.completed_at) {
      return NextResponse.json({
        message: 'Session already completed',
        scores: session.scores,
        facetScores: session.facet_scores,
      });
    }

    const itemBank = bankForSession(session);

    const answers = unikaSvar<PersonalityAnswer>(session.answers, SVARSNYCKLAR.personlighet);

    if (!isComplete(itemBank, answers)) {
      return NextResponse.json(
        { error: 'Not all questions answered' },
        { status: 400 }
      );
    }

    const profile = computeScores(itemBank, answers);

    const timeSpent = Math.floor(
      (Date.now() - new Date(session.started_at).getTime()) / 1000
    );

    // Det nya resultatet (lägen, färg, svarsstil) fryses i samma uppdatering
    // som completed_at (docs/plan-personlighet-resultat-2026-12.md avsnitt 2.3).
    // Råpoängen i scores räknas som förut. Fel i räkningen får aldrig fälla
    // avslutet: då fryses resultatet vid första visningen i stället.
    let resultat = null;
    try {
      resultat = await raknaForSession(
        testSkrivKlient(),
        { ...session, answers, scores: profile.scores, facet_scores: profile.facetScores ?? null, time_spent: timeSpent },
        { medHistorik: true }
      );
    } catch (e) {
      console.error('[personlighet] resultatet kunde inte räknas vid avslut:', e);
    }

    const { error: updateError } = await testSkrivKlient()
      .from('personality_test_sessions')
      .update({
        completed_at: new Date().toISOString(),
        time_spent: timeSpent,
        scores: profile.scores,
        facet_scores: profile.facetScores ?? null,
        ...(resultat ? { resultat, norm_version: resultat.normVersion } : {}),
      })
      .eq('id', sessionId)
      .eq('user_id', user.id);

    // Hjälpredan Kom igång: kvittera brickan när testet faktiskt är slutfört.
    // Tyst vid fel, får aldrig fälla svaret.
    void markeraTestBricka(user.id, session.test_type);

    if (updateError) {
      console.error('Error completing session:', updateError);
      return NextResponse.json(
        { error: 'Failed to complete session' },
        { status: 500 }
      );
    }

    // Våg 1 punkt 4: ett genomfört test på den låsta nivån är premiumanvändning
    // och loggas som sådan.
    if (session.test_type === PREMIUM_LOCKED_TEST) {
      logPremiumUsage(user.id, 'test_session', { testType: session.test_type });
    }

    return NextResponse.json({
      success: true,
      scores: profile.scores,
      facetScores: profile.facetScores,
      timeSpent,
    });
  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
