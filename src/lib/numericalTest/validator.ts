import type { TestAnswer, ScoreBreakdown, QuestionType } from './types';
import questionBank from './questionBank.json';
import parti02 from './underlagParti02.json';
import parti03 from './underlagParti03.json';
import type { Passage } from './types';
import { GRUND6 } from '@/lib/numeriskV6/bank';

const frysta = questionBank as Passage[];
// Rättningen hittar alla underlag, oavsett sessionens underlagsversion.
const medParti02 = [...frysta, ...(parti02 as unknown as Passage[])];
const fore6 = [...medParti02, ...(parti03 as unknown as Passage[])];
const passages = [...fore6, ...(GRUND6 as unknown as Passage[])];

export function validateAnswer(
  passageId: string,
  questionId: string,
  selectedAnswerId: string
): boolean {
  const passage = passages.find((p) => p.id === passageId);
  if (!passage) return false;

  const question = passage.questions.find((q) => q.id === questionId);
  if (!question) return false;

  return question.correctAnswerId === selectedAnswerId;
}

export function calculateScore(answers: TestAnswer[]): number {
  return answers.filter((answer) => answer.isCorrect).length;
}

export function getScoreByDifficulty(answers: TestAnswer[]) {
  const breakdown = {
    difficulty1: { correct: 0, total: 0 },
    difficulty2: { correct: 0, total: 0 },
    difficulty3: { correct: 0, total: 0 },
  };

  answers.forEach((answer) => {
    const passage = passages.find((p) => p.id === answer.passageId);
    if (!passage) return;

    const question = passage.questions.find((q) => q.id === answer.questionId);
    if (!question) return;

    const diffKey = `difficulty${question.difficulty}` as keyof typeof breakdown;
    breakdown[diffKey].total++;
    if (answer.isCorrect) {
      breakdown[diffKey].correct++;
    }
  });

  return breakdown;
}

export function getScoreByType(answers: TestAnswer[]) {
  const breakdown: { [key in QuestionType]: { correct: number; total: number } } = {
    table: { correct: 0, total: 0 },
    graph: { correct: 0, total: 0 },
    word_problem: { correct: 0, total: 0 },
    series: { correct: 0, total: 0 },
    conversion: { correct: 0, total: 0 },
  };

  answers.forEach((answer) => {
    const passage = passages.find((p) => p.id === answer.passageId);
    if (!passage) return;

    breakdown[passage.type].total++;
    if (answer.isCorrect) {
      breakdown[passage.type].correct++;
    }
  });

  return breakdown;
}

export function getScoreByTopic(answers: TestAnswer[]) {
  const breakdown: { [topic: string]: { correct: number; total: number } } = {};

  answers.forEach((answer) => {
    const passage = passages.find((p) => p.id === answer.passageId);
    if (!passage) return;

    if (!breakdown[passage.topic]) {
      breakdown[passage.topic] = { correct: 0, total: 0 };
    }

    breakdown[passage.topic].total++;
    if (answer.isCorrect) {
      breakdown[passage.topic].correct++;
    }
  });

  return breakdown;
}

export function getAverageTimePerQuestion(answers: TestAnswer[]): number {
  if (answers.length === 0) return 0;
  const totalTime = answers.reduce((sum, answer) => sum + answer.timeSpent, 0);
  return Math.round(totalTime / answers.length);
}

export function getPassageById(passageId: string): Passage | undefined {
  return passages.find((p) => p.id === passageId);
}

/** Urvalets pool: version 1 de frysta underlagen, version 2 plus parti 02, version 3 till 5 plus parti 03, version 6 den nya banken (src/lib/tester/underlagVersion.ts). */
export function getAllPassages(version: 1 | 2 | 3 | 4 | 5 | 6 = 1): Passage[] {
  if (version >= 6) return GRUND6 as unknown as Passage[];
  // Version 4 och 5 ändrar bara verbalt; numeriskt är som version 3.
  return version >= 3 ? fore6 : version === 2 ? medParti02 : frysta;
}
