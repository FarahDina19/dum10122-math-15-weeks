import { HomeworkWeek, LegacyErrorPattern, LegacyStudentReport, UnitMeta } from '../types/course';

export const COURSE_INFO = {
  appName: 'Langkah Kecil',
  code: 'DUM10122 / DUM10222',
  titleMs: 'Matematik Kejuruteraan 1',
  titleEn: 'Engineering Mathematics 1',
  level: 'Diploma, Semester 1 · 2 Kredit (SLT 80 jam)',
  totalHours: 50,
  totalWeeks: 15,
  workbookTitle: 'Buku Kerja & Nota DUM10122 (110 m.s.)',
  workbookBaseUrl: 'https://farahdina19.github.io/dum10122-math-15-weeks/',
  clos: [
    {
      code: 'CLO1 (C3)',
      textMs:
        'Menyelesaikan konsep Algebra, Geometri, Trigonometri, Indeks & Logaritma, dan Nombor Kompleks menggunakan formula yang sesuai.',
    },
    {
      code: 'CLO2 (C5)',
      textMs:
        'Menentukan konsep dan kaedah analisis yang sesuai untuk menyelesaikan masalah harian atau perdagangan.',
    },
    {
      code: 'CLO3 (A4)',
      textMs: 'Menunjukkan minda ingin tahu dalam menyelesaikan tugasan dan menerangkan langkah penyelesaian.',
    },
  ],
  assessments: [
    { name: 'Theory Test 1', units: 'Unit 1 & Unit 3', weight: '15% (CLO1)' },
    { name: 'Theory Test 2', units: 'Unit 4 & Unit 5', weight: '15% (CLO1)' },
    { name: 'Theory Assignment 1 (Individu)', units: 'Unit 1, 3, 4, 5', weight: '10% (CLO2)' },
    { name: 'Theory Assignment 2 (Kumpulan)', units: 'Unit 2', weight: '10% (CLO2)' },
    { name: 'Report Writing', units: 'CLO3', weight: '10%' },
    { name: 'Final Examination', units: 'Semua Unit (1–5)', weight: '40%' },
  ],
  syllabusCorrections: [
    'Lampiran Peperiksaan (Nombor Kompleks): (a+bi)+(c+di) = (a+c)+(b+d)i [bukan (a+b)+(b+d)i]; (a+bi)(c+di) = (ac−bd)+(ad+bc)i [bukan (ad+bd)i].',
    'Silibus Unit 5.3: Bentuk polar standard ialah r(cos θ + i sin θ), bukan r(sin θ + i cos θ).',
    'Test 2 (Hukum Logaritma): logₐ(xy) = logₐ x + logₐ y [bukan log_b y].',
    'Kod Kursus: Pastikan guna DUM10122 / DUM10222 secara konsisten (elak tersilap cetak DUM10012).',
  ],
};

export const UNITS: UnitMeta[] = [
  {
    id: 'U1',
    code: 'Unit 1',
    titleMs: 'Algebra',
    titleEn: 'Algebra',
    color: '#2563eb',
    accentBg: 'bg-blue-600',
    hours: 16,
    weeksLabel: 'Minggu 1–6',
    pageStart: 4,
    pageEnd: 31,
    summaryMs: 'Operasi asas, kembangan, pemfaktoran, kuadratik, transposisi, serentak, polinomial & pecahan separa.',
  },
  {
    id: 'U2',
    code: 'Unit 2',
    titleMs: 'Geometri',
    titleEn: 'Geometry',
    color: '#0d9488',
    accentBg: 'bg-teal-600',
    hours: 10,
    weeksLabel: 'Minggu 7 & 12',
    pageStart: 32,
    pageEnd: 51,
    summaryMs: 'Teorem Pythagoras, perimeter & luas satah, luas permukaan & isipadu pepejal 3D, dan ukuran membulat.',
  },
  {
    id: 'U3',
    code: 'Unit 3',
    titleMs: 'Trigonometri',
    titleEn: 'Trigonometry',
    color: '#7c3aed',
    accentBg: 'bg-violet-600',
    hours: 10,
    weeksLabel: 'Minggu 8–11',
    pageStart: 52,
    pageEnd: 73,
    summaryMs: 'Nisbah sin/cos/tan, sudut khas & fungsi songsang, graf, kuadran ASTC, dan penyelesaian segitiga.',
  },
  {
    id: 'U4',
    code: 'Unit 4',
    titleMs: 'Indeks & Logaritma',
    titleEn: 'Indices & Logarithms',
    color: '#d97706',
    accentBg: 'bg-amber-600',
    hours: 8,
    weeksLabel: 'Minggu 13–14',
    pageStart: 74,
    pageEnd: 91,
    summaryMs: 'Hukum indeks, hukum logaritma, penukaran bentuk indeks ↔ log, serta persamaan eksponen & logaritma.',
  },
  {
    id: 'U5',
    code: 'Unit 5',
    titleMs: 'Nombor Kompleks',
    titleEn: 'Complex Numbers',
    color: '#dc2626',
    accentBg: 'bg-rose-600',
    hours: 6,
    weeksLabel: 'Minggu 14–15',
    pageStart: 92,
    pageEnd: 110,
    summaryMs: 'Unit khayalan i, kitaran kuasa i, operasi & konjugat, satah Argand, bentuk polar, dan Teorem De Moivre.',
  },
];

export const UNIT_MAP: Record<string, UnitMeta> = Object.fromEntries(UNITS.map((u) => [u.id, u]));

export const HOMEWORK_WEEKS: HomeworkWeek[] = [
  { week: 1, unitId: 'U1', subtopics: '1.1', titleMs: 'Operasi Algebra', taskMs: 'Latihan 1.1 (S1–S4) + sebutan serupa', page: 6 },
  { week: 2, unitId: 'U1', subtopics: '1.2', titleMs: 'Kembangan', taskMs: 'Latihan 1.2 (jadual 2×2 & semakan x=1)', page: 11 },
  { week: 3, unitId: 'U1', subtopics: '1.3', titleMs: 'Pemfaktoran & Persamaan Linear', taskMs: 'Latihan 1.3 (faktor sepunya & timbangan)', page: 15 },
  { week: 4, unitId: 'U1', subtopics: '1.4', titleMs: 'Persamaan Kuadratik', taskMs: 'Latihan 1.4 (formula kuadratik tanpa x)', page: 20 },
  { week: 5, unitId: 'U1', subtopics: '1.5', titleMs: 'Transposisi & Serentak', taskMs: 'Latihan 1.5 (tukar subjek & penghapusan)', page: 25 },
  { week: 6, unitId: 'U1', subtopics: '1.6', titleMs: 'Polinomial & Pecahan Separa', taskMs: 'Latihan 1.6 (darab polinomial & semakan)', page: 30 },
  { week: 7, unitId: 'U2', subtopics: '2.1, 2.2', titleMs: 'Pythagoras & Luas Satah', taskMs: 'Latihan 2.1–2.2 (bezakan perimeter vs luas)', page: 36 },
  { week: 8, unitId: 'U3', subtopics: '3.1, 3.2', titleMs: 'Nisbah & Fungsi Songsang Trig', taskMs: 'Latihan 3.1–3.2 (mod DEG & sin⁻¹)', page: 56 },
  { week: 9, unitId: 'U3', subtopics: '3.3, 3.4', titleMs: 'Graf & Kuadran Trigonometri', taskMs: 'Latihan 3.3–3.4 (carta ASTC 2 jawapan)', page: 64 },
  { week: 10, unitId: 'U1', subtopics: 'U1 & U3', titleMs: 'Semakan & Theory Test 1', taskMs: 'Kuiz Unit 1 & Unit 3 + ulang kaji nota silap', page: 67 },
  { week: 11, unitId: 'U3', subtopics: '3.5', titleMs: 'Penyelesaian Segitiga', taskMs: 'Latihan 3.5 (Petua Sinus & Kosinus)', page: 72 },
  { week: 12, unitId: 'U2', subtopics: '2.3, 2.4', titleMs: 'Isipadu 3D & Ukuran Membulat', taskMs: 'Latihan 2.3–2.4 (guna r = d÷2 & ∛)', page: 46 },
  { week: 13, unitId: 'U4', subtopics: '4.1, 4.2', titleMs: 'Hukum Indeks & Logaritma', taskMs: 'Latihan 4.1–4.2 (tambah log = darab)', page: 80 },
  { week: 14, unitId: 'U4', subtopics: '4.3–4.5, 5.1', titleMs: 'Penukaran Log & Kuasa i', taskMs: 'Latihan 4.3–4.5 & kitaran i (baki ÷ 4)', page: 88 },
  { week: 15, unitId: 'U5', subtopics: '5.2–5.4', titleMs: 'Nombor Kompleks & Test 2', taskMs: 'Kuiz Unit 5 + Argand, Polar & De Moivre', page: 104 },
];

export const LEGACY_STUDENT_REPORTS: LegacyStudentReport[] = [
  {
    id: 'izham',
    name: 'Adam Izham',
    t1: '10/30 (33.3%)',
    t2: '11.5/30 (38.3%)',
    final: '27/100',
    trend: 'Meningkat di T2, jatuh di Final (Perlu Pemulihan)',
    strengths: [
      'T1: 4b(i) sin A = 0.6 betul.',
      'T2: 1a (2⁴ⁿ), 3bi (12 + 8i), 4a polar & plot Argand betul.',
      'Final: 1b(i) x = 8, 1d(i) 2⁷ⁿ, 1e(ii) 12 − 8i, 5b(ii) x = −6 betul.',
    ],
    mistakes: [
      'sin(0.7354°) ditekan bukan sin⁻¹(0.7354).',
      'Huruf x dimasukkan ke dalam formula kuadratik (sepatutnya pekali sahaja).',
      '−2i² tidak ditukar kepada +2; i²² ditulis i (sepatutnya −1).',
      'Hasil tambah log disamakan dengan hasil darab dua log.',
    ],
  },
  {
    id: 'iqbal',
    name: 'Adam Iqbal',
    t1: '8/30 (26.7%)',
    t2: '8.5/30 (28.3%)',
    final: '9/100',
    trend: 'Kritikal — Perlu Pemulihan Asas Algebra & Kuadran',
    strengths: [
      'T1: Q4 penuh 7/7 (47.34°, sin A = 0.6, 36.86°).',
      'T2: 2a(i) 3⁻² = M betul; plot Argand betul.',
      'Final: 1d(i) 2⁷ⁿ betul.',
    ],
    mistakes: [
      '(x + 2y) + (6x − 5y) dikembangkan seperti pendaraban.',
      'cos θ = 0.5 hanya beri 60° (terlepas kuadran IV: 300°).',
      'Diameter dimasukkan terus sebagai jejari; unit luas ditulis cm³.',
      'i⁷ = 7 ÷ 4 = −1 (sepatutnya guna baki 3 → −i).',
    ],
  },
  {
    id: 'aqil',
    name: 'Adam Aqil',
    t1: '11/30 (36.7%)',
    t2: '17/30 (56.7%)',
    final: '3/100',
    trend: 'Lulus T2 (56.7%), namun banyak soalan Final kosong',
    strengths: [
      'T1: Q1 6/7 tertinggi; 2a kuadratik betul (0.56 & −3.56).',
      'T2: Terbaik dalam kelas (17/30) — 1a, 2a, 3bi & 4a betul.',
      'Final: 6b(iii) penukaran polar → rectangular betul.',
    ],
    mistakes: [
      'Q2, Q3, 5b–5d ditinggalkan kosong (0 markah kaedah).',
      'Sudut 80° dimasukkan sebagai panjang sisi dalam Petua Kosinus.',
      'Guna √ (punca kuasa dua) untuk r³ = 11.94 (sepatutnya ∛).',
      'Bahagian nyata & khayalan dicampur menjadi 19i.',
    ],
  },
];

export const LEGACY_ERROR_PATTERNS: LegacyErrorPattern[] = [
  { topic: 'Operasi + dan ×', mistake: 'Tanda + dikembangkan sebagai darab; luas dijumlah', students: ['Iqbal (T1)', 'Izham (Final)'], weeks: 'M1, M2, M7' },
  { topic: 'Fungsi sin⁻¹', mistake: 'Tekan sin(0.7354°) bukan sin⁻¹(0.7354)', students: ['Izham (T1)', 'Aqil (T1)'], weeks: 'M8, M10' },
  { topic: 'Formula kuadratik', mistake: 'Pekali a, b, c digantikan dengan huruf x', students: ['Izham', 'Iqbal'], weeks: 'M4, M10' },
  { topic: 'Nombor kompleks', mistake: 'i² tidak ditukar kepada −1; baki kuasa i salah', students: ['Izham', 'Iqbal', 'Aqil'], weeks: 'M14, M15' },
  { topic: 'Hukum logaritma', mistake: 'log A + log B disamakan dengan log A × log B', students: ['Izham', 'Iqbal', 'Aqil'], weeks: 'M13' },
  { topic: 'Indeks ↔ logaritma', mistake: 'Arah penukaran asas & kuasa terbalik', students: ['Izham', 'Iqbal'], weeks: 'M14' },
  { topic: 'Petua Kosinus', mistake: 'Sudut (80°) dimasukkan sebagai panjang sisi', students: ['Iqbal', 'Aqil', 'Izham'], weeks: 'M11' },
  { topic: 'Punca kuasa tiga', mistake: 'Guna √ untuk mencari r daripada r³', students: ['Aqil (T1)'], weeks: 'M12' },
];

export const EXAMINER_NOTES: string[] = [
  'Final Izham 5a: kedua-dua baris terbalik tetapi ada tanda tick — sila semak semula markah.',
  'Jumlah Final Izham kelihatan seperti 27.2, tetapi subtotal ialah 27 (9+9+5+4).',
  'Jumlah Final Iqbal kurang jelas; subtotal yang disahkan ialah 9 (4+4+1).',
  'Pastikan lampiran formula Nombor Kompleks & Logaritma dibetulkan sebelum diedar.',
];

export function getWorkbookUrl(page: number): string {
  return `${COURSE_INFO.workbookBaseUrl}#page=${page}`;
}
