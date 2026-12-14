import {
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react';
import { MODULE_LIST, getModuleById } from '../data/allModules';
import type { AppProgress, ModuleId, ViewState } from '../types/app';

interface StudyPlanViewProps {
  progress: AppProgress;
  onNavigate: (view: ViewState) => void;
}

interface SessionSuggestion {
  stepTitle: string;
  moduleId: ModuleId;
  duration: string;
  reason: string;
}

export function StudyPlanView({ progress, onNavigate }: StudyPlanViewProps) {
  const recommendedId = progress.starttest.completed
    ? progress.starttest.recommendedFirst
    : 'werkwoordspelling';

  // Build ordered 10-15 min sessions: extra focus on grammar & spelling + regular reading & writing
  const sessions: SessionSuggestion[] = [
    {
      stepTitle: `Sessie 1 · ${getModuleById(recommendedId).title}`,
      moduleId: recommendedId,
      duration: '10–15 min',
      reason: progress.starttest.completed
        ? 'Aanbevolen op basis van je starttest als beste eerste stap.'
        : 'Extra aandachtspunt om je basis direct te versterken.',
    },
    {
      stepTitle:
        recommendedId === 'werkwoordspelling'
          ? 'Sessie 2 · Spelling en leestekens'
          : 'Sessie 2 · Werkwoordspelling',
      moduleId:
        recommendedId === 'werkwoordspelling' ? 'spelling' : 'werkwoordspelling',
      duration: '10–15 min',
      reason:
        'Extra focus op spellingregels en werkwoorden: dit levert snel vertrouwen op.',
    },
    {
      stepTitle:
        recommendedId === 'grammatica'
          ? 'Sessie 3 · Spelling en leestekens'
          : 'Sessie 3 · Grammatica en zinsbouw',
      moduleId: recommendedId === 'grammatica' ? 'spelling' : 'grammatica',
      duration: '10–15 min',
      reason:
        'Extra aandacht voor zinsopbouw, onderwerp, persoonsvorm en woordvolgorde.',
    },
    {
      stepTitle: 'Sessie 4 · Lezen en examenvragen',
      moduleId: 'lezen',
      duration: '10–15 min',
      reason:
        'Regelmatig oefenen met korte teksten, verwijswoorden en antwoorden opzoeken.',
    },
    {
      stepTitle: 'Sessie 5 · Schrijven',
      moduleId: 'schrijven',
      duration: '15 min',
      reason:
        'Regelmatig oefenen met e-mails en berichten met je 5-punten-checklist.',
    },
  ];

  const reviewModules = MODULE_LIST.filter(
    (m) => progress.modules[m.id].needsReviewIds.length > 0
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onNavigate({ type: 'home' })}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer min-h-[42px]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Startscherm</span>
        </button>

        {!progress.starttest.completed && (
          <button
            type="button"
            onClick={() => onNavigate({ type: 'starttest' })}
            className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-800 hover:bg-blue-100 cursor-pointer min-h-[42px]"
          >
            Doe alsnog de starttest voor een persoonlijk advies
          </button>
        )}
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex items-center gap-2 text-sm font-semibold text-blue-700">
          <CalendarClock className="h-4 w-4" />
          <span>Korte sessies van 10 tot 15 minuten</span>
        </div>
        <h1 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
          Jouw persoonlijk oefenplan
        </h1>
        <p className="mt-2 max-w-2xl text-base text-slate-600">
          Kort en vaak oefenen werkt veel beter dan uren achter elkaar blokken.
          Dit plan geeft extra aandacht aan grammatica en spelling, maar houdt
          ook lezen en schrijven bij. Je mag altijd zelf kiezen waar je zin in
          hebt.
        </p>

        {/* Session Roadmap */}
        <div className="mt-6 space-y-4">
          {sessions.map((session) => {
            const mod = getModuleById(session.moduleId);
            const prog = progress.modules[session.moduleId];
            const completed = prog.completedQuestionIds.length;
            const total = mod.questions.length;
            const done = completed >= total;

            return (
              <div
                key={session.stepTitle}
                className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-5 sm:flex-row sm:items-center"
              >
                <div className="max-w-xl">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
                    <span>{session.duration}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-nums">
                      {completed} van {total} opdrachten gemaakt
                    </span>
                    {done && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-bold text-emerald-700">
                          Afgerond
                        </span>
                      </>
                    )}
                  </div>
                  <h2 className="mt-1 text-lg font-bold text-slate-900">
                    {session.stepTitle}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">{session.reason}</p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ type: 'module', moduleId: session.moduleId })
                  }
                  className={`inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 min-h-[44px] ${
                    done
                      ? 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-100'
                      : 'bg-blue-700 text-white hover:bg-blue-800'
                  }`}
                >
                  <span>{done ? 'Nog eens oefenen' : 'Start sessie'}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Topics to Repeat + Completed History */}
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">
            Onderwerpen om te herhalen
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Vragen waar je eerder een foutje maakte, komen hier terug zodat je
            ze later nog een keer kunt oefenen.
          </p>

          {reviewModules.length > 0 ? (
            <div className="mt-4 space-y-3">
              {reviewModules.map((mod) => {
                const count = progress.modules[mod.id].needsReviewIds.length;
                return (
                  <div
                    key={mod.id}
                    className="flex items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4"
                  >
                    <div>
                      <p className="text-sm font-bold text-amber-950">
                        {mod.title}
                      </p>
                      <p className="text-xs text-amber-900">
                        <span className="font-mono-nums font-bold">{count}</span>{' '}
                        {count === 1 ? 'vraag' : 'vragen'} om te herhalen
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({
                          type: 'module',
                          moduleId: mod.id,
                          onlyReview: true,
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg bg-amber-800 px-3.5 py-2 text-xs font-bold text-white hover:bg-amber-900 cursor-pointer min-h-[40px]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Herhaal</span>
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
              Er staan nu geen openstaande herhaalvragen. Als je bij het
              oefenen een vraag lastig vindt, verschijnt die hier vanzelf.
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">
            Recent afgeronde oefeningen
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Een overzicht van de opdrachten die je onlangs hebt gemaakt.
          </p>

          {progress.recentTopicsCompleted.length > 0 ? (
            <ul className="mt-4 space-y-2.5">
              {progress.recentTopicsCompleted.slice(0, 6).map((item, idx) => (
                <li
                  key={`${item.moduleId}-${item.topic}-${idx}`}
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm"
                >
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
                    <span className="font-medium text-slate-900">
                      {item.topic}
                    </span>
                  </div>
                  <span className="text-xs font-medium text-slate-500">
                    {getModuleById(item.moduleId).shortTitle}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
              Je hebt nog geen opdrachten afgerond. Kies een sessie links of
              bovenaan om te beginnen!
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
