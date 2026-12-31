import React from 'react';
import { Copy, Download, FileText, Printer, Share2, X } from 'lucide-react';
import { StudentRecord } from '../types/course';
import { COURSE_INFO, UNITS } from '../data/courseMeta';
import { ALL_SUBTOPICS } from '../data/subtopics';
import { computeStudentStats } from '../lib/studentStore';
import { copyTextSafe, csvCell, downloadTextFile } from '../lib/utils';
import { useApp } from '../context/AppContext';

interface ReportModalProps {
  student: StudentRecord;
  onClose: () => void;
}

export const ReportModal: React.FC<ReportModalProps> = ({ student, onClose }) => {
  const { showToast } = useApp();
  const stats = computeStudentStats(student);
  const displayName = student.fullName || student.displayName || 'Pelajar';

  const buildPlainText = () => {
    const lines = [
      `LAPORAN KEMAJUAN — ${COURSE_INFO.appName} (${COURSE_INFO.code})`,
      `Tarikh: ${new Date().toLocaleDateString('ms-MY')}`,
      `--------------------------------------------------`,
      `Nama Penuh   : ${displayName}`,
      `No. KP       : ${student.icNumber || '-'}`,
      `No. Matrik   : ${student.matricNo || '-'}`,
      `Kelas        : ${student.className || '-'}`,
      `Program      : ${student.program || '-'}`,
      `Semester     : ${student.semester || '-'}`,
      `No. Telefon  : ${student.phone || '-'}`,
      `E-mel        : ${student.email || '-'}`,
      `Keputusan SPM: ${student.spmResult || '-'}`,
      `Alamat       : ${student.address || '-'}`,
      `Penjaga      : ${student.guardianName || '-'} (${student.guardianPhone || '-'})`,
      `--------------------------------------------------`,
      `Subtopik Siap  : ${stats.completedSubtopics} / ${stats.totalSubtopics}`,
      `Jam Pertemuan  : ${stats.hoursEarned} / ${COURSE_INFO.totalHours} jam`,
      `Tahap N/C/L/U  : ${stats.filledSlots} / ${stats.totalSlots} (N:${stats.notaDone}, C:${stats.contohDone}, L:${stats.latihanDone}, U:${stats.ujianDone})`,
      `Kerja Rumah    : ${stats.homeworkDoneCount} / ${COURSE_INFO.totalWeeks} minggu`,
      `Skor Kuiz      : ${stats.quizScoreSum} / ${stats.quizTotalSum || 60}`,
      `XP / Streak    : ${student.xp} XP · ${student.streak} hari · ${student.correctCount} betul`,
      `Bintang / Bangkit: ${student.goldStars} bintang · ${student.comebacks} peningkatan kuiz`,
      `--------------------------------------------------`,
      `SKOR KUIZ MENGIKUT UNIT:`,
      ...UNITS.map((u) => {
        const q = student.quizScores[u.id];
        return `- ${u.code} (${u.titleMs}): ${q ? `${q.score}/${q.total}` : 'Belum diambil'}`;
      }),
    ];
    if (student.extraNotes) {
      lines.push(`--------------------------------------------------`, `Nota: ${student.extraNotes}`);
    }
    return lines.join('\n');
  };

  const handleCopy = async () => {
    const res = await copyTextSafe(buildPlainText(), 'Laporan pelajar');
    showToast(res.message);
  };

  const handleShare = async () => {
    const text = buildPlainText();
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `Laporan ${displayName} — ${COURSE_INFO.appName}`,
          text,
        });
        return;
      } catch {
        // User cancelled or share blocked, fall through to copy
      }
    }
    const res = await copyTextSafe(text, 'Laporan pelajar');
    showToast(res.message);
  };

  const handleDownloadTxt = () => {
    const slug = displayName.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 30) || 'pelajar';
    downloadTextFile(`laporan-${slug}.txt`, buildPlainText(), 'text/plain;charset=utf-8');
    showToast('Fail .TXT dimuat turun.');
  };

  const handleDownloadCsv = () => {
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
      displayName,
      student.icNumber || '',
      student.matricNo || '',
      student.className || '',
      student.program || '',
      student.semester || '',
      student.phone || '',
      student.email || '',
      student.spmResult || '',
      student.address || '',
      student.guardianName || '',
      student.guardianPhone || '',
      `${stats.completedSubtopics}/${stats.totalSubtopics}`,
      stats.hoursEarned,
      `${stats.filledSlots}/${stats.totalSlots}`,
      `${stats.homeworkDoneCount}/${COURSE_INFO.totalWeeks}`,
      `${stats.quizScoreSum}/${stats.quizTotalSum || 60}`,
      student.xp,
      student.correctCount,
      student.streak,
      student.goldStars,
      student.comebacks,
    ];
    const csv = `${headers.map(csvCell).join(',')}\n${row.map(csvCell).join(',')}`;
    const slug = displayName.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 30) || 'pelajar';
    downloadTextFile(`rekod-${slug}.csv`, csv, 'text/csv;charset=utf-8');
    showToast('Fail CSV dimuat turun.');
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-3 sm:p-5 print-modal-root"
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl p-5 sm:p-6 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
              {COURSE_INFO.appName} · {COURSE_INFO.code}
            </p>
            <h2 id="report-modal-title" className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
              Laporan Kemajuan: {displayName}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Dijana pada {new Date().toLocaleDateString('ms-MY')}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="no-print min-h-[40px] min-w-[40px] rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            aria-label="Tutup laporan"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Action buttons */}
        <div className="no-print flex flex-wrap gap-2">
          <button
            type="button"
            onClick={handleShare}
            className="min-h-[42px] px-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
            Kongsi
          </button>
          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[42px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Copy className="w-4 h-4" />
            Salin Teks
          </button>
          <button
            type="button"
            onClick={handleDownloadCsv}
            className="min-h-[42px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            CSV
          </button>
          <button
            type="button"
            onClick={handleDownloadTxt}
            className="min-h-[42px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            .TXT
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[42px] px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-800 dark:text-slate-100 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            Cetak / PDF A4
          </button>
        </div>

        {/* Biodata table */}
        <section className="space-y-2">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Maklumat Pelajar</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 rounded-xl border border-slate-200 dark:border-slate-800 p-4 text-xs">
            {[
              ['Nama Penuh', displayName],
              ['No. KP', student.icNumber || '-'],
              ['No. Matrik', student.matricNo || '-'],
              ['Kelas', student.className || '-'],
              ['Program', student.program || '-'],
              ['Semester / Kohort', student.semester || '-'],
              ['No. Telefon', student.phone || '-'],
              ['E-mel', student.email || '-'],
              ['Keputusan SPM', student.spmResult || '-'],
              ['Penjaga', `${student.guardianName || '-'} (${student.guardianPhone || '-'})`],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-2 border-b border-slate-100 dark:border-slate-800/80 pb-1.5">
                <span className="text-slate-500 dark:text-slate-400">{k}</span>
                <span className="font-semibold text-slate-900 dark:text-slate-100 text-right">{v}</span>
              </div>
            ))}
            {student.address && (
              <div className="sm:col-span-2 flex justify-between gap-2 pt-1">
                <span className="text-slate-500 dark:text-slate-400">Alamat</span>
                <span className="font-semibold text-slate-900 dark:text-slate-100 text-right">{student.address}</span>
              </div>
            )}
          </div>
        </section>

        {/* Summary KPIs */}
        <section className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          {[
            ['Subtopik Siap', `${stats.completedSubtopics}/${stats.totalSubtopics}`],
            ['Jam Pertemuan', `${stats.hoursEarned}/${COURSE_INFO.totalHours}j`],
            ['Tahap N/C/L/U', `${stats.filledSlots}/${stats.totalSlots}`],
            ['Skor Kuiz', `${stats.quizScoreSum}/${stats.quizTotalSum || 60}`],
          ].map(([label, val]) => (
            <div key={label} className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-3">
              <p className="text-[11px] text-slate-500 dark:text-slate-400">{label}</p>
              <p className="text-lg font-bold text-slate-900 dark:text-slate-100 tabular-nums mt-0.5">{val}</p>
            </div>
          ))}
        </section>

        {/* Unit quiz summary */}
        <section className="space-y-2">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Ringkasan Mengikut Unit</h3>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                <tr>
                  <th className="text-left px-3 py-2">Unit</th>
                  <th className="text-center px-3 py-2">Subtopik Siap</th>
                  <th className="text-center px-3 py-2">Skor Kuiz</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {UNITS.map((u) => {
                  const unitSubs = ALL_SUBTOPICS.filter((s) => s.unitId === u.id);
                  const done = unitSubs.filter((s) => student.stageProgress[s.id]?.ujian).length;
                  const q = student.quizScores[u.id];
                  return (
                    <tr key={u.id}>
                      <td className="px-3 py-2 font-medium text-slate-900 dark:text-slate-100">
                        {u.code}: {u.titleMs}
                      </td>
                      <td className="px-3 py-2 text-center tabular-nums text-slate-700 dark:text-slate-300">
                        {done}/{unitSubs.length}
                      </td>
                      <td className="px-3 py-2 text-center tabular-nums font-semibold text-blue-700 dark:text-blue-400">
                        {q ? `${q.score}/${q.total}` : '-'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {student.extraNotes && (
          <section className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 text-xs">
            <p className="font-bold text-slate-700 dark:text-slate-300 mb-1">Nota Tambahan</p>
            <p className="text-slate-600 dark:text-slate-400 whitespace-pre-wrap">{student.extraNotes}</p>
          </section>
        )}
      </div>
    </div>
  );
};
