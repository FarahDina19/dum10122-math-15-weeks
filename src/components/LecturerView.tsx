import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Download,
  FileBarChart2,
  MessageSquare,
  Printer,
  RefreshCw,
  Send,
  Users,
} from 'lucide-react';
import { HelpNoteDoc, StudentRecord } from '../types/course';
import {
  COURSE_INFO,
  EXAMINER_NOTES,
  HOMEWORK_WEEKS,
  LEGACY_ERROR_PATTERNS,
  LEGACY_STUDENT_REPORTS,
} from '../data/courseMeta';
import { useApp } from '../context/AppContext';
import {
  computeStudentStats,
  fetchAllStudentsForAdmin,
  fetchHelpNotesForUser,
  replyHelpNoteAdmin,
} from '../lib/studentStore';
import { csvCell, downloadTextFile } from '../lib/utils';
import { ReportModal } from './ReportModal';
import { PrintableA4Modal } from './PrintableA4Modal';

export const LecturerView: React.FC = () => {
  const { user, isAdmin, setPanduanOpen, showToast } = useApp();
  const [students, setStudents] = useState<StudentRecord[]>([]);
  const [notes, setNotes] = useState<HelpNoteDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [selectedStudent, setSelectedStudent] = useState<StudentRecord | null>(null);
  const [a4Open, setA4Open] = useState(false);
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  const loadData = useCallback(async () => {
    if (!user || !isAdmin) return;
    setLoading(true);
    setErrorMsg('');
    try {
      const [allStudents, allNotes] = await Promise.all([
        fetchAllStudentsForAdmin(),
        fetchHelpNotesForUser(user.uid, true),
      ]);
      allStudents.sort((a, b) => (b.xp || 0) - (a.xp || 0));
      setStudents(allStudents);
      setNotes(allNotes);
    } catch {
      setErrorMsg('Gagal memuatkan rekod kelas. Pastikan akaun anda disahkan sebagai pentadbir.');
    } finally {
      setLoading(false);
    }
  }, [user, isAdmin]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const classStats = useMemo(() => {
    const count = students.length;
    if (count === 0) {
      return { count: 0, avgSubtopics: 0, avgXp: 0, avgQuiz: 0, unresolvedNotes: 0 };
    }
    let totalSubs = 0;
    let totalXp = 0;
    let totalQuiz = 0;
    for (const s of students) {
      const st = computeStudentStats(s);
      totalSubs += st.completedSubtopics;
      totalXp += s.xp || 0;
      totalQuiz += st.quizScoreSum;
    }
    return {
      count,
      avgSubtopics: Math.round((totalSubs / count) * 10) / 10,
      avgXp: Math.round(totalXp / count),
      avgQuiz: Math.round((totalQuiz / count) * 10) / 10,
      unresolvedNotes: notes.filter((n) => !n.resolved).length,
    };
  }, [students, notes]);

  if (!isAdmin) return null;

  const handleExportClassCsv = () => {
    const headers = [
      'Nama Penuh',
      'No KP',
      'No Matrik',
      'Kelas',
      'Program',
      'Semester',
      'Telefon',
      'Emel',
      'SPM',
      'Alamat',
      'Nama Penjaga',
      'Telefon Penjaga',
      'Subtopik Siap',
      'Jam Pertemuan',
      'Slot N/C/L/U',
      'Kerja Rumah /15',
      'Skor Kuiz /60',
      'XP',
      'Soalan Betul',
      'Streak',
      'Bintang Emas',
      'Peningkatan Kuiz',
      'Nota Tambahan',
    ];
    const lines = [headers.map(csvCell).join(',')];
    for (const s of students) {
      const st = computeStudentStats(s);
      lines.push(
        [
          s.fullName || s.displayName || 'Pelajar',
          s.icNumber || '',
          s.matricNo || '',
          s.className || '',
          s.program || '',
          s.semester || '',
          s.phone || '',
          s.email || '',
          s.spmResult || '',
          s.address || '',
          s.guardianName || '',
          s.guardianPhone || '',
          `${st.completedSubtopics}/${st.totalSubtopics}`,
          st.hoursEarned,
          `${st.filledSlots}/${st.totalSlots}`,
          `${st.homeworkDoneCount}/${COURSE_INFO.totalWeeks}`,
          `${st.quizScoreSum}/60`,
          s.xp || 0,
          s.correctCount || 0,
          s.streak || 0,
          s.goldStars || 0,
          s.comebacks || 0,
          s.extraNotes || '',
        ]
          .map(csvCell)
          .join(',')
      );
    }
    downloadTextFile('rekod-kelas-dum10122.csv', lines.join('\n'), 'text/csv;charset=utf-8');
    showToast('CSV seluruh kelas berjaya dieksport.');
  };

  const handleReplyNote = async (note: HelpNoteDoc, resolved: boolean) => {
    const replyText = replyDrafts[note.id] ?? note.lecturerReply ?? '';
    try {
      await replyHelpNoteAdmin(note.id, resolved, replyText);
      setNotes((prev) =>
        prev.map((n) => (n.id === note.id ? { ...n, resolved, lecturerReply: replyText } : n))
      );
      showToast(resolved ? 'Nota ditanda selesai.' : 'Balasan dihantar kepada pelajar.');
    } catch {
      showToast('Gagal mengemas kini balasan.');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 pb-28 md:pb-10 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
            Panel Pentadbir Pensyarah · {COURSE_INFO.code}
          </p>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
            Pemantauan Kelas &amp; Analisis Kesilapan
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => void loadData()}
            className="min-h-[42px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Muat Semula
          </button>
          <button
            type="button"
            onClick={() => setPanduanOpen(true)}
            className="min-h-[42px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            Panduan Guru
          </button>
          <button
            type="button"
            onClick={() => setA4Open(true)}
            className="min-h-[42px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            Kit A4
          </button>
          <button
            type="button"
            onClick={handleExportClassCsv}
            disabled={students.length === 0}
            className="min-h-[42px] px-4 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Eksport CSV Kelas
          </button>
        </div>
      </div>

      {errorMsg && (
        <div className="rounded-xl border border-rose-200 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 p-4 text-xs font-medium text-rose-800 dark:text-rose-200">
          {errorMsg}
        </div>
      )}

      {/* Class KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        {[
          { label: 'Jumlah Pelajar', val: classStats.count, icon: Users },
          { label: 'Purata Subtopik', val: `${classStats.avgSubtopics}/24`, icon: CheckCircle2 },
          { label: 'Purata XP', val: classStats.avgXp, icon: FileBarChart2 },
          { label: 'Purata Kuiz', val: `${classStats.avgQuiz}/60`, icon: FileBarChart2 },
          { label: 'Nota Belum Selesai', val: classStats.unresolvedNotes, icon: MessageSquare },
        ].map(({ label, val, icon: Icon }) => (
          <div key={label} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <div className="flex items-center justify-between gap-2 text-slate-500 dark:text-slate-400">
              <span className="text-xs font-medium">{label}</span>
              <Icon className="w-4 h-4 text-blue-600" />
            </div>
            <p className="text-xl font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-1">{val}</p>
          </div>
        ))}
      </div>

      {/* Leaderboard & Record Table */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 dark:border-slate-800">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            Senarai Pelajar &amp; Kedudukan XP
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              <tr>
                <th className="text-left px-4 py-3">Pelajar</th>
                <th className="text-left px-3 py-3">Kelas</th>
                <th className="text-center px-3 py-3">XP</th>
                <th className="text-center px-3 py-3">Jam</th>
                <th className="text-center px-3 py-3">Subtopik</th>
                <th className="text-center px-3 py-3">N/C/L/U</th>
                <th className="text-center px-3 py-3">Kerja</th>
                <th className="text-center px-3 py-3">Kuiz</th>
                <th className="text-center px-3 py-3">Bintang</th>
                <th className="text-right px-4 py-3">Tindakan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {students.length === 0 ? (
                <tr>
                  <td colSpan={10} className="px-4 py-8 text-center text-slate-400">
                    {loading ? 'Memuatkan data pelajar...' : 'Belum ada pelajar log masuk setakat ini.'}
                  </td>
                </tr>
              ) : (
                students.map((s) => {
                  const st = computeStudentStats(s);
                  return (
                    <tr key={s.uid} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <td className="px-4 py-3">
                        <p className="font-bold text-slate-900 dark:text-slate-100">
                          {s.fullName || s.displayName || 'Pelajar'}
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">{s.email}</p>
                      </td>
                      <td className="px-3 py-3 text-slate-700 dark:text-slate-300">{s.className || '-'}</td>
                      <td className="px-3 py-3 text-center font-bold tabular-nums text-blue-700 dark:text-blue-400">
                        {s.xp || 0}
                      </td>
                      <td className="px-3 py-3 text-center tabular-nums">{st.hoursEarned}j</td>
                      <td className="px-3 py-3 text-center tabular-nums">
                        {st.completedSubtopics}/{st.totalSubtopics}
                      </td>
                      <td className="px-3 py-3 text-center tabular-nums">
                        {st.filledSlots}/{st.totalSlots}
                      </td>
                      <td className="px-3 py-3 text-center tabular-nums">{st.homeworkDoneCount}/15</td>
                      <td className="px-3 py-3 text-center tabular-nums font-semibold">
                        {st.quizScoreSum}/60
                      </td>
                      <td className="px-3 py-3 text-center tabular-nums">
                        {s.goldStars || 0}★ / {s.comebacks || 0}↑
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => setSelectedStudent(s)}
                          className="min-h-[36px] px-3 rounded-lg border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 font-semibold hover:bg-blue-50 dark:hover:bg-blue-950/50 cursor-pointer"
                        >
                          Laporan
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* Help Notes Queue */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
          Senarai Soalan / Keliru Pelajar ({notes.length})
        </h3>
        {notes.length === 0 ? (
          <p className="text-xs text-slate-400">Tiada soalan baharu daripada pelajar.</p>
        ) : (
          <div className="space-y-3">
            {notes.map((n) => (
              <div
                key={n.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-4 space-y-2.5 text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-bold">
                    <span className="text-slate-900 dark:text-slate-100">{n.studentName}</span>
                    {n.className && <span className="text-slate-500">({n.className})</span>}
                    <span className="text-blue-700 dark:text-blue-400">Subtopik {n.subtopicId}</span>
                  </div>
                  <span
                    className={`font-semibold ${
                      n.resolved ? 'text-emerald-600' : 'text-amber-600'
                    }`}
                  >
                    {n.resolved ? 'Selesai' : 'Perlu Semakan'}
                  </span>
                </div>
                <p className="text-slate-700 dark:text-slate-200">{n.text}</p>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="text"
                    value={replyDrafts[n.id] ?? n.lecturerReply ?? ''}
                    onChange={(e) => setReplyDrafts((prev) => ({ ...prev, [n.id]: e.target.value }))}
                    placeholder="Tulis balasan ringkas untuk pelajar..."
                    className="flex-1 min-h-[40px] rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 text-slate-900 dark:text-slate-100"
                  />
                  <button
                    type="button"
                    onClick={() => void handleReplyNote(n, true)}
                    className="min-h-[40px] px-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
                  >
                    <Send className="w-3.5 h-3.5" />
                    Balas &amp; Selesai
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 15-week coverage tracker */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
          Liputan Kerja Rumah 15 Minggu (Bilangan Pelajar Siap)
        </h3>
        <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-15 gap-2">
          {HOMEWORK_WEEKS.map((hw) => {
            const doneCount = students.filter((s) => s.homeworkDone?.[`W${hw.week}`]).length;
            const ratio = students.length > 0 ? doneCount / students.length : 0;
            return (
              <div
                key={hw.week}
                className="rounded-xl border border-slate-200 dark:border-slate-800 p-2 text-center bg-slate-50 dark:bg-slate-800/40"
                title={hw.titleMs}
              >
                <p className="text-[11px] font-bold text-slate-700 dark:text-slate-200">M{hw.week}</p>
                <p className="text-xs font-mono tabular-nums text-blue-700 dark:text-blue-400 mt-0.5">
                  {doneCount}/{students.length}
                </p>
                <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 mt-1 overflow-hidden">
                  <div className="h-full bg-emerald-600" style={{ width: `${Math.round(ratio * 100)}%` }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Preserved Legacy Exam Error Reports */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-5">
        <div className="flex items-start gap-2.5">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Laporan Analisis Kesilapan Peperiksaan (Arkib Kohort DUM10122)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Rujukan kesilapan lazim pelajar terdahulu untuk fokus pemulihan dalam kelas.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {LEGACY_STUDENT_REPORTS.map((r) => (
            <div
              key={r.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 p-4 space-y-2.5 text-xs"
            >
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">{r.name}</h4>
                <p className="text-[11px] font-medium text-amber-700 dark:text-amber-400">{r.trend}</p>
              </div>
              <div className="grid grid-cols-3 gap-1.5 text-center font-mono text-[11px]">
                <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-1.5">
                  <span className="block text-slate-400">T1</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">{r.t1}</span>
                </div>
                <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-1.5">
                  <span className="block text-slate-400">T2</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">{r.t2}</span>
                </div>
                <div className="rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-1.5">
                  <span className="block text-slate-400">Final</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">{r.final}</span>
                </div>
              </div>
              <div>
                <p className="font-bold text-emerald-700 dark:text-emerald-400">Kekuatan:</p>
                <ul className="list-disc pl-4 space-y-0.5 text-slate-600 dark:text-slate-300">
                  {r.strengths.map((st, i) => (
                    <li key={i}>{st}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-bold text-rose-700 dark:text-rose-400">Kesilapan Utama:</p>
                <ul className="list-disc pl-4 space-y-0.5 text-slate-600 dark:text-slate-300">
                  {r.mistakes.map((m, i) => (
                    <li key={i}>{m}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              <tr>
                <th className="text-left px-3 py-2">Topik</th>
                <th className="text-left px-3 py-2">Pola Kesilapan Lazim</th>
                <th className="text-left px-3 py-2">Pelajar</th>
                <th className="text-center px-3 py-2">Minggu</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {LEGACY_ERROR_PATTERNS.map((p) => (
                <tr key={p.topic}>
                  <td className="px-3 py-2 font-bold text-slate-900 dark:text-slate-100">{p.topic}</td>
                  <td className="px-3 py-2 text-slate-700 dark:text-slate-300">{p.mistake}</td>
                  <td className="px-3 py-2 text-slate-600 dark:text-slate-400">{p.students.join(', ')}</td>
                  <td className="px-3 py-2 text-center font-mono">{p.weeks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-xl border border-amber-200 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/30 p-3.5 text-xs space-y-1">
          <p className="font-bold text-amber-900 dark:text-amber-200">Catatan Pemeriksa:</p>
          {EXAMINER_NOTES.map((note, idx) => (
            <p key={idx} className="text-amber-800 dark:text-amber-300">
              • {note}
            </p>
          ))}
        </div>
      </section>

      {selectedStudent && (
        <ReportModal student={selectedStudent} onClose={() => setSelectedStudent(null)} />
      )}
      {a4Open && <PrintableA4Modal onClose={() => setA4Open(false)} />}
    </div>
  );
};
