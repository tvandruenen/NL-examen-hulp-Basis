import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Lightbulb,
  RotateCcw,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { getModuleById, getReadingTextById } from '../data/allModules';
import type { ModuleId, ModuleProgress, ViewState } from '../types/app';
import { QuestionCard } from './QuestionCard';
import { WritingExerciseView } from './WritingExerciseView';

interface ModulePracticeViewProps {
  moduleId: ModuleId;
  onlyReview?: boolean;
  moduleProgress: ModuleProgress;
  onRecordQuestionResult: (
    moduleId: ModuleId,
    questionId: string,
    topic: string,
    firstTryCorrect: boolean,
    hadMistake: boolean
  ) => void;
  onSaveWriting: (
    moduleId: ModuleId,
    questionId: string,
    topic: string,
    draft: string,
    checkedItems: string[]
  ) => void;
  onNavigate: (view: ViewState) => void;
}

export function ModulePracticeView({
  moduleId,
  onlyReview = false,
  moduleProgress,
  onRecordQuestionResult,
  onSaveWriting,
  onNavigate,
}: ModulePracticeViewProps) {
  const mod = getModuleById(moduleId);

  const sessionQuestions = useMemo(() => {
    if (onlyReview && moduleProgress.needsReviewIds.length > 0) {
      const filtered = mod.questions.filter((q) =>
        moduleProgress.needsReviewIds.includes(q.id)
      );
      if (filtered.length > 0) return filtered;
    }
    return mod.questions;
  }, [mod.questions, onlyReview, moduleProgress.needsReviewIds]);

  // If user has not started yet, show theory intro first
  const [phase, setPhase] = useState<'theory' | 'practice' | 'summary'>(
    onlyReview || moduleProgress.completedQuestionIds.length > 0
      ? 'practice'
      : 'theory'
  );
  const [showTheoryDrawer, setShowTheoryDrawer] = useState(false);

  // Resume at first uncompleted question if available
  const initialIndex = useMemo(() => {
    if (onlyReview) return 0;
    const firstUnfinished = sessionQuestions.findIndex(
      (q) => !moduleProgress.completedQuestionIds.includes(q.id)
    );
    return firstUnfinished >= 0 ? firstUnfinished : 0;
  }, [onlyReview, sessionQuestions, moduleProgress.completedQuestionIds]);

  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [sessionStats, setSessionStats] = useState<{
    goodTopics: string[];
    attentionTopics: string[];
    firstTryCount: number;
    answeredCount: number;
  }>({
    goodTopics: [],
    attentionTopics: [],
    firstTryCount: 0,
    answeredCount: 0,
  });

  useEffect(() => {
    setPhase(
      onlyReview || moduleProgress.completedQuestionIds.length > 0
        ? 'practice'
        : 'theory'
    );
    setCurrentIndex(initialIndex);
    setShowTheoryDrawer(false);
    setSessionStats({
      goodTopics: [],
      attentionTopics: [],
      firstTryCount: 0,
      answeredCount: 0,
    });
  }, [moduleId, onlyReview]);

  const currentQuestion = sessionQuestions[currentIndex];

  const handleAnswered = (firstTryCorrect: boolean, hadMistake: boolean) => {
    if (!currentQuestion) return;
    onRecordQuestionResult(
      moduleId,
      currentQuestion.id,
      currentQuestion.topic,
      firstTryCorrect,
      hadMistake
    );

    setSessionStats((prev) => {
      const nextGood = firstTryCorrect
        ? Array.from(new Set([...prev.goodTopics, currentQuestion.topic]))
        : prev.goodTopics;
      const nextAttention =
        !firstTryCorrect || hadMistake
          ? Array.from(new Set([...prev.attentionTopics, currentQuestion.topic]))
          : prev.attentionTopics;

      return {
        goodTopics: nextGood,
        attentionTopics: nextAttention,
        firstTryCount: prev.firstTryCount + (firstTryCorrect ? 1 : 0),
        answeredCount: prev.answeredCount + 1,
      };
    });
  };

  const handleContinue = () => {
    if (currentIndex + 1 < sessionQuestions.length) {
      setCurrentIndex((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setPhase('summary');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleRestartModule = () => {
    setCurrentIndex(0);
    setSessionStats({
      goodTopics: [],
      attentionTopics: [],
      firstTryCount: 0,
      answeredCount: 0,
    });
    setPhase('practice');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Top Breadcrumb & Controls */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate({ type: 'home' })}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer min-h-[42px]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Startscherm</span>
          </button>
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
              {mod.title}
              {onlyReview ? ' · Herhalen' : ''}
            </h1>
          </div>
        </div>

        {phase === 'practice' && (
          <button
            type="button"
            onClick={() => setShowTheoryDrawer((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer min-h-[42px]"
          >
            <Lightbulb className="h-4 w-4 text-blue-700" />
            <span>
              {showTheoryDrawer ? 'Sluit korte uitleg' : 'Bekijk korte uitleg'}
            </span>
          </button>
        )}
      </div>

      {/* Collapsible Theory Reference while practicing */}
      {phase === 'practice' && showTheoryDrawer && (
        <section className="mb-6 rounded-2xl border border-blue-200 bg-blue-50/60 p-6">
          <h2 className="text-base font-bold text-slate-900">
            Korte uitleg en voorbeelden
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {mod.theoryIntro.map((block) => (
              <div
                key={block.title}
                className="rounded-xl border border-slate-200 bg-white p-4"
              >
                <h3 className="text-sm font-bold text-slate-900">
                  {block.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {block.explanation}
                </p>
                <p className="mt-2.5 text-sm font-semibold text-blue-800">
                  Voorbeeld: “{block.exampleSentence}”
                </p>
                <p className="mt-1 text-xs text-slate-600">{block.exampleNote}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Phase 1: Theory Briefing */}
      {phase === 'theory' && (
        <section className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2 text-sm font-semibold text-blue-700">
            <BookOpen className="h-4 w-4" />
            <span>Korte uitleg vooraf · {mod.estimatedMinutes}</span>
          </div>
          <h2 className="mt-2 text-2xl font-bold text-slate-900">
            Zo pak je {mod.title.toLowerCase()} aan
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Lees deze korte regels en voorbeelden rustig door voordat je begint.
            Tijdens het oefenen kun je deze uitleg altijd opnieuw openen.
          </p>

          <div className="mt-6 space-y-5">
            {mod.theoryIntro.map((block) => (
              <div
                key={block.title}
                className="rounded-xl border border-slate-200 bg-slate-50 p-5"
              >
                <h3 className="text-base font-bold text-slate-900">
                  {block.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {block.explanation}
                </p>
                <div className="mt-3 rounded-lg border border-slate-200 bg-white p-3.5">
                  <p className="text-sm font-bold text-slate-900">
                    Voorbeeld: {block.exampleSentence}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    {block.exampleNote}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm text-slate-500">
              {sessionQuestions.length} opdrachten van makkelijk naar uitdagend
            </span>
            <button
              type="button"
              onClick={() => setPhase('practice')}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3.5 text-base font-bold text-white hover:bg-blue-800 transition-colors cursor-pointer min-h-[48px]"
            >
              <span>Begin met de opdrachten</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </section>
      )}

      {/* Phase 2: Practice Questions */}
      {phase === 'practice' && currentQuestion && (
        <div>
          {/* Session Progress Bar */}
          <div className="mx-auto mb-6 max-w-3xl">
            <div className="mb-2 flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Voortgang in deze reeks</span>
              <span className="font-mono-nums font-semibold text-slate-700">
                {currentIndex + 1} / {sessionQuestions.length}
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full bg-blue-700 transition-all duration-300"
                style={{
                  width: `${Math.round(
                    ((currentIndex + 1) / sessionQuestions.length) * 100
                  )}%`,
                }}
              />
            </div>
          </div>

          {currentQuestion.kind === 'writing' ? (
            <WritingExerciseView
              question={currentQuestion}
              savedDraft={moduleProgress.writingDrafts[currentQuestion.id] ?? ''}
              savedChecked={
                moduleProgress.writingChecklistState[currentQuestion.id] ?? []
              }
              questionNumber={currentIndex + 1}
              totalQuestions={sessionQuestions.length}
              onSaveProgress={(draft, checked) =>
                onSaveWriting(
                  moduleId,
                  currentQuestion.id,
                  currentQuestion.topic,
                  draft,
                  checked
                )
              }
              onContinue={handleContinue}
              continueLabel={
                currentIndex + 1 < sessionQuestions.length
                  ? 'Volgende schrijfopdracht'
                  : 'Rond dit onderdeel af'
              }
            />
          ) : (
            <QuestionCard
              question={currentQuestion}
              readingText={getReadingTextById(currentQuestion.readingTextId)}
              questionNumber={currentIndex + 1}
              totalQuestions={sessionQuestions.length}
              onAnswered={handleAnswered}
              onContinue={handleContinue}
              continueLabel={
                currentIndex + 1 < sessionQuestions.length
                  ? 'Volgende vraag'
                  : 'Bekijk overzicht'
              }
            />
          )}
        </div>
      )}

      {/* Phase 3: End-of-Module Summary */}
      {phase === 'summary' && (
        <section className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-3 text-emerald-700">
            <CheckCircle2 className="h-7 w-7" />
            <span className="text-sm font-bold">Onderdeel afgerond</span>
          </div>

          <h2 className="mt-2 text-2xl font-extrabold text-slate-900">
            Goed geoefend met {mod.title}!
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Elke keer dat je oefent, train je jezelf om patronen sneller te
            herkennen. Hier zie je wat al goed ging en wat je nog even kunt
            herhalen.
          </p>

          {moduleId !== 'schrijven' && sessionStats.answeredCount > 0 && (
            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-sm font-semibold text-slate-700">
                In één keer goed in deze sessie:{' '}
                <span className="font-mono-nums font-bold text-slate-900">
                  {sessionStats.firstTryCount} van {sessionStats.answeredCount}
                </span>
              </p>
            </div>
          )}

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-5">
              <h3 className="text-base font-bold text-emerald-950">
                Wat ging al goed
              </h3>
              {moduleId === 'schrijven' ? (
                <p className="mt-2 text-sm text-emerald-900">
                  Je hebt geoefend met praktische e-mails en berichten. Blijf
                  altijd de 5-punten-checklist gebruiken bij je laatste controle.
                </p>
              ) : sessionStats.goodTopics.length > 0 ? (
                <ul className="mt-2.5 space-y-1.5 text-sm text-emerald-900">
                  {sessionStats.goodTopics.map((topic) => (
                    <li key={topic}>✓ {topic}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-emerald-900">
                  Je hebt alle opdrachten afgemaakt en verbeterd waar nodig!
                </p>
              )}
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-5">
              <h3 className="text-base font-bold text-amber-950">
                Nog even aandacht voor
              </h3>
              {moduleProgress.needsReviewIds.length > 0 ? (
                <div className="mt-2 text-sm text-amber-950">
                  <p>
                    Er staan nog{' '}
                    <span className="font-mono-nums font-bold">
                      {moduleProgress.needsReviewIds.length}
                    </span>{' '}
                    opdrachten klaar om later nog eens te herhalen:
                  </p>
                  <ul className="mt-2 space-y-1">
                    {sessionStats.attentionTopics.map((topic) => (
                      <li key={topic}>• {topic}</li>
                    ))}
                  </ul>
                </div>
              ) : (
                <p className="mt-2 text-sm text-amber-950">
                  Op dit moment heb je geen openstaande herhaalvragen in dit
                  onderdeel. Heel netjes!
                </p>
              )}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {moduleProgress.needsReviewIds.length > 0 && (
              <button
                type="button"
                onClick={() =>
                  onNavigate({
                    type: 'module',
                    moduleId,
                    onlyReview: true,
                  })
                }
                className="inline-flex items-center gap-2 rounded-xl bg-amber-800 px-5 py-3 text-sm font-bold text-white hover:bg-amber-900 cursor-pointer min-h-[44px]"
              >
                <RotateCcw className="h-4 w-4" />
                <span>
                  Herhaal lastige vragen ({moduleProgress.needsReviewIds.length})
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={handleRestartModule}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer min-h-[44px]"
            >
              <span>Opdrachten opnieuw doen</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate({ type: 'studyplan' })}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white hover:bg-blue-800 cursor-pointer min-h-[44px]"
            >
              <span>Naar jouw oefenplan</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
