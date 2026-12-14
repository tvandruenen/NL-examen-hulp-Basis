/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { ExamTrainingView } from './components/ExamTrainingView';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { ModulePracticeView } from './components/ModulePracticeView';
import { StarttestView } from './components/StarttestView';
import { StudyPlanView } from './components/StudyPlanView';
import type {
  AppProgress,
  ExamAttemptResult,
  ModuleId,
  StarttestResult,
  ViewState,
} from './types/app';
import {
  getSuggestedNextModule,
  loadProgress,
  resetProgressStorage,
  saveProgress,
} from './utils/storage';

export default function App() {
  const [progress, setProgress] = useState<AppProgress>(() => loadProgress());
  const [view, setView] = useState<ViewState>({ type: 'home' });

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const handleNavigate = (nextView: ViewState) => {
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartRecommended = () => {
    const nextModule = getSuggestedNextModule(progress);
    handleNavigate({ type: 'module', moduleId: nextModule });
  };

  const handleRecordQuestionResult = (
    moduleId: ModuleId,
    questionId: string,
    topic: string,
    firstTryCorrect: boolean,
    hadMistake: boolean
  ) => {
    setProgress((prev) => {
      const modProg = prev.modules[moduleId];
      const completedQuestionIds = Array.from(
        new Set([...modProg.completedQuestionIds, questionId])
      );
      const firstTryCorrectIds = firstTryCorrect
        ? Array.from(new Set([...modProg.firstTryCorrectIds, questionId]))
        : modProg.firstTryCorrectIds;

      // Add to review if there was a mistake; remove if answered right on first try later
      let needsReviewIds = [...modProg.needsReviewIds];
      if (hadMistake || !firstTryCorrect) {
        if (!needsReviewIds.includes(questionId)) {
          needsReviewIds.push(questionId);
        }
      } else {
        needsReviewIds = needsReviewIds.filter((id) => id !== questionId);
      }

      const recentTopicsCompleted = [
        {
          moduleId,
          topic,
          completedAt: new Date().toISOString(),
        },
        ...prev.recentTopicsCompleted.filter(
          (item) => !(item.moduleId === moduleId && item.topic === topic)
        ),
      ].slice(0, 12);

      return {
        ...prev,
        modules: {
          ...prev.modules,
          [moduleId]: {
            ...modProg,
            completedQuestionIds,
            firstTryCorrectIds,
            needsReviewIds,
            lastPracticedAt: new Date().toISOString(),
          },
        },
        recentTopicsCompleted,
      };
    });
  };

  const handleSaveWriting = (
    moduleId: ModuleId,
    questionId: string,
    topic: string,
    draft: string,
    checkedItems: string[]
  ) => {
    setProgress((prev) => {
      const modProg = prev.modules[moduleId];
      const hasContent = draft.trim().length > 0;
      const completedQuestionIds = hasContent
        ? Array.from(new Set([...modProg.completedQuestionIds, questionId]))
        : modProg.completedQuestionIds;

      const recentTopicsCompleted = hasContent
        ? [
            {
              moduleId,
              topic,
              completedAt: new Date().toISOString(),
            },
            ...prev.recentTopicsCompleted.filter(
              (item) => !(item.moduleId === moduleId && item.topic === topic)
            ),
          ].slice(0, 12)
        : prev.recentTopicsCompleted;

      return {
        ...prev,
        modules: {
          ...prev.modules,
          [moduleId]: {
            ...modProg,
            completedQuestionIds,
            writingDrafts: {
              ...modProg.writingDrafts,
              [questionId]: draft,
            },
            writingChecklistState: {
              ...modProg.writingChecklistState,
              [questionId]: checkedItems,
            },
            lastPracticedAt: new Date().toISOString(),
          },
        },
        recentTopicsCompleted,
      };
    });
  };

  const handleCompleteStarttest = (result: StarttestResult) => {
    setProgress((prev) => ({
      ...prev,
      starttest: result,
    }));
  };

  const handleSkipStarttest = () => {
    setProgress((prev) => ({
      ...prev,
      starttest: {
        ...prev.starttest,
        skipped: true,
      },
    }));
  };

  const handleFinishExam = (result: ExamAttemptResult) => {
    setProgress((prev) => ({
      ...prev,
      lastExamResult: result,
    }));
  };

  const handleResetAll = () => {
    const fresh = resetProgressStorage();
    setProgress(fresh);
    handleNavigate({ type: 'home' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Header
        currentView={view}
        onNavigate={handleNavigate}
        onStartRecommended={handleStartRecommended}
      />

      <main className="flex-1">
        {view.type === 'home' && (
          <HomeView
            progress={progress}
            onNavigate={handleNavigate}
            onStartRecommended={handleStartRecommended}
            onResetAll={handleResetAll}
          />
        )}

        {view.type === 'starttest' && (
          <StarttestView
            existingResult={progress.starttest}
            onComplete={handleCompleteStarttest}
            onSkip={handleSkipStarttest}
            onNavigate={handleNavigate}
          />
        )}

        {view.type === 'module' && (
          <ModulePracticeView
            moduleId={view.moduleId}
            onlyReview={view.onlyReview}
            moduleProgress={progress.modules[view.moduleId]}
            onRecordQuestionResult={handleRecordQuestionResult}
            onSaveWriting={handleSaveWriting}
            onNavigate={handleNavigate}
          />
        )}

        {view.type === 'studyplan' && (
          <StudyPlanView progress={progress} onNavigate={handleNavigate} />
        )}

        {view.type === 'examentraining' && (
          <ExamTrainingView
            lastExamResult={progress.lastExamResult}
            onFinishExam={handleFinishExam}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>TaalSterk · Oefenapp Nederlands voor vmbo-basis</p>
          <p>
            Voortgang wordt alleen lokaal in je browser opgeslagen (geen account
            nodig).
          </p>
        </div>
      </footer>
    </div>
  );
}
