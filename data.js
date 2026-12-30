// Data Lengkap: Rancangan 15 Minggu, Aktiviti, Soalan, Laporan Kesilapan & Pelan Tindakan Pelajar
// Kursus: DUM10122 / DUM10222 – Engineering Mathematics 1 / Mathematics

const frac = (num, den) =>
  `<span class="frac"><span class="frac-num">${num}</span><span class="frac-den">${den}</span></span>`;

window.APP_DATA = {
  course: {
    clos: [
      "<strong>CLO1 (C3):</strong> Menyelesaikan konsep Algebra, Geometri, Trigonometri, Indeks &amp; Logaritma, dan Nombor Kompleks menggunakan formula yang sesuai.",
      "<strong>CLO2 (C5):</strong> Menentukan konsep dan kaedah analisis yang sesuai untuk menyelesaikan masalah harian atau perdagangan.",
      "<strong>CLO3 (A4):</strong> Menunjukkan minda ingin tahu dalam menyelesaikan tugasan."
    ],
    assessments: [
      { name: "Theory Test 1", units: "Unit 1 dan Unit 3", weight: "30% (bersama CLO1)" },
      { name: "Theory Test 2", units: "Unit 4 dan Unit 5", weight: "(sebahagian daripada 30%)" },
      { name: "Theory Assignment 1 (individu)", units: "Unit 1, 3, 4, 5", weight: "20% (CLO2)" },
      { name: "Theory Assignment 2 (kumpulan)", units: "Unit 2", weight: "(sebahagian daripada 20%)" },
      { name: "Report Writing", units: "CLO3", weight: "10%" },
      { name: "Final Examination", units: "Semua unit", weight: "40%" }
    ],
    supportStrategies: [
      { strategy: "Retrieval (Kahoot/Quizizz)", when: "Setiap minggu", purpose: "Ingatan jangka panjang" },
      { strategy: "Kesilapan biasa dipaparkan", when: "Setiap minggu", purpose: "Mencegah kesilapan berulang" },
      { strategy: "Kerja kumpulan dengan peranan", when: "Minggu 10, 12", purpose: "Semakan rakan sebaya" },
      { strategy: "Sesi pemulihan 30 minit", when: "Minggu 6, 10, 14", purpose: "Pelajar yang belum mencapai 3/3" },
      { strategy: "Maklum balas dengan langkah seterusnya", when: "Selepas setiap penilaian", purpose: "Tunjuk apa yang salah dan petunjuk seterusnya, bukan jawapan" },
      { strategy: "Kriteria kuasai", when: "Setiap unit", purpose: "3/3 item baharu, penjelasan betul, semakan penggantian" }
    ],
    tools: [
      { type: "Soalan latihan dan kunci", tool: "Claude, ChatGPT, atau sejenisnya", how: "Minta AI jana soalan mengikut subtopik dan tahap kesukaran, dengan jawapan" },
      { type: "Semakan jawapan", tool: "Wolfram Alpha", how: "Masukkan ungkapan ke dalam penyelesai algebra untuk menyemak jawapan", url: "https://www.wolframalpha.com" },
      { type: "Kuiz dalam talian", tool: "Kahoot! / Quizizz", how: "Muat naik soalan dan jawapan; pelajar jawab di telefon", url: "https://kahoot.com" },
      { type: "Kuiz kendiri", tool: "Google Forms", how: "Borang dengan markah automatik dan maklum balas", url: "https://forms.google.com" },
      { type: "Lembaran kerja", tool: "Google Docs / Word / Canva", how: "Susun soalan dalam templat bercetak" },
      { type: "Graf dan geometri", tool: "Desmos / GeoGebra", how: "Lukis graf dan plot Argand; simpan sebagai gambar untuk slaid", url: "https://www.desmos.com/calculator" },
      { type: "Slaid", tool: "Canva, Google Slides", how: "Jana kerangka slaid dan contoh, kemudian sunting" },
      { type: "Video pendek", tool: "YouTube", how: "Cari video sedia ada; jangan rakam sendiri melainkan perlu" }
    ],
    aiPromptTemplate: `Anda ialah pensyarah Engineering Mathematics 1 untuk diploma kejuruteraan. Hasilkan 6 soalan untuk topik [topik] pada tahap [mudah / sederhana / sukar]. Gunakan bahasa Melayu. Untuk setiap soalan, berikan jawapan akhir dan langkah penyelesaian ringkas. Jangan gunakan notasi yang tidak ada dalam silibus: [salin subtopik daripada silibus]. Tandakan setiap soalan dengan kesilapan biasa yang mungkin pelajar lakukan.`,
    resources: [
      { source: "Bahagian Kemahiran dan Teknikal (2016). <em>Mathematics for Engineers 1</em>", use: "Buku teks utama" },
      { source: "Bahagian Kemahiran dan Teknikal (2015). <em>Engineering Mathematics 1</em>", use: "Buku rujukan tambahan" },
      { source: "Lan Foo Huat &amp; Yong Kien Cheng (2012). <em>Longman Essential Additional Mathematics SPM</em>", use: "Latihan algebra dan trigonometri" },
      { source: "Ong Beng Sim et al. (2013). <em>Mathematics for Matriculation Semester 1</em>", use: "Latihan nombor kompleks dan indeks" },
      { source: "Paul Calter &amp; Michael Calter (2011). <em>Technical Mathematics with Calculus</em>", use: "Rujukan aplikasi kejuruteraan" },
      { source: "GeoGebra Classic", use: "Graf, Argand, segitiga", url: "https://www.geogebra.org/classic" },
      { source: "Desmos Calculator", use: "Graf trigonometri dan kuadratik", url: "https://www.desmos.com/calculator" },
      { source: "Geometryx (Aplikasi Telefon)", use: "Penyelesaian segitiga dan geometri" },
      { source: "Kahoot! / Quizizz / ProProfs / Google Forms", use: "Kuiz retrieval dan drill" },
      { source: "OpenStax Precalculus &amp; College Algebra (percuma)", use: "Latihan tambahan" },
      { source: "Khan Academy", use: "Video pengukuhan (Algebra, Logarithms, Trigonometry, Complex numbers)" }
    ],
    preDistributionChecklist: [
      "Setiap jawapan disemak dengan penggantian nilai atau kalkulator.",
      "Notasi sepadan dengan silibus (contoh: sudut dalam darjah atau radian mengikut unit yang diajar).",
      "Tiada soalan di luar subtopik minggu tersebut.",
      "Pautan dibuka dan berfungsi."
    ],
    lecturerReviewNotes: [
      "Tarikh Test 1, Test 2 dan Final belum ditetapkan dalam silibus. Cadangan Test 1 (Minggu 10) dan Test 2 (Minggu 15) perlu disahkan dengan kalendar akademik.",
      "Unit 5 hanya 6 jam FTF. Minggu 14–15 padat. Jika kelas perlukan sokongan, sediakan sesi tambahan tanpa mengurangkan masa Unit 4.",
      "Formula kompleks dalam lampiran peperiksaan mempunyai kesilapan cetakan (penjumlahan, penolakan, dan pendaraban). Sila betulkan sebelum digunakan oleh pelajar.",
      "Silibus Unit 5.3 tertulis <em>r</em>(sin &theta; + <em>i</em> cos &theta;). Bentuk standard ialah <em>r</em>(cos &theta; + <em>i</em> sin &theta;).",
      "Pelajar lemah: Beri kad latihan separa siap dengan langkah pertama ditulis. Sesi pemulihan 30 minit pada Minggu 6, 10, dan 14.",
      "Pelajar kuat: Minta mereka reka soalan untuk rakan dan selesaikan soalan aplikasi."
    ]
  },

  weeks: [
    {
      week: 1,
      unit: "U1",
      subtopic: "1.1",
      title: "Operasi Algebra",
      assessment: "Diagnostik",
      outcome: "Mengendalikan ungkapan algebra dengan sebutan serupa, peraturan BODMAS, dan buang kurungan. Mengenal pasti sebutan, pekali, pemalar, dan pembolehubah.",
      materials: [
        "Kad rujukan istilah (sebutan, pekali, pemalar, pembolehubah) — <em>terbina di bawah, klik Cetak Lembaran.</em>",
        "Set kad susun sebutan (12 kad) — <em>terbina di bawah untuk dicetak &amp; dipotong.</em>",
        "Kuiz Diagnostik 5 Soalan Interaktif — <em>terbina terus dalam aplikasi ini.</em>",
        "Papan putih dan marker."
      ],
      activities: [
        "<strong>Diagnostik Terbina (10 minit):</strong> Pelajar jawab <em>Kuiz Kelas Interaktif (5 Soalan)</em> dalam aplikasi ini tanpa nota.",
        "<strong>Kaitkan dengan bidang pelajar (15 minit, berpasangan):</strong> Setiap pasangan menulis satu ungkapan daripada bidang mereka (cth: jumlah kos bahan).",
        "<strong>Kosa kata dengan kad rujukan (10 minit):</strong> Pelajar baca <em>Kad Rujukan Istilah</em> terbina dan tulis contoh sendiri.",
        "<strong>Susun kad (15 minit, kumpulan 3–4):</strong> Guna <em>Set Kad Susun Sebutan</em> terbina; kumpulkan sebutan serupa dan terangkan mengapa 4<em>ab</em> dan 4<em>a</em> berbeza.",
        "<strong>Perlumbaan BODMAS (10 minit):</strong> Pelajar selesaikan pada kertas kecil, kemudian bandingkan.",
        "<strong>Pecahan dan perpuluhan (10 minit):</strong> Pensyarah tunjuk, pelajar cuba sendiri.",
        "<strong>Buang kurungan &amp; Exit Ticket (10 minit):</strong> Bincang kesalahan tanda negatif, kemudian jawab <em>Exit Ticket Interaktif</em>."
      ],
      practice: {
        A: [
          "Permudahkan: 5<em>a</em> − 2<em>b</em> + 3<em>a</em> + 7<em>b</em>",
          "Permudahkan: 3<em>a</em> + 2<em>b</em> − <em>a</em> + 5<em>b</em>",
          "Permudahkan 6<em>x</em> − 4<em>y</em> + <em>x</em>, nyatakan pekali bagi <em>x</em>"
        ],
        B: [
          "Kira: 4(2<em>x</em> − 3) − (<em>x</em> + 5)",
          "Kira: −(2<em>x</em> − 3) + 4",
          "Kira: 8 − 2(3 + 1)"
        ],
        C: [
          `Pecahan: ${frac("1", "2")}<em>x</em> + ${frac("1", "3")}<em>x</em>`,
          "Perpuluhan: 0.5<em>a</em> + 1.25<em>a</em>"
        ],
        app: [
          "Jumlah kos sebuah kerja ialah 4<em>p</em> + 3<em>p</em> − <em>p</em> + 10, dengan <em>p</em> ialah harga satu unit (RM). Permudahkan ungkapan ini.",
          "Panjang wayar yang diperlukan ialah 2<em>L</em> + 3<em>L</em> − <em>L</em>, dengan <em>L</em> ialah panjang satu bahagian (m). Nyatakan ungkapan yang paling ringkas."
        ]
      },
      exitTicket: [
        { q: "Permudahkan: 3a + 2b − a + 5b", answer: "2a + 7b", hint: "Kumpulkan sebutan a bersama (3a − a) dan sebutan b bersama (2b + 5b)." },
        { q: "Nyatakan pekali bagi x dalam 6x − 4y + x", answer: "7", hint: "Permudahkan 6x + x dahulu, kemudian ambil nombor di hadapan x." },
        { q: "Kira: 8 − 2(3 + 1)", answer: "0", hint: "Selesaikan kurungan (3 + 1) dahulu, darab dengan 2, barulah tolak daripada 8." }
      ],
      answers: [
        "1. 8<em>a</em> + 5<em>b</em>",
        "2. 2<em>a</em> + 7<em>b</em>",
        "3. Pekali ialah 7",
        "4. 7<em>x</em> − 17",
        "5. −2<em>x</em> + 7 (betul; pelajar sering tulis −2<em>x</em> + 1)",
        "6. 0. Semakan: 8 − 2(4) = 0 ✓",
        `7. ${frac("5", "6")}<em>x</em>`,
        "8. 1.75<em>a</em>",
        "9. 6<em>p</em> + 10",
        "10. 4<em>L</em>"
      ],
      commonMistake: "Gabung sebutan tidak serupa (cth: <em>x</em>² + <em>x</em> menjadi 2<em>x</em>²); abaikan keutamaan operasi (BODMAS); tidak mengubah tanda dalam kurungan apabila ada tanda negatif di luar.",
      homework: "Soalan 1–8 daripada senarai di atas, ditambah lima soalan dari buku teks <em>Mathematics for Engineers 1</em> (bahagian Algebra)."
    },
    {
      week: 2,
      unit: "U1",
      subtopic: "1.2",
      title: "Kembangan",
      assessment: "Kuiz ringkas",
      outcome: "Kembangkan <em>a</em>(<em>b</em> ± <em>c</em>), (<em>a</em> ± <em>b</em>)(<em>c</em> ± <em>d</em>), (<em>a</em> + <em>b</em>)(<em>a</em> − <em>b</em>), dan (<em>a</em> ± <em>b</em>)².",
      materials: [
        "Lembaran kerja kumpulan dengan jadual 2×2 — <em>terbina di bawah untuk dicetak.</em>",
        "Kad Semakan Salah vs Betul (<em>a</em> + <em>b</em>)² — <em>terbina di bawah.</em>",
        "Papan putih dan marker."
      ],
      activities: [
        "<strong>Retrieval (10 minit):</strong> Soalan 1 dan 4 dari Minggu 1.",
        "<strong>Kaedah taburan (15 minit):</strong> Tunjuk <em>a</em>(<em>b</em> + <em>c</em>) = <em>ab</em> + <em>ac</em> dengan 3(<em>x</em> + 4) = 3<em>x</em> + 12. Tanya: apa jadi jika <em>a</em> = −3?",
        "<strong>Jadual 2×2 Terbina (20 minit):</strong> Tunjuk contoh terpimpin (2<em>x</em> − 1)(<em>x</em> + 4) dalam <em>Lembaran Jadual 2×2</em> di bawah, kemudian kumpulan isi latihan (3<em>x</em> + 2)(<em>x</em> − 5).",
        "<strong>Salah vs betul (15 minit):</strong> Papar <em>Kad Semakan</em> terbina: mengapa (<em>a</em> + <em>b</em>)² ≠ <em>a</em>² + <em>b</em>² (uji <em>a</em> = <em>b</em> = 1: 4 ≠ 2).",
        "<strong>Semakan Penggantian &amp; Exit Ticket (15 minit):</strong> Pelajar kembangkan soalan C, semak dengan penggantian <em>x</em> = 1, dan lengkapkan <em>Exit Ticket Interaktif</em>."
      ],
      practice: {
        A: [
          "Kembangkan: (<em>x</em> + 3)²",
          "Kembangkan: (2<em>y</em> − 3)(2<em>y</em> + 3)",
          "Kembangkan: (3<em>x</em> + 2)(<em>x</em> − 5)"
        ],
        B: [
          "Kembangkan: (2<em>x</em> − 1)(<em>x</em> + 4)",
          "Kembangkan: (<em>a</em> − 4)²",
          "Kembangkan &amp; permudahkan: 2(3<em>p</em> + <em>q</em>) − (<em>p</em> − 5)"
        ],
        C: [
          "Kembangkan, kemudian semak dengan penggantian <em>x</em> = 1: (<em>x</em> + 2)(<em>x</em> + 6)",
          "Kembangkan, kemudian semak dengan penggantian <em>m</em> = 1: (4<em>m</em> − 1)(<em>m</em> + 3)"
        ],
        app: [
          "Luas segi empat sama bersisi (<em>x</em> + 3) cm ialah <em>A</em> = (<em>x</em> + 3)². Nyatakan <em>A</em> dalam bentuk kembangan.",
          "Kawasan papan iklan berbentuk segi empat tepat berukuran (2<em>x</em> + 1) m oleh (<em>x</em> + 4) m. Nyatakan luasnya dalam bentuk paling ringkas."
        ]
      },
      exitTicket: [
        { q: "Kembangkan (2x − 1)(x + 4)", answer: "2x^2 + 7x − 4", hint: "Darabkan 2x dengan (x + 4), kemudian −1 dengan (x + 4), dan gabungkan sebutan x." }
      ],
      answers: [
        "1. <em>x</em>² + 6<em>x</em> + 9",
        "2. 4<em>y</em>² − 9",
        "3. 3<em>x</em>² − 13<em>x</em> − 10",
        "4. 2<em>x</em>² + 7<em>x</em> − 4",
        "5. <em>a</em>² − 8<em>a</em> + 16",
        "6. 6<em>p</em> + 2<em>q</em> − <em>p</em> + 5 → 5<em>p</em> + 2<em>q</em> + 5",
        "7. <em>x</em>² + 8<em>x</em> + 12. Semakan <em>x</em> = 1: 3 × 7 = 21; 1 + 8 + 12 = 21 ✓",
        "8. 4<em>m</em>² + 11<em>m</em> − 3. Semakan <em>m</em> = 1: 3 × 4 = 12; 4 + 11 − 3 = 12 ✓",
        "9. <em>A</em> = <em>x</em>² + 6<em>x</em> + 9",
        "10. <em>A</em> = (2<em>x</em> + 1)(<em>x</em> + 4) = 2<em>x</em>² + 9<em>x</em> + 4"
      ],
      commonMistake: "(<em>a</em> + <em>b</em>)² = <em>a</em>² + <em>b</em>² (lupa sebutan silang 2<em>ab</em>); tanda negatif dalam (<em>a</em> − <em>b</em>)².",
      homework: "Soalan 1–8 ditambah dua soalan buku teks."
    },
    {
      week: 3,
      unit: "U1",
      subtopic: "1.2",
      title: "Pemfaktoran dan Persamaan Linear",
      assessment: "Kuiz ringkas",
      outcome: "Faktorkan <em>ab</em> ± <em>ac</em>, <em>a</em>² − <em>b</em>², <em>a</em>² ± 2<em>ab</em> + <em>b</em>². Selesaikan persamaan linear dengan peraturan tanda.",
      materials: [
        "Set kad pemfaktoran (6 pasang ungkapan ↔ faktor) — <em>terbina di bawah untuk dicetak &amp; dipotong.</em>",
        "Visual Timbangan Persamaan 3<em>y</em> − 7 = 14 — <em>terbina di bawah.</em>",
        "Kuiz Pemfaktoran 5 Soalan Interaktif — <em>terbina terus dalam aplikasi ini.</em>"
      ],
      activities: [
        "<strong>Retrieval (10 minit):</strong> Kembangkan (<em>x</em> − 2)(<em>x</em> + 5) dan hitung 2 + 3 × 4.",
        "<strong>Faktor sepunya (15 minit):</strong> Tunjuk 6<em>x</em>² − 9<em>x</em> = 3<em>x</em>(2<em>x</em> − 3).",
        "<strong>Kad pemfaktoran (20 minit, kumpulan):</strong> Potong <em>Set Kad Pemfaktoran</em> terbina dan pasangkan ungkapan dengan faktornya.",
        "<strong>Perbandingan &amp; Timbangan (20 minit):</strong> Guna <em>Visual Timbangan Persamaan</em> terbina untuk bandingkan 3<em>y</em> − 7 = 14 salah vs betul.",
        "<strong>Kuiz Terbina &amp; Exit Ticket (15 minit):</strong> Pelajar jawab <em>Kuiz Kelas Interaktif (5 Soalan)</em> dan <em>Exit Ticket</em> terus dalam aplikasi."
      ],
      practice: {
        A: [
          "Faktorkan: 5<em>x</em> + 15",
          "Faktorkan: <em>x</em>² − 9",
          "Faktorkan: <em>x</em>² + 7<em>x</em> + 12"
        ],
        B: [
          "Selesaikan: 3(<em>x</em> − 2) = 12",
          "Selesaikan: 5<em>x</em> − 7 = 2<em>x</em> + 8",
          "Selesaikan: 4(<em>y</em> + 1) = 2<em>y</em> + 10"
        ],
        C: [
          "Faktorkan sepenuhnya: 6<em>x</em>² − 9<em>x</em>",
          "Faktorkan sepenuhnya: 4<em>y</em>² − 25"
        ],
        app: [
          "Sebuah kotak berukuran 3(<em>x</em> − 2) cm mempunyai panjang 12 cm. Cari <em>x</em>.",
          "Harga <em>y</em> komponen ialah RM (3<em>y</em> − 7). Jika harga itu RM14, cari <em>y</em>."
        ]
      },
      exitTicket: [
        { q: "Faktorkan 6x² − 9x", answer: "3x(2x − 3)", hint: "Cari faktor sepunya terbesar bagi 6x² dan 9x, iaitu 3x." },
        { q: "Selesaikan 3(x − 2) = 12", answer: "6", hint: "Bahagikan kedua-dua sisi dengan 3 dahulu untuk mendapat x − 2 = 4." }
      ],
      answers: [
        "1. 5(<em>x</em> + 3)",
        "2. (<em>x</em> − 3)(<em>x</em> + 3)",
        "3. (<em>x</em> + 3)(<em>x</em> + 4)",
        "4. <em>x</em> = 6",
        "5. <em>x</em> = 5",
        "6. <em>y</em> = 3. Semakan: 4(3 + 1) = 16; 2(3) + 10 = 16 ✓",
        "7. 3<em>x</em>(2<em>x</em> − 3)",
        "8. (2<em>y</em> − 5)(2<em>y</em> + 5)",
        "9. <em>x</em> = 6",
        "10. <em>y</em> = 7"
      ],
      commonMistake: "Tidak menukar tanda apabila memindahkan sebutan (cth: 3<em>y</em> − 7 = 14 ⇒ 3<em>y</em> = 14 − 7); faktorkan sebahagian sahaja.",
      homework: "Soalan 1–8."
    },
    {
      week: 4,
      unit: "U1",
      subtopic: "1.2",
      title: "Persamaan Kuadratik",
      assessment: "Kuiz ringkas",
      outcome: `Selesaikan <em>ax</em>² + <em>bx</em> + <em>c</em> = 0 dengan pemfaktoran dan formula <em>x</em> = ${frac("−<em>b</em> ± √(<em>b</em>² − 4<em>ac</em>)", "2<em>a</em>")}.`,
      materials: [
        "Jadual kerja <em>a</em>, <em>b</em>, <em>c</em> — <em>terbina di bawah untuk dicetak.</em>",
        "Plotter Paksi-x Kuadratik Interaktif — <em>terbina terus dalam aplikasi ini.</em>",
        "Kalkulator saintifik."
      ],
      activities: [
        "<strong>Retrieval (10 minit):</strong> Faktorkan <em>x</em>² − 16.",
        "<strong>Kenal pasti <em>a</em>, <em>b</em>, <em>c</em> (10 minit):</strong> Isi <em>Jadual Kerja a, b, c</em> terbina (peringatan: nombor sahaja, jangan masukkan <em>x</em>).",
        "<strong>Pemfaktoran (15 minit):</strong> Tanya: mengapa hasil darab sifar bermaksud salah satu faktor mesti sifar?",
        "<strong>Formula (20 minit):</strong> Tunjuk langkah demi langkah.",
        "<strong>Paksi-x dalam Plotter Terbina (15 minit):</strong> Pilih persamaan dalam <em>Plotter Paksi-x Kuadratik</em> di bawah dan bandingkan titik persilangan dengan jawapan formula."
      ],
      practice: {
        A: [
          "Selesaikan dengan pemfaktoran: <em>x</em>² − 5<em>x</em> + 6 = 0",
          "Selesaikan dengan pemfaktoran: <em>x</em>² − 4 = 0"
        ],
        B: [
          "Selesaikan dengan pemfaktoran: 2<em>x</em>² − 3<em>x</em> − 2 = 0"
        ],
        C: [
          "Selesaikan dengan formula (betulkan kepada 2 tempat perpuluhan): <em>x</em>² + 2<em>x</em> − 4 = 0",
          "Selesaikan dengan formula (betulkan kepada 2 tempat perpuluhan): <em>x</em>² + 3<em>x</em> − 2 = 0"
        ],
        app: [
          "Dua nombor berbeza mempunyai hasil tambah 5 dan hasil darab 6. Cari kedua-dua nombor itu, dengan menggunakan <em>x</em>² − 5<em>x</em> + 6 = 0 dengan <em>x</em> ialah salah satu nombor.",
          "Lontaran bola: <em>h</em> = −<em>x</em>² + 4<em>x</em>. Bilakah <em>h</em> = 0?"
        ]
      },
      exitTicket: [
        { q: "Selesaikan x² − 5x + 6 = 0", answer: "2, 3", hint: "Cari dua nombor yang hasil darabnya +6 dan hasil tambahnya −5: (x − 2)(x − 3) = 0." }
      ],
      answers: [
        "1. <em>x</em> = 2, 3. Semakan <em>x</em> = 2: 4 − 10 + 6 = 0 ✓",
        "2. <em>x</em> = ±2",
        `3. <em>x</em> = 2, −${frac("1", "2")}. Semakan <em>x</em> = 2: 8 − 6 − 2 = 0 ✓`,
        "4. <em>x</em> ≈ 1.24, −3.24",
        "5. <em>x</em> ≈ 0.56, −3.56",
        "6. <em>x</em> = 2 dan 3 (hasil tambah 5, hasil darab 6)",
        "7. <em>x</em> = 0 atau <em>x</em> = 4"
      ],
      commonMistake: "Gantikan <em>x</em> ke tempat <em>a</em>, <em>b</em>, atau <em>c</em>; lupa ±; salah tanda <em>b</em>.",
      homework: "Soalan 1–5 dan soalan 7."
    },
    {
      week: 5,
      unit: "U1",
      subtopic: "1.3, 1.4",
      title: "Transposisi dan Persamaan Serentak",
      assessment: "Latihan bertulis",
      outcome: "Tukar subjek formula. Selesaikan dua persamaan serentak dengan penghapusan dan penggantian.",
      materials: [
        "Kad formula kejuruteraan (Kinematik, Geometri, Hukum Ohm, Garis Lurus) — <em>terbina di bawah untuk dicetak.</em>",
        "Papan putih dan marker."
      ],
      activities: [
        "<strong>Retrieval (10 minit):</strong> Selesaikan 5<em>x</em> − 7 = 2<em>x</em> + 8.",
        "<strong>Formula sebenar (15 minit):</strong> Tunjuk <em>v</em> = <em>u</em> + <em>at</em> dan tukar subjek kepada <em>t</em>.",
        "<strong>Kad transposisi terbina (15 minit, berpasangan):</strong> Guna <em>Kad Formula Kejuruteraan</em> di bawah untuk menukar subjek <em>A</em> = ½<em>bh</em> kepada <em>h</em> dan <em>V</em> = <em>IR</em> kepada <em>I</em>.",
        "<strong>Penghapusan (15 minit):</strong> Selesaikan <em>x</em> + <em>y</em> = 5 dan <em>x</em> − <em>y</em> = 1.",
        "<strong>Penggantian &amp; Exit Ticket (15 minit):</strong> Selesaikan 2<em>x</em> + 3<em>y</em> = 12 dan <em>x</em> − <em>y</em> = 1, kemudian jawab <em>Exit Ticket</em>."
      ],
      practice: {
        A: [
          "Tukar subjek kepada <em>x</em>: <em>y</em> = <em>mx</em> + <em>c</em>",
          "Tukar subjek kepada <em>x</em>: <em>y</em> = 3<em>x</em> − 4"
        ],
        B: [
          "Selesaikan: <em>x</em> + <em>y</em> = 5, <em>x</em> − <em>y</em> = 1",
          "Selesaikan: <em>x</em> + 2<em>y</em> = 7, <em>x</em> − <em>y</em> = 1"
        ],
        C: [
          "Selesaikan: 2<em>x</em> + 3<em>y</em> = 12, <em>x</em> − <em>y</em> = 1",
          "Selesaikan: 3<em>x</em> + <em>y</em> = 10, <em>x</em> + 2<em>y</em> = 5"
        ],
        app: [
          "Tukar subjek <em>v</em> = <em>u</em> + <em>at</em> kepada <em>t</em>.",
          "Tukar subjek <em>A</em> = ½<em>bh</em> kepada <em>h</em>. Kemudian cari <em>h</em> jika <em>A</em> = 6 dan <em>b</em> = 3.",
          "Dua jenis bahan, <em>x</em> dan <em>y</em> (kg). Jumlah ialah 5 kg, dan beza ialah 1 kg. Cari <em>x</em> dan <em>y</em>."
        ]
      },
      exitTicket: [
        { q: "Tukar subjek v = u + at kepada t", answer: "(v − u)/a", hint: "Tolak u dari kedua-dua sisi dahulu (v − u = at), kemudian bahagi dengan a." },
        { q: "Selesaikan x + y = 5 dan x − y = 1 (nyatakan nilai x, y)", answer: "3, 2", hint: "Tambahkan kedua-dua persamaan untuk menghapuskan y: 2x = 6." }
      ],
      answers: [
        `1. <em>x</em> = ${frac("<em>y</em> − <em>c</em>", "<em>m</em>")}`,
        `2. <em>x</em> = ${frac("<em>y</em> + 4", "3")}`,
        "3. <em>x</em> = 3, <em>y</em> = 2",
        "4. <em>x</em> = 3, <em>y</em> = 2. Semakan: 3 + 4 = 7 ✓",
        "5. <em>x</em> = 3, <em>y</em> = 2. Semakan: 6 + 6 = 12 ✓",
        "6. <em>x</em> = 3, <em>y</em> = 1. Semakan: 3(3) + 1 = 10 ✓; 3 + 2(1) = 5 ✓",
        `7. <em>t</em> = ${frac("<em>v</em> − <em>u</em>", "<em>a</em>")}`,
        `8. <em>h</em> = ${frac("2<em>A</em>", "<em>b</em>")}; dengan <em>A</em> = 6, <em>b</em> = 3: <em>h</em> = 4. Semakan: ½(3)(4) = 6 ✓`,
        "9. <em>x</em> = 3, <em>y</em> = 2"
      ],
      commonMistake: "Tidak membahagi semua sebutan; tanda salah apabila memindahkan sebutan.",
      homework: "Soalan 1–6."
    },
    {
      week: 6,
      unit: "U1",
      subtopic: "1.5, 1.6",
      title: "Polinomial dan Pecahan Separa",
      assessment: "Latihan bertulis + Sesi Pemulihan",
      outcome: "Tambah, tolak, darab, dan bahagi polinomial. Nyatakan pecahan algebra sebagai hasil tambah pecahan separa (faktor linear sahaja).",
      materials: [
        "Lembaran jadual pendaraban polinomial — <em>terbina di bawah untuk dicetak.</em>",
        "Templat kerja pecahan separa — <em>terbina di bawah.</em>",
        "Papan putih."
      ],
      activities: [
        "<strong>Retrieval (10 minit):</strong> Kembangkan (2<em>x</em> − 1)(<em>x</em> + 4).",
        "<strong>Tambah dan tolak (10 minit):</strong> Bincang tanda negatif apabila menolak polinomial.",
        "<strong>Darab dengan jadual terbina (15 minit):</strong> Gunakan <em>Lembaran Jadual Pendaraban</em> di bawah untuk (<em>x</em>² + 3<em>x</em>)(<em>x</em> − 2).",
        "<strong>Bahagi (15 minit):</strong> Tunjuk pembahagian polinomial dan semak dengan pendaraban balik.",
        "<strong>Pecahan separa (25 minit):</strong> Ikut <em>Templat Kerja Pecahan Separa</em> terbina (penyatuan dahulu, kemudian kerja songsang)."
      ],
      practice: {
        A: [
          "Permudahkan: (<em>x</em>² + 3<em>x</em>) + (2<em>x</em> − 5)",
          "Permudahkan: (3<em>x</em> − 1) − (<em>x</em>² − 2<em>x</em> + 4)"
        ],
        B: [
          "Darab: (<em>x</em>² + 3<em>x</em>)(<em>x</em> − 2)",
          "Darab: (<em>x</em> + 1)(<em>x</em> + 4)"
        ],
        C: [
          "Bahagi: (<em>x</em>² + 5<em>x</em> + 6) ÷ (<em>x</em> + 2)"
        ],
        app: [
          `Nyatakan ${frac("<em>x</em> + 5", "(<em>x</em> + 1)(<em>x</em> + 2)")} sebagai pecahan separa.`,
          `Nyatakan ${frac("2<em>x</em>", "(<em>x</em> − 3)(<em>x</em> − 5)")} sebagai pecahan separa.`,
          "Luas segi empat tepat ialah (<em>x</em>² + 3<em>x</em>) dan lebarnya (<em>x</em> − 2). Nyatakan luas dalam polinomial."
        ]
      },
      exitTicket: [
        { q: "Nyatakan (x + 5)/((x + 1)(x + 2)) sebagai pecahan separa", answer: "4/(x+1) - 3/(x+2)", hint: "Tulis A/(x+1) + B/(x+2). Ganti x = −1 untuk dapat A = 4, dan ganti x = −2 untuk dapat B = −3." }
      ],
      answers: [
        "1. <em>x</em>² + 5<em>x</em> − 5",
        "2. −<em>x</em>² + 5<em>x</em> − 5",
        "3. <em>x</em>³ + <em>x</em>² − 6<em>x</em>",
        "4. <em>x</em>² + 5<em>x</em> + 4",
        "5. <em>x</em> + 3 (baki 0). Semakan: (<em>x</em> + 2)(<em>x</em> + 3) = <em>x</em>² + 5<em>x</em> + 6 ✓",
        `6. ${frac("4", "<em>x</em> + 1")} − ${frac("3", "<em>x</em> + 2")}. Semakan: ${frac("4(<em>x</em> + 2) − 3(<em>x</em> + 1)", "(<em>x</em> + 1)(<em>x</em> + 2)")} = ${frac("<em>x</em> + 5", "(<em>x</em> + 1)(<em>x</em> + 2)")} ✓`,
        `7. ${frac("−3", "<em>x</em> − 3")} + ${frac("5", "<em>x</em> − 5")}. Semakan: −3(<em>x</em> − 5) + 5(<em>x</em> − 3) = 2<em>x</em> ✓`,
        "8. <em>x</em>³ + <em>x</em>² − 6<em>x</em>. Kesemuanya: (<em>x</em>² + 3<em>x</em>)(<em>x</em> − 2) ✓"
      ],
      commonMistake: "Pekali tidak didarab silang; penyebut tidak dinyahkan dengan betul; tanda salah apabila menolak polinomial.",
      homework: "Soalan 1–8."
    },
    {
      week: 7,
      unit: "U2",
      subtopic: "2.1, 2.2",
      title: "Teorem Pythagoras dan Perimeter–Luas Satah",
      assessment: "Kuiz ringkas",
      outcome: "Gunakan Pythagoras pada segitiga bersudut tegak. Kira perimeter dan luas satah biasa dan gabungan.",
      materials: [
        "Rajah Segitiga 3-4-5 Pythagoras — <em>terbina di bawah untuk dicetak.</em>",
        "Kertas grid, pembaris, pita ukur, dan objek sebenar (buku, kotak)."
      ],
      activities: [
        "<strong>Retrieval (10 minit):</strong> Selesaikan 2<em>x</em>² − 3<em>x</em> − 2 = 0.",
        "<strong>Bukti visual terbina (15 minit):</strong> Rujuk <em>Rajah Segitiga 3-4-5</em> di bawah dan lukis pada kertas grid.",
        "<strong>Ukur objek (25 minit, kumpulan):</strong> Ukur buku/kotak sebenar dan kira perimeter serta luas (bezakan jumlah sisi vs hasil darab).",
        "<strong>Gabungan &amp; Exit Ticket (20 minit):</strong> Selesaikan soalan gabungan dan jawab <em>Exit Ticket Interaktif</em>."
      ],
      practice: {
        A: [
          "Cari sisi yang hilang: Hipotenus 13 cm, kaki 5 cm.",
          "Cari sisi yang hilang: Hipotenus 10 cm, kaki 6 cm."
        ],
        B: [
          "Kira perimeter dan luas: Segi empat tepat 8 × 3 cm.",
          "Kira perimeter dan luas: Segi empat sama bersisi 6 cm."
        ],
        C: [
          "Gabungan: Segitiga bersudut tegak berkaki 3 cm dan 4 cm. Cari hipotenus dan perimeter segitiga."
        ],
        app: [
          "Tangga 5 m bersandar pada dinding, dengan kakinya 3 m dari dinding. Cari tinggi hujung tangga.",
          "Taman berbentuk trapezium: sisi selari 4 m dan 8 m, tinggi 3 m. Cari luasnya."
        ]
      },
      exitTicket: [
        { q: "Hipotenus 13 cm, satu kaki 5 cm. Cari kaki yang satu lagi (cm).", answer: "12", hint: "Gunakan c² = a² + b² → b = √(13² − 5²)." },
        { q: "Kira perimeter segi empat tepat 8 × 3 cm (cm).", answer: "22", hint: "Perimeter = 2(8) + 2(3)." },
        { q: "Kira luas segi empat tepat 8 × 3 cm (cm²).", answer: "24", hint: "Luas = panjang × lebar = 8 × 3." }
      ],
      answers: [
        "1. 12 cm",
        "2. 8 cm",
        "3. Perimeter 22 cm; luas 24 cm²",
        "4. Perimeter 24 cm; luas 36 cm²",
        "5. Hipotenus 5 cm; perimeter segitiga 3 + 4 + 5 = 12 cm",
        "6. 4 m (dari √(25 − 9) = 4)",
        "7. 18 m²"
      ],
      commonMistake: "Keliru perimeter (jumlah sisi) dengan luas (hasil darab); guna Pythagoras untuk segitiga bukan bersudut tegak.",
      homework: "Soalan 1–4 dan 6–7."
    },
    {
      week: 8,
      unit: "U3",
      subtopic: "3.1, 3.2",
      title: "Pengenalan Trigonometri dan Nisbah",
      assessment: "Kuiz ringkas",
      outcome: "Tukar darjah kepada radian dan sebaliknya. Bentuk enam nisbah trigonometri. Gunakan kalkulator untuk fungsi songsang.",
      materials: [
        "Rajah Label Sisi SOH-CAH-TOA &amp; Panduan Kalkulator Mod DEG — <em>terbina di bawah.</em>",
        "Protraktor dan kalkulator saintifik."
      ],
      activities: [
        "<strong>Retrieval (10 minit):</strong> Kira Pythagoras untuk 13 dan 5.",
        "<strong>Darjah dan radian (15 minit):</strong> Tunjuk 180° = π rad.",
        "<strong>Label sisi (15 minit):</strong> Guna <em>Rajah SOH-CAH-TOA</em> terbina untuk melabel hipotenus, bertentangan, dan bersebelahan.",
        "<strong>Kalkulator Mod DEG &amp; sin vs sin⁻¹ (25 minit):</strong> Ikut <em>Panduan Kalkulator</em> terbina — pastikan mod DEG dan bezakan <code>sin(30)</code> dengan <code>sin⁻¹(0.7354)</code>."
      ],
      practice: {
        A: [
          "Tukar kepada radian (dalam bentuk π): 60°",
          "Tukar kepada radian (dalam bentuk π): 90°"
        ],
        B: [
          "Hipotenus 10 cm, sudut 30°. Cari sisi bertentangan.",
          "Hipotenus 13 cm, sisi bersebelahan 12 cm. Cari θ."
        ],
        C: [
          "Kalkulator (DEG): sin 30°",
          "Kalkulator (DEG): sin⁻¹(0.5)"
        ],
        app: [
          "Tangga 10 m membentuk sudut 60° dengan tanah. Cari ketinggian hujungnya di dinding."
        ]
      },
      exitTicket: [
        { q: "Tukar 60° kepada radian (tulis sebagai pi/3)", answer: "pi/3", hint: "Darab dengan π/180°: 60 × π/180." },
        { q: "Hipotenus 10 cm, sudut 30°: cari sisi bertentangan (cm)", answer: "5", hint: "sin 30° = bertentangan / 10 → bertentangan = 10 × sin 30°." }
      ],
      answers: [
        `1. ${frac("π", "3")} rad`,
        `2. ${frac("π", "2")} rad`,
        "3. 5 cm",
        "4. θ ≈ 22.62°. Semakan: cos θ = 12/13.",
        "5. 0.5",
        "6. 30°",
        "7. 10 sin 60° ≈ 8.66 m"
      ],
      commonMistake: "Kalkulator dalam mod RAD; keliru sin dengan sin⁻¹; mengira sin(0.7354°) dan bukan sin⁻¹(0.7354).",
      homework: "Soalan 1–7."
    },
    {
      week: 9,
      unit: "U3",
      subtopic: "3.3, 3.4",
      title: "Graf dan Persamaan Trigonometri",
      assessment: "Latihan bertulis",
      outcome: "Lukis graf <em>y</em> = sin θ, <em>y</em> = <em>k</em> sin θ, <em>y</em> = sin <em>k</em>θ untuk 0° ≤ θ ≤ 360°. Tentukan tanda nisbah mengikut kuadran dan selesaikan persamaan.",
      materials: [
        "Carta kuadran \"ALL-SIN-TAN-COS\" — <em>terbina di bawah untuk dicetak.</em>",
        "Plotter Graf Trigonometri Interaktif — <em>terbina terus dalam aplikasi ini.</em>",
        "Kertas grid dan kalkulator."
      ],
      activities: [
        "<strong>Retrieval (10 minit):</strong> Tukar 90° kepada radian.",
        "<strong>Graf asas, Amplitud &amp; Kekerapan (30 minit):</strong> Pilih fungsi <em>y</em> = sin θ, <em>y</em> = 2 sin θ, dan <em>y</em> = sin 2θ dalam <em>Plotter Graf Trigonometri Terbina</em> di bawah dan bandingkan amplitud serta tempoh.",
        "<strong>Carta kuadran terbina (15 minit):</strong> Rujuk <em>Carta Kuadran ALL-SIN-TAN-COS</em> di bawah untuk menentukan tanda positif/negatif.",
        "<strong>Persamaan &amp; Exit Ticket (25 minit):</strong> Selesaikan semua sudut dalam julat 0° ≤ θ ≤ 360° (pastikan dapat 2 penyelesaian) dan jawab <em>Exit Ticket</em>."
      ],
      practice: {
        A: [
          "Nyatakan amplitud dan tempoh: <em>y</em> = 2 sin θ",
          "Nyatakan amplitud dan tempoh: <em>y</em> = sin 2θ"
        ],
        B: [
          "Selesaikan untuk 0° ≤ θ ≤ 360°: cos θ = −0.5",
          "Selesaikan untuk 0° ≤ θ ≤ 360°: sin θ = −0.5"
        ],
        C: [
          "Selesaikan untuk 0° ≤ θ ≤ 360°: cos θ = 0.5",
          "Selesaikan untuk 0° ≤ θ ≤ 360°: tan θ = 1"
        ],
        app: [
          "Arus elektrik <em>I</em> = 10 sin θ. Bilakah <em>I</em> = 5 untuk 0° ≤ θ ≤ 360°?"
        ]
      },
      exitTicket: [
        { q: "Selesaikan sin θ = −0.5 untuk 0° ≤ θ ≤ 360° (senaraikan kedua-dua sudut)", answer: "210, 330", hint: "Sudut rujukan ialah sin⁻¹(0.5) = 30°. Nilai sin negatif berada dalam Kuadran III (180° + 30°) dan Kuadran IV (360° − 30°)." }
      ],
      answers: [
        "1. Amplitud 2; tempoh 360°",
        "2. Amplitud 1; tempoh 180°",
        "3. 120°, 240°",
        "4. 210°, 330°",
        "5. 60°, 300°",
        "6. 45°, 225°",
        "7. sin θ = 0.5: 30°, 150°"
      ],
      commonMistake: "Hanya memberi satu penyelesaian (cth: cos θ = 0.5 hanya 60° tanpa 300°); salah tanda kuadran.",
      homework: "Soalan 1–7."
    },
    {
      week: 10,
      unit: "U1",
      subtopic: "Unit 1 &amp; 3 (3.1–3.4)",
      title: "Semakan dan Theory Test 1",
      assessment: "Theory Test 1 + Sesi Pemulihan",
      outcome: "Menilai Unit 1 dan Unit 3 (3.1–3.4).",
      materials: [
        "Kad soalan semakan 4 kumpulan — <em>terbina di bawah untuk dicetak.</em>",
        "Slip Refleksi Selepas Test 1 — <em>terbina di bawah untuk dicetak.</em>",
        "Kertas Test 1 dengan skema markah."
      ],
      activities: [
        "<strong>Semakan berkumpulan (30 minit):</strong> Agihkan 4 <em>Kad Soalan Semakan Kumpulan</em> terbina; setiap kumpulan bentangkan langkah di papan putih.",
        "<strong>Test 1 (60 minit, individu).</strong>",
        "<strong>Maklum balas (20 minit):</strong> Rujuk tab <em>Laporan Kesilapan Pelajar</em> untuk lihat corak kesilapan berulang.",
        "<strong>Refleksi &amp; Tindakan (10 minit):</strong> Isi <em>Slip Refleksi</em> terbina dan buka tab <em>Tindakan &amp; Latihan Pelajar</em> untuk mulakan pelan pemulihan."
      ],
      practice: {
        A: [
          "Soalan Semakan 1: (<em>x</em> + 2<em>y</em>) + (6<em>x</em> − 5<em>y</em>)",
          "Soalan Semakan 2: <em>x</em>² + 3<em>x</em> − 2 = 0"
        ],
        B: [
          "Soalan Semakan 3: (5<em>x</em>⁴ + 3<em>x</em>³ + <em>x</em>² + 1)(<em>x</em>³ + 7<em>x</em>)"
        ],
        C: [
          "Soalan Semakan 4: sin θ = 0.7354, θ ialah sudut dalam darjah"
        ],
        app: []
      },
      exitTicket: [
        { q: "Semakan pantas: sin θ = 0.7354, cari θ dalam darjah (2 t.p.)", answer: "47.34", hint: "Gunakan sin⁻¹(0.7354) dalam mod DEG, BUKAN sin(0.7354)." }
      ],
      answers: [
        "1. 7<em>x</em> − 3<em>y</em>",
        "2. <em>x</em> ≈ 0.56, −3.56",
        "3. 5<em>x</em>⁷ + 3<em>x</em>⁶ + 36<em>x</em>⁵ + 21<em>x</em>⁴ + 8<em>x</em>³ + 7<em>x</em>. Semakan <em>x</em> = 1: <em>P</em> = 10, <em>Q</em> = 8, hasil 80; jumlah 5 + 3 + 36 + 21 + 8 + 7 = 80 ✓",
        "4. θ ≈ 47.34°"
      ],
      commonMistake: "Lihat Laporan Kesilapan Test 1: menggantikan x dalam formula kuadratik, menjumlahkan pekali polinomial, dan menekan sin(0.7354) bukannya sin⁻¹(0.7354).",
      homework: "Semak kesilapan sendiri daripada Test 1 dan selesaikan sesi pemulihan 30 minit."
    },
    {
      week: 11,
      unit: "U3",
      subtopic: "3.5",
      title: "Penyelesaian Segitiga",
      assessment: "Theory Assignment 1 (bermula)",
      outcome: "Selesaikan segitiga oblik dengan Petua Sinus dan Kosinus. Kira luas dengan ½<em>ab</em> sin <em>C</em>.",
      materials: [
        "Carta Keputusan Petua Sinus vs Petua Kosinus — <em>terbina di bawah untuk dicetak.</em>",
        "Kalkulator saintifik."
      ],
      activities: [
        "<strong>Retrieval (10 minit):</strong> Semak perbezaan sin dan sin⁻¹.",
        "<strong>Bila guna yang mana (15 minit):</strong> Bincang <em>Carta Keputusan</em> terbina (Sinus: 2 sudut + 1 sisi; Kosinus: 2 sisi + sudut terangkum).",
        "<strong>Petua Kosinus (20 minit):</strong> Tekankan bahawa sudut dimasukkan dalam cos <em>C</em>, bukan sebagai sisi <em>a</em> atau <em>b</em>.",
        "<strong>Petua Sinus (20 minit).</strong>",
        "<strong>Luas &amp; Exit Ticket (15 minit):</strong> Kira luas dengan ½<em>ab</em> sin <em>C</em> dan jawab <em>Exit Ticket Interaktif</em>."
      ],
      practice: {
        A: [
          "Petua Kosinus: <em>a</em> = 5, <em>b</em> = 6, <em>C</em> = 90°. Cari <em>c</em>.",
          "Petua Kosinus: <em>a</em> = 7, <em>b</em> = 8, <em>C</em> = 60°. Cari <em>c</em>."
        ],
        B: [
          "Petua Sinus: <em>a</em> = 10, <em>A</em> = 30°, <em>B</em> = 45°. Cari <em>b</em>."
        ],
        C: [
          "Luas: <em>a</em> = 7, <em>b</em> = 8, <em>C</em> = 60°. Cari luas."
        ],
        app: [
          "Dua kapal bergerak dari pelabuhan yang sama. Kapal A bergerak 7 km, kapal B 8 km, dengan sudut 60° di antara laluan. Cari jarak antara kedua-dua kapal."
        ]
      },
      exitTicket: [
        { q: "a = 7, b = 8, C = 60°. Cari panjang sisi c (2 t.p.)", answer: "7.55", hint: "c² = 7² + 8² − 2(7)(8)cos 60° = 49 + 64 − 56 = 57, kemudian √57." },
        { q: "a = 7, b = 8, C = 60°. Cari luas segitiga (2 t.p.)", answer: "24.25", hint: "Luas = ½ × 7 × 8 × sin 60°." }
      ],
      answers: [
        "1. √61 ≈ 7.81 cm",
        "2. <em>c</em>² = 49 + 64 − 56 = 57, <em>c</em> ≈ 7.55",
        `3. <em>b</em> = ${frac("10 sin 45°", "sin 30°")} ≈ 14.14`,
        "4. ½(7)(8) sin 60° ≈ 24.25",
        "5. ≈ 7.55 km (sama dengan soalan 2)"
      ],
      commonMistake: "Menggunakan nilai sudut sebagai sisi; menggunakan sisi yang salah dalam Petua Kosinus.",
      homework: "Soalan 1–5."
    },
    {
      week: 12,
      unit: "U2",
      subtopic: "2.3, 2.4",
      title: "Luas Permukaan, Isipadu, dan Ukuran Membulat",
      assessment: "Theory Assignment 2 (kumpulan)",
      outcome: "Kira luas permukaan dan isipadu pepejal biasa. Tukar darjah kepada radian. Kira panjang lengkok dan luas sektor.",
      materials: [
        "Kad Formula Geometri &amp; Ukuran Membulat (Silinder, Sfera, Lengkok, Sektor) — <em>terbina di bawah untuk dicetak.</em>",
        "Tin atau silinder sebenar dan pita ukur."
      ],
      activities: [
        "<strong>Retrieval (10 minit):</strong> Tukar 60° kepada radian.",
        "<strong>Ukur silinder (20 minit, kumpulan):</strong> Ukur diameter tin sebenar dan tekankan <em>r</em> = <em>d</em> ÷ 2 sebelum mengira.",
        "<strong>Isipadu dan luas permukaan (20 minit):</strong> Rujuk <em>Kad Formula Geometri</em> terbina.",
        "<strong>Radian dan lengkok (20 minit):</strong> Bezakan panjang lengkok <em>s</em> = <em>r</em>θ dengan luas sektor ½<em>r</em>²θ.",
        "<strong>Exit Ticket (10 minit):</strong> Lengkapkan <em>Exit Ticket Interaktif</em>."
      ],
      practice: {
        A: [
          "Tukar kepada radian: 150°"
        ],
        B: [
          `Silinder (π = ${frac("22", "7")}): <em>r</em> = 7 cm, <em>h</em> = 10 cm. Cari isipadu.`,
          `Silinder (π = ${frac("22", "7")}): <em>r</em> = 10 cm, <em>h</em> = 30 cm. Cari luas permukaan.`
        ],
        C: [
          "Sektor: Jejari 10 cm, sudut 0.5 rad. Cari panjang lengkok.",
          "Sektor: Jejari 10 cm, sudut 0.5 rad. Cari luas sektor."
        ],
        app: [
          "Tin berdiameter 14 cm dan tinggi 10 cm. Cari isipadu."
        ]
      },
      exitTicket: [
        { q: "Isipadu silinder r = 7 cm, h = 10 cm (π = 22/7)", answer: "1540", hint: "V = πr²h = (22/7) × 7² × 10." },
        { q: "Panjang lengkok jejari 10 cm, sudut 0.5 rad (cm)", answer: "5", hint: "s = rθ = 10 × 0.5." }
      ],
      answers: [
        `1. ${frac("5π", "6")} rad`,
        "2. 1540 cm³",
        "3. 2514.29 cm²",
        "4. 5 cm",
        "5. 25 cm²",
        "6. <em>r</em> = 7; <em>V</em> = 1540 cm³ (sama dengan soalan 2)"
      ],
      commonMistake: "Menggunakan diameter terus sebagai jejari; lupa faktor 2 dalam formula luas permukaan.",
      homework: "Latihan Theory Assignment 2 (kumpulan)."
    },
    {
      week: 13,
      unit: "U4",
      subtopic: "4.1, 4.2",
      title: "Indeks dan Logaritma",
      assessment: "Kuiz ringkas",
      outcome: "Gunakan hukum indeks dan hukum logaritma untuk memudahkan dan menilai ungkapan.",
      materials: [
        "Kad Imbasan Hukum Indeks &amp; Hukum Logaritma — <em>terbina di bawah untuk dicetak.</em>",
        "Kalkulator saintifik (butang log dan ln)."
      ],
      activities: [
        "<strong>Retrieval (10 minit).</strong>",
        "<strong>Beza <em>x</em>², 2ˣ, 2<em>x</em> (10 minit):</strong> Tunjuk <em>x</em> = 3: 9, 8, 6.",
        "<strong>Hukum indeks (20 minit):</strong> Rujuk <em>Kad Hukum Indeks</em> terbina.",
        "<strong>Hukum logaritma (20 minit):</strong> Rujuk <em>Kad Hukum Logaritma</em> terbina; bincang mengapa <em>a</em>ᵐ + <em>a</em>ⁿ ≠ <em>a</em>ᵐ⁺ⁿ dan log(<em>MN</em>) ≠ log <em>M</em> × log <em>N</em>.",
        "<strong>Kalkulator &amp; Exit Ticket (20 minit):</strong> Latih log biasa/asli dan jawab <em>Exit Ticket Interaktif</em>."
      ],
      practice: {
        A: [
          "Permudahkan: 2⁴ⁿ × 2⁻ⁿ",
          `Permudahkan: ${frac("2³ⁿ", "2ⁿ")}`
        ],
        B: [
          "Permudahkan: log₂ 8 + log₂ 4",
          "Permudahkan: log₃ 9 + log₃ 3"
        ],
        C: [
          "Selesaikan: 4ˣ = 32",
          "Selesaikan: 9ˣ = 27"
        ],
        app: [
          `Bunyi <em>L</em> = 10 log₁₀(${frac("<em>I</em>", "<em>I</em>₀")}). Jika <em>I</em> = 1000<em>I</em>₀, cari <em>L</em>.`
        ]
      },
      exitTicket: [
        { q: "Permudahkan log₂ 8 + log₂ 4", answer: "5", hint: "log₂ 8 = 3 dan log₂ 4 = 2 (atau log₂(8 × 4) = log₂ 32 = 5)." },
        { q: "Permudahkan 2^(4n) × 2^(-n)", answer: "2^(3n)", hint: "Asas sama dan darab: tambahkan eksponen 4n + (−n) = 3n." }
      ],
      answers: [
        "1. 2³ⁿ",
        "2. 2²ⁿ",
        "3. 5",
        "4. 3",
        `5. <em>x</em> = ${frac("5", "2")}. Semakan: 4²·⁵ = 2⁵ = 32 ✓`,
        `6. <em>x</em> = ${frac("3", "2")}. Semakan: 9¹·⁵ = 27 ✓`,
        "7. <em>L</em> = 10 × 3 = 30"
      ],
      commonMistake: "Jumlah eksponen pada pemalar; hasil tambah log dijadikan hasil darab log (log <em>A</em> + log <em>B</em> ≠ log <em>A</em> × log <em>B</em>).",
      homework: "Soalan 1–7."
    },
    {
      week: 14,
      unit: "U4",
      subtopic: "4.3, 4.4, 4.5, 5.1",
      title: "Penukaran Bentuk, Persamaan Indeks/Log &amp; Nombor Khayalan",
      assessment: "Latihan bertulis + Sesi Pemulihan",
      outcome: "Tukar <em>y</em> = <em>a</em>ˣ ⇔ <em>x</em> = logₐ <em>y</em>. Selesaikan persamaan indeks dan logaritma. Kenal pasti <em>i</em> = √−1 dan kuasa <em>i</em>.",
      materials: [
        "Kad Penukaran Bentuk (<em>y</em> = <em>a</em>ˣ ⇔ <em>x</em> = logₐ <em>y</em>) — <em>terbina di bawah.</em>",
        "Jadual Kitaran Kuasa <em>i</em> (baki bahagi 4) — <em>terbina di bawah.</em>"
      ],
      activities: [
        "<strong>Retrieval (10 minit).</strong>",
        "<strong>Penukaran bentuk (15 minit):</strong> Guna <em>Kad Penukaran Bentuk</em> terbina (pastikan asas kekal sama).",
        "<strong>Tiga kaedah persamaan (25 minit):</strong> Samakan asas, gunakan hukum, tukar ke bentuk lain.",
        "<strong>Kuasa <em>i</em> (15 minit):</strong> Guna <em>Jadual Kitaran Kuasa i</em> terbina (bahagi kuasa dengan 4 dan ambil baki).",
        "<strong>Latihan &amp; Exit Ticket (15 minit):</strong> Jawab <em>Exit Ticket Interaktif</em> dalam aplikasi."
      ],
      practice: {
        A: [
          "Tukar bentuk: 3⁵ = <em>y</em>, nyatakan dalam bentuk logaritma.",
          "Tukar bentuk: log₂ <em>x</em> = 4, nyatakan dalam bentuk indeks."
        ],
        B: [
          "Selesaikan persamaan indeks: 2ˣ⁺¹ = 8ˣ⁻¹",
          "Selesaikan persamaan indeks: 2ˣ = 16"
        ],
        C: [
          "Selesaikan persamaan logaritma: log₃(<em>x</em> + 1) − log₃ <em>x</em> = 1",
          "Selesaikan persamaan logaritma: log₅ <em>x</em> + log₅ 5 = log₅(<em>x</em> + 4)",
          "Kuasa <em>i</em>: <em>i</em>⁷",
          "Kuasa <em>i</em>: <em>i</em>²²"
        ],
        app: [
          "Pertumbuhan bakteria <em>N</em> = 2ᵗ. Bilakah <em>N</em> = 32?"
        ]
      },
      exitTicket: [
        { q: "Selesaikan 2^(x+1) = 8^(x−1)", answer: "2", hint: "Tukar 8 kepada 2³: 2^(x+1) = 2^(3x−3), samakan kuasa x + 1 = 3x − 3." },
        { q: "Selesaikan log₃(x + 1) − log₃ x = 1", answer: "0.5", hint: "Gabung log: log₃((x+1)/x) = 1 → (x+1)/x = 3¹ = 3." },
        { q: "Hitung i⁷", answer: "-i", hint: "7 ÷ 4 berbaki 3, jadi i⁷ = i³ = −i." }
      ],
      answers: [
        "1. log₃ <em>y</em> = 5",
        "2. 2⁴ = <em>x</em>, jadi <em>x</em> = 16",
        "3. <em>x</em> = 2. Semakan: 2³ = 8 = 8¹ ✓",
        "4. <em>x</em> = 4",
        `5. <em>x</em> = ${frac("1", "2")}. Semakan: log₃ 1.5 − log₃ 0.5 = log₃ 3 = 1 ✓`,
        "6. <em>x</em> = 1. Semakan: log₅ 1 + log₅ 5 = 0 + 1 = 1 = log₅ 5 ✓",
        "7. −<em>i</em>",
        "8. −1",
        "9. <em>t</em> = 5"
      ],
      commonMistake: "Tukar bentuk terbalik; tidak menyemak hujah logaritma mesti positif; <em>i</em>² tidak ditukar kepada −1.",
      homework: "Soalan 1–9."
    },
    {
      week: 15,
      unit: "U5",
      subtopic: "5.2, 5.3, 5.4",
      title: "Nombor Kompleks &amp; Theory Test 2",
      assessment: "Theory Test 2 (sahkan tarikh)",
      outcome: "Operasi nombor kompleks dalam bentuk rectangular. Plot dalam Argand. Tukar kepada bentuk polar. Gunakan De Moivre.",
      materials: [
        "Plotter Satah Argand Interaktif — <em>terbina terus dalam aplikasi ini.</em>",
        "Kad Bentuk Polar &amp; De Moivre (dengan pembetulan rasmi silibus) — <em>terbina di bawah.</em>",
        "Kalkulator dalam mod DEG."
      ],
      activities: [
        "<strong>Retrieval (10 minit):</strong> Semak kitaran kuasa <em>i</em>.",
        "<strong>Operasi asas &amp; Konjugat (25 minit):</strong> Tambah, tolak, darab (tukar <em>i</em>² = −1), dan bahagi dengan konjugat.",
        "<strong>Argand Terbina (20 minit):</strong> Plot titik <em>z</em>₁ = 2 + 3<em>i</em>, <em>z</em>₂ = −5 − 4<em>i</em>, dan nilai lain menggunakan <em>Plotter Satah Argand Interaktif</em> di bawah; semak kuadran, <em>r</em>, dan θ.",
        "<strong>Bentuk Polar &amp; De Moivre (25 minit):</strong> Rujuk <em>Kad Bentuk Polar</em> terbina (<em>r</em>(cos θ + <em>i</em> sin θ)) dan jawab <em>Exit Ticket Interaktif</em>."
      ],
      practice: {
        A: [
          "Operasi: (2 + 3<em>i</em>) + (1 − 5<em>i</em>)",
          "Operasi: (2 + 3<em>i</em>)(2 − 3<em>i</em>)"
        ],
        B: [
          `Pembahagian: ${frac("1 + <em>i</em>", "1 − <em>i</em>")}`
        ],
        C: [
          "Polar: Tukar 1 + <em>i</em> kepada bentuk polar.",
          "Polar: Tukar 3 + 4<em>i</em> kepada bentuk polar (sudut dalam darjah, 2 tempat perpuluhan)."
        ],
        app: [
          "De Moivre: Cari (1 + <em>i</em>)² menggunakan De Moivre.",
          "Plot <em>z</em>₁ = 2 + 3<em>i</em> dan <em>z</em>₂ = −5 − 4<em>i</em> dalam Argand. Nyatakan kuadran setiap satu."
        ]
      },
      exitTicket: [
        { q: "Kira (2 + 3i)(2 − 3i)", answer: "13", hint: "4 − 9i², ganti i² = −1 → 4 − 9(−1) = 4 + 9." },
        { q: "Kira (1 + i)/(1 − i)", answer: "i", hint: "Darab pengangka dan penyebut dengan konjugat (1 + i)." },
        { q: "Tukar 1 + i kepada bentuk polar (cth: sqrt(2)<45)", answer: "sqrt(2)<45", hint: "r = √(1² + 1²) = √2, θ = tan⁻¹(1/1) = 45°." }
      ],
      answers: [
        "1. 3 − 2<em>i</em>",
        "2. 13",
        "3. <em>i</em>. Semakan: (1 − <em>i</em>)·<em>i</em> = <em>i</em> + 1 ✓",
        "4. √2 ∠ 45°",
        "5. <em>r</em> = 5, θ ≈ 53.13°",
        "6. 2<em>i</em>. Semakan: (√2)²(cos 90° + <em>i</em> sin 90°) = 2<em>i</em> ✓",
        "7. <em>z</em>₁ kuadran I; <em>z</em>₂ kuadran III"
      ],
      commonMistake: "Lupa <em>i</em>² = −1 dalam pendaraban; salah tanda konjugat; menggunakan √(<em>a</em>² + <em>b</em>²) tanpa menyemak kuadran. Peringatan: betulkan kesilapan cetakan pada lampiran formula peperiksaan.",
      homework: "Sediakan sesi semakan 30 minit sebelum Theory Test 2."
    }
  ],

  students: {
    izham: {
      id: "izham",
      name: "Adam Izham",
      scores: { t1: "10 (33.33%)", t2: "11.5 (38.33%)", final: "27", trend: "Meningkat di T2, jatuh di Final (Perlu Pemulihan)" },
      strengths: [
        "Test 1: 1a(i) dan 1a(iii) betul; 4b(i) sin A = 0.6 betul.",
        "Test 2: 1a betul (2⁴ⁿ); 3bi betul (12 + 8<em>i</em>); 4a betul (3.71 + 5.94<em>i</em>); plot Argand 4b betul untuk ketiga-tiga titik.",
        "Final: 1b(i) <em>x</em> = 8 betul; 1d(i) 2⁷ⁿ betul; 1e(ii) 12 − 8<em>i</em> betul; 5b(ii) <em>x</em> = −6 betul; langkah penukaran 7(cos 65° + <em>i</em> sin 65°) betul."
      ],
      weaknesses: {
        t1: [
          "1b: 3<em>y</em> = 14 − 7 tetapi ditulis <em>y</em> = 4 (sepatutnya <em>y</em> = 7).",
          "2a: formula kuadratik ditulis dengan <em>x</em> menggantikan <em>a, b, c</em>.",
          "2b: pembentukan 50 = ⁴⁄₃ π<em>r</em>³ betul tetapi tidak diselesaikan.",
          "3: eksponen salah dalam pendaraban polinomial (<em>x</em>⁹, <em>x</em>⁶).",
          "4a: sin 0.7354 = 0.0128 (mengira nilai sin 0.7354°, bukan sin⁻¹)."
        ],
        t2: [
          "1b: eksponen salah.",
          "2a(ii): beri nilai <em>P</em> dan bukan bentuk logaritma.",
          "2b: hasil tambah log disamakan dengan darab; log₂ <em>q</em>² = <em>b</em>².",
          "3a: <em>i</em>⁷ tidak dijawab.",
          "3bii: −2<em>i</em>² tidak ditukar kepada +2 (jawapan 8<em>i</em> + 12; sepatutnya 17 + 7<em>i</em>)."
        ],
        final: [
          "Q1: <em>x</em>² − 3<em>x</em> difaktorkan menjadi −2<em>x</em>; 1b(ii) kira luas (360 cm) dan bukan perimeter; 1c tidak lukis graf; 1d(ii) hukum log salah.",
          "Q4: cari panjang dan bukan sudut; cosine rule memberi 53.15 (sepatutnya 48.36); luas ditulis sebagai hasil tambah (× jadi +).",
          "Q5: 5a terbalik (log ↔ indeks); 5c salah.",
          "Q6: <em>i</em>²² = <em>i</em> (sepatutnya −1); konjugat <em>z̄</em> = −<em>j</em> (sepatutnya 2 + 3<em>i</em>); |<em>z</em>| = √34 (sepatutnya 5); pembahagian nombor kompleks salah."
        ]
      },
      actionPlan: [
        {
          priority: "Keutamaan 1",
          topic: "Fungsi Songsang Trigonometri (sin⁻¹) & Mod Kalkulator",
          whatToDo: "Sentiasa semak paparan kalkulator berada dalam mod <strong>DEG</strong>. Apabila soalan memberi nilai nisbah (cth: sin θ = 0.7354) dan meminta sudut θ, tekan <strong>SHIFT + sin (sin⁻¹)</strong>, bukan butang sin.",
          wrong: "sin(0.7354°) = 0.0128",
          right: "θ = sin⁻¹(0.7354) = 47.34°",
          drill: { q: "Jika cos θ = 0.5, cari θ dalam darjah (mod DEG).", answer: "60", hint: "Tekan SHIFT + cos (0.5)." }
        },
        {
          priority: "Keutamaan 2",
          topic: "Formula Kuadratik (Kenal Pasti a, b, c)",
          whatToDo: "Sebelum menggantikan nilai ke dalam formula kuadratik, tulis dahulu senarai <em>a</em> = ?, <em>b</em> = ?, <em>c</em> = ? (hanya nombor/pekali, <strong>jangan masukkan huruf x</strong>).",
          wrong: "x = (−(−3x) ± √((−3x)² − 4(2x²)(−2))) / 2(2x²)",
          right: "Untuk 2x² − 3x − 2 = 0: a = 2, b = −3, c = −2 → x = 2 atau −0.5",
          drill: { q: "Bagi persamaan x² + 3x − 2 = 0, apakah nilai b?", answer: "3", hint: "b ialah pekali bagi sebutan x (nombor sahaja, tanpa x)." }
        },
        {
          priority: "Keutamaan 3",
          topic: "Kuasa i (i² = −1) & Nombor Kompleks",
          whatToDo: "Setiap kali nampak <strong>i²</strong>, gantikannya serta-merta dengan <strong>−1</strong>. Gunakan kitaran 4 untuk kuasa tinggi: bahagi kuasa dengan 4 dan lihat baki (baki 1→i, 2→−1, 3→−i, 0→1).",
          wrong: "−2i² dibiarkan → jawapan 8i + 12; i²² = i",
          right: "−2i² = −2(−1) = +2 → jawapan 17 + 7i; i²²: 22 ÷ 4 baki 2 → i² = −1",
          drill: { q: "Hitung nilai i²².", answer: "-1", hint: "22 ÷ 4 = 5 baki 2. Oleh itu i²² = i² = −1." }
        },
        {
          priority: "Keutamaan 4",
          topic: "Hukum Logaritma & Penukaran Indeks ↔ Log",
          whatToDo: "Ingat: hasil tambah log ialah log bagi hasil darab (log <em>A</em> + log <em>B</em> = log(<em>AB</em>)), <strong>bukan</strong> hasil darab dua log. Apabila menukar <em>aˣ = y</em> ke log, asas <em>a</em> kekal sebagai asas log: logₐ <em>y</em> = <em>x</em>.",
          wrong: "log₂(xy) = log₂ x × log₂ y; tukar 3⁵ = y menjadi log₅ y = 3",
          right: "log₂(xy) = log₂ x + log₂ y; 3⁵ = y ⇔ log₃ y = 5",
          drill: { q: "Tukarkan 3⁵ = y kepada bentuk logaritma (tulis: log_3(y)=5).", answer: "log_3(y)=5", hint: "Asas ialah 3, kuasa ialah 5." }
        }
      ]
    },
    iqbal: {
      id: "iqbal",
      name: "Adam Iqbal",
      scores: { t1: "8 (26.67%)", t2: "8.5 (28.33%)", final: "9", trend: "Kritikal (Perlu Pemulihan Asas Algebra & Trigonometri Kuadran)" },
      strengths: [
        "Test 1: Q4 penuh 7/7 (47.34°, sin A = 0.6, 36.86°). Satu-satunya pelajar yang mendapat markah penuh bagi Q4.",
        "Test 2: 2a(i) betul (3⁻² = M); 4a separa betul (3.703 dan 5.936); plot z₁, z₂ dan z₃ pada graf betul.",
        "Final: 1d(i) 2⁷ⁿ betul."
      ],
      weaknesses: {
        t1: [
          "1a(i): (<em>x</em> + 2<em>y</em>) + (6<em>x</em> − 5<em>y</em>) dikembangkan seperti pendaraban dan tandanya juga salah.",
          "1b: dua sisi persamaan disamakan secara salah.",
          "2a: <em>x</em> digunakan dalam tempat <em>b</em>² − 4<em>ac</em>.",
          "3: pekali dijumlahkan (<em>P</em> = 10<em>x</em>⁵, <em>Q</em> = 8<em>x</em>⁴) dan bukan didarab."
        ],
        t2: [
          "1a: eksponen dijumlahkan (2³⁺⁴⁺⁵ = 2¹²).",
          "2a(ii): tidak ditukar kepada bentuk logaritma; 2b kosong.",
          "3a: <em>i</em>⁷ = 7 ÷ 4 = −1 (sepatutnya −<em>i</em>).",
          "3b: guna <em>z</em>₁ dan bukan <em>z</em>₂ (4(5 − <em>i</em>) = 20<em>i</em>); koordinat <em>z</em>₃ ditulis (−5, 5) tetapi diplot (−5, −4)."
        ],
        final: [
          "Q1: 1b(i) <em>x</em> = √(15÷17) (sepatutnya 8); 1b(ii) unit cm³ salah; 1e(ii) 4<em>z</em>₂ ditulis 7 − 2<em>i</em>.",
          "Q3: jejari dikira sebagai 0.49 rad (sepatutnya 10 cm); luas dan isipadu salah.",
          "Q4: 4a guna ½<em>bh</em> dan bukan θ; 4b(i) hanya 60° (terlepas 300°); 4b(ii) hanya sudut rujukan 44.99° (terlepas 225° dan 315°); 4c(i) guna sisi 30 (sepatutnya 35).",
          "Q5: 5a terbalik; 5b kosong.",
          "Q6: hanya 6a(i) ditulis."
        ]
      },
      actionPlan: [
        {
          priority: "Keutamaan 1",
          topic: "Operasi Asas Algebra: Tambah (+) vs Darab (×)",
          whatToDo: "Perhatikan tanda di antara dua kurungan! Jika ada tanda <strong>+</strong> di tengah seperti (<em>x</em> + 2<em>y</em>) <strong>+</strong> (6<em>x</em> − 5<em>y</em>), anda hanya perlu <strong>kumpul sebutan serupa</strong>, bukan darab silang.",
          wrong: "(x + 2y) + (6x − 5y) didarab seperti (x + 2y)(6x − 5y)",
          right: "x + 6x + 2y − 5y = 7x − 3y",
          drill: { q: "Permudahkan: (x + 2y) + (6x − 5y)", answer: "7x − 3y", hint: "Tambahkan x dengan 6x, dan 2y dengan −5y." }
        },
        {
          priority: "Keutamaan 2",
          topic: "Semua Penyelesaian Trigonometri Mengikut Kuadran",
          whatToDo: "Untuk 0° ≤ θ ≤ 360°, kebanyakan persamaan trigonometri ada <strong>2 jawapan</strong>. Selepas dapat sudut rujukan α dari kalkulator, semak carta <strong>ALL-SIN-TAN-COS</strong> untuk mencari kedua-dua kuadran.",
          wrong: "cos θ = 0.5 → θ = 60° sahaja (terlepas 300°)",
          right: "cos positif di Kuadran I & IV → θ = 60° dan 360° − 60° = 300°",
          drill: { q: "Selesaikan cos θ = 0.5 untuk 0° ≤ θ ≤ 360° (dua jawapan).", answer: "60, 300", hint: "Kuadran I = 60°, Kuadran IV = 360° − 60°." }
        },
        {
          priority: "Keutamaan 3",
          topic: "Geometri: Jejari (r = d ÷ 2) & Unit",
          whatToDo: "Sentiasa periksa sama ada soalan beri <strong>diameter (d)</strong> atau <strong>jejari (r)</strong>. Jika diameter diberi, bahagi 2 dahulu (<em>r</em> = <em>d</em> ÷ 2). Pastikan unit luas ialah cm² dan isipadu ialah cm³.",
          wrong: "Diameter 14 cm dimasukkan terus sebagai r = 14; unit luas ditulis cm³",
          right: "r = 14 ÷ 2 = 7 cm; Luas dalam cm², Isipadu dalam cm³",
          drill: { q: "Jika diameter bulatan ialah 20 cm, berapakah jejarinya (cm)?", answer: "10", hint: "r = d ÷ 2 = 20 ÷ 2." }
        },
        {
          priority: "Keutamaan 4",
          topic: "Kuasa i (Baki Bahagi 4, Bukan Hasil Bahagi)",
          whatToDo: "Untuk mencari <em>i</em>ⁿ, bahagi <em>n</em> dengan 4 dan ambil <strong>BAKI</strong>, bukan jawapan perpuluhan atau hasil bahagi.",
          wrong: "i⁷ = 7 ÷ 4 = −1",
          right: "7 ÷ 4 = 1 baki 3 → i⁷ = i³ = −i",
          drill: { q: "Apakah nilai i⁷?", answer: "-i", hint: "7 ÷ 4 berbaki 3, jadi i⁷ = i³ = −i." }
        }
      ]
    },
    aqil: {
      id: "aqil",
      name: "Adam Aqil",
      scores: { t1: "11 (36.67%)", t2: "17 (56.67%)", final: "3", trend: "Lulus Test 2 (56.67%), tetapi sangat banyak soalan kosong di Final" },
      strengths: [
        "Test 1: Q1 6/7 (tertinggi antara tiga pelajar); 2a kuadratik betul (0.56 dan −3.56), satu-satunya pelajar yang betul bahagian ini.",
        "Test 2: 1a betul (2⁴ⁿ); 2a(i) dan (ii) betul; 3bi betul (12 + 8<em>i</em>); 4a betul sepenuhnya (3.709 + 5.936<em>i</em>). Prestasi terbaik antara tiga pelajar dalam Test 2.",
        "Final: 6b(iii) penukaran trigonometri ke bentuk rectangular betul (2.954 + 6.342<em>i</em>)."
      ],
      weaknesses: {
        t1: [
          "2b: punca kuasa dua digunakan dan bukan kuasa tiga (<em>r</em> = 1.94; sepatutnya 2.28); pecahan 50 = ¾π<em>r</em>³ terbalik.",
          "4a: sin 0.7354 = 0.012 (sama seperti Izham); 4b tidak berkaitan (6² + 7.5 + 4.5 = 48)."
        ],
        t2: [
          "1b: tanda dalam algebra (<em>x</em> = ½, sepatutnya −5/2).",
          "2b: jawapan log tidak lengkap.",
          "3a: <em>i</em>⁷ = √16 + 1 (tidak menggunakan <em>i</em>² = −1).",
          "3bii: 15 + 5<em>i</em> (sepatutnya 17 + 7<em>i</em>)."
        ],
        final: [
          "Q1 (0/25): 6<em>x</em> − 6<em>x</em> menjadi <em>x</em> + <em>x</em>; 1b <em>x</em> = 28; 1d(i) tertinggal 2³ⁿ; 1e(i) bahagian nyata dan khayalan dicampur (19<em>i</em>); 1e(ii) kosong.",
          "Q2 dan Q3: tidak dijawab langsung.",
          "Q4 (0): sudut 80° ditulis sebagai sisi dalam cosine rule.",
          "Q5 (0): tiada penukaran indeks/log; 5b, 5c dan 5d kosong.",
          "Q6: 6a(i) −78.76 (salah); 6b(i) −0.42<em>i</em> (salah)."
        ]
      },
      actionPlan: [
        {
          priority: "Keutamaan 1",
          topic: "Pengurusan Masa & Jangan Tinggal Soalan Kosong",
          whatToDo: "Anda sudah buktikan kemampuan dengan lulus Test 2 (17/30). Dalam peperiksaan akhir, Q2 dan Q3 ditinggalkan kosong terus. Agihkan masa (cth: 25 minit setiap soalan) dan <strong>tulis formula + penggantian nilai</strong> bagi setiap bahagian untuk dapatkan markah kaedah.",
          wrong: "Q2, Q3, 5b, 5c, 5d ditinggalkan kosong → 0 markah",
          right: "Tulis formula asas (cth: V = πr²h, atau Petua Kosinus) dan masukkan nilai yang diberi",
          drill: { q: "Berapakah markah lulus kursus DUM10122 (%)?", answer: "50", hint: "Lihat jadual penilaian: Lulus ialah 50 markah dan ke atas." }
        },
        {
          priority: "Keutamaan 2",
          topic: "Petua Kosinus (Jangan Masuk Sudut Sebagai Sisi)",
          whatToDo: "Dalam formula <em>c</em>² = <em>a</em>² + <em>b</em>² − 2<em>ab</em> cos <em>C</em>, huruf kecil <em>a, b</em> ialah <strong>panjang sisi</strong>, manakala huruf besar <em>C</em> ialah <strong>sudut</strong> di dalam cos <em>C</em>. Jangan sekali-kali masukkan sudut 80° ke tempat <em>a</em> atau <em>b</em>.",
          wrong: "80² + ... (sudut 80° dimasukkan sebagai panjang sisi)",
          right: "Sisi dimasukkan di a dan b; sudut 80° dimasukkan di cos(80°)",
          drill: { q: "Jika a = 5, b = 6, C = 90°, apakah nilai c²?", answer: "61", hint: "c² = 5² + 6² − 2(5)(6)cos 90° = 25 + 36 − 0." }
        },
        {
          priority: "Keutamaan 3",
          topic: "Punca Kuasa Tiga (∛) vs Punca Kuasa Dua (√)",
          whatToDo: "Untuk mencari <em>r</em> daripada <em>r</em>³ = 11.94, guna <strong>punca kuasa tiga (∛ atau x^(1/3))</strong> pada kalkulator, bukan √. Pastikan juga formula isipadu sfera ialah ⁴⁄₃ π<em>r</em>³ (bukan ¾ π<em>r</em>³).",
          wrong: "50 = ¾πr³ dan guna √ untuk cari r",
          right: "50 = (4/3)πr³ → r³ = 11.94 → r = ∛11.94 ≈ 2.29",
          drill: { q: "Jika r³ = 27, berapakah nilai r?", answer: "3", hint: "Cari punca kuasa tiga bagi 27 (∛27)." }
        },
        {
          priority: "Keutamaan 4",
          topic: "Asingkan Bahagian Nyata & Khayalan + Kuasa i",
          whatToDo: "Dalam nombor kompleks <em>a + bi</em>, nombor nyata (<em>a</em>) tidak boleh dijumlahkan terus dengan nombor khayalan (<em>bi</em>). Apabila mendarab, tukar <em>i</em>² = −1.",
          wrong: "Bahagian nyata dan khayalan dicampur menjadi 19i; i⁷ = √16 + 1",
          right: "(2 + 3i) + (1 − 5i) = (2 + 1) + (3 − 5)i = 3 − 2i",
          drill: { q: "Permudahkan: (2 + 3i) + (1 − 5i)", answer: "3 − 2i", hint: "Tambah nyata dengan nyata (2+1), khayalan dengan khayalan (3i−5i)." }
        }
      ]
    }
  },

  errorPatterns: [
    { topic: "Operasi + dan ×", mistake: "+ dikembangkan sebagai darab; luas dijumlah", students: ["Iqbal (T1)", "Izham (Final Q4)"], weeks: "Minggu 1, 2, 7" },
    { topic: "Fungsi sin⁻¹", mistake: "sin 0.7354 dikira sebagai 0.0128 (sin 0.7354°)", students: ["Izham (T1)", "Aqil (T1)"], weeks: "Minggu 8, 10" },
    { topic: "Formula kuadratik", mistake: "a, b, c digantikan dengan x", students: ["Izham", "Iqbal"], weeks: "Minggu 4, 10" },
    { topic: "Nombor kompleks", mistake: "i² tidak ditukar kepada −1; i⁷ dan i²² salah", students: ["Izham", "Iqbal", "Aqil"], weeks: "Minggu 14, 15" },
    { topic: "Hukum logaritma", mistake: "Hasil tambah log disamakan dengan darab", students: ["Izham", "Iqbal", "Aqil"], weeks: "Minggu 13" },
    { topic: "Indeks ↔ logaritma", mistake: "Arah penukaran terbalik dalam Final Q5", students: ["Izham", "Iqbal"], weeks: "Minggu 14" },
    { topic: "Cosine rule", mistake: "Sisi salah atau sudut (30 atau 80) dijadikan sisi", students: ["Iqbal", "Aqil", "Izham"], weeks: "Minggu 11" },
    { topic: "Punca kuasa", mistake: "√ digunakan untuk kuasa tiga (∛)", students: ["Aqil (T1 2b)"], weeks: "Minggu 12" },
    { topic: "Darab polinomial", mistake: "Pekali dijumlahkan dan bukan didarab", students: ["Iqbal", "Izham"], weeks: "Minggu 6" }
  ],

  examinerNotes: [
    "<strong>Final Izham, 5a:</strong> kedua-dua baris terbalik tetapi ada tanda tick. Sila semak semula markah.",
    "<strong>Formula kompleks dalam lampiran Final</strong> mengandungi kesilapan cetakan: (a+bi)+(c+di) tertulis (a+b)+(b+d)i [sepatutnya (a+c)+(b+d)i]; (a+bi)−(c+di) tertulis (a−b)+(b−d)i [sepatutnya (a−c)+(b−d)i]; (a+bi)(c+di) tertulis (ac−bd)+(ad+bd)i [sepatutnya (ad+bc)i].",
    "<strong>Test 2:</strong> formula logaritma tertulis logₐ xy = logₐ x + log_b y (sepatutnya logₐ y).",
    "<strong>Kod kursus:</strong> Test 2 tertulis DUM10012, manakala Test 1 dan Final tertulis DUM10122.",
    "<strong>Jumlah Final Izham:</strong> bulatan jumlah kelihatan seperti \"27.2\", tetapi jumlah subtotal ialah 27 (9+9+5+4). Sila sahkan.",
    "<strong>Jumlah Final Iqbal:</strong> tulisan jumlah dalam bulatan kurang jelas; subtotal yang boleh disahkan ialah 9 (4+4+1)."
  ]
};
