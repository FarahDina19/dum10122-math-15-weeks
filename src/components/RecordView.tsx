import React, { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCopy,
  Download,
  ExternalLink,
  FileBarChart2,
  Flame,
  LogIn,
  MessageSquarePlus,
  Trash2,
} from 'lucide-react';
import {
  COURSE_INFO,
  HOMEWORK_WEEKS,
  UNIT_MAP,
  UNITS,
  getWorkbookUrl,
} from '../data/courseMeta';
import { ALL_SUBTOPICS } from '../data/subtopics';
import { useApp } from '../context/AppContext';
import { computeStudentStats } from '../lib/studentStore';
import { copyTextSafe, csvCell, downloadTextFile } from '../lib/utils';
import { ReportModal } from './ReportModal';

export const RecordView: React.FC = () => {
  const {
    isPreviewMode,
    signInGoogle,
    record,
    updateRecord,
    syncStatus,
    helpNotes,
    addHelpNote,
    removeHelpNote,
    toggleHomeworkWeek,
    openSubtopic,
    showToast,
  } = useApp();

  const [reportOpen, setReportOpen] = useState(false);
  const [noteSubtopic, setNoteSubtopic] = useState('1.1');
  const [noteText, setNoteText] = useState('');
  const [submittingNote, setSubmittingNote] = useState(false);

  const stats = useMemo(() => computeStudentStats(record), [record]);

  const unitChartData = useMemo(
    () =>
      UNITS.map((u) => {
        const subs = ALL_SUBTOPICS.filter((s) => s.unitId === u.id);
        const earned = subs
          .filter((s) => record.stageProgress[s.id]?.ujian)
          .reduce((acc, s) => acc + s.hours, 0);
        const pct = u.hours > 0 ? Math.round((earned / u.hours) * 100) : 0;
        return {
          name: u.code,
          title: u.titleMs,
          pct,
          earned: Math.round(earned * 10) / 10,
          total: u.hours,
          color: u.color,
        };
      }),
    [record.stageProgress]
  );

  const handleField = (key: keyof typeof record, value: string) => {
    updateRecord((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleCopyWeeklySummary = async () => {
    const doneWeeks = HOMEWORK_WEEKS.filter((hw) => record.homeworkDone[`W${hw.week}`]).map((hw) => `M${hw.week}`);
    const name = record.fullName || record.displayName || 'Pelajar';
    const text = [
      `Ringkasan Mingguan ${COURSE_INFO.appName} (${COURSE_INFO.code})`,
      `Nama: ${name} | Kelas: ${record.className || '-'}`,
      `Subtopik Siap: ${stats.completedSubtopics}/${stats.totalSubtopics} (${stats.hoursEarned}/${COURSE_INFO.totalHours} jam)`,
      `Tahap N/C/L/U: ${stats.filledSlots}/${stats.totalSlots}`,
      `Kerja Rumah: ${stats.homeworkDoneCount}/${COURSE_INFO.totalWeeks} (${doneWeeks.length ? doneWeeks.join(', ') : 'Tiada'})`,
      `Skor Kuiz: ${stats.quizScoreSum}/${stats.quizTotalSum || 60}`,
      `XP: ${record.xp} | Streak: ${record.streak} hari`,
    ].join('\n');
    const res = await copyTextSafe(text, 'Ringkasan mingguan');
    showToast(res.message);
  };

  const handleExportCsv = () => {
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
      'Skor Kuiz',
      'XP',
      'Soalan Betul',
      'Streak',
      'Bintang Emas',
      'Peningkatan Kuiz',
    ];
    const row = [
      record.fullName || record.displayName || 'Pelajar',
      record.icNumber || '',
      record.matricNo || '',
      record.className || '',
      record.program || '',
      record.semester || '',
      record.phone || '',
      record.email || '',
      record.spmResult || '',
      record.address || '',
      record.guardianName || '',
      record.guardianPhone || '',
      `${stats.completedSubtopics}/${stats.totalSubtopics}`,
      stats.hoursEarned,
      `${stats.filledSlots}/${stats.totalSlots}`,
      `${stats.homeworkDoneCount}/${COURSE_INFO.totalWeeks}`,
      `${stats.quizScoreSum}/${stats.quizTotalSum || 60}`,
      record.xp,
      record.correctCount,
      record.streak,
      record.goldStars,
      record.comebacks,
    ];
    const csv = `${headers.map(csvCell).join(',')}\n${row.map(csvCell).join(',')}`;
    downloadTextFile('rekod-pelajar-langkah-kecil.csv', csv, 'text/csv;charset=utf-8');
    showToast('Fail CSV berjaya dimuat turun.');
  };

  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteText.trim()) return;
    setSubmittingNote(true);
    try {
      await addHelpNote(noteSubtopic, noteText);
      setNoteText('');
    } finally {
      setSubmittingNote(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 pb-28 md:pb-10 space-y-6">
      {/* Guest Preview Prompt */}
      {isPreviewMode && (
        <div className="rounded-2xl border border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/40 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-sm sm:text-base font-bold text-blue-950 dark:text-blue-100">
              Mod Pratonton (Belum Log Masuk)
            </h2>
            <p className="text-xs text-blue-800 dark:text-blue-300 leading-relaxed">
              Kemajuan anda buat masa ini disimpan dalam telefon ini sahaja. Log masuk Google untuk segerakkan rekod peribadi anda dengan selamat.
            </p>
          </div>
          <button
            type="button"
            onClick={() => void signInGoogle()}
            className="min-h-[44px] px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center justify-center gap-2 shrink-0 cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            Log Masuk Google
          </button>
        </div>
      )}

      {/* Header + Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
            Rekod &amp; Kemajuan Peribadi · {COURSE_INFO.code}
          </p>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
            {record.fullName || record.displayName || 'Pelajar'}
          </h2>
          {!isPreviewMode && (
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {syncStatus === 'saving'
                ? 'Menyimpan ke awan...'
                : syncStatus === 'error'
                ? 'Ralat simpanan — semak sambungan internet'
                : 'Rekod disimpan secara peribadi pada akaun Google anda'}
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setReportOpen(true)}
            className="min-h-[44px] px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <FileBarChart2 className="w-4 h-4" />
            Buka Laporan
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            className="min-h-[44px] px-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Eksport CSV
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
        {[
          { label: 'Subtopik Siap', val: `${stats.completedSubtopics}/${stats.totalSubtopics}`, icon: CheckCircle2, color: 'text-emerald-600' },
          { label: 'Jam Pertemuan', val: `${stats.hoursEarned}/${COURSE_INFO.totalHours}j`, icon: Award, color: 'text-blue-600' },
          { label: 'Soalan Betul', val: `${record.correctCount}`, icon: CheckCircle2, color: 'text-violet-600' },
          { label: 'Streak Harian', val: `${record.streak} hari`, icon: Flame, color: 'text-amber-600' },
          { label: 'Jumlah XP', val: `${record.xp} XP`, icon: Award, color: 'text-rose-600' },
        ].map(({ label, val, icon: Icon, color }) => (
          <div key={label} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{label}</span>
              <Icon className={`w-4 h-4 ${color}`} />
            </div>
            <p className="text-xl font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-1">{val}</p>
          </div>
        ))}
      </div>

      {/* 4-Stage & Workbook Completion Strip */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
          Ringkasan 4 Tahap (N / C / L / U), Kerja Rumah &amp; Kuiz
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            ['N · Nota & 3D', `${stats.notaDone}/${stats.totalSubtopics}`, stats.notaDone / stats.totalSubtopics],
            ['C · Contoh', `${stats.contohDone}/${stats.totalSubtopics}`, stats.contohDone / stats.totalSubtopics],
            ['L · Latihan', `${stats.latihanDone}/${stats.totalSubtopics}`, stats.latihanDone / stats.totalSubtopics],
            ['U · Ujian', `${stats.ujianDone}/${stats.totalSubtopics}`, stats.ujianDone / stats.totalSubtopics],
            ['Kerja Rumah', `${stats.homeworkDoneCount}/${COURSE_INFO.totalWeeks}`, stats.homeworkDoneCount / COURSE_INFO.totalWeeks],
            ['Kuiz Unit', `${stats.quizScoreSum}/60`, stats.quizScoreSum / 60],
          ].map(([lbl, val, ratio]) => (
            <div key={String(lbl)} className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-3 space-y-2">
              <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">{lbl}</p>
              <p className="text-base font-bold text-slate-900 dark:text-slate-100 tabular-nums">{val}</p>
              <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div
                  className="h-full rounded-full bg-blue-600 transition-all"
                  style={{ width: `${Math.min(100, Math.round(Number(ratio) * 100))}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chart + Ask Lecturer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Peratusan Penguasaan Jam Pertemuan Mengikut Unit
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Berdasarkan subtopik yang telah menamatkan Tahap Ujian (U).
            </p>
          </div>
          <div className="h-[260px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={unitChartData} margin={{ top: 8, right: 12, left: -16, bottom: 4 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" opacity={0.4} />
                <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                <YAxis domain={[0, 100]} unit="%" tick={{ fontSize: 11 }} />
                <Tooltip
                  formatter={(value: unknown, _name: unknown, props: { payload?: { earned: number; total: number; title: string } }) => [
                    `${String(value)}% (${props.payload?.earned ?? 0}/${props.payload?.total ?? 0} jam)`,
                    props.payload?.title || 'Unit',
                  ]}
                />
                <Bar dataKey="pct" radius={[8, 8, 0, 0]}>
                  {unitChartData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              <MessageSquarePlus className="w-4 h-4 text-blue-600" />
              Tanya Pensyarah
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Catat soalan atau langkah yang masih keliru untuk semakan pensyarah.
            </p>
          </div>

          <form onSubmit={handleAddNote} className="space-y-2.5">
            <select
              value={noteSubtopic}
              onChange={(e) => setNoteSubtopic(e.target.value)}
              aria-label="Pilih subtopik soalan"
              className="w-full min-h-[42px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 text-xs font-medium text-slate-900 dark:text-slate-100"
            >
              {ALL_SUBTOPICS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.id} — {s.titleMs}
                </option>
              ))}
            </select>
            <textarea
              value={noteText}
              onChange={(e) => setNoteText(e.target.value)}
              rows={2}
              placeholder="Contoh: Saya masih keliru bila nak guna sin⁻¹ berbanding sin..."
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
            />
            <button
              type="submit"
              disabled={submittingNote || !noteText.trim()}
              className="min-h-[42px] w-full rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 dark:disabled:bg-slate-700 text-white text-xs font-semibold cursor-pointer"
            >
              Hantar Nota Soalan
            </button>
          </form>

          <div className="space-y-2 max-h-[190px] overflow-y-auto pr-1">
            {helpNotes.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-4">Belum ada nota soalan dihantar.</p>
            ) : (
              helpNotes.map((n) => (
                <div
                  key={n.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-3 text-xs space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-blue-700 dark:text-blue-400">
                      Subtopik {n.subtopicId} {n.resolved ? '· Selesai' : ''}
                    </span>
                    <button
                      type="button"
                      onClick={() => void removeHelpNote(n.id)}
                      className="text-slate-400 hover:text-rose-600 cursor-pointer p-1"
                      aria-label="Padam nota"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-slate-700 dark:text-slate-200">{n.text}</p>
                  {n.lecturerReply && (
                    <p className="pt-1.5 border-t border-slate-200 dark:border-slate-700 text-emerald-700 dark:text-emerald-300 font-medium">
                      Balasan pensyarah: {n.lecturerReply}
                    </p>
                  )}
                </div>
              ))
            )}
          </div>
        </section>
      </div>

      {/* Student Details Form */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            Borang Maklumat Pelajar (Peribadi)
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Hanya anda dan pensyarah sah yang boleh melihat butiran ini. Disimpan secara automatik.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {[
            { key: 'fullName', label: 'Nama Penuh', placeholder: 'Nama seperti dalam KP' },
            { key: 'icNumber', label: 'No. Kad Pengenalan', placeholder: 'cth: 050101-10-1234' },
            { key: 'matricNo', label: 'No. Matrik', placeholder: 'cth: DUM2026-001' },
            { key: 'className', label: 'Kelas', placeholder: 'cth: DEK1A' },
            { key: 'program', label: 'Program', placeholder: 'cth: Diploma Kejuruteraan' },
            { key: 'semester', label: 'Semester / Kohort', placeholder: 'cth: Semester 1 / 2026' },
            { key: 'phone', label: 'No. Telefon', placeholder: 'cth: 012-3456789' },
            { key: 'email', label: 'E-mel', placeholder: 'nama@contoh.com' },
            { key: 'spmResult', label: 'Keputusan SPM (Matematik)', placeholder: 'cth: Matematik C+' },
            { key: 'guardianName', label: 'Nama Penjaga', placeholder: 'Nama ibu / bapa / penjaga' },
            { key: 'guardianPhone', label: 'No. Telefon Penjaga', placeholder: 'cth: 019-8765432' },
          ].map(({ key, label, placeholder }) => (
            <label key={key} className="block space-y-1 text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-300">{label}</span>
              <input
                type="text"
                value={String(record[key as keyof typeof record] || '')}
                onChange={(e) => handleField(key as keyof typeof record, e.target.value)}
                placeholder={placeholder}
                className="w-full min-h-[42px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
              />
            </label>
          ))}

          <label className="block space-y-1 text-xs sm:col-span-2 lg:col-span-3">
            <span className="font-semibold text-slate-700 dark:text-slate-300">Alamat Rumah</span>
            <input
              type="text"
              value={record.address || ''}
              onChange={(e) => handleField('address', e.target.value)}
              placeholder="Alamat penuh kediaman"
              className="w-full min-h-[42px] rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
            />
          </label>

          <label className="block space-y-1 text-xs sm:col-span-2 lg:col-span-3">
            <span className="font-semibold text-slate-700 dark:text-slate-300">Nota Tambahan</span>
            <textarea
              rows={2}
              value={record.extraNotes || ''}
              onChange={(e) => handleField('extraNotes', e.target.value)}
              placeholder="Sasaran markah, kekangan masa, atau topik yang mahu diberi tumpuan"
              className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-3 py-2 text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
            />
          </label>
        </div>
      </section>

      {/* 15-Week Homework Checklist */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
              Senarai Semak Kerja Rumah 15 Minggu ({stats.homeworkDoneCount}/15)
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Tandakan tugasan yang telah siap dan buka halaman buku kerja berkaitan.
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyWeeklySummary}
            className="min-h-[42px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-xs font-semibold flex items-center gap-1.5 cursor-pointer shrink-0"
          >
            <ClipboardCopy className="w-4 h-4" />
            Salin Ringkasan Mingguan
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {HOMEWORK_WEEKS.map((hw) => {
            const done = Boolean(record.homeworkDone[`W${hw.week}`]);
            const u = UNIT_MAP[hw.unitId];
            return (
              <div
                key={hw.week}
                className={`rounded-xl border p-3 flex items-start justify-between gap-3 transition ${
                  done
                    ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/60 dark:bg-emerald-950/25'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40'
                }`}
              >
                <label className="flex items-start gap-2.5 cursor-pointer min-w-0">
                  <input
                    type="checkbox"
                    checked={done}
                    onChange={() => toggleHomeworkWeek(hw.week)}
                    className="w-4 h-4 mt-0.5 accent-emerald-600 rounded cursor-pointer shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 dark:text-slate-100">
                      M{hw.week} · {hw.subtopics} — {hw.titleMs}
                    </p>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">{hw.taskMs}</p>
                    <p className="text-[11px] font-medium mt-1" style={{ color: u?.color }}>
                      {u?.code}
                    </p>
                  </div>
                </label>
                <a
                  href={getWorkbookUrl(hw.page)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 min-h-[34px] px-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[11px] font-semibold text-blue-700 dark:text-blue-400 flex items-center gap-1 hover:border-blue-400"
                >
                  m.s. {hw.page}
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            );
          })}
        </div>
      </section>

      {/* Complete 24-Subtopic Checklist */}
      <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
          Senarai Lengkap 24 Subtopik (N · C · L · U)
        </h3>
        <div className="space-y-4">
          {UNITS.map((u) => {
            const subs = ALL_SUBTOPICS.filter((s) => s.unitId === u.id);
            return (
              <div key={u.id} className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wide" style={{ color: u.color }}>
                  {u.code}: {u.titleMs} ({u.hours}j · m.s. {u.pageStart}–{u.pageEnd})
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {subs.map((sub) => {
                    const st = record.stageProgress[sub.id];
                    const flags: Array<[string, boolean]> = [
                      ['N', Boolean(st?.nota)],
                      ['C', Boolean(st?.contoh)],
                      ['L', Boolean(st?.latihan)],
                      ['U', Boolean(st?.ujian)],
                    ];
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => openSubtopic(sub.id)}
                        className="min-h-[48px] rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 hover:border-blue-400 px-3 py-2 flex items-center justify-between gap-2 text-left transition cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-900 dark:text-slate-100 truncate">
                            {sub.id} {sub.titleMs}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            M{sub.week} · {sub.hours}j · m.s. {sub.page}
                          </p>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          {flags.map(([lbl, done]) => (
                            <span
                              key={lbl}
                              className={`w-6 h-6 rounded-md text-[10px] font-bold flex items-center justify-center ${
                                done
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-slate-200 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                              }`}
                            >
                              {lbl}
                            </span>
                          ))}
                          <ArrowRight className="w-3.5 h-3.5 text-slate-400 ml-1" />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {reportOpen && <ReportModal student={record} onClose={() => setReportOpen(false)} />}
    </div>
  );
};
