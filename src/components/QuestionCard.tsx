import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ExerciseQuestion, ReadingText } from '../types/app';
import { checkQuestionAnswer } from '../utils/storage';

interface QuestionCardProps {
  question: ExerciseQuestion;
  readingText?: ReadingText;
  questionNumber: number;
  totalQuestions: number;
  onAnswered: (isCorrectFirstTry: boolean, hadMistake: boolean) => void;
  onContinue: () => void;
  continueLabel?: string;
}

export function QuestionCard({
  question,
  readingText,
  questionNumber,
  totalQuestions,
  onAnswered,
  onContinue,
  continueLabel = 'Volgende vraag',
}: QuestionCardProps) {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [textInput, setTextInput] = useState('');
  const [orderedIndices, setOrderedIndices] = useState<number[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [attempts, setAttempts] = useState(0);
  const [hadMistake, setHadMistake] = useState(false);

  // Reset local state whenever question changes
  useEffect(() => {
    setSelectedOption(null);
    setTextInput('');
    setOrderedIndices([]);
    setShowHint(false);
    setStatus('idle');
    setAttempts(0);
    setHadMistake(false);
  }, [question.id]);

  const canCheck = (() => {
    if (question.kind === 'multiple_choice') return selectedOption !== null;
    if (question.kind === 'order_words') {
      return orderedIndices.length === question.words.length;
    }
    return textInput.trim().length > 0;
  })();

  const getCurrentResponse = (): string | number => {
    if (question.kind === 'multiple_choice') return selectedOption ?? -1;
    if (question.kind === 'order_words') {
      return orderedIndices.map((idx) => question.words[idx]).join(' ');
    }
    return textInput;
  };

  const handleCheck = () => {
    if (!canCheck) return;
    const isCorrect = checkQuestionAnswer(question, getCurrentResponse());
    const nextAttempts = attempts + 1;
    setAttempts(nextAttempts);

    if (isCorrect) {
      setStatus('correct');
      onAnswered(nextAttempts === 1 && !hadMistake, hadMistake);
    } else {
      setHadMistake(true);
      setStatus('wrong');
    }
  };

  const handleRetry = () => {
    setStatus('idle');
    if (question.kind === 'multiple_choice') {
      setSelectedOption(null);
    }
  };

  const handleGiveUpAndContinue = () => {
    onAnswered(false, true);
    onContinue();
  };

  const getExpectedAnswerDisplay = (): string => {
    if (question.kind === 'multiple_choice') {
      return question.options[question.correctIndex];
    }
    if (question.kind === 'fill_in') return question.acceptedAnswers[0];
    if (question.kind === 'fix_sentence') return question.acceptedAnswers[0];
    if (question.kind === 'order_words') return question.correctSentence;
    if (question.kind === 'open_reading') return question.sampleAnswer;
    return '';
  };

  const questionContent = (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
      {/* Unboxed header metadata */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500">
        <div className="flex items-center gap-2">
          <span className="font-mono-nums font-bold text-slate-900">
            Vraag {questionNumber} van {totalQuestions}
          </span>
          <span aria-hidden="true">·</span>
          <span>{question.topic}</span>
        </div>
        <span className="capitalize">Niveau: {question.difficulty}</span>
      </div>

      {/* Prompt */}
      <h2 className="mt-4 text-xl font-bold leading-snug text-slate-900 sm:text-2xl">
        {question.prompt}
      </h2>

      {question.context && (
        <p className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-base text-slate-700">
          {question.context}
        </p>
      )}

      {/* Question Type Inputs */}
      <div className="mt-6">
        {question.kind === 'multiple_choice' && (
          <div className="space-y-3" role="radiogroup" aria-label="Antwoordopties">
            {question.options.map((opt, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrectChoice =
                status === 'correct' && idx === question.correctIndex;
              const isWrongChoice = status === 'wrong' && isSelected;

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={status === 'correct'}
                  onClick={() => {
                    if (status === 'wrong') setStatus('idle');
                    setSelectedOption(idx);
                  }}
                  aria-pressed={isSelected}
                  className={`flex w-full items-center gap-3 rounded-xl border p-4 text-left text-base font-medium transition-colors cursor-pointer min-h-[52px] ${
                    isCorrectChoice
                      ? 'border-emerald-600 bg-emerald-50 text-emerald-950'
                      : isWrongChoice
                        ? 'border-amber-600 bg-amber-50 text-amber-950'
                        : isSelected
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

        {question.kind === 'fill_in' && (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex flex-wrap items-baseline gap-2 text-lg font-medium text-slate-900 leading-relaxed">
              {question.sentenceBefore && <span>{question.sentenceBefore}</span>}
              <input
                type="text"
                value={textInput}
                disabled={status === 'correct'}
                onChange={(e) => {
                  if (status === 'wrong') setStatus('idle');
                  setTextInput(e.target.value);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && status !== 'correct') {
                    e.preventDefault();
                    handleCheck();
                  }
                }}
                placeholder={question.placeholder ?? 'Typ je antwoord'}
                aria-label="Vul het ontbrekende woord in"
                className="min-w-[170px] rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-base font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-blue-700"
              />
              {question.sentenceAfter && <span>{question.sentenceAfter}</span>}
            </div>
          </div>
        )}

        {question.kind === 'fix_sentence' && (
          <div className="space-y-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold text-slate-500">
                Zin met fout:
              </p>
              <p className="mt-1 text-lg font-semibold text-slate-900">
                “{question.brokenSentence}”
              </p>
              {question.instruction && (
                <p className="mt-1.5 text-sm text-slate-600">
                  {question.instruction}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor={`fix-${question.id}`}
                className="block text-sm font-semibold text-slate-700"
              >
                Typ de verbeterde zin:
              </label>
              <input
                id={`fix-${question.id}`}
                type="text"
                value={textInput}
                disabled={status === 'correct'}
                onChange={(e) => {
                  if (status === 'wrong') setStatus('idle');
                  setTextInput(e.target.value);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && status !== 'correct') {
                    e.preventDefault();
                    handleCheck();
                  }
                }}
                placeholder="Typ hier de hele zin goed..."
                className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base font-medium text-slate-900 placeholder:text-slate-400 focus:border-blue-700"
              />
            </div>
          </div>
        )}

        {question.kind === 'order_words' && (
          <div className="space-y-4">
            <div className="min-h-[68px] rounded-xl border border-slate-300 bg-slate-50 p-4">
              <p className="mb-2 text-xs font-semibold text-slate-500">
                Jouw zin (klik op een woord om het weg te halen):
              </p>
              {orderedIndices.length === 0 ? (
                <p className="text-sm text-slate-400">
                  Klik hieronder één voor één op de woorden in de goede volgorde.
                </p>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {orderedIndices.map((wordIdx, pos) => (
                    <button
                      key={`${wordIdx}-${pos}`}
                      type="button"
                      disabled={status === 'correct'}
                      onClick={() => {
                        if (status === 'wrong') setStatus('idle');
                        setOrderedIndices((prev) =>
                          prev.filter((_, i) => i !== pos)
                        );
                      }}
                      className="rounded-lg border border-blue-700 bg-blue-700 px-3.5 py-2 text-base font-semibold text-white hover:bg-blue-800 cursor-pointer min-h-[42px]"
                    >
                      {question.words[wordIdx]}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold text-slate-500">
                Beschikbare woorden:
              </p>
              <div className="flex flex-wrap gap-2">
                {question.words.map((word, idx) => {
                  const used = orderedIndices.includes(idx);
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={used || status === 'correct'}
                      onClick={() => {
                        if (status === 'wrong') setStatus('idle');
                        setOrderedIndices((prev) => [...prev, idx]);
                      }}
                      className={`rounded-lg border px-3.5 py-2 text-base font-semibold transition-colors min-h-[44px] ${
                        used
                          ? 'border-slate-200 bg-slate-100 text-slate-400 cursor-not-allowed'
                          : 'border-slate-300 bg-white text-slate-900 hover:border-blue-700 hover:bg-blue-50 cursor-pointer'
                      }`}
                    >
                      {word}
                    </button>
                  );
                })}
              </div>
              {orderedIndices.length > 0 && status !== 'correct' && (
                <button
                  type="button"
                  onClick={() => {
                    setStatus('idle');
                    setOrderedIndices([]);
                  }}
                  className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Woorden opnieuw neerzetten</span>
                </button>
              )}
            </div>
          </div>
        )}

        {question.kind === 'open_reading' && (
          <div>
            <label
              htmlFor={`open-${question.id}`}
              className="block text-sm font-semibold text-slate-700"
            >
              Schrijf een kort, duidelijk antwoord in eigen woorden:
            </label>
            <textarea
              id={`open-${question.id}`}
              rows={3}
              value={textInput}
              disabled={status === 'correct'}
              onChange={(e) => {
                if (status === 'wrong') setStatus('idle');
                setTextInput(e.target.value);
              }}
              placeholder="Typ hier je antwoord..."
              className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-700"
            />
          </div>
        )}
      </div>

      {/* Hint Section */}
      {showHint && (
        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
          <p className="font-bold text-slate-900">Hint</p>
          <p className="mt-1 leading-relaxed">{question.hint}</p>
        </div>
      )}

      {/* Action Buttons */}
      {status === 'idle' && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setShowHint((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer min-h-[44px]"
          >
            <HelpCircle className="h-4 w-4 text-slate-500" />
            <span>{showHint ? 'Verberg hint' : 'Bekijk een hint'}</span>
          </button>

          <button
            type="button"
            disabled={!canCheck}
            onClick={handleCheck}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-base font-bold text-white hover:bg-blue-800 disabled:bg-slate-300 disabled:text-slate-500 transition-colors cursor-pointer disabled:cursor-not-allowed min-h-[48px]"
          >
            <span>Controleer antwoord</span>
          </button>
        </div>
      )}

      {/* Feedback Banner: Wrong (Try Again) */}
      {status === 'wrong' && (
        <div
          className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-5"
          role="status"
          aria-live="polite"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
            <div className="flex-1">
              <p className="text-base font-bold text-amber-950">
                Nog niet helemaal — fouten maken hoort bij leren
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-amber-900">
                {attempts === 1
                  ? `Tip: ${question.hint}`
                  : question.explanation}
              </p>
              {attempts >= 2 && question.textLocation && (
                <p className="mt-2 text-sm font-semibold text-amber-950">
                  Waar vind je het in de tekst? {question.textLocation}
                </p>
              )}

              <div className="mt-4 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleRetry}
                  className="inline-flex items-center gap-2 rounded-lg bg-amber-800 px-4 py-2.5 text-sm font-semibold text-white hover:bg-amber-900 cursor-pointer min-h-[44px]"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Opnieuw proberen</span>
                </button>

                {attempts >= 2 && (
                  <button
                    type="button"
                    onClick={handleGiveUpAndContinue}
                    className="inline-flex items-center gap-2 rounded-lg border border-amber-400 bg-white px-4 py-2.5 text-sm font-semibold text-amber-950 hover:bg-amber-100 cursor-pointer min-h-[44px]"
                  >
                    <span>Bekijk uitleg &amp; ga door</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
              {attempts >= 2 && (
                <p className="mt-3 text-xs font-medium text-amber-900">
                  Goed antwoord: <span className="font-bold">{getExpectedAnswerDisplay()}</span>
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Feedback Banner: Correct */}
      {status === 'correct' && (
        <div
          className="mt-6 rounded-xl border border-emerald-300 bg-emerald-50 p-5"
          role="status"
          aria-live="polite"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
            <div className="flex-1">
              <p className="text-base font-bold text-emerald-950">
                {hadMistake
                  ? 'Goed verbeterd! Nu klopt het helemaal.'
                  : 'Goed gedaan!'}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-emerald-900">
                {question.explanation}
              </p>
              {question.textLocation && (
                <p className="mt-2 text-sm font-semibold text-emerald-950">
                  Waar in de tekst: {question.textLocation}
                </p>
              )}

              <div className="mt-4">
                <button
                  type="button"
                  onClick={onContinue}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white hover:bg-emerald-800 cursor-pointer min-h-[44px]"
                >
                  <span>{continueLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  if (readingText) {
    return (
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        <aside className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 lg:col-span-6 lg:sticky lg:top-24">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <BookOpen className="h-4 w-4 text-blue-700" />
            <span>{readingText.sourceLabel}</span>
          </div>
          <h3 className="mt-2 text-xl font-bold text-slate-900">
            {readingText.title}
          </h3>
          <div className="mt-4 space-y-4">
            {readingText.paragraphs.map((p) => (
              <div key={p.label}>
                <p className="text-xs font-bold text-slate-500">{p.label}</p>
                <p className="mt-1 text-base leading-relaxed text-slate-800">
                  {p.text}
                </p>
              </div>
            ))}
          </div>
        </aside>
        <div className="lg:col-span-6">{questionContent}</div>
      </div>
    );
  }

  return <div className="mx-auto max-w-3xl">{questionContent}</div>;
}
