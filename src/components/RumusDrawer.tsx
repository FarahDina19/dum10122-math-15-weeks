import React, { useMemo, useState } from 'react';
import { BookOpen, Calculator, ExternalLink, Grid3X3, RotateCcw, Search, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CASIO_KEYS, CASIO_LESSONS, FORMULA_GROUPS, GLOSSARY_ITEMS } from '../data/reference';
import { COURSE_INFO, getWorkbookUrl } from '../data/courseMeta';
import { playFeedbackTone } from '../lib/utils';

type RumusTab = 'formula' | 'glossary' | 'casio' | 'sifir';

export const RumusDrawer: React.FC = () => {
  const { rumusOpen, setRumusOpen, soundEnabled } = useApp();
  const [tab, setTab] = useState<RumusTab>('formula');
  const [glossaryQuery, setGlossaryQuery] = useState('');

  // Casio fx-570 coach state
  const [lessonIdx, setLessonIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [calcMsg, setCalcMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [activeMul, setActiveMul] = useState<{ r: number; c: number } | null>(null);

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    if (!q) return GLOSSARY_ITEMS;
    return GLOSSARY_ITEMS.filter(
      (g) =>
        g.termMs.toLowerCase().includes(q) ||
        g.termEn.toLowerCase().includes(q) ||
        g.defMs.toLowerCase().includes(q)
    );
  }, [glossaryQuery]);

  if (!rumusOpen) return null;

  const lesson = CASIO_LESSONS[lessonIdx];
  const currentStep = lesson.steps[stepIdx] || lesson.steps[lesson.steps.length - 1];
  const finished = stepIdx >= lesson.steps.length;
  const shownStep = finished ? lesson.steps[lesson.steps.length - 1] : currentStep;

  const handleCasioKey = (keyId: string) => {
    if (keyId === 'AC') {
      setStepIdx(0);
      setCalcMsg(null);
      return;
    }
    if (finished) {
      setCalcMsg({ ok: true, text: `Latihan selesai! ${lesson.expectedNoteMs}` });
      return;
    }
    if (keyId === currentStep.keyId) {
      const next = stepIdx + 1;
      setStepIdx(next);
      playFeedbackTone(next >= lesson.steps.length ? 'win' : 'ok', soundEnabled);
      if (next >= lesson.steps.length) {
        setCalcMsg({ ok: true, text: `Syabas! ${lesson.expectedNoteMs}` });
      } else {
        setCalcMsg({ ok: true, text: 'Butang betul! Teruskan langkah seterusnya.' });
      }
    } else {
      playFeedbackTone('wrong', soundEnabled);
      setCalcMsg({ ok: false, text: `Salah butang. ${currentStep.promptMs}` });
    }
  };

  const resetLesson = (idx = lessonIdx) => {
    setLessonIdx(idx);
    setStepIdx(0);
    setCalcMsg(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/45 no-print">
      <div
        className="flex-1"
        onClick={() => setRumusOpen(false)}
        aria-hidden="true"
      />
      <aside
        className="w-full max-w-lg h-full bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col"
        role="dialog"
        aria-label="Laci Rumus dan Rujukan"
      >
        <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
          <h2 className="text-base font-bold text-slate-900 dark:text-slate-100">
            Rumus &amp; Alat Rujukan
          </h2>
          <button
            type="button"
            onClick={() => setRumusOpen(false)}
            aria-label="Tutup laci rumus"
            className="min-h-[40px] min-w-[40px] rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Tabs */}
        <div className="grid grid-cols-4 gap-1 p-2 border-b border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60">
          {(
            [
              { id: 'formula', label: 'Rumus', Icon: BookOpen },
              { id: 'glossary', label: 'Istilah', Icon: Search },
              { id: 'casio', label: 'Casio', Icon: Calculator },
              { id: 'sifir', label: 'Sifir', Icon: Grid3X3 },
            ] as const
          ).map(({ id, label, Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`min-h-[42px] rounded-lg text-xs font-semibold flex items-center justify-center gap-1 cursor-pointer transition ${
                tab === id
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {tab === 'formula' && (
            <>
              <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 p-3 text-xs text-amber-900 dark:text-amber-200 space-y-1">
                <p className="font-bold">Pembetulan Rasmi Silibus &amp; Lampiran</p>
                {COURSE_INFO.syllabusCorrections.map((c) => (
                  <p key={c}>• {c}</p>
                ))}
              </div>
              {FORMULA_GROUPS.map((g) => (
                <div
                  key={g.unitId}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden"
                >
                  <div className="bg-slate-100 dark:bg-slate-800 px-3.5 py-2 text-xs font-bold text-slate-800 dark:text-slate-100">
                    {g.titleMs}
                  </div>
                  <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    {g.items.map((item) => (
                      <div key={item.label} className="p-3">
                        <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                          {item.label}
                        </p>
                        <p className="text-sm font-math font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                          {item.formula}
                        </p>
                        {item.note && (
                          <p className="text-[11px] text-amber-700 dark:text-amber-400 mt-0.5">
                            {item.note}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </>
          )}

          {tab === 'glossary' && (
            <div className="space-y-3">
              <input
                type="search"
                value={glossaryQuery}
                onChange={(e) => setGlossaryQuery(e.target.value)}
                placeholder="Cari istilah BM atau EN..."
                className="w-full min-h-[44px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 text-sm"
              />
              <div className="divide-y divide-slate-100 dark:divide-slate-800 rounded-xl border border-slate-200 dark:border-slate-800">
                {filteredGlossary.map((g) => (
                  <div key={g.termMs} className="p-3 flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
                        {g.termMs}{' '}
                        <span className="font-normal text-slate-500 dark:text-slate-400">
                          ({g.termEn})
                        </span>
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-300 mt-0.5">{g.defMs}</p>
                    </div>
                    <a
                      href={getWorkbookUrl(g.page)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-mono text-blue-700 dark:text-blue-400 whitespace-nowrap flex items-center gap-0.5 shrink-0"
                    >
                      m.s. {g.page} <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                ))}
                {filteredGlossary.length === 0 && (
                  <p className="p-4 text-xs text-slate-500 text-center">Tiada istilah sepadan.</p>
                )}
              </div>
            </div>
          )}

          {tab === 'casio' && (
            <div className="space-y-3">
              <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
                {CASIO_LESSONS.map((l, i) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => resetLesson(i)}
                    className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                      i === lessonIdx
                        ? 'bg-slate-900 dark:bg-blue-600 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {i + 1}. {l.titleMs}
                  </button>
                ))}
              </div>

              <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900 p-3 text-xs text-amber-900 dark:text-amber-200">
                <strong>Perangkap:</strong> {lesson.trapMs}
              </div>

              {/* Casio LCD Mock */}
              <div className="rounded-2xl bg-slate-900 p-4 border-2 border-slate-700 space-y-3">
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <span>CASIO fx-570MS</span>
                  <span>D · Math</span>
                </div>
                <div className="rounded-lg bg-[#d7e5c8] text-slate-900 p-3 font-mono min-h-[78px] flex flex-col justify-between">
                  <div className="text-sm font-semibold">{stepIdx === 0 ? '0' : shownStep.lcdTop}</div>
                  <div className="text-right text-xl font-bold tabular-nums">
                    {shownStep.lcdBottom || ''}
                  </div>
                </div>

                <p className="text-xs text-blue-300 font-medium">
                  {finished ? `Selesai! ${lesson.expectedNoteMs}` : currentStep.promptMs}
                </p>

                <div className="grid grid-cols-6 gap-1.5">
                  {CASIO_KEYS.map((k) => {
                    const isTarget = !finished && k.id === currentStep.keyId;
                    return (
                      <button
                        key={k.id}
                        type="button"
                        onClick={() => handleCasioKey(k.id)}
                        className={`min-h-[42px] rounded-lg text-[11px] font-bold flex flex-col items-center justify-center transition cursor-pointer ${
                          isTarget
                            ? 'ring-2 ring-amber-400 bg-amber-500 text-slate-950'
                            : k.kind === 'eq'
                            ? 'bg-blue-600 text-white'
                            : k.kind === 'shift' || k.kind === 'mode'
                            ? 'bg-slate-600 text-amber-200'
                            : k.kind === 'fn'
                            ? 'bg-slate-700 text-white'
                            : 'bg-slate-200 text-slate-900'
                        }`}
                      >
                        {k.sub && <span className="text-[8px] opacity-75 leading-none">{k.sub}</span>}
                        <span>{k.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => resetLesson(lessonIdx)}
                    className="min-h-[38px] px-3 rounded-lg bg-slate-800 text-slate-200 text-xs font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reset
                  </button>
                  <div className="flex gap-1.5">
                    <button
                      type="button"
                      disabled={lessonIdx === 0}
                      onClick={() => resetLesson(lessonIdx - 1)}
                      className="min-h-[38px] px-3 rounded-lg bg-slate-800 disabled:opacity-40 text-slate-200 text-xs font-semibold cursor-pointer"
                    >
                      Sebelum
                    </button>
                    <button
                      type="button"
                      disabled={lessonIdx === CASIO_LESSONS.length - 1}
                      onClick={() => resetLesson(lessonIdx + 1)}
                      className="min-h-[38px] px-3 rounded-lg bg-slate-800 disabled:opacity-40 text-slate-200 text-xs font-semibold cursor-pointer"
                    >
                      Seterusnya
                    </button>
                  </div>
                </div>
              </div>

              {calcMsg && (
                <p
                  className={`text-xs rounded-lg px-3 py-2 font-medium ${
                    calcMsg.ok
                      ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200'
                      : 'bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200'
                  }`}
                >
                  {calcMsg.text}
                </p>
              )}
            </div>
          )}

          {tab === 'sifir' && (
            <div className="space-y-3">
              <div className="rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900 p-3 text-sm font-mono font-bold text-center text-blue-900 dark:text-blue-200 tabular-nums">
                {activeMul
                  ? `${activeMul.r} × ${activeMul.c} = ${activeMul.r * activeMul.c}`
                  : 'Ketik mana-mana sel untuk semak sifir 10×10'}
              </div>
              <div className="overflow-x-auto">
                <div className="grid grid-cols-10 gap-1 min-w-[320px]">
                  {Array.from({ length: 10 }, (_, ri) =>
                    Array.from({ length: 10 }, (_, ci) => {
                      const r = ri + 1;
                      const c = ci + 1;
                      const isSelected = activeMul?.r === r && activeMul?.c === c;
                      const isHighlight = activeMul && (activeMul.r === r || activeMul.c === c);
                      return (
                        <button
                          key={`${r}-${c}`}
                          type="button"
                          onClick={() => setActiveMul({ r, c })}
                          className={`min-h-[34px] rounded text-xs font-mono font-semibold tabular-nums transition cursor-pointer ${
                            isSelected
                              ? 'bg-blue-600 text-white'
                              : isHighlight
                              ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-900 dark:text-blue-200'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700'
                          }`}
                        >
                          {r * c}
                        </button>
                      );
                    })
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
