import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { BookOpen, Copy, Printer, ShieldCheck, Smartphone, X } from 'lucide-react';
import { COURSE_INFO, UNITS } from '../data/courseMeta';
import { copyTextSafe } from '../lib/utils';
import { useApp } from '../context/AppContext';

export const PanduanGuruModal: React.FC = () => {
  const { panduanOpen, setPanduanOpen, showToast } = useApp();
  const [qrDataUrl, setQrDataUrl] = useState('');
  const appUrl = typeof window !== 'undefined' ? window.location.origin : '';

  useEffect(() => {
    if (!panduanOpen || !appUrl) return;
    QRCode.toDataURL(appUrl, { width: 200, margin: 1 })
      .then((url) => setQrDataUrl(url))
      .catch(() => setQrDataUrl(''));
  }, [panduanOpen, appUrl]);

  if (!panduanOpen) return null;

  const whatsappScript = [
    `Assalamualaikum & salam sejahtera pelajar ${COURSE_INFO.code} (${COURSE_INFO.titleMs})!`,
    ``,
    `Kita akan guna aplikasi pembelajaran kendiri *${COURSE_INFO.appName}* (boleh guna terus dalam Safari/Chrome, atau pasang ke skrin utama telefon).`,
    ``,
    `1. Buka pautan dalam *Safari* (iPhone) atau *Chrome* (Android) — elak buka terus dalam WhatsApp:`,
    appUrl,
    ``,
    `2. Tekan *Log Masuk Google* supaya kemajuan, XP, kerja rumah & skor kuiz disimpan dengan selamat.`,
    `   (Jika kongsi telefon, wajib tekan *Log Keluar* selepas habis belajar.)`,
    ``,
    `3. Untuk setiap subtopik, lengkapkan 4 tahap kecil:`,
    `   N (Nota & 3D) -> C (Contoh) -> L (Latihan) -> U (Ujian)`,
    ``,
    `4. Tekan *Rumus* bila perlukan formula, kamus BM-EN, kalkulator Casio fx-570 atau sifir.`,
    `5. Jika keliru, tulis dalam kotak *Masih Keliru? Tanya Pensyarah* dalam subtopik tersebut.`,
    ``,
    `Selamat belajar langkah demi langkah!`,
  ].join('\n');

  const handleCopyScript = async () => {
    const res = await copyTextSafe(whatsappScript, 'Skrip WhatsApp');
    showToast(res.message);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-3 sm:p-5 print-modal-root"
      role="dialog"
      aria-modal="true"
      aria-labelledby="panduan-guru-title"
      onClick={() => setPanduanOpen(false)}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl p-5 sm:p-6 space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
              Panduan Visual Guru &amp; Pelajar · {COURSE_INFO.code}
            </p>
            <h2 id="panduan-guru-title" className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
              Cara Guna {COURSE_INFO.appName}
            </h2>
          </div>
          <div className="no-print flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-[40px] px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              Cetak
            </button>
            <button
              type="button"
              onClick={() => setPanduanOpen(false)}
              className="min-h-[40px] min-w-[40px] rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300 cursor-pointer"
              aria-label="Tutup panduan"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* QR + WhatsApp Share */}
        <div className="rounded-2xl border border-blue-200 dark:border-blue-800 bg-blue-50/70 dark:bg-blue-950/30 p-4 flex flex-col sm:flex-row items-center gap-4">
          {qrDataUrl && (
            <img
              src={qrDataUrl}
              alt="Kod QR aplikasi Langkah Kecil"
              className="w-28 h-28 rounded-xl border border-blue-200 bg-white p-1.5 shrink-0"
            />
          )}
          <div className="space-y-2 text-center sm:text-left">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Imbas untuk Buka di Telefon Pintar
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Penting: Minta pelajar buka pautan menggunakan <strong>Safari</strong> (iPhone) atau{' '}
              <strong>Chrome</strong> (Android), bukan pelayar terbina dalam WhatsApp supaya Log Masuk Google berfungsi lancar.
            </p>
            <button
              type="button"
              onClick={handleCopyScript}
              className="no-print min-h-[42px] px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Copy className="w-4 h-4" />
              Salin Skrip WhatsApp Pelajar
            </button>
          </div>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-1.5">
            <Smartphone className="w-5 h-5 text-blue-600" />
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">1. Buka &amp; Pasang</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Guna terus di pelayar atau tekan <strong>Pasang App</strong> (Android/Chrome) atau <strong>Share → Add to Home Screen</strong> (iPhone/Safari).
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-1.5">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">2. Log Masuk Google</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Setiap akaun menyimpan rekod peribadi sendiri. Jika guna telefon berkongsi, tekan <strong>Log Keluar</strong> selepas selesai.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-1.5">
            <BookOpen className="w-5 h-5 text-violet-600" />
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">3. Kitaran N → C → L → U</h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Lengkapkan Nota &amp; 3D (N), Contoh (C), Latihan (L) dan Ujian (U). Guna papan kekunci matematik &amp; contengan langkah bila perlu.
            </p>
          </div>
        </div>

        {/* Unit page map */}
        <section className="space-y-2">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Peta Unit &amp; Halaman Buku Kerja ({COURSE_INFO.workbookTitle})
          </h3>
          <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
            <table className="w-full text-xs">
              <thead className="bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                <tr>
                  <th className="text-left px-3 py-2">Unit</th>
                  <th className="text-left px-3 py-2">Minggu</th>
                  <th className="text-center px-3 py-2">Jam</th>
                  <th className="text-center px-3 py-2">Halaman</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {UNITS.map((u) => (
                  <tr key={u.id}>
                    <td className="px-3 py-2 font-semibold text-slate-900 dark:text-slate-100">
                      {u.code}: {u.titleMs}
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

        {/* Feature summary */}
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 p-4 text-xs text-slate-700 dark:text-slate-300 space-y-1.5">
          <p className="font-bold text-slate-900 dark:text-slate-100">Ciri Pantas yang Perlu Diketahui:</p>
          <p>• <strong>Rumus</strong>: Lembar formula, kamus BM–EN, panduan tekan kalkulator Casio fx-570, dan sifir 10×10.</p>
          <p>• <strong>Kuiz</strong>: 5 kuiz unit (12 soalan objektif setiap unit = 60 soalan) dengan semakan serta-merta.</p>
          <p>• <strong>Kerja Rumah</strong>: Senarai semak 15 minggu yang terus memaut ke halaman buku kerja berkaitan.</p>
          <p>• <strong>Tanya Pensyarah</strong>: Hantar bahagian yang masih keliru terus kepada pensyarah kursus.</p>
          <p>• <strong>Laporan &amp; CSV</strong>: Kongsi, muat turun CSV/.TXT, atau cetak laporan kemajuan A4 bila-bila masa.</p>
        </div>
      </div>
    </div>
  );
};
