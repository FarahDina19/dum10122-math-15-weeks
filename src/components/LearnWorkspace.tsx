import React, { useEffect, useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  HelpCircle,
  Lock,
  RotateCcw,
  Send,
  Unlock,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ALL_SUBTOPICS, getSubtopicsByUnit, SUBTOPIC_MAP } from '../data/subtopics';
import { getWorkbookUrl, UNIT_MAP, UNITS } from '../data/courseMeta';
import { MatchingPractice, PracticeItem, StageKey, UnitId } from '../types/course';
import { isMathAnswerCorrect, playFeedbackTone, shuffleArray } from '../lib/utils';
import { SubtopicSim3D } from './SubtopicSim3D';
import { MathKeypad } from './MathKeypad';
import { StepScratchpad } from './StepScratchpad';

const STAGE_TABS: { key: StageKey; short: string; label: string }[] = [
  { key: 'nota', short: 'N', label: '1. Nota & 3D' },
  { key: 'contoh', short: 'C', label: '2. Contoh' },
  { key: 'latihan', short: 'L', label: '3. Latihan' },
  { key: 'ujian', short: 'U', label: '4. Ujian Kilat' },
];

const MatchingCard: React.FC<{
  item: MatchingPractice;
  solved: boolean;
  onSolved: () => void;
  soundEnabled: boolean;
}> = ({ item, solved, onSolved, soundEnabled }) => {
  const [shuffledRight, setShuffledRight] = useState(() => shuffleArray(item.pairs.map((p) => p.right)));
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matches, setMatches] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    setShuffledRight(shuffleArray(item.pairs.map((p) => p.right)));
    setSelectedLeft(null);
    setMatches({});
    setFeedback(null);
  }, [item.id, item.pairs]);

  const handleRightClick = (rightVal: string) => {
    setFeedback(null);
    if (!selectedLeft) {
      setFeedback({ ok: false, text: 'Pilih satu kotak di sebelah kiri dahulu.' });
      return;
    }
    setMatches((prev) => ({ ...prev, [selectedLeft]: rightVal }));
    setSelectedLeft(null);
    const nextCount = Object.keys({ ...matches, [selectedLeft]: rightVal }).length;
    setFeedback({
      ok: true,
      text: `Dipadankan (${nextCount}/${item.pairs.length}). Tekan Semak Padanan bila selesai.`,
    });
  };

  const checkMatches = () => {
    let correct = 0;
    for (const pair of item.pairs) {
      if (matches[pair.id] === pair.right) correct += 1;
    }
    if (correct === item.pairs.length) {
      setFeedback({ ok: true, text: `Syabas! Semua ${correct}/${item.pairs.length} padanan betul.` });
      playFeedbackTone('ok', soundEnabled);
      onSolved();
    } else {
      setFeedback({
        ok: false,
        text: `${correct}/${item.pairs.length} padanan betul. Petunjuk: ${item.hintMs}`,
      });
      playFeedbackTone('wrong', soundEnabled);
    }
  };

  const resetMatches = () => {
    setMatches({});
    setSelectedLeft(null);
    setFeedback(null);
    setShuffledRight(shuffleArray(item.pairs.map((p) => p.right)));
  };

  const matchedCount = Object.keys(matches).length;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
        <span className="font-semibold tabular-nums">
          Padanan: {matchedCount}/{item.pairs.length}
        </span>
        {solved && (
          <span className="text-emerald-700 dark:text-emerald-400 font-semibold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> Selesai
          </span>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="space-y-2">
          {item.pairs.map((p) => {
            const active = selectedLeft === p.id;
            const chosen = matches[p.id];
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setFeedback(null);
                  setSelectedLeft(p.id);
                }}
                className={`w-full min-h-[46px] text-left rounded-xl border px-3 py-2 text-xs font-medium transition cursor-pointer ${
                  active
                    ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/50 text-blue-900 dark:text-blue-200 ring-2 ring-blue-500/30'
                    : chosen
                    ? 'border-slate-300 dark:border-slate-600 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-slate-100'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200'
                }`}
              >
                <div className="font-semibold">{p.left}</div>
                {chosen && (
                  <div className="text-[11px] text-blue-700 dark:text-blue-400 mt-0.5 font-mono">
                    → {chosen}
                  </div>
                )}
              </button>
            );
          })}
        </div>

        <div className="space-y-2">
          {shuffledRight.map((rVal) => {
            const used = Object.values(matches).includes(rVal);
            return (
              <button
                key={rVal}
                type="button"
                onClick={() => handleRightClick(rVal)}
                className={`w-full min-h-[46px] text-left rounded-xl border px-3 py-2 text-xs font-mono font-semibold transition cursor-pointer ${
                  used
                    ? 'border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 hover:border-blue-400'
                }`}
              >
                {rVal}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={checkMatches}
          className="min-h-[42px] px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer"
        >
          Semak Padanan
        </button>
        <button
          type="button"
          onClick={resetMatches}
          className="min-h-[42px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold flex items-center gap-1 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Set Semula
        </button>
      </div>

      {feedback && (
        <p
          className={`text-xs font-medium rounded-lg px-3 py-2 ${
            feedback.ok
              ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200'
              : 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200'
          }`}
        >
          {feedback.text}
        </p>
      )}
    </div>
  );
};

export const LearnWorkspace: React.FC = () => {
  const {
    record,
    selectedSubtopicId,
    openSubtopic,
    markStageDone,
    awardQuickCheckOnce,
    markPracticeSolved,
    saveS3Answer,
    addHelpNote,
    soundEnabled,
    showToast,
  } = useApp();

  const sub = SUBTOPIC_MAP[selectedSubtopicId] || ALL_SUBTOPICS[0];
  const unit = UNIT_MAP[sub.unitId];
  const unitSubs = useMemo(() => getSubtopicsByUnit(sub.unitId), [sub.unitId]);
  const stageState = record.stageProgress[sub.id] || {
    nota: false,
    contoh: false,
    latihan: false,
    ujian: false,
  };

  const [stage, setStage] = useState<StageKey>('nota');
  const [qcSelected, setQcSelected] = useState<number | null>(null);
  const [qcMsg, setQcMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const [ex3Input, setEx3Input] = useState('');
  const [ex3Msg, setEx3Msg] = useState<{ ok: boolean; text: string } | null>(null);
  const [ex3Unlocked, setEx3Unlocked] = useState(false);

  const [practiceInputs, setPracticeInputs] = useState<Record<string, string>>({});
  const [practiceMsgs, setPracticeMsgs] = useState<Record<string, { ok: boolean; text: string }>>({});
  const [activeKeypadId, setActiveKeypadId] = useState<string | null>(null);

  const [s1Input, setS1Input] = useState('');
  const [s2Input, setS2Input] = useState('');
  const [s1Ok, setS1Ok] = useState(false);
  const [s2Ok, setS2Ok] = useState(false);
  const [s1Msg, setS1Msg] = useState('');
  const [s2Msg, setS2Msg] = useState('');
  const [s3Text, setS3Text] = useState('');
  const [s3Msg, setS3Msg] = useState<{ ok: boolean; text: string } | null>(null);
  const [s3Passed, setS3Passed] = useState(false);
  const [confusedText, setConfusedText] = useState('');

  useEffect(() => {
    setStage('nota');
    setQcSelected(null);
    setQcMsg(null);
    setEx3Input('');
    setEx3Msg(null);
    setEx3Unlocked(Boolean(stageState.contoh));
    setPracticeInputs({});
    setPracticeMsgs({});
    const firstKeypad = sub.practices.find((p) => p.kind === 'keypad');
    setActiveKeypadId(firstKeypad?.id || null);
    setS1Input('');
    setS2Input('');
    setS1Ok(Boolean(stageState.ujian));
    setS2Ok(Boolean(stageState.ujian));
    setS1Msg('');
    setS2Msg('');
    setS3Text(record.s3Answers[sub.id] || '');
    setS3Msg(null);
    setS3Passed(Boolean(record.s3Answers[sub.id]?.length >= sub.ujianS3.minLength));
    setConfusedText('');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sub.id]);

  const handleQuickCheck = () => {
    if (qcSelected === null) {
      setQcMsg({ ok: false, text: 'Sila pilih satu jawapan dahulu.' });
      return;
    }
    if (qcSelected === sub.quickCheck.correctIndex) {
      const gained = awardQuickCheckOnce(sub.id, 15);
      playFeedbackTone('ok', soundEnabled);
      setQcMsg({
        ok: true,
        text: `Betul! ${sub.quickCheck.explainMs}${gained ? ' (+15 XP)' : ' (XP telah direkod sebelum ini)'}`,
      });
    } else {
      playFeedbackTone('wrong', soundEnabled);
      setQcMsg({ ok: false, text: `Belum tepat. ${sub.quickCheck.explainMs}` });
    }
  };

  const handleUnlockEx3 = () => {
    const check = sub.examples[2].unlockCheck;
    if (!check) {
      setEx3Unlocked(true);
      markStageDone(sub.id, 'contoh', 15);
      return;
    }
    if (isMathAnswerCorrect(ex3Input, check.acceptedAnswers)) {
      setEx3Unlocked(true);
      markStageDone(sub.id, 'contoh', 20, 1);
      playFeedbackTone('ok', soundEnabled);
      setEx3Msg({ ok: true, text: 'Syabas! Contoh 3 dibuka dan Tahap Contoh selesai (+20 XP).' });
    } else {
      playFeedbackTone('wrong', soundEnabled);
      setEx3Msg({ ok: false, text: `Belum betul. Petunjuk: ${check.hintMs}` });
    }
  };

  const checkKeypadPractice = (item: PracticeItem) => {
    if (item.kind !== 'keypad') return;
    const val = practiceInputs[item.id] || '';
    if (isMathAnswerCorrect(val, item.acceptedAnswers)) {
      const gained = markPracticeSolved(item.id, 15);
      playFeedbackTone('ok', soundEnabled);
      setPracticeMsgs((prev) => ({
        ...prev,
        [item.id]: {
          ok: true,
          text: `Betul! Jawapan: ${item.canonicalAnswer}.${gained ? ' (+15 XP)' : ''}`,
        },
      }));
      const solvedNow = sub.practices.filter(
        (p) => p.id === item.id || record.practiceSolved[p.id]
      ).length;
      if (solvedNow >= sub.practices.length) {
        markStageDone(sub.id, 'latihan', 20);
      }
    } else {
      playFeedbackTone('wrong', soundEnabled);
      setPracticeMsgs((prev) => ({
        ...prev,
        [item.id]: { ok: false, text: `Belum tepat. Petunjuk: ${item.hintMs}` },
      }));
    }
  };

  const handleCheckS1 = () => {
    if (isMathAnswerCorrect(s1Input, sub.ujianS1.acceptedAnswers)) {
      setS1Ok(true);
      setS1Msg(`Betul! (${sub.ujianS1.canonicalAnswer})`);
      playFeedbackTone('ok', soundEnabled);
      if (s2Ok) {
        completeSubtopic();
      }
    } else {
      playFeedbackTone('wrong', soundEnabled);
      setS1Msg(`Belum tepat. Petunjuk: ${sub.ujianS1.hintMs}`);
    }
  };

  const handleCheckS2 = () => {
    if (isMathAnswerCorrect(s2Input, sub.ujianS2.acceptedAnswers)) {
      setS2Ok(true);
      setS2Msg(`Betul! (${sub.ujianS2.canonicalAnswer})`);
      playFeedbackTone('ok', soundEnabled);
      if (s1Ok) {
        completeSubtopic();
      }
    } else {
      playFeedbackTone('wrong', soundEnabled);
      setS2Msg(`Belum tepat. Petunjuk: ${sub.ujianS2.hintMs}`);
    }
  };

  const completeSubtopic = () => {
    markStageDone(sub.id, 'ujian', 40, 2);
    playFeedbackTone('win', soundEnabled);
    try {
      void confetti({ particleCount: 70, spread: 60, origin: { y: 0.7 } });
    } catch {
      // ignore if canvas blocked
    }
    showToast(`Tahniah! Subtopik ${sub.id} selesai (+${sub.hours} jam direkod).`);
  };

  const handleCheckS3 = () => {
    const trimmed = s3Text.trim();
    if (trimmed.length < sub.ujianS3.minLength) {
      setS3Msg({
        ok: false,
        text: `Sila tulis penerangan lebih lengkap (sekurang-kurangnya ${sub.ujianS3.minLength} aksara).`,
      });
      playFeedbackTone('wrong', soundEnabled);
      return;
    }
    setS3Passed(true);
    saveS3Answer(sub.id, trimmed);
    setS3Msg({ ok: true, text: 'Ayat S3 direkod! Bandingkan dengan contoh jawapan di bawah.' });
    playFeedbackTone('ok', soundEnabled);
  };

  const handleSendConfused = async () => {
    if (!confusedText.trim()) return;
    await addHelpNote(sub.id, confusedText);
    setConfusedText('');
  };

  const allPracticesSolved = sub.practices.filter((p) => record.practiceSolved[p.id]).length;

  return (
    <div className="space-y-4">
      {/* Unit & Subtopic Picker Strip */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 space-y-2.5">
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
          {UNITS.map((u) => {
            const active = u.id === sub.unitId;
            return (
              <button
                key={u.id}
                type="button"
                onClick={() => {
                  const first = getSubtopicsByUnit(u.id as UnitId)[0];
                  if (first) openSubtopic(first.id);
                }}
                className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition ${
                  active
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {u.code}: {u.titleMs}
              </button>
            );
          })}
        </div>

        <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
          {unitSubs.map((s) => {
            const st = record.stageProgress[s.id];
            const active = s.id === sub.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => openSubtopic(s.id)}
                className={`min-h-[42px] px-3 py-1.5 rounded-xl border text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 transition ${
                  active
                    ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-900 dark:text-blue-100'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300'
                }`}
              >
                <span className="font-bold tabular-nums">{s.id}</span>
                <span>{s.titleMs}</span>
                <span className="flex gap-0.5 text-[10px] font-mono">
                  {(['nota', 'contoh', 'latihan', 'ujian'] as StageKey[]).map((k, idx) => (
                    <span
                      key={k}
                      className={`w-3.5 h-3.5 rounded flex items-center justify-center ${
                        st?.[k]
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {['N', 'C', 'L', 'U'][idx]}
                    </span>
                  ))}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Subtopic Header */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {unit.code} · Subtopik {sub.id} · Minggu {sub.week} · {sub.hours} jam · m.s. {sub.page}
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
              {sub.titleMs}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">{sub.titleEn}</p>
          </div>
          <a
            href={getWorkbookUrl(sub.page)}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[42px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-slate-800 flex items-center gap-1.5 whitespace-nowrap"
          >
            <BookOpen className="w-4 h-4" />
            Buku Kerja m.s. {sub.page}
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* 4-Stage Mastery Tab Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4">
          {STAGE_TABS.map((t) => {
            const done = stageState[t.key];
            const active = stage === t.key;
            return (
              <button
                key={t.key}
                type="button"
                onClick={() => setStage(t.key)}
                className={`min-h-[46px] px-3 py-2 rounded-xl border text-left transition cursor-pointer flex items-center justify-between gap-1 ${
                  active
                    ? 'border-blue-600 bg-blue-600 text-white'
                    : done
                    ? 'border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-200'
                }`}
              >
                <span className="text-xs font-semibold truncate">{t.label}</span>
                {done && <CheckCircle2 className="w-4 h-4 shrink-0" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* STAGE 1: NOTA & 3D */}
      {stage === 'nota' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
            <div className="space-y-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Penerangan Mudah (BM + EN)
              </h3>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">{sub.noteMs}</p>
              <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400 italic">{sub.noteEn}</p>
            </div>

            <div className="rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900 p-4">
              <p className="text-xs font-semibold text-blue-700 dark:text-blue-400 mb-1">Rumus Utama</p>
              <p className="text-base sm:text-lg font-math font-semibold text-slate-900 dark:text-slate-100">
                {sub.formula}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">{sub.formulaCaptionMs}</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-950/30 p-3">
                <p className="text-xs font-bold text-rose-700 dark:text-rose-400 flex items-center gap-1 mb-1">
                  <AlertTriangle className="w-3.5 h-3.5" /> Perangkap Biasa (Salah)
                </p>
                <p className="text-sm font-mono text-rose-900 dark:text-rose-200">{sub.trapWrong}</p>
              </div>
              <div className="rounded-xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/30 p-3">
                <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1 mb-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Cara Betul
                </p>
                <p className="text-sm font-mono text-emerald-900 dark:text-emerald-200">{sub.trapRight}</p>
              </div>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 rounded-xl px-3.5 py-2.5">
              <strong>Ingat Ini:</strong> {sub.memoryTipMs}
            </p>
          </div>

          <SubtopicSim3D simType={sub.simType} simLabelMs={sub.simLabelMs} unitColor={unit.color} />

          {/* Quick Check */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Semak Pantas (XP sekali sahaja)
              </h3>
              {record.quickCheckAwarded[sub.id] && (
                <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">Selesai ✓</span>
              )}
            </div>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">{sub.quickCheck.promptMs}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {sub.quickCheck.options.map((opt, idx) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setQcSelected(idx);
                    setQcMsg(null);
                  }}
                  className={`min-h-[46px] text-left rounded-xl border px-3.5 py-2 text-sm font-medium transition cursor-pointer ${
                    qcSelected === idx
                      ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/40 text-blue-900 dark:text-blue-200'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  <span className="font-bold mr-2">{String.fromCharCode(65 + idx)}.</span>
                  {opt}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleQuickCheck}
                className="min-h-[44px] px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold cursor-pointer"
              >
                Semak Pantas
              </button>
              <button
                type="button"
                onClick={() => setStage('contoh')}
                className="min-h-[44px] px-4 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Ke Tahap 2: Contoh <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            {qcMsg && (
              <p
                className={`text-sm rounded-xl px-3.5 py-2.5 ${
                  qcMsg.ok
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200'
                    : 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200'
                }`}
              >
                {qcMsg.text}
              </p>
            )}
          </div>
        </div>
      )}

      {/* STAGE 2: CONTOH (3 worked examples, #3 is interactive unlock) */}
      {stage === 'contoh' && (
        <div className="space-y-4">
          {sub.examples.map((ex, idx) => {
            const isThird = idx === 2;
            const locked = isThird && !ex3Unlocked;
            return (
              <div
                key={ex.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">{ex.titleMs}</h3>
                  {isThird && (
                    <span className="text-xs font-semibold flex items-center gap-1 text-blue-700 dark:text-blue-400">
                      {locked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                      {locked ? 'Semak Buka Kunci' : 'Dibuka'}
                    </span>
                  )}
                </div>
                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 bg-slate-50 dark:bg-slate-800/70 rounded-xl px-3.5 py-2.5">
                  {ex.problem}
                </p>

                {locked && ex.unlockCheck ? (
                  <div className="space-y-2.5">
                    <p className="text-xs text-slate-600 dark:text-slate-400">{ex.unlockCheck.promptMs}</p>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        value={ex3Input}
                        onChange={(e) => setEx3Input(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleUnlockEx3();
                        }}
                        placeholder="Taip jawapan akhir..."
                        className="flex-1 min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-sm font-mono text-slate-900 dark:text-slate-100"
                      />
                      <button
                        type="button"
                        onClick={handleUnlockEx3}
                        className="min-h-[44px] px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold cursor-pointer"
                      >
                        Semak &amp; Buka
                      </button>
                    </div>
                    {ex3Msg && (
                      <p
                        className={`text-xs rounded-lg px-3 py-2 ${
                          ex3Msg.ok
                            ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200'
                            : 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200'
                        }`}
                      >
                        {ex3Msg.text}
                      </p>
                    )}
                  </div>
                ) : (
                  <>
                    <ol className="space-y-1.5 list-decimal list-inside text-sm text-slate-700 dark:text-slate-200">
                      {ex.steps.map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ol>
                    <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-900 px-3.5 py-2 text-sm font-mono font-bold text-emerald-800 dark:text-emerald-200">
                      Jawapan: {ex.finalAnswer}
                    </div>
                  </>
                )}
              </div>
            );
          })}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setStage('latihan')}
              className="min-h-[44px] px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              Ke Tahap 3: Latihan <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 3: LATIHAN (4 interactive questions + Math Keypad + Scratchpad) */}
      {stage === 'latihan' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 px-1">
            <span>
              Kemajuan Latihan: <strong className="tabular-nums">{allPracticesSolved}/4</strong> selesai
            </span>
          </div>

          {sub.practices.map((item, idx) => {
            const solved = Boolean(record.practiceSolved[item.id]);
            const msg = practiceMsgs[item.id];
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                      Soalan {idx + 1} · {item.kind === 'matching' ? 'Padanan' : 'Input Matematik'}
                    </p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                      {item.promptMs}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{item.promptEn}</p>
                  </div>
                  {solved && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                </div>

                {item.kind === 'matching' ? (
                  <MatchingCard
                    item={item}
                    solved={solved}
                    soundEnabled={soundEnabled}
                    onSolved={() => {
                      markPracticeSolved(item.id, 15);
                      const solvedNow = sub.practices.filter(
                        (p) => p.id === item.id || record.practiceSolved[p.id]
                      ).length;
                      if (solvedNow >= sub.practices.length) markStageDone(sub.id, 'latihan', 20);
                    }}
                  />
                ) : (
                  <div className="space-y-2.5">
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        value={practiceInputs[item.id] || ''}
                        onFocus={() => setActiveKeypadId(item.id)}
                        onChange={(e) => {
                          setPracticeInputs((prev) => ({ ...prev, [item.id]: e.target.value }));
                          setPracticeMsgs((prev) => {
                            const next = { ...prev };
                            delete next[item.id];
                            return next;
                          });
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') checkKeypadPractice(item);
                        }}
                        placeholder="Guna papan kekunci di bawah atau taip jawapan..."
                        className="flex-1 min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-sm font-mono text-slate-900 dark:text-slate-100"
                      />
                      <button
                        type="button"
                        onClick={() => checkKeypadPractice(item)}
                        className="min-h-[44px] px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
                      >
                        Semak Soalan {idx + 1}
                      </button>
                    </div>

                    {activeKeypadId === item.id && (
                      <MathKeypad
                        onInsert={(tok) =>
                          setPracticeInputs((prev) => ({ ...prev, [item.id]: (prev[item.id] || '') + tok }))
                        }
                        onBackspace={() =>
                          setPracticeInputs((prev) => ({
                            ...prev,
                            [item.id]: (prev[item.id] || '').slice(0, -1),
                          }))
                        }
                        onClear={() => setPracticeInputs((prev) => ({ ...prev, [item.id]: '' }))}
                      />
                    )}

                    {msg && (
                      <p
                        className={`text-xs rounded-lg px-3 py-2 ${
                          msg.ok
                            ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200'
                            : 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200'
                        }`}
                      >
                        {msg.text}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          })}

          <StepScratchpad
            onSendText={(line) => {
              if (!activeKeypadId) return;
              setPracticeInputs((prev) => ({ ...prev, [activeKeypadId]: line }));
            }}
          />

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setStage('ujian')}
              className="min-h-[44px] px-5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              Ke Tahap 4: Ujian Kilat <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* STAGE 4: UJIAN KILAT (S1, S2, S3 CLO3, and Masih Keliru) */}
      {stage === 'ujian' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  Ujian Kilat Penguasaan (S1 &amp; S2)
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Lulus kedua-dua S1 dan S2 untuk menanda subtopik {sub.id} sebagai selesai (+{sub.hours} jam).
                </p>
              </div>
              {stageState.ujian && (
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-4 h-4" /> Dikuasai
                </span>
              )}
            </div>

            {/* S1 */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-3.5 space-y-2">
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                S1: {sub.ujianS1.promptMs}
              </p>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={s1Input}
                  onChange={(e) => setS1Input(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleCheckS1();
                  }}
                  placeholder="Jawapan S1..."
                  className="flex-1 min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-sm font-mono"
                />
                <button
                  type="button"
                  onClick={handleCheckS1}
                  className="min-h-[44px] px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer"
                >
                  Semak S1
                </button>
              </div>
              {s1Msg && (
                <p className={`text-xs font-medium ${s1Ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}`}>
                  {s1Msg}
                </p>
              )}
            </div>

            {/* S2 */}
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 p-3.5 space-y-2">
              <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                S2: {sub.ujianS2.promptMs}
              </p>
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={s2Input}
                  onChange={(e) => setS2Input(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleCheckS2();
                  }}
                  placeholder="Jawapan S2..."
                  className="flex-1 min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-sm font-mono"
                />
                <button
                  type="button"
                  onClick={handleCheckS2}
                  className="min-h-[44px] px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer"
                >
                  Semak S2
                </button>
              </div>
              {s2Msg && (
                <p className={`text-xs font-medium ${s2Ok ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-700 dark:text-amber-400'}`}>
                  {s2Msg}
                </p>
              )}
            </div>
          </div>

          {/* S3 CLO3 Oral / Explanation */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-3">
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              S3 (CLO3 — Penerangan Lisan / Bertulis)
            </h3>
            <p className="text-sm text-slate-700 dark:text-slate-200">{sub.ujianS3.promptMs}</p>
            <textarea
              value={s3Text}
              onChange={(e) => setS3Text(e.target.value)}
              rows={3}
              placeholder="Terangkan dengan ayat sendiri..."
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 text-sm text-slate-900 dark:text-slate-100"
            />
            <button
              type="button"
              onClick={handleCheckS3}
              className="min-h-[44px] px-5 rounded-xl bg-slate-900 dark:bg-blue-600 text-white text-sm font-semibold cursor-pointer"
            >
              Semak Ayat S3
            </button>
            {s3Msg && (
              <p
                className={`text-xs rounded-lg px-3 py-2 ${
                  s3Msg.ok
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200'
                    : 'bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-200'
                }`}
              >
                {s3Msg.text}
              </p>
            )}
            {s3Passed && (
              <div className="rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900 p-3 text-xs text-slate-800 dark:text-slate-200">
                <strong>Contoh Jawapan:</strong> {sub.ujianS3.sampleAnswerMs}
              </div>
            )}
          </div>

          {/* Masih keliru note box */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-5 space-y-2.5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-amber-600" /> Masih keliru? Tanya Pensyarah
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Nota ini akan disimpan dalam senarai <strong>Tanya Pensyarah</strong> anda (subtopik {sub.id}) dan diselaraskan ke panel pensyarah.
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={confusedText}
                onChange={(e) => setConfusedText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') void handleSendConfused();
                }}
                placeholder="Contoh: Saya masih keliru bila nak guna sin⁻¹..."
                className="flex-1 min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-sm"
              />
              <button
                type="button"
                onClick={() => void handleSendConfused()}
                className="min-h-[44px] px-4 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Send className="w-4 h-4" /> Hantar Nota
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
