import type {
  AppProgress,
  ExerciseQuestion,
  ModuleId,
  StarttestDomain,
  StarttestResult,
} from '../types/app';

const STORAGE_KEY = 'taalsterk_vmbo_basis_v1';

export function createInitialProgress(): AppProgress {
  return {
    version: 1,
    starttest: {
      completed: false,
      skipped: false,
      completedAt: null,
      domainScores: {
        werkwoordspelling: { correct: 0, total: 3 },
        spelling: { correct: 0, total: 3 },
        grammatica: { correct: 0, total: 3 },
        lezen_schrijven: { correct: 0, total: 3 },
      },
      recommendedFirst: 'werkwoordspelling',
    },
    modules: {
      werkwoordspelling: {
        completedQuestionIds: [],
        firstTryCorrectIds: [],
        needsReviewIds: [],
        writingDrafts: {},
        writingChecklistState: {},
        lastPracticedAt: null,
      },
      spelling: {
        completedQuestionIds: [],
        firstTryCorrectIds: [],
        needsReviewIds: [],
        writingDrafts: {},
        writingChecklistState: {},
        lastPracticedAt: null,
      },
      grammatica: {
        completedQuestionIds: [],
        firstTryCorrectIds: [],
        needsReviewIds: [],
        writingDrafts: {},
        writingChecklistState: {},
        lastPracticedAt: null,
      },
      lezen: {
        completedQuestionIds: [],
        firstTryCorrectIds: [],
        needsReviewIds: [],
        writingDrafts: {},
        writingChecklistState: {},
        lastPracticedAt: null,
      },
      schrijven: {
        completedQuestionIds: [],
        firstTryCorrectIds: [],
        needsReviewIds: [],
        writingDrafts: {},
        writingChecklistState: {},
        lastPracticedAt: null,
      },
    },
    lastExamResult: null,
    recentTopicsCompleted: [],
  };
}

export function loadProgress(): AppProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<AppProgress>;
    const initial = createInitialProgress();

    return {
      version: 1,
      starttest: parsed.starttest
        ? {
            ...initial.starttest,
            ...parsed.starttest,
            domainScores: {
              ...initial.starttest.domainScores,
              ...(parsed.starttest.domainScores ?? {}),
            },
          }
        : initial.starttest,
      modules: {
        werkwoordspelling: {
          ...initial.modules.werkwoordspelling,
          ...(parsed.modules?.werkwoordspelling ?? {}),
        },
        spelling: {
          ...initial.modules.spelling,
          ...(parsed.modules?.spelling ?? {}),
        },
        grammatica: {
          ...initial.modules.grammatica,
          ...(parsed.modules?.grammatica ?? {}),
        },
        lezen: {
          ...initial.modules.lezen,
          ...(parsed.modules?.lezen ?? {}),
        },
        schrijven: {
          ...initial.modules.schrijven,
          ...(parsed.modules?.schrijven ?? {}),
        },
      },
      lastExamResult: parsed.lastExamResult ?? null,
      recentTopicsCompleted: Array.isArray(parsed.recentTopicsCompleted)
        ? parsed.recentTopicsCompleted
        : [],
    };
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(progress: AppProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore quota/private-mode storage failures gracefully
  }
}

export function resetProgressStorage(): AppProgress {
  const fresh = createInitialProgress();
  saveProgress(fresh);
  return fresh;
}

export function normalizeTextForMatch(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

export function normalizeSentenceForMatch(input: string): string {
  return input
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/\s+([.,!?])/g, '$1');
}

export function checkQuestionAnswer(
  question: ExerciseQuestion,
  userResponse: string | number
): boolean {
  if (question.kind === 'multiple_choice') {
    return userResponse === question.correctIndex;
  }

  if (question.kind === 'fill_in') {
    const cleaned = normalizeTextForMatch(String(userResponse));
    return question.acceptedAnswers.some(
      (ans) => normalizeTextForMatch(ans) === cleaned
    );
  }

  if (question.kind === 'fix_sentence') {
    const userTrimmed = normalizeSentenceForMatch(String(userResponse));
    return question.acceptedAnswers.some((ans) => {
      // Check case-sensitive for capitalization tasks if exact match is required,
      // or fallback if question explicitly tests punctuation/capitals.
      const normalizedTarget = normalizeSentenceForMatch(ans);
      return userTrimmed === normalizedTarget;
    });
  }

  if (question.kind === 'order_words') {
    const userTrimmed = normalizeSentenceForMatch(String(userResponse));
    const candidates = [
      question.correctSentence,
      ...(question.acceptedSentences ?? []),
    ];
    return candidates.some(
      (ans) =>
        normalizeSentenceForMatch(ans).toLowerCase() ===
        userTrimmed.toLowerCase()
    );
  }

  if (question.kind === 'open_reading') {
    const cleaned = normalizeTextForMatch(String(userResponse));
    if (!cleaned || cleaned.length < 2) return false;

    if (
      question.exactAccepted?.some(
        (ans) => normalizeTextForMatch(ans) === cleaned
      )
    ) {
      return true;
    }

    // Require at least one keyword from each required keyword group
    if (question.acceptedKeywords.length > 0) {
      return question.acceptedKeywords.every((synonymGroup) =>
        synonymGroup.some((kw) => cleaned.includes(normalizeTextForMatch(kw)))
      );
    }
    return false;
  }

  return false;
}

export function computeRecommendedModule(
  scores: StarttestResult['domainScores']
): ModuleId {
  // Prioritize grammar & spelling as core focus if tied
  const order: Array<{ domain: StarttestDomain; moduleId: ModuleId }> = [
    { domain: 'werkwoordspelling', moduleId: 'werkwoordspelling' },
    { domain: 'spelling', moduleId: 'spelling' },
    { domain: 'grammatica', moduleId: 'grammatica' },
    { domain: 'lezen_schrijven', moduleId: 'lezen' },
  ];

  let lowestRatio = 2;
  let chosen: ModuleId = 'werkwoordspelling';

  for (const item of order) {
    const s = scores[item.domain];
    const ratio = s.total > 0 ? s.correct / s.total : 0;
    if (ratio < lowestRatio) {
      lowestRatio = ratio;
      chosen = item.moduleId;
    }
  }
  return chosen;
}

export function getSuggestedNextModule(progress: AppProgress): ModuleId {
  // 1. If any module has review items, prioritize werkwoordspelling/spelling/grammatica first
  const priorityOrder: ModuleId[] = [
    'werkwoordspelling',
    'spelling',
    'grammatica',
    'lezen',
    'schrijven',
  ];

  for (const id of priorityOrder) {
    if (progress.modules[id].needsReviewIds.length > 0) {
      return id;
    }
  }

  // 2. If starttest completed and recommended module isn't finished yet, suggest it
  if (progress.starttest.completed) {
    const rec = progress.starttest.recommendedFirst;
    if (progress.modules[rec].completedQuestionIds.length < 10) {
      return rec;
    }
  }

  // 3. Otherwise suggest least completed core module
  let best: ModuleId = 'werkwoordspelling';
  let minCount = Infinity;
  for (const id of priorityOrder) {
    const count = progress.modules[id].completedQuestionIds.length;
    if (count < minCount) {
      minCount = count;
      best = id;
    }
  }
  return best;
}

export const WRITING_CHECKLIST = [
  'Heb ik alle gevraagde informatie opgenomen?',
  'Zijn mijn zinnen duidelijk en volledig?',
  'Heb ik hoofdletters en leestekens gebruikt?',
  'Heb ik de werkwoorden gecontroleerd?',
  'Past mijn aanhef en afsluiting bij de situatie?',
];
