import React, { useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowRight,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  Trophy,
  XCircle,
} from 'lucide-react';
import { UNITS, UNIT_MAP } from '../data/courseMeta';
import { UNIT_QUIZZES } from '../data/quizzes';
import { useApp } from '../context/AppContext';
import { playFeedbackTone } from '../lib/utils';

export const QuizView: React.FC = () => {
  const {
    selectedUnitQuiz,
    setSelectedUnitQuiz,
    record,
    saveQuizScore,
    openSubtopic,
    soundEnabled,
    showToast,
  } = useApp();

  const activeQuiz = useMemo(
    () => UNIT_QUIZZES.find((q) => q.unitId === selectedUnitQuiz) || UNIT_QUIZZES[0],
    [selectedUnitQuiz]
  );
  const unitMeta = UNIT_MAP[activeQuiz.unitId];

  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);

  const handleUnitChange = (unitId: string) => {
    setSelectedUnitQuiz(unitId);
    setAnswers({});
    setFinished(false);
  };

  const handleSelectOption = (questionId: string, optionIdx: number, correctIndex: number) => {
    if (answers[questionId] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
    const isCorrect = optionIdx === correctIndex;
    playFeedbackTone(isCorrect ? 'ok' : 'wrong', soundEnabled);
  };

  const answeredCount = activeQuiz.questions.filter((q) => answers[q.id] !== undefined).length;
  const score = activeQuiz.questions.filter((q) => answers[q.id] === q.correctIndex).length;
  const total = activeQuiz.questions.length;
  const allAnswered = answeredCount === total;

  const weakSubtopics = useMemo(() => {
    const missed = new Set<string>();
    for (const q of activeQuiz.questions) {
      if (answers[q.id] !== undefined && answers[q.id] !== q.correctIndex) {
        missed.add(q.subtopicId);
      }
    }
    return Array.from(missed);
  }, [activeQuiz.questions, answers]);

  const handleFinish = () => {
    saveQuizScore(activeQuiz.unitId, score, total);
    setFinished(true);
    const pct = Math.round((score / total) * 100);
    if (pct >= 70) {
      playFeedbackTone('win', soundEnabled);
      void confetti({ particleCount: 70, spread: 60, origin: { y: 0.65 } });
    } else {
      playFeedbackTone('ok', soundEnabled);
    }
    showToast(`Skor ${unitMeta.code}: ${score}/${total} (${pct}%) disimpan!`);
  };

  const handleRetry = () => {
    setAnswers({});
    setFinished(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const savedEntry = record.quizScores[activeQuiz.unitId];

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 pb-28 md:pb-10 space-y-6">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
              Kuiz Pantas Mengikut Unit · 60 Soalan Objektif
            </p>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
              {activeQuiz.titleMs}
            </h2>
          </div>
          {savedEntry && (
            <div className="rounded-xl bg-slate-100 dark:bg-slate-800 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 tabular-nums shrink-0">
              Rekod terbaik: <span className="text-blue-700 dark:text-blue-400">{savedEntry.score}/{savedEntry.total}</span>
            </div>
          )}
        </div>

        {/* Unit selector tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1" role="tablist" aria-label="Pilih unit kuiz">
          {UNITS.map((u) => {
            const active = u.id === activeQuiz.unitId;
            const prev = record.quizScores[u.id];
            return (
              <button
                key={u.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleUnitChange(u.id)}
                className={`min-h-[44px] px-3.5 rounded-xl border text-xs font-semibold whitespace-nowrap shrink-0 flex items-center gap-2 transition cursor-pointer ${
                  active
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: active ? '#ffffff' : u.color }}
                />
                <span>{u.code}</span>
                {prev && (
                  <span className={`font-mono tabular-nums ${active ? 'text-blue-100' : 'text-slate-500 dark:text-slate-400'}`}>
                    {prev.score}/{prev.total}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Progress bar */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-xs font-medium text-slate-600 dark:text-slate-400 tabular-nums">
            <span>Kemajuan: {answeredCount} / {total} soalan dijawab</span>
            <span>Skor semasa: {score} / {answeredCount || 0}</span>
          </div>
          <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{ width: `${(answeredCount / total) * 100}%`, backgroundColor: unitMeta.color }}
            />
          </div>
        </div>
      </div>

      {/* Summary card once finished */}
      {finished && (
        <div className="rounded-2xl border border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <Trophy className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-emerald-950 dark:text-emerald-100">
                  Tahniah! Skor {unitMeta.code}: {score} / {total} ({Math.round((score / total) * 100)}%)
                </h3>
                <p className="text-xs text-emerald-800 dark:text-emerald-300 mt-0.5">
                  {score >= 10
                    ? 'Penguasaan cemerlang! Teruskan ke unit seterusnya.'
                    : score >= 7
                    ? 'Bagus! Ulang kaji subtopik yang terlepas untuk capai markah penuh.'
                    : 'Langkah kecil tetap kemajuan. Buka semula nota subtopik lemah di bawah.'}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleRetry}
              className="min-h-[44px] px-4 rounded-xl bg-white dark:bg-slate-900 border border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-200 text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
            >
              <RotateCcw className="w-4 h-4" />
              Cuba Semula
            </button>
          </div>

          {weakSubtopics.length > 0 && (
            <div className="pt-3 border-t border-emerald-200/80 dark:border-emerald-800/70">
              <p className="text-xs font-semibold text-emerald-900 dark:text-emerald-200 mb-2">
                Cadangan ulang kaji pantas (subtopik perlu perhatian):
              </p>
              <div className="flex flex-wrap gap-2">
                {weakSubtopics.map((subId) => (
                  <button
                    key={subId}
                    type="button"
                    onClick={() => openSubtopic(subId)}
                    className="min-h-[40px] px-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-blue-700 dark:text-blue-300 hover:border-blue-400 flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>Subtopik {subId}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Question list */}
      <div className="space-y-4">
        {activeQuiz.questions.map((q, idx) => {
          const picked = answers[q.id];
          const isAnswered = picked !== undefined;
          const isCorrect = picked === q.correctIndex;
          return (
            <article
              key={q.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-semibold">
                    <span className="tabular-nums">Soalan {idx + 1}</span>
                    <span>·</span>
                    <span>Subtopik {q.subtopicId}</span>
                  </div>
                  <h3 className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
                    {q.promptMs}
                  </h3>
                </div>
                {isAnswered && (
                  isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-1" />
                  ) : (
                    <XCircle className="w-5 h-5 text-rose-600 shrink-0 mt-1" />
                  )
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {q.options.map((opt, optIdx) => {
                  const chosen = picked === optIdx;
                  const rightOpt = optIdx === q.correctIndex;
                  let btnClass =
                    'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 hover:border-blue-400';
                  if (isAnswered) {
                    if (rightOpt) {
                      btnClass =
                        'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-100';
                    } else if (chosen && !rightOpt) {
                      btnClass =
                        'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-900 dark:text-rose-100';
                    } else {
                      btnClass =
                        'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={`${q.id}-${optIdx}`}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(q.id, optIdx, q.correctIndex)}
                      className={`min-h-[46px] px-3.5 py-2.5 rounded-xl border text-left text-sm font-medium flex items-center gap-2.5 transition ${
                        isAnswered ? 'cursor-default' : 'cursor-pointer'
                      } ${btnClass}`}
                    >
                      <span className="w-6 h-6 rounded-lg bg-white/80 dark:bg-slate-900/80 border border-current/20 text-xs font-bold flex items-center justify-center shrink-0">
                        {String.fromCharCode(65 + optIdx)}
                      </span>
                      <span className="break-words">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  className={`rounded-xl p-3 text-xs leading-relaxed flex items-start justify-between gap-3 ${
                    isCorrect
                      ? 'bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200'
                      : 'bg-amber-50 dark:bg-amber-950/30 text-amber-900 dark:text-amber-200'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <HelpCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{q.explainMs}</span>
                  </div>
                  {!isCorrect && (
                    <button
                      type="button"
                      onClick={() => openSubtopic(q.subtopicId)}
                      className="text-xs font-bold underline shrink-0 cursor-pointer"
                    >
                      Buka {q.subtopicId}
                    </button>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Submit bar */}
      {!finished && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-xs text-slate-600 dark:text-slate-400">
            {allAnswered
              ? 'Semua soalan selesai! Tekan butang untuk simpan skor ke rekod anda.'
              : `Jawab baki ${total - answeredCount} soalan untuk melengkapkan kuiz unit ini.`}
          </p>
          <button
            type="button"
            disabled={!allAnswered}
            onClick={handleFinish}
            className="min-h-[44px] px-5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 dark:disabled:bg-slate-700 disabled:cursor-not-allowed text-white text-sm font-semibold cursor-pointer shrink-0"
          >
            Simpan Skor &amp; Lihat Keputusan
          </button>
        </div>
      )}
    </div>
  );
};
