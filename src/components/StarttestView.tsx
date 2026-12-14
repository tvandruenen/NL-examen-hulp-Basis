import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  Info,
  RotateCcw,
} from 'lucide-react';
import { useState } from 'react';
import { getModuleById } from '../data/allModules';
import { STARTTEST_QUESTIONS } from '../data/starttestData';
import type {
  ModuleId,
  StarttestDomain,
  StarttestResult,
  ViewState,
} from '../types/app';
import { computeRecommendedModule } from '../utils/storage';

interface StarttestViewProps {
  existingResult: StarttestResult;
  onComplete: (result: StarttestResult) => void;
  onSkip: () => void;
  onNavigate: (view: ViewState) => void;
}

const DOMAIN_INFO: Array<{
  domain: StarttestDomain;
  label: string;
  targetModule: ModuleId;
}> = [
  {
    domain: 'werkwoordspelling',
    label: 'Werkwoordspelling',
    targetModule: 'werkwoordspelling',
  },
  {
    domain: 'spelling',
    label: 'Veelvoorkomende spellingproblemen',
    targetModule: 'spelling',
  },
  {
    domain: 'grammatica',
    label: 'Grammatica en zinsbouw',
    targetModule: 'grammatica',
  },
  {
    domain: 'lezen_schrijven',
    label: 'Lezen en schrijven',
    targetModule: 'lezen',
  },
];

export function StarttestView({
  existingResult,
  onComplete,
  onSkip,
  onNavigate,
}: StarttestViewProps) {
  const [step, setStep] = useState<'intro' | 'questions' | 'result'>(
    existingResult.completed ? 'result' : 'intro'
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const currentQuestion = STARTTEST_QUESTIONS[currentIndex];
  const selectedOption = currentQuestion
    ? answers[currentQuestion.id] ?? null
    : null;

  const handleSelectOption = (optionIdx: number) => {
    if (!currentQuestion) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIdx }));
  };

  const handleNext = () => {
    if (currentIndex + 1 < STARTTEST_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Calculate domain scores
      const domainScores: StarttestResult['domainScores'] = {
        werkwoordspelling: { correct: 0, total: 0 },
        spelling: { correct: 0, total: 0 },
        grammatica: { correct: 0, total: 0 },
        lezen_schrijven: { correct: 0, total: 0 },
      };

      for (const q of STARTTEST_QUESTIONS) {
        domainScores[q.domain].total += 1;
        if (answers[q.id] === q.correctIndex) {
          domainScores[q.domain].correct += 1;
        }
      }

      const recommendedFirst = computeRecommendedModule(domainScores);
      const result: StarttestResult = {
        completed: true,
        skipped: false,
        completedAt: new Date().toISOString(),
        domainScores,
        recommendedFirst,
      };
      onComplete(result);
      setStep('result');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleRetake = () => {
    setAnswers({});
    setCurrentIndex(0);
    setStep('questions');
  };

  const goodAreas = DOMAIN_INFO.filter(
    (d) =>
      existingResult.domainScores[d.domain].correct >=
      Math.max(2, existingResult.domainScores[d.domain].total)
  );
  const focusAreas = DOMAIN_INFO.filter(
    (d) => existingResult.domainScores[d.domain].correct < 2
  );
  const recommendedModule = getModuleById(existingResult.recommendedFirst);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <button
          type="button"
          onClick={() => onNavigate({ type: 'home' })}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer min-h-[42px]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Terug naar startscherm</span>
        </button>
      </div>

      {/* Intro */}
      {step === 'intro' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10">
          <div className="flex items-center gap-2 text-sm font-semibold text-blue-700">
            <ClipboardCheck className="h-5 w-5" />
            <span>Korte starttest · 12 vragen</span>
          </div>
          <h1 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Ontdek waar jij het beste kunt beginnen
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
            Deze korte test helpt om te zien wat je al goed beheerst en welke
            onderdelen nog extra aandacht kunnen gebruiken. De uitslag is een
            persoonlijk oefenadvies, geen cijfer en geen voorspelling voor het
            examen.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {DOMAIN_INFO.map((d) => (
              <div
                key={d.domain}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm font-semibold text-slate-800"
              >
                {d.label} (3 vragen)
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setStep('questions')}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3.5 text-base font-bold text-white hover:bg-blue-800 cursor-pointer min-h-[48px]"
            >
              <span>Start de test</span>
              <ArrowRight className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => {
                onSkip();
                onNavigate({ type: 'studyplan' });
              }}
              className="rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-base font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer min-h-[48px]"
            >
              Starttest overslaan
            </button>
          </div>
        </section>
      )}

      {/* Questions */}
      {step === 'questions' && currentQuestion && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="mb-5">
            <div className="mb-2 flex items-center justify-between text-xs font-medium text-slate-500">
              <span>{currentQuestion.domainLabel}</span>
              <span className="font-mono-nums font-bold text-slate-900">
                Vraag {currentIndex + 1} van {STARTTEST_QUESTIONS.length}
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full bg-blue-700 transition-all duration-300"
                style={{
                  width: `${Math.round(
                    ((currentIndex + 1) / STARTTEST_QUESTIONS.length) * 100
                  )}%`,
                }}
              />
            </div>
          </div>

          {currentQuestion.context && (
            <p className="mb-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-base leading-relaxed text-slate-800">
              {currentQuestion.context}
            </p>
          )}

          <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
            {currentQuestion.prompt}
          </h2>

          <div className="mt-6 space-y-3" role="radiogroup">
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectOption(idx)}
                  aria-pressed={isSelected}
                  className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left text-base font-medium transition-colors cursor-pointer min-h-[52px] ${
                    isSelected
                      ? 'border-blue-700 bg-blue-50 text-blue-950'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-slate-400 hover:bg-slate-50'
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border text-xs font-bold ${
                      isSelected
                        ? 'border-blue-700 bg-blue-700 text-white'
                        : 'border-slate-300 bg-slate-50 text-slate-700'
                    }`}
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                if (currentIndex > 0) {
                  setCurrentIndex((prev) => prev - 1);
                } else {
                  onSkip();
                  onNavigate({ type: 'home' });
                }
              }}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer min-h-[44px]"
            >
              {currentIndex > 0 ? 'Vorige vraag' : 'Test overslaan'}
            </button>

            <button
              type="button"
              disabled={selectedOption === null}
              onClick={handleNext}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-base font-bold text-white hover:bg-blue-800 disabled:bg-slate-300 disabled:text-slate-500 cursor-pointer disabled:cursor-not-allowed min-h-[48px]"
            >
              <span>
                {currentIndex + 1 < STARTTEST_QUESTIONS.length
                  ? 'Volgende vraag'
                  : 'Bekijk oefenadvies'}
              </span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </section>
      )}

      {/* Result (Practice Advice) */}
      {step === 'result' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10">
          <div className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-950">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
            <p>
              <strong>Persoonlijk oefenadvies:</strong> Dit is geen diagnose en
              ook geen voorspelling voor je examencijfer. Het laat alleen zien
              welke onderdelen handig zijn om als eerste te oefenen.
            </p>
          </div>

          <h1 className="mt-6 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Jouw uitslag en oefenadvies
          </h1>

          {/* Per-domain overview */}
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {DOMAIN_INFO.map((d) => {
              const score = existingResult.domainScores[d.domain];
              const isStrong = score.correct >= 2;
              return (
                <div
                  key={d.domain}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm font-bold text-slate-900">
                      {d.label}
                    </h2>
                    <span className="font-mono-nums text-sm font-bold text-slate-900">
                      {score.correct} van {score.total} goed
                    </span>
                  </div>
                  <p
                    className={`mt-1.5 text-xs font-semibold ${
                      isStrong ? 'text-emerald-700' : 'text-amber-800'
                    }`}
                  >
                    {isStrong
                      ? 'Gaat al best goed'
                      : 'Verdient extra aandacht'}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-5">
              <div className="flex items-center gap-2 text-emerald-950">
                <CheckCircle2 className="h-5 w-5 text-emerald-700" />
                <h2 className="text-base font-bold">Wat al goed gaat</h2>
              </div>
              {goodAreas.length > 0 ? (
                <ul className="mt-3 space-y-1.5 text-sm text-emerald-900">
                  {goodAreas.map((a) => (
                    <li key={a.domain}>✓ {a.label}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-emerald-900">
                  Je hebt alle vragen geprobeerd. Nu weet je precies waar we
                  samen aan gaan bouwen!
                </p>
              )}
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-5">
              <h2 className="text-base font-bold text-amber-950">
                Waar je extra op kunt letten
              </h2>
              {focusAreas.length > 0 ? (
                <ul className="mt-3 space-y-1.5 text-sm text-amber-950">
                  {focusAreas.map((a) => (
                    <li key={a.domain}>• {a.label}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-amber-950">
                  Je scoorde op elk onderdeel al sterk! Blijf alles scherp
                  houden met de oefenonderdelen.
                </p>
              )}
            </div>
          </div>

          {/* Best First Module */}
          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-6">
            <p className="text-xs font-bold text-blue-700">
              Beste stap om nu mee te beginnen
            </p>
            <h2 className="mt-1 text-xl font-bold text-slate-900">
              Begin met: {recommendedModule.title}
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {recommendedModule.subtitle}
            </p>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onNavigate({
                    type: 'module',
                    moduleId: recommendedModule.id,
                  })
                }
                className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white hover:bg-blue-800 cursor-pointer min-h-[44px]"
              >
                <span>Start met {recommendedModule.shortTitle}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate({ type: 'studyplan' })}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer min-h-[44px]"
              >
                <span>Bekijk jouw oefenplan</span>
              </button>

              <button
                type="button"
                onClick={handleRetake}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer min-h-[44px]"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Starttest opnieuw doen</span>
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
