import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  PenLine,
  RotateCcw,
  SpellCheck,
} from 'lucide-react';
import { useState } from 'react';
import { MODULE_LIST } from '../data/allModules';
import type { AppProgress, ModuleId, ViewState } from '../types/app';

interface HomeViewProps {
  progress: AppProgress;
  onNavigate: (view: ViewState) => void;
  onStartRecommended: () => void;
  onResetAll: () => void;
}

const MODULE_ICONS: Record<ModuleId, typeof SpellCheck> = {
  werkwoordspelling: SpellCheck,
  spelling: CheckCircle2,
  grammatica: Compass,
  lezen: BookOpen,
  schrijven: PenLine,
};

export function HomeView({
  progress,
  onNavigate,
  onStartRecommended,
  onResetAll,
}: HomeViewProps) {
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const totalQuestions = MODULE_LIST.reduce(
    (sum, mod) => sum + mod.questions.length,
    0
  );
  const totalCompleted = MODULE_LIST.reduce(
    (sum, mod) => sum + progress.modules[mod.id].completedQuestionIds.length,
    0
  );
  const totalReviewNeeded = MODULE_LIST.reduce(
    (sum, mod) => sum + progress.modules[mod.id].needsReviewIds.length,
    0
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Hero Section */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-8">
            <p className="text-sm font-semibold text-blue-700">
              Vmbo-basis · Examentraining Nederlands
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Stap voor stap sterker in Nederlands
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Fouten maken hoort bij leren. Hier oefen je in korte sessies met
              grammatica, werkwoorden, spelling, lezen en schrijven. Alles in
              duidelijke taal en met herkenbare voorbeelden uit stage, school en
              werk.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onStartRecommended}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3.5 text-base font-bold text-white hover:bg-blue-800 transition-colors cursor-pointer min-h-[48px]"
              >
                <span>Start met oefenen</span>
                <ArrowRight className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate({ type: 'starttest' })}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-base font-semibold text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer min-h-[48px]"
              >
                <ClipboardCheck className="h-5 w-5 text-blue-700" />
                <span>
                  {progress.starttest.completed
                    ? 'Bekijk of herhaal starttest'
                    : 'Doe de starttest'}
                </span>
              </button>
            </div>
          </div>

          {/* Right Summary Panel */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 lg:col-span-4">
            <h2 className="text-sm font-bold text-slate-900">Jouw overzicht</h2>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                <dt className="text-slate-600">Afgeronde opdrachten</dt>
                <dd className="font-mono-nums font-bold text-slate-900">
                  {totalCompleted} / {totalQuestions}
                </dd>
              </div>
              <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                <dt className="text-slate-600">Nog even herhalen</dt>
                <dd className="font-mono-nums font-bold text-slate-900">
                  {totalReviewNeeded}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-600">Starttest</dt>
                <dd className="font-semibold text-slate-900">
                  {progress.starttest.completed
                    ? 'Afgerond'
                    : progress.starttest.skipped
                      ? 'Overgeslagen'
                      : 'Nog doen'}
                </dd>
              </div>
            </dl>

            <div className="mt-5 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => onNavigate({ type: 'studyplan' })}
                className="inline-flex w-full items-center justify-between rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer min-h-[44px]"
              >
                <span>Open jouw oefenplan</span>
                <ArrowRight className="h-4 w-4 text-slate-500" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Modules Overview */}
      <section className="mt-10" aria-labelledby="onderdelen-titel">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2
              id="onderdelen-titel"
              className="text-2xl font-bold tracking-tight text-slate-900"
            >
              Oefenonderdelen
            </h2>
            <p className="mt-1 text-base text-slate-600">
              Kies zelf een onderdeel of begin met grammatica en spelling.
            </p>
          </div>
          <p className="text-sm text-slate-500">
            Korte sessies van 10 tot 15 minuten
          </p>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {MODULE_LIST.map((mod) => {
            const Icon = MODULE_ICONS[mod.id];
            const modProg = progress.modules[mod.id];
            const completed = modProg.completedQuestionIds.length;
            const total = mod.questions.length;
            const percent = Math.round((completed / total) * 100);
            const reviewCount = modProg.needsReviewIds.length;
            const isRecommendedFirst =
              progress.starttest.completed &&
              progress.starttest.recommendedFirst === mod.id;

            return (
              <article
                key={mod.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="text-xs font-semibold text-slate-500">
                      {isRecommendedFirst ? 'Aanbevolen start' : mod.priorityNote}
                    </span>
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-slate-900">
                    {mod.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {mod.subtitle}
                  </p>
                </div>

                <div className="mt-6">
                  {/* Metadata line (unboxed, separated by middots) */}
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                    <span className="font-mono-nums">
                      {completed} van {total} gemaakt
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{mod.estimatedMinutes}</span>
                    {reviewCount > 0 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-amber-700">
                          {reviewCount} herhalen
                        </span>
                      </>
                    )}
                  </div>

                  {/* Progress bar */}
                  <div
                    className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-100"
                    role="progressbar"
                    aria-valuenow={percent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`Voortgang ${mod.title}: ${percent}%`}
                  >
                    <div
                      className={`h-full transition-all duration-300 ${
                        completed === total ? 'bg-emerald-600' : 'bg-blue-700'
                      }`}
                      style={{ width: `${percent}%` }}
                    />
                  </div>

                  <div className="mt-5 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ type: 'module', moduleId: mod.id })
                      }
                      className="flex-1 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 transition-colors cursor-pointer min-h-[44px]"
                    >
                      {completed === 0
                        ? 'Oefenen'
                        : completed < total
                          ? 'Verder oefenen'
                          : 'Opnieuw bekijken'}
                    </button>

                    {reviewCount > 0 && (
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({
                            type: 'module',
                            moduleId: mod.id,
                            onlyReview: true,
                          })
                        }
                        className="rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-sm font-semibold text-amber-800 hover:bg-amber-100 transition-colors cursor-pointer min-h-[44px] whitespace-nowrap"
                      >
                        Herhaal ({reviewCount})
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}

          {/* Examentraining Card */}
          <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                  <ClipboardCheck className="h-5 w-5" />
                </div>
                <span className="text-xs font-semibold text-slate-500">
                  Oefentoets (niet officieel)
                </span>
              </div>

              <h3 className="mt-4 text-lg font-bold text-slate-900">
                Examentraining
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                Oefen met een gemengde toets van lezen, schrijven, spelling en
                grammatica. Bekijk daarna direct waar je fouten zaten en wat je
                kunt herhalen.
              </p>
            </div>

            <div className="mt-6">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                <span>15 vragen + 1 schrijfopdracht</span>
                <span aria-hidden="true">·</span>
                <span>
                  {progress.lastExamResult
                    ? `Laatst: ${progress.lastExamResult.totalClosedCorrect} van ${progress.lastExamResult.totalClosedQuestions} goed`
                    : 'Nog niet gemaakt'}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onNavigate({ type: 'examentraining' })}
                className="mt-5 w-full rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition-colors cursor-pointer min-h-[44px]"
              >
                {progress.lastExamResult
                  ? 'Oefentoets opnieuw maken'
                  : 'Start oefentoets'}
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* Local Storage Info & Reset Control */}
      <section className="mt-12 rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Over jouw opgeslagen voortgang
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Je hebt geen account nodig en we vragen niet om je naam. Jouw
              voortgang wordt alleen lokaal in deze browser opgeslagen. Als je
              de browsergegevens wist, verdwijnt je opgeslagen voortgang.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowResetConfirm(true)}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[44px]"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Opnieuw beginnen</span>
          </button>
        </div>
      </section>

      {/* Confirmation Dialog for Reset */}
      {showResetConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
            <h2
              id="reset-dialog-title"
              className="text-xl font-bold text-slate-900"
            >
              Weet je zeker dat je opnieuw wilt beginnen?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Alle opgeslagen voortgang, je starttest-uitslag en je bewaarde
              schrijfopdrachten worden gewist. Dit kun je niet ongedaan maken.
            </p>
            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer min-h-[44px]"
              >
                Annuleren
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setShowResetConfirm(false);
                }}
                className="rounded-lg bg-red-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-800 cursor-pointer min-h-[44px]"
              >
                Ja, wis mijn voortgang
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
