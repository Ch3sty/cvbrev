import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { createServerClient } from '@/lib/supabase/server';
import { testSkrivKlient } from '@/lib/tests/skrivKlient';
import { unikaSvar, SVARSNYCKLAR } from '@/lib/tests/sparaSvar';
import { calculateScore, validateAnswer } from '@/lib/verbalTestV2/validator.v2';
import type { TestAnswer } from '@/lib/verbalTestV2/types.v2';
import { totalForSession } from '@/app/dashboard/tester/testConfig';
import { markeraTestBricka } from '@/lib/onboarding/komigang-server';
import { skickaUnderlagStatistik } from '@/lib/tests/klassiskStatistik';
import { sessionstid } from '@/lib/tests/sessionstid';

export async function POST(request: NextRequest) {
  try {
    const cookieStore = await cookies();
    const supabase = createServerClient({ cookies: cookieStore });

    const { data: { user }, error: authError } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { sessionId } = body;

    if (!sessionId) {
      return NextResponse.json(
        { error: 'Missing session ID' },
        { status: 400 }
      );
    }

    // Get session
    const { data: session, error: fetchError } = await supabase
      .from('logic_test_v4_sessions')
      .select('*')
      .eq('id', sessionId)
      .eq('user_id', user.id)
      .single();

    if (fetchError || !session) {
      return NextResponse.json(
        { error: 'Session not found' },
        { status: 404 }
      );
    }

    // Validate all answers and add isCorrect flag
    const answers: TestAnswer[] = unikaSvar(session.answers, SVARSNYCKLAR.verbalPastaende);
    const validatedAnswers = answers.map(answer => {
      const validation = validateAnswer(
        answer.passageId,
        answer.statementIndex,
        answer.answer
      );

      return {
        ...answer,
        isCorrect: validation.isCorrect
      };
    });

    // Calculate score
    const scoreResult = calculateScore(validatedAnswers, totalForSession('verbal-resonemang-v2', session.meta));

    // Sessionens tid räknas från started_at (servertid), så en omladdning
    // mitt i testet inte nollar den (src/lib/tests/sessionstid.ts). Summan av
    // tiden per uppgift är bara reserv när started_at saknas.
    const activeTime = answers.reduce(
      (sum: number, a) => sum + (typeof a.timeSpent === 'number' ? a.timeSpent : 0),
      0
    );
    const timeSpent = sessionstid(session.started_at, Date.now(), activeTime);

    // Update session with score and completion
    const { error: updateError } = await testSkrivKlient()
      .from('logic_test_v4_sessions')
      .update({
        answers: validatedAnswers,
        score: scoreResult.score,
        time_spent: timeSpent,
        completed_at: new Date().toISOString()
      })
      .eq('id', sessionId)
      .eq('user_id', user.id);

    // Frågestatistiken (kalibreringen), bara första avslutet, typ klassisk.
    if (!updateError) {
      void skickaUnderlagStatistik({ userId: user.id, testType: session.test_type, answers: validatedAnswers, redanAvslutad: !!session.completed_at, etikett: 'verbalTestV2' });
    }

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

    return NextResponse.json({
      success: true,
      score: scoreResult.score,
      maxScore: scoreResult.maxScore,
      percentage: scoreResult.percentage
    });
  } catch (error) {
    console.error('Unexpected error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
