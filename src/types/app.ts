export type ModuleId =
  | 'werkwoordspelling'
  | 'spelling'
  | 'grammatica'
  | 'lezen'
  | 'schrijven';

export type StarttestDomain =
  | 'werkwoordspelling'
  | 'spelling'
  | 'grammatica'
  | 'lezen_schrijven';

export type ViewState =
  | { type: 'home' }
  | { type: 'starttest' }
  | { type: 'module'; moduleId: ModuleId; onlyReview?: boolean }
  | { type: 'studyplan' }
  | { type: 'examentraining' };

export type QuestionKind =
  | 'multiple_choice'
  | 'fill_in'
  | 'fix_sentence'
  | 'order_words'
  | 'open_reading'
  | 'writing';

export interface ReadingParagraph {
  label: string;
  text: string;
}

export interface ReadingText {
  id: string;
  title: string;
  sourceLabel: string;
  paragraphs: ReadingParagraph[];
}

export interface TheoryBlock {
  title: string;
  explanation: string;
  exampleSentence: string;
  exampleNote: string;
}

export interface BaseQuestion {
  id: string;
  moduleId: ModuleId;
  topic: string;
  difficulty: 'makkelijk' | 'gemiddeld' | 'uitdagend';
  kind: QuestionKind;
  prompt: string;
  context?: string;
  hint: string;
  explanation: string;
  readingTextId?: string;
  textLocation?: string; // Waar in de tekst het antwoord staat
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  kind: 'multiple_choice';
  options: string[];
  correctIndex: number;
}

export interface FillInQuestion extends BaseQuestion {
  kind: 'fill_in';
  sentenceBefore: string;
  sentenceAfter: string;
  acceptedAnswers: string[];
  placeholder?: string;
}

export interface FixSentenceQuestion extends BaseQuestion {
  kind: 'fix_sentence';
  brokenSentence: string;
  acceptedAnswers: string[];
  instruction?: string;
}

export interface OrderWordsQuestion extends BaseQuestion {
  kind: 'order_words';
  words: string[];
  correctSentence: string;
  acceptedSentences?: string[];
}

export interface OpenReadingQuestion extends BaseQuestion {
  kind: 'open_reading';
  acceptedKeywords: string[][]; // Each inner array is a group of synonyms; at least one group or all required keywords must match
  exactAccepted?: string[];
  sampleAnswer: string;
}

export interface WritingQuestion extends BaseQuestion {
  kind: 'writing';
  situation: string;
  recipient: string;
  requirements: string[];
  starterHints: string[];
  modelAnswer: string;
  modelFeedbackPoints: string[];
}

export type ExerciseQuestion =
  | MultipleChoiceQuestion
  | FillInQuestion
  | FixSentenceQuestion
  | OrderWordsQuestion
  | OpenReadingQuestion
  | WritingQuestion;

export interface ModuleDefinition {
  id: ModuleId;
  title: string;
  shortTitle: string;
  subtitle: string;
  estimatedMinutes: string;
  priorityNote: string;
  theoryIntro: TheoryBlock[];
  questions: ExerciseQuestion[];
}

export interface StarttestQuestion {
  id: string;
  domain: StarttestDomain;
  domainLabel: string;
  topic: string;
  prompt: string;
  context?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface StarttestResult {
  completed: boolean;
  skipped: boolean;
  completedAt: string | null;
  domainScores: Record<StarttestDomain, { correct: number; total: number }>;
  recommendedFirst: ModuleId;
}

export interface ExamAttemptResult {
  completedAt: string;
  domainScores: Record<'lezen' | 'werkwoordspelling' | 'spelling' | 'grammatica', { correct: number; total: number }>;
  totalClosedCorrect: number;
  totalClosedQuestions: number;
  mistakes: Array<{
    questionId: string;
    domainLabel: string;
    topic: string;
    prompt: string;
    userAnswer: string;
    correctAnswer: string;
    explanation: string;
    textLocation?: string;
    recommendedModule: ModuleId;
  }>;
  writingDraft: string;
  writingCheckedItems: string[];
}

export interface ModuleProgress {
  completedQuestionIds: string[];
  firstTryCorrectIds: string[];
  needsReviewIds: string[];
  writingDrafts: Record<string, string>;
  writingChecklistState: Record<string, string[]>;
  lastPracticedAt: string | null;
}

export interface AppProgress {
  version: number;
  starttest: StarttestResult;
  modules: Record<ModuleId, ModuleProgress>;
  lastExamResult: ExamAttemptResult | null;
  recentTopicsCompleted: Array<{
    moduleId: ModuleId;
    topic: string;
    completedAt: string;
  }>;
}
