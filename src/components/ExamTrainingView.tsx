import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Info,
  RotateCcw,
} from 'lucide-react';
import { useState } from 'react';
import { getModuleById } from '../data/allModules';
import {
  EXAM_CLOSED_QUESTIONS,
  EXAM_READING_TEXT,
  EXAM_WRITING_TASK,
} from '../data/examentrainingData';
import type { ExamAttemptResult, ModuleId, ViewState } from '../types/app';
import { WRITING_CHECKLIST, checkQuestionAnswer } from '../utils/storage';
import { WritingExerciseView } from './WritingExerciseView';

interface ExamTrainingViewProps {
  lastExamResult: ExamAttemptResult | null;
  onFinishExam: (result: ExamAttemptResult) => void;
  onNavigate: (view: ViewState) => void;
}

export function ExamTrainingView({
  lastExamResult,
  onFinishExam,
  onNavigate,
}: ExamTrainingViewProps) {
  const [step, setStep] = useState<'intro' | 'closed' | 'writing' | 'result'>(
    lastExamResult ? 'result' : 'intro'
  );
  const [currentIdx, setCurrentIdx] = useState(0);
  const [closedAnswers, setClosedAnswers] = useState<
    Record<string, string | number>
  >({});
  const [orderedIndices, setOrderedIndices] = useState<Record<string, number[]>>(
    {}
  );
  const [writingDraft, setWritingDraft] = useState('');
  const [writingChecked, setWritingChecked] = useState<string[]>([]);

  const totalClosed = EXAM_CLOSED_QUESTIONS.length;
  const currentItem = EXAM_CLOSED_QUESTIONS[currentIdx];

  const getUserAnswerText = (
    item: (typeof EXAM_CLOSED_QUESTIONS)[number]
  ): string => {
    const q = item.question;
    const raw = closedAnswers[q.id];
    if (q.kind === 'multiple_choice') {
      return typeof raw === 'number' ? q.options[raw] ?? '(niet ingevuld)' : '(niet ingevuld)';
    }
    if (q.kind === 'order_words') {
      const idxs = orderedIndices[q.id] ?? [];
      return idxs.length > 0
        ? idxs.map((i) => q.words[i]).join(' ')
        : '(niet ingevuld)';
    }
    return raw ? String(raw) : '(niet ingevuld)';
  };

  const getCorrectAnswerText = (
    item: (typeof EXAM_CLOSED_QUESTIONS)[number]
  ): string => {
    const q = item.question;
    if (q.kind === 'multiple_choice') return q.options[q.correctIndex];
    if (q.kind === 'fill_in') return q.acceptedAnswers[0];
    if (q.kind === 'fix_sentence') return q.acceptedAnswers[0];
    if (q.kind === 'order_words') return q.correctSentence;
    if (q.kind === 'open_reading') return q.sampleAnswer;
    return '';
  };

  const hasCurrentAnswer = (() => {
    if (!currentItem) return false;
    const q = currentItem.question;
    if (q.kind === 'multiple_choice') {
      return typeof closedAnswers[q.id] === 'number';
    }
    if (q.kind === 'order_words') {
      return (orderedIndices[q.id]?.length ?? 0) === q.words.length;
    }
    return String(closedAnswers[q.id] ?? '').trim().length > 0;
  })();

  const handleFinishAll = () => {
    const domainScores: ExamAttemptResult['domainScores'] = {
      lezen: { correct: 0, total: 0 },
      werkwoordspelling: { correct: 0, total: 0 },
      spelling: { correct: 0, total: 0 },
      grammatica: { correct: 0, total: 0 },
    };
    const mistakes: ExamAttemptResult['mistakes'] = [];
    let totalClosedCorrect = 0;

    for (const item of EXAM_CLOSED_QUESTIONS) {
      const q = item.question;
      domainScores[item.domain].total += 1;

      let response: string | number = closedAnswers[q.id] ?? '';
      if (q.kind === 'order_words') {
        response = (orderedIndices[q.id] ?? [])
          .map((i) => q.words[i])
          .join(' ');
      }

      const isRight = checkQuestionAnswer(q, response);
      if (isRight) {
        domainScores[item.domain].correct += 1;
        totalClosedCorrect += 1;
      } else {
        mistakes.push({
          questionId: q.id,
          domainLabel: item.domainLabel,
          topic: q.topic,
          prompt: q.prompt,
          userAnswer: getUserAnswerText(item),
          correctAnswer: getCorrectAnswerText(item),
          explanation: q.explanation,
          textLocation: q.textLocation,
          recommendedModule: item.domain,
        });
      }
    }

    const result: ExamAttemptResult = {
      completedAt: new Date().toISOString(),
      domainScores,
      totalClosedCorrect,
      totalClosedQuestions: totalClosed,
      mistakes,
      writingDraft,
      writingCheckedItems: writingChecked,
    };

    onFinishExam(result);
    setStep('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartFresh = () => {
    setCurrentIdx(0);
    setClosedAnswers({});
    setOrderedIndices({});
    setWritingDraft('');
    setWritingChecked([]);
    setStep('closed');
  };

  const domainLabels: Array<{
    key: 'lezen' | 'werkwoordspelling' | 'spelling' | 'grammatica';
    title: string;
    moduleId: ModuleId;
  }> = [
    { key: 'lezen', title: 'Lezen', moduleId: 'lezen' },
    {
      key: 'werkwoordspelling',
      title: 'Werkwoordspelling',
      moduleId: 'werkwoordspelling',
    },
    { key: 'spelling', title: 'Spelling en leestekens', moduleId: 'spelling' },
    {
      key: 'grammatica',
      title: 'Grammatica en zinsbouw',
      moduleId: 'grammatica',
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Disclaimer Banner */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate({ type: 'home' })}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer min-h-[42px]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Startscherm</span>
        </button>

        <p className="text-sm font-semibold text-slate-600">
          Oefentoets Nederlands vmbo-basis · Geen officieel examen
        </p>
      </div>

      {/* Step 1: Intro */}
      {step === 'intro' && (
        <section className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-10">
          <div className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-950">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
            <p>
              <strong>Belangrijk om te weten:</strong> Dit is een oefentoets
              met eigen opdrachten, en dus geen officieel examen van school of
              Cito. De toets helpt je om te wennen aan verschillende vraagvormen
              door elkaar.
            </p>
          </div>

          <h1 className="mt-6 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Examentraining: gemengde oefentoets
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
            De oefentoets bestaat uit 15 vragen over lezen, werkwoordspelling,
            spelling en grammatica, gevolgd door 1 praktische schrijfopdracht. De
            schrijfopdracht telt niet mee als automatisch goed of fout: die
            vergelijk je na afloop zelf met de checklist en de voorbeeldtekst.
          </p>

          <div className="mt-8">
            <button
              type="button"
              onClick={handleStartFresh}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3.5 text-base font-bold text-white hover:bg-blue-800 cursor-pointer min-h-[48px]"
            >
              <ClipboardCheck className="h-5 w-5" />
              <span>Begin met de oefentoets</span>
            </button>
          </div>
        </section>
      )}

      {/* Step 2: Closed / Auto-checked Questions */}
      {step === 'closed' && currentItem && (
        <div>
          <div className="mb-6">
            <div className="mb-2 flex items-center justify-between text-xs font-medium text-slate-500">
              <span>Deel 1: Lezen, spelling en grammatica</span>
              <span className="font-mono-nums font-bold text-slate-900">
                Vraag {currentIdx + 1} van {totalClosed}
              </span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full bg-blue-700 transition-all duration-300"
                style={{
                  width: `${Math.round(((currentIdx + 1) / totalClosed) * 100)}%`,
                }}
              />
            </div>
          </div>

          <div
            className={
              currentItem.domain === 'lezen'
                ? 'grid gap-6 lg:grid-cols-12 lg:items-start'
                : 'mx-auto max-w-3xl'
            }
          >
            {currentItem.domain === 'lezen' && (
              <aside className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-6 lg:sticky lg:top-24">
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                  <BookOpen className="h-4 w-4 text-blue-700" />
                  <span>{EXAM_READING_TEXT.sourceLabel}</span>
                </div>
                <h2 className="mt-2 text-xl font-bold text-slate-900">
                  {EXAM_READING_TEXT.title}
                </h2>
                <div className="mt-4 space-y-4">
                  {EXAM_READING_TEXT.paragraphs.map((p) => (
                    <div key={p.label}>
                      <p className="text-xs font-bold text-slate-500">
                        {p.label}
                      </p>
                      <p className="mt-1 text-base leading-relaxed text-slate-800">
                        {p.text}
                      </p>
                    </div>
                  ))}
                </div>
              </aside>
            )}

            <section
              className={`rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 ${
                currentItem.domain === 'lezen' ? 'lg:col-span-6' : ''
              }`}
            >
              <div className="flex items-center justify-between text-xs font-medium text-slate-500">
                <span>{currentItem.domainLabel}</span>
                <span>{currentItem.question.topic}</span>
              </div>

              <h3 className="mt-3 text-xl font-bold text-slate-900">
                {currentItem.question.prompt}
              </h3>

              {/* Render input based on kind */}
              <div className="mt-6">
                {currentItem.question.kind === 'multiple_choice' && (
                  <div className="space-y-3" role="radiogroup">
                    {currentItem.question.options.map((opt, idx) => {
                      const qId = currentItem.question.id;
                      const isSelected = closedAnswers[qId] === idx;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() =>
                            setClosedAnswers((prev) => ({
                              ...prev,
                              [qId]: idx,
                            }))
                          }
                          aria-pressed={isSelected}
                          className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left text-base font-medium cursor-pointer min-h-[52px] ${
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
                )}

                {currentItem.question.kind === 'fill_in' && (
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                    <div className="flex flex-wrap items-baseline gap-2 text-lg font-medium text-slate-900">
                      <span>{currentItem.question.sentenceBefore}</span>
                      <input
                        type="text"
                        value={String(closedAnswers[currentItem.question.id] ?? '')}
                        onChange={(e) => {
                          const qId = currentItem.question.id;
                          setClosedAnswers((prev) => ({
                            ...prev,
                            [qId]: e.target.value,
                          }));
                        }}
                        placeholder={
                          currentItem.question.placeholder ?? 'Typ je antwoord'
                        }
                        className="min-w-[160px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-base font-semibold text-slate-900 focus:border-blue-700"
                      />
                      <span>{currentItem.question.sentenceAfter}</span>
                    </div>
                  </div>
                )}

                {currentItem.question.kind === 'fix_sentence' && (
                  <div className="space-y-4">
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                      <p className="text-xs font-semibold text-slate-500">
                        Zin met fout:
                      </p>
                      <p className="mt-1 text-lg font-semibold text-slate-900">
                        “{currentItem.question.brokenSentence}”
                      </p>
                    </div>
                    <input
                      type="text"
                      value={String(closedAnswers[currentItem.question.id] ?? '')}
                      onChange={(e) => {
                        const qId = currentItem.question.id;
                        setClosedAnswers((prev) => ({
                          ...prev,
                          [qId]: e.target.value,
                        }));
                      }}
                      placeholder="Typ hier de verbeterde zin..."
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus:border-blue-700"
                    />
                  </div>
                )}

                {currentItem.question.kind === 'order_words' && (
                  <div className="space-y-4">
                    <div className="min-h-[64px] rounded-xl border border-slate-300 bg-slate-50 p-4">
                      <p className="mb-2 text-xs font-semibold text-slate-500">
                        Jouw zin:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {(orderedIndices[currentItem.question.id] ?? []).map(
                          (wordIdx, pos) => (
                            <button
                              key={`${wordIdx}-${pos}`}
                              type="button"
                              onClick={() => {
                                const qId = currentItem.question.id;
                                setOrderedIndices((prev) => ({
                                  ...prev,
                                  [qId]: (prev[qId] ?? []).filter(
                                    (_, i) => i !== pos
                                  ),
                                }));
                              }}
                              className="rounded-lg bg-blue-700 px-3.5 py-2 text-base font-semibold text-white cursor-pointer"
                            >
                              {currentItem.question.kind === 'order_words'
                                ? currentItem.question.words[wordIdx]
                                : ''}
                            </button>
                          )
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {currentItem.question.words.map((word, idx) => {
                        const qId = currentItem.question.id;
                        const used = (orderedIndices[qId] ?? []).includes(idx);
                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={used}
                            onClick={() =>
                              setOrderedIndices((prev) => ({
                                ...prev,
                                [qId]: [...(prev[qId] ?? []), idx],
                              }))
                            }
                            className={`rounded-lg border px-3.5 py-2 text-base font-semibold min-h-[44px] ${
                              used
                                ? 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
                                : 'border-slate-300 bg-white text-slate-900 hover:border-blue-700 cursor-pointer'
                            }`}
                          >
                            {word}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {currentItem.question.kind === 'open_reading' && (
                  <textarea
                    rows={3}
                    value={String(closedAnswers[currentItem.question.id] ?? '')}
                    onChange={(e) => {
                      const qId = currentItem.question.id;
                      setClosedAnswers((prev) => ({
                        ...prev,
                        [qId]: e.target.value,
                      }));
                    }}
                    placeholder="Typ je korte antwoord..."
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus:border-blue-700"
                  />
                )}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((prev) => Math.max(0, prev - 1))}
                  className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer min-h-[44px]"
                >
                  Vorige vraag
                </button>

                <button
                  type="button"
                  disabled={!hasCurrentAnswer}
                  onClick={() => {
                    if (currentIdx + 1 < totalClosed) {
                      setCurrentIdx((prev) => prev + 1);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    } else {
                      setStep('writing');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-base font-bold text-white hover:bg-blue-800 disabled:bg-slate-300 disabled:text-slate-500 cursor-pointer disabled:cursor-not-allowed min-h-[48px]"
                >
                  <span>
                    {currentIdx + 1 < totalClosed
                      ? 'Volgende vraag'
                      : 'Naar de schrijfopdracht'}
                  </span>
                  <ArrowRight className="h-5 w-5" />
                </button>
              </div>
            </section>
          </div>
        </div>
      )}

      {/* Step 3: Writing Task */}
      {step === 'writing' && (
        <div>
          <div className="mx-auto mb-6 max-w-4xl rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-950">
            <strong>Deel 2 · Schrijfopdracht:</strong> Deze opdracht telt bij de
            oefentoets niet mee als automatisch goed of fout. Schrijf je e-mail
            zo netjes mogelijk en rond daarna de toets af.
          </div>

          <WritingExerciseView
            question={EXAM_WRITING_TASK}
            savedDraft={writingDraft}
            savedChecked={writingChecked}
            hideHeaderMeta
            onSaveProgress={(draft, checked) => {
              setWritingDraft(draft);
              setWritingChecked(checked);
            }}
          />

          <div className="mx-auto mt-6 flex max-w-4xl flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                setStep('closed');
                setCurrentIdx(totalClosed - 1);
              }}
              className="rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer min-h-[44px]"
            >
              Terug naar vraag {totalClosed}
            </button>

            <button
              type="button"
              onClick={handleFinishAll}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-6 py-3.5 text-base font-bold text-white hover:bg-emerald-800 cursor-pointer min-h-[48px]"
            >
              <CheckCircle2 className="h-5 w-5" />
              <span>Oefentoets inleveren en nakijken</span>
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Results */}
      {step === 'result' && lastExamResult && (
        <div className="mx-auto max-w-4xl space-y-6">
          <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <p className="text-xs font-bold text-slate-500">
              Uitslag oefentoets (geen officieel examen)
            </p>
            <h1 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Je hebt{' '}
              <span className="font-mono-nums">
                {lastExamResult.totalClosedCorrect} van de{' '}
                {lastExamResult.totalClosedQuestions}
              </span>{' '}
              vragen goed beantwoord
            </h1>
            <p className="mt-2 text-base text-slate-600">
              De schrijfopdracht is hier niet bij opgeteld, omdat vrije teksten
              niet automatisch als goed of fout worden beoordeeld. Bekijk
              hieronder je resultaat per onderdeel en leer van de foutjes.
            </p>

            {/* Score per domain */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {domainLabels.map((d) => {
                const s = lastExamResult.domainScores[d.key];
                const needsWork = s.correct < s.total;
                return (
                  <div
                    key={d.key}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4"
                  >
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        {d.title}
                      </p>
                      <p className="mt-0.5 font-mono-nums text-sm font-semibold text-slate-700">
                        {s.correct} van {s.total} goed
                      </p>
                    </div>

                    {needsWork && (
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({ type: 'module', moduleId: d.moduleId })
                        }
                        className="rounded-lg border border-blue-200 bg-white px-3 py-2 text-xs font-bold text-blue-700 hover:bg-blue-50 cursor-pointer min-h-[40px]"
                      >
                        Oefen {getModuleById(d.moduleId).shortTitle}
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleStartFresh}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white hover:bg-blue-800 cursor-pointer min-h-[44px]"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Oefentoets opnieuw maken</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ type: 'studyplan' })}
                className="rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer min-h-[44px]"
              >
                Naar jouw oefenplan
              </button>
            </div>
          </section>

          {/* Review Mistakes */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-slate-900">
              Fouten bekijken en uitleg lezen
            </h2>

            {lastExamResult.mistakes.length === 0 ? (
              <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-sm font-semibold text-emerald-950">
                Je hebt alle 15 gesloten en open vragen in één keer goed
                beantwoord. Knap werk!
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                {lastExamResult.mistakes.map((m) => (
                  <article
                    key={m.questionId}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-slate-500">
                      <span>
                        {m.domainLabel} · {m.topic}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({
                            type: 'module',
                            moduleId: m.recommendedModule,
                          })
                        }
                        className="text-blue-700 hover:underline cursor-pointer"
                      >
                        Oefen dit onderdeel →
                      </button>
                    </div>

                    <h3 className="mt-2 text-base font-bold text-slate-900">
                      {m.prompt}
                    </h3>

                    <div className="mt-3 grid gap-3 sm:grid-cols-2 text-sm">
                      <div className="rounded-lg border border-amber-200 bg-amber-50 p-3">
                        <p className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
                          <AlertCircle className="h-3.5 w-3.5" />
                          <span>Jouw antwoord</span>
                        </p>
                        <p className="mt-1 font-medium text-amber-950">
                          {m.userAnswer}
                        </p>
                      </div>
                      <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3">
                        <p className="flex items-center gap-1.5 text-xs font-bold text-emerald-900">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Goede antwoord</span>
                        </p>
                        <p className="mt-1 font-medium text-emerald-950">
                          {m.correctAnswer}
                        </p>
                      </div>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-slate-700">
                      <strong>Uitleg:</strong> {m.explanation}
                    </p>
                    {m.textLocation && (
                      <p className="mt-1 text-sm font-medium text-slate-800">
                        <strong>Waar in de tekst:</strong> {m.textLocation}
                      </p>
                    )}
                  </article>
                ))}
              </div>
            )}
          </section>

          {/* Self-review of Writing Task */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="text-xl font-bold text-slate-900">
              Zelf nakijken: jouw schrijfopdracht
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Deze tekst is niet als goed of fout meegeteld. Vergelijk jouw
              e-mail met de voorbeeldtekst en de checklist.
            </p>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <h3 className="text-sm font-bold text-slate-900">
                  Jouw geschreven tekst
                </h3>
                <pre className="mt-2 whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-800">
                  {lastExamResult.writingDraft.trim() ||
                    '(Je hebt geen tekst ingevuld bij de schrijfopdracht.)'}
                </pre>
                <p className="mt-3 text-xs text-slate-500">
                  Afgevinkte checklistpunten:{' '}
                  {lastExamResult.writingCheckedItems.length} van{' '}
                  {WRITING_CHECKLIST.length}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <h3 className="text-sm font-bold text-slate-900">
                  Voorbeeldtekst
                </h3>
                <pre className="mt-2 whitespace-pre-wrap font-sans text-sm leading-relaxed text-slate-800">
                  {EXAM_WRITING_TASK.modelAnswer}
                </pre>
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
