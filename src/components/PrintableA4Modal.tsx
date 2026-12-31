import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { Printer, X } from 'lucide-react';
import { COURSE_INFO, HOMEWORK_WEEKS, UNITS } from '../data/courseMeta';
import { FORMULA_GROUPS } from '../data/reference';

interface PrintableA4ModalProps {
  onClose: () => void;
}

export const PrintableA4Modal: React.FC<PrintableA4ModalProps> = ({ onClose }) => {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const appUrl = typeof window !== 'undefined' ? window.location.origin : '';

  useEffect(() => {
    if (!appUrl) return;
    QRCode.toDataURL(appUrl, { width: 180, margin: 1 })
      .then((url) => setQrDataUrl(url))
      .catch(() => setQrDataUrl(''));
  }, [appUrl]);

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-3 sm:p-5 print-modal-root"
      role="dialog"
      aria-modal="true"
      aria-labelledby="a4-kit-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 p-6 shadow-2xl space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div className="flex items-start gap-4">
            {qrDataUrl && (
              <img
                src={qrDataUrl}
                alt="Kod QR Langkah Kecil"
                className="w-20 h-20 rounded-lg border border-slate-200 bg-white p-1 shrink-0"
              />
            )}
            <div>
              <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                Kit Cetakan A4 Pensyarah · {COURSE_INFO.code}
              </p>
              <h2 id="a4-kit-title" className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                {COURSE_INFO.appName} — Ringkasan 5 Unit &amp; 15 Minggu
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 break-all">
                Imbas kod QR atau buka: {appUrl}
              </p>
            </div>
          </div>
          <div className="no-print flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-[42px] px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              Cetak A4 / PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              className="min-h-[42px] min-w-[42px] rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 cursor-pointer"
              aria-label="Tutup kit cetakan"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <section className="space-y-2">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Peta 5 Unit &amp; Muka Surat Buku Kerja</h3>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                <tr>
                  <th className="text-left px-3 py-2">Unit</th>
                  <th className="text-left px-3 py-2">Minggu</th>
                  <th className="text-center px-3 py-2">Jam</th>
                  <th className="text-center px-3 py-2">Muka Surat</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {UNITS.map((u) => (
                  <tr key={u.id}>
                    <td className="px-3 py-2 font-semibold text-slate-900 dark:text-slate-100">
                      {u.code}: {u.titleMs} ({u.titleEn})
                    </td>
                    <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{u.weeksLabel}</td>
                    <td className="px-3 py-2 text-center tabular-nums">{u.hours}j</td>
                    <td className="px-3 py-2 text-center tabular-nums">m.s. {u.pageStart}–{u.pageEnd}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="space-y-2">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Rumus Utama (Semakan Pantas)</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {FORMULA_GROUPS.map((grp) => (
              <div key={grp.unitId} className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 space-y-1.5">
                <p className="text-xs font-bold text-blue-700 dark:text-blue-400">{grp.titleMs}</p>
                {grp.items.map((item) => (
                  <div key={item.label} className="text-xs flex flex-col">
                    <span className="text-slate-500 dark:text-slate-400">{item.label}</span>
                    <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">{item.formula}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-2">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">Senarai Semak Kerja Rumah 15 Minggu</h3>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                <tr>
                  <th className="text-center px-2 py-2 w-12">M</th>
                  <th className="text-left px-3 py-2">Subtopik &amp; Tajuk</th>
                  <th className="text-left px-3 py-2">Tugasan</th>
                  <th className="text-center px-2 py-2">m.s.</th>
                  <th className="text-center px-2 py-2">Semak</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {HOMEWORK_WEEKS.map((hw) => (
                  <tr key={hw.week}>
                    <td className="px-2 py-1.5 text-center font-bold tabular-nums">M{hw.week}</td>
                    <td className="px-3 py-1.5 font-medium text-slate-900 dark:text-slate-100">
                      {hw.subtopics} · {hw.titleMs}
                    </td>
                    <td className="px-3 py-1.5 text-slate-600 dark:text-slate-400">{hw.taskMs}</td>
                    <td className="px-2 py-1.5 text-center tabular-nums">{hw.page}</td>
                    <td className="px-2 py-1.5 text-center">☐</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
};
