import {
  ArrowRight,
  CheckCircle2,
  Eye,
  HelpCircle,
  Info,
  PenLine,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { WritingQuestion } from '../types/app';
import { WRITING_CHECKLIST } from '../utils/storage';

interface WritingExerciseViewProps {
  question: WritingQuestion;
  savedDraft: string;
  savedChecked: string[];
  questionNumber?: number;
  totalQuestions?: number;
  onSaveProgress: (draft: string, checkedItems: string[]) => void;
  onContinue?: () => void;
  continueLabel?: string;
  hideHeaderMeta?: boolean;
}

interface SurfaceCheckResult {
  positives: string[];
  improvements: string[];
}

function analyzeSurfaceForm(text: string): SurfaceCheckResult {
  const trimmed = text.trim();
  const positives: string[] = [];
  const improvements: string[] = [];

  if (!trimmed) {
    return {
      positives: [],
      improvements: ['Schrijf eerst je bericht in het tekstvak hierboven.'],
    };
  }

  const lines = trimmed.split('\n').filter((l) => l.trim().length > 0);
  const firstLine = lines[0]?.trim() ?? '';
  const hasGreeting = /^(beste|hoi|hallo|geachte)/i.test(firstLine);
  const hasClosing =
    /(met vriendelijke groet|groeten|groetjes|vriendelijke groet)/i.test(
      trimmed
    );
  const startsWithCapital = /^[A-ZÁÉÍÓÚÀÈÌÒÙÄËÏÖÜ]/.test(trimmed);
  const endsWithPunctuation = /[.!?]$/.test(trimmed) || lines.length >= 2;
  const wordCount = trimmed.split(/\s+/).filter(Boolean).length;

  if (hasGreeting) {
    positives.push('Je begint netjes met een aanhef.');
  } else {
    improvements.push(
      'Controleer of je bericht begint met een passende aanhef (bijvoorbeeld "Beste ...,").'
    );
  }

  if (startsWithCapital) {
    positives.push('Je tekst begint goed met een hoofdletter.');
  } else {
    improvements.push('Begin je eerste zin met een hoofdletter.');
  }

  if (wordCount >= 20) {
    positives.push('Je tekst is uitgebreid genoeg voor een duidelijk bericht.');
  } else {
    improvements.push(
      'Je tekst is nog vrij kort. Kijk of je alle gevraagde informatie hebt opgeschreven.'
    );
  }

  if (hasClosing) {
    positives.push('Je gebruikt een nette afsluiting.');
  } else {
    improvements.push(
      'Vergeet geen passende afsluiting onderaan je bericht (bijvoorbeeld "Met vriendelijke groet," + je naam).'
    );
  }

  if (!endsWithPunctuation) {
    improvements.push('Zet aan het eind van elke zin een punt, vraagteken of uitroepteken.');
  }

  return { positives, improvements };
}

export function WritingExerciseView({
  question,
  savedDraft,
  savedChecked,
  questionNumber,
  totalQuestions,
  onSaveProgress,
  onContinue,
  continueLabel = 'Volgende opdracht',
  hideHeaderMeta = false,
}: WritingExerciseViewProps) {
  const [draft, setDraft] = useState(savedDraft);
  const [checkedItems, setCheckedItems] = useState<string[]>(savedChecked);
  const [showHints, setShowHints] = useState(false);
  const [showReviewPanel, setShowReviewPanel] = useState(false);
  const [showModelText, setShowModelText] = useState(false);

  useEffect(() => {
    setDraft(savedDraft);
    setCheckedItems(savedChecked);
    setShowHints(false);
    setShowReviewPanel(false);
    setShowModelText(false);
  }, [question.id, savedDraft, savedChecked]);

  const handleToggleChecklist = (item: string) => {
    const next = checkedItems.includes(item)
      ? checkedItems.filter((c) => c !== item)
      : [...checkedItems, item];
    setCheckedItems(next);
    onSaveProgress(draft, next);
  };

  const handleDraftChange = (value: string) => {
    setDraft(value);
    onSaveProgress(value, checkedItems);
  };

  const surfaceCheck = analyzeSurfaceForm(draft);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Prompt & Situation */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        {!hideHeaderMeta && questionNumber && totalQuestions && (
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500">
            <span className="font-mono-nums font-bold text-slate-900">
              Opdracht {questionNumber} van {totalQuestions}
            </span>
            <span>{question.topic}</span>
          </div>
        )}

        <div className="flex items-center gap-2 text-sm font-semibold text-blue-700">
          <PenLine className="h-4 w-4" />
          <span>Aan: {question.recipient}</span>
        </div>

        <h2 className="mt-2 text-xl font-bold text-slate-900 sm:text-2xl">
          {question.prompt}
        </h2>

        <p className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-base leading-relaxed text-slate-800">
          {question.situation}
        </p>

        <div className="mt-5">
          <p className="text-sm font-bold text-slate-900">
            Dit moet er in je tekst staan:
          </p>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
            {question.requirements.map((req, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-700" />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Editor + Checklist Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Writing Box */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div className="flex items-center justify-between gap-3">
            <label
              htmlFor={`writing-${question.id}`}
              className="text-base font-bold text-slate-900"
            >
              Jouw tekst
            </label>
            <span className="font-mono-nums text-xs text-slate-500">
              {draft.trim() ? draft.trim().split(/\s+/).length : 0} woorden
            </span>
          </div>

          <textarea
            id={`writing-${question.id}`}
            rows={9}
            value={draft}
            onChange={(e) => handleDraftChange(e.target.value)}
            placeholder="Schrijf hier je bericht of e-mail..."
            className="mt-3 w-full rounded-xl border border-slate-300 bg-white p-4 text-base leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-blue-700"
          />

          {/* Starter Hints */}
          <div className="mt-4">
            <button
              type="button"
              onClick={() => setShowHints((prev) => !prev)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 hover:text-blue-700 cursor-pointer"
            >
              <HelpCircle className="h-4 w-4" />
              <span>
                {showHints
                  ? 'Verberg zinsstarters'
                  : 'Hulp nodig om te beginnen? Bekijk zinsstarters'}
              </span>
            </button>

            {showHints && (
              <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                <p className="font-bold text-slate-900">Voorbeeldzinnen om te starten:</p>
                <ul className="mt-2 space-y-1">
                  {question.starterHints.map((s, i) => (
                    <li key={i}>• {s}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={draft.trim().length === 0}
              onClick={() => {
                onSaveProgress(draft, checkedItems);
                setShowReviewPanel(true);
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white hover:bg-blue-800 disabled:bg-slate-300 disabled:text-slate-500 transition-colors cursor-pointer disabled:cursor-not-allowed min-h-[44px]"
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>Controleer met checklist &amp; voorbeeld</span>
            </button>
          </div>
        </section>

        {/* 5-Point Checklist */}
        <aside className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <h3 className="text-base font-bold text-slate-900">
            Controlelijst voor je tekst
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Vink zelf af wat je hebt gecontroleerd:
          </p>

          <div className="mt-4 space-y-3">
            {WRITING_CHECKLIST.map((item) => {
              const isChecked = checkedItems.includes(item);
              return (
                <label
                  key={item}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-sm transition-colors ${
                    isChecked
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-950'
                      : 'border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => handleToggleChecklist(item)}
                    className="mt-0.5 h-5 w-5 shrink-0 rounded border-slate-300 text-emerald-700"
                  />
                  <span className="leading-snug font-medium">{item}</span>
                </label>
              );
            })}
          </div>
        </aside>
      </div>

      {/* Honest Feedback + Model Comparison */}
      {showReviewPanel && (
        <section
          className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
          aria-live="polite"
        >
          <div className="flex items-start gap-3 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-950">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" />
            <p className="leading-relaxed">
              <strong>Eerlijke controle:</strong> Deze app kijkt alleen naar
              vaste vormpunten (zoals een aanhef, hoofdletter en afsluiting) en
              beoordeelt de inhoud niet automatisch. Vergelijk je tekst hieronder
              met het voorbeeld of bespreek hem met je docent. Je kunt je tekst
              hierboven gewoon blijven aanpassen!
            </p>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-5">
              <h3 className="text-base font-bold text-emerald-950">
                Wat al goed gaat
              </h3>
              {surfaceCheck.positives.length > 0 ? (
                <ul className="mt-3 space-y-2 text-sm text-emerald-900">
                  {surfaceCheck.positives.map((p, i) => (
                    <li key={i}>✓ {p}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-emerald-900">
                  Je bent begonnen met schrijven. Goed bezig!
                </p>
              )}
              <p className="mt-3 text-xs font-medium text-emerald-800">
                Je hebt {checkedItems.length} van de {WRITING_CHECKLIST.length}{' '}
                checklistpunten afgevinkt.
              </p>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-5">
              <h3 className="text-base font-bold text-amber-950">
                Waar je nog op kunt letten
              </h3>
              {surfaceCheck.improvements.length > 0 ? (
                <ul className="mt-3 space-y-2 text-sm text-amber-950">
                  {surfaceCheck.improvements.map((imp, i) => (
                    <li key={i}>• {imp}</li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-amber-950">
                  De vorm van je bericht ziet er al heel netjes uit! Controleer
                  nu inhoudelijk met de voorbeeldtekst hieronder.
                </p>
              )}
            </div>
          </div>

          <div className="mt-6">
            <button
              type="button"
              onClick={() => setShowModelText((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 cursor-pointer min-h-[44px]"
            >
              <Eye className="h-4 w-4 text-blue-700" />
              <span>
                {showModelText
                  ? 'Verberg voorbeeldtekst'
                  : 'Bekijk voorbeeldtekst om te vergelijken'}
              </span>
            </button>

            {showModelText && (
              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
                <h4 className="text-sm font-bold text-slate-900">
                  Voorbeeldtekst
                </h4>
                <pre className="mt-3 whitespace-pre-wrap font-sans text-base leading-relaxed text-slate-800">
                  {question.modelAnswer}
                </pre>

                <div className="mt-4 border-t border-slate-200 pt-4">
                  <p className="text-xs font-bold text-slate-700">
                    Waarom dit voorbeeld goed werkt:
                  </p>
                  <ul className="mt-1.5 space-y-1 text-sm text-slate-600">
                    {question.modelFeedbackPoints.map((pt, idx) => (
                      <li key={idx}>• {pt}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {onContinue && (
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onContinue}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white hover:bg-slate-800 cursor-pointer min-h-[44px]"
              >
                <span>{continueLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
