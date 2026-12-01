// ============================================================
//  TAB 4 — CERTIFICATIONS  (format seperti "Licenses & certifications" di LinkedIn)
// ============================================================
//
//  Teks dua bahasa ditulis { id: '...', en: '...' }; teks biasa dipakai untuk kedua bahasa.
//
//  name         : nama sertifikat
//  issuer       : penerbit
//  issued       : mis. 'Jun 2026'
//  expires      : boleh kosong '' kalau tidak ada masa berlaku
//  credentialId : boleh kosong ''
//  url          : link sertifikat / verifikasi (boleh kosong '') → tombol "Lihat kredensial"
//  skills       : opsional, mis. ['SQL', 'Data Analysis']
//  image        : opsional, gambar sertifikat, mis. '/certificates/toefl.png' (taruh di src/assets/certificates/)
//
//  ── Untuk halaman detail (semua opsional) ──
//  desc         : ringkasan singkat di kartu
//  overview     : paragraf pembuka di halaman detail
//  level        : tingkat kursus, mis. { id: 'Pemula', en: 'Beginner' }
//  completed    : tanggal selesai kursus
//  result       : hasil tes, mis. skor (dipakai untuk TOEFL)
//  testDate     : tanggal tes
//  scope        : ukuran kursus, mis. { id: '6 bab · 29 pelajaran', en: '6 chapters · 29 lessons' }
//  learned      : daftar hal yang dipelajari
//  chapters     : daftar bab kursus

export const certifications = [
  {
    name: 'Mahir Logika Kondisional',
    issuer: 'Ngulik Data',
    issued: 'Nov 2026',
    expires: '',
    credentialId: 'g7NK6OCokqWj',
    url: 'https://ngulikdata.com/certificates/g7NK6OCokqWj',
    image: '/certificates/g7NK6OCokqWj.png',
    skills: ['SQL', 'MySQL'],
    level: { id: 'Menengah', en: 'Intermediate' },
    completed: { id: '23 November 2026', en: '23 November 2026' },
    scope: { id: '7 bab · 17 pelajaran', en: '7 chapters · 17 lessons' },
    desc: {
      id: 'Kelas SQL tingkat menengah soal logika kondisional, dari CASE WHEN sampai ngolah NULL, buat bikin metrik dashboard dan kategorisasi data.',
      en: 'An intermediate SQL course on conditional logic, from CASE WHEN to handling NULLs, for building dashboard metrics and categorising data.',
    },
    overview: {
      id: [
        'Kelas ini fokus ke conditional logic di SQL, yang ternyata kepake banget buat kerjaan analyst sehari-hari. Mulai dari CASE WHEN dasar, mengelompokkan angka jadi rentang (bucketing), CASE bertingkat, sampai ngolah nilai kosong pakai COALESCE, NULLIF, dan IIF.',
        'Dataset yang dipakai sepanjang kelas adalah data rumah sakit, dan di bagian akhir ada tiga studi kasus, yaitu dashboard operasional IGD, laporan keuangan bulanan, sampai scoring dan segmentasi pasien.',
      ],
      en: [
        'This course is about conditional logic in SQL, which turns out to be used constantly in everyday analyst work. It goes from basic CASE WHEN, grouping numbers into ranges (bucketing) and nested CASE to handling missing values with COALESCE, NULLIF and IIF.',
        'The whole course uses a hospital dataset, and it ends with three case studies, an emergency-room operations dashboard, a monthly financial report, and patient scoring and segmentation.',
      ],
    },
    learned: {
      id: [
        'Menulis CASE WHEN untuk klasifikasi dan bucketing data',
        'Memakai CASE di SELECT, WHERE, ORDER BY, dan GROUP BY',
        'Membangun logika bertingkat dengan nested CASE',
        'Menangani NULL dengan COALESCE, NULLIF, dan IIF',
        'Menyusun laporan dengan conditional aggregation, pivot manual, JOIN sederhana, dan HAVING',
      ],
      en: [
        'Writing CASE WHEN for classification and bucketing',
        'Using CASE in SELECT, WHERE, ORDER BY and GROUP BY',
        'Building multi-level logic with nested CASE',
        'Handling NULL with COALESCE, NULLIF and IIF',
        'Building reports with conditional aggregation, manual pivots, simple JOINs and HAVING',
      ],
    },
    chapters: {
      id: ['Pendahuluan', 'CASE WHEN Dasar', 'CASE di Berbagai Tempat', 'Bucketing & Klasifikasi', 'COALESCE, NULLIF, dan IF', 'Studi Kasus Analyst', 'Penutupan'],
      en: ['Introduction', 'Basic CASE WHEN', 'CASE in Different Places', 'Bucketing & Classification', 'COALESCE, NULLIF and IF', 'Analyst Case Studies', 'Wrap-up'],
    },
  },
  {
    name: 'Mahir JOIN',
    issuer: 'Ngulik Data',
    issued: 'Nov 2026',
    expires: '',
    credentialId: 'vhm2kZ_6YuE1',
    url: 'https://ngulikdata.com/certificates/vhm2kZ_6YuE1',
    image: '/certificates/vhm2kZ_6YuE1.png',
    skills: ['SQL', 'MySQL'],
    level: { id: 'Menengah', en: 'Intermediate' },
    completed: { id: '26 November 2026', en: '26 November 2026' },
    scope: { id: '7 bab · 18 pelajaran', en: '7 chapters · 18 lessons' },
    desc: {
      id: 'Kelas SQL tingkat menengah soal menggabungkan banyak tabel, dari JOIN dasar sampai self join, non-equi join, dan studi kasus analyst.',
      en: 'An intermediate SQL course on combining many tables, from basic JOINs to self joins, non-equi joins and analyst case studies.',
    },
    overview: {
      id: [
        'Di kelas ini saya belajar semua teknik JOIN buat gabungin data dari banyak tabel. Awalnya review tipe-tipe JOIN dasar, lalu naik ke query dengan tiga sampai lima tabel sekaligus, self join, non-equi join, dan CROSS JOIN.',
        'Bagian akhirnya menggabungkan JOIN dengan GROUP BY dan HAVING buat bikin laporan yang beneran kepake, ditutup tiga studi kasus analyst dengan query paling kompleks di kelas ini.',
      ],
      en: [
        'In this course I learned every JOIN technique for combining data from many tables. It starts with a review of the basic JOIN types, then moves to queries with three to five tables at once, self joins, non-equi joins and CROSS JOIN.',
        'The last part combines JOINs with GROUP BY and HAVING to build reports that are actually useful, and ends with three analyst case studies containing the most complex queries in the course.',
      ],
    },
    learned: {
      id: [
        'Memahami kapan dan kenapa memakai setiap tipe JOIN',
        'Menggabungkan tiga tabel atau lebih dalam satu query',
        'Memakai self join dan non-equi join',
        'Mengombinasikan JOIN dengan agregasi untuk laporan yang kompleks',
      ],
      en: [
        'Knowing when and why to use each type of JOIN',
        'Combining three or more tables in one query',
        'Using self joins and non-equi joins',
        'Combining JOINs with aggregation for complex reports',
      ],
    },
    chapters: {
      id: ['Pendahuluan', 'Dasar-dasar JOIN', 'Multi-Table JOIN', 'Self JOIN & Non-Equi JOIN', 'JOIN dan Agregasi', 'Studi Kasus Analyst', 'Penutupan'],
      en: ['Introduction', 'JOIN Basics', 'Multi-Table JOIN', 'Self JOIN & Non-Equi JOIN', 'JOIN and Aggregation', 'Analyst Case Studies', 'Wrap-up'],
    },
  },
  {
    name: 'SQL 101: Belajar SQL dari Nol',
    issuer: 'Ngulik Data',
    issued: 'Nov 2026',
    expires: '',
    credentialId: 'zom8H7LiImjT',
    url: 'https://ngulikdata.com/certificates/zom8H7LiImjT',
    image: '/certificates/zom8H7LiImjT.png',
    skills: ['SQL', 'MySQL'],
    level: { id: 'Pemula', en: 'Beginner' },
    completed: { id: '22 November 2026', en: '22 November 2026' },
    scope: { id: '6 bab · 29 pelajaran', en: '6 chapters · 29 lessons' },
    desc: {
      id: 'Kelas dasar SQL, dari kenalan sama database dan query pertama sampai agregasi dan menggabungkan tabel dengan JOIN.',
      en: 'An introductory SQL course, from getting to know databases and writing a first query to aggregation and joining tables.',
    },
    overview: {
      id: [
        'Ini kelas SQL pertama yang saya ambil, mulai dari nol. Isinya dari memahami apa itu database dan bagaimana data disimpan di tabel, nulis query SELECT pertama, memfilter dan mengurutkan data, sampai meringkas data dengan GROUP BY.',
        'Di bab terakhir, materinya masuk ke JOIN untuk menghubungkan data dari beberapa tabel, yang jadi bekal buat kelas-kelas SQL berikutnya.',
      ],
      en: [
        'This was the first SQL course I took, starting from zero. It covers what a database is and how data is stored in tables, writing a first SELECT query, filtering and sorting data, and summarising it with GROUP BY.',
        'The last chapter moves on to JOINs for connecting data from several tables, which set me up for the next SQL courses.',
      ],
    },
    learned: {
      id: [
        'Memahami apa itu database dan bagaimana data disimpan dalam tabel',
        'Menulis query SELECT untuk mengambil dan memfilter data',
        'Mengurutkan dan membatasi hasil dengan ORDER BY dan LIMIT',
        'Meringkas data dengan fungsi agregasi dan GROUP BY',
        'Menggabungkan beberapa tabel dengan berbagai tipe JOIN',
      ],
      en: [
        'Understanding what a database is and how data is stored in tables',
        'Writing SELECT queries to retrieve and filter data',
        'Sorting and limiting results with ORDER BY and LIMIT',
        'Summarising data with aggregate functions and GROUP BY',
        'Combining several tables with different types of JOIN',
      ],
    },
    chapters: {
      id: ['Dunia Database', 'Query Pertamamu dengan SELECT', 'Memfilter Data dengan WHERE', 'Mengurutkan & Membatasi', 'Meringkas Data dengan Agregasi', 'Menggabungkan Tabel dengan JOIN'],
      en: ['The World of Databases', 'Your First Query with SELECT', 'Filtering Data with WHERE', 'Sorting & Limiting', 'Summarising Data with Aggregation', 'Joining Tables with JOIN'],
    },
  },
  {
    name: 'Mahir Lookup Excel: VLOOKUP, XLOOKUP & INDEX MATCH',
    issuer: 'Ngulik Data',
    issued: 'Nov 2026',
    expires: '',
    credentialId: 'pY13kPTMw6JL',
    url: 'https://ngulikdata.com/certificates/pY13kPTMw6JL',
    image: '/certificates/pY13kPTMw6JL.png',
    skills: ['Excel'],
    level: { id: 'Menengah', en: 'Intermediate' },
    completed: { id: '26 November 2026', en: '26 November 2026' },
    scope: { id: '8 bab · 19 pelajaran · 42 latihan', en: '8 chapters · 19 lessons · 42 exercises' },
    desc: {
      id: 'Kelas Excel tingkat menengah soal mencari dan mencocokkan data dengan VLOOKUP, HLOOKUP, INDEX MATCH, dan XLOOKUP, lewat studi kasus payroll.',
      en: 'An intermediate Excel course on finding and matching data with VLOOKUP, HLOOKUP, INDEX MATCH and XLOOKUP, through a payroll case study.',
    },
    overview: {
      id: [
        'Kelas ini membahas semua rumus lookup di Excel lewat studi kasus payroll karyawan. Mulai dari VLOOKUP exact match, mengenali lima error lookup yang paling sering muncul, VLOOKUP approximate dan HLOOKUP untuk tabel bertingkat seperti grade KPI dan bonus, sampai INDEX MATCH dan XLOOKUP.',
        'Penutupnya studi kasus menyusun slip gaji karyawan dari tiga tabel master sekaligus. Semua latihannya dikerjakan langsung di sheet dan dicek per sel.',
      ],
      en: [
        'This course covers every lookup formula in Excel through an employee payroll case study. It goes from exact-match VLOOKUP and the five most common lookup errors, through approximate VLOOKUP and HLOOKUP for tiered tables such as KPI grades and bonuses, to INDEX MATCH and XLOOKUP.',
        'It closes with a case study that builds employee payslips from three master tables at once. Every exercise is done directly in a sheet and checked cell by cell.',
      ],
    },
    learned: {
      id: [
        'Menulis VLOOKUP exact match dan mengunci tabel referensi dengan $',
        'Mendiagnosis dan memperbaiki lima error lookup klasik seperti #N/A dan range bergeser',
        'Memakai VLOOKUP approximate dan HLOOKUP untuk tabel bertingkat',
        'Menggabungkan INDEX dan MATCH untuk lookup ke kiri dan lookup dua arah',
        'Memakai XLOOKUP dengan if_not_found',
        'Lookup multi-kriteria dan membungkus lookup dengan IFERROR atau IFNA',
      ],
      en: [
        'Writing exact-match VLOOKUP and locking reference tables with $',
        'Diagnosing and fixing five classic lookup errors such as #N/A and shifted ranges',
        'Using approximate VLOOKUP and HLOOKUP for tiered tables',
        'Combining INDEX and MATCH for left lookups and two-way lookups',
        'Using XLOOKUP with if_not_found',
        'Multi-criteria lookups and wrapping lookups in IFERROR or IFNA',
      ],
    },
    chapters: {
      id: ['Pendahuluan', 'VLOOKUP Exact Match', 'VLOOKUP Approximate & HLOOKUP', 'INDEX + MATCH', 'XLOOKUP', 'Lookup Lanjutan', 'Studi Kasus Slip Gaji', 'Penutupan'],
      en: ['Introduction', 'Exact-Match VLOOKUP', 'Approximate VLOOKUP & HLOOKUP', 'INDEX + MATCH', 'XLOOKUP', 'Advanced Lookups', 'Payslip Case Study', 'Wrap-up'],
    },
  },
  {
    name: 'Excel 101: Belajar Excel dari Nol',
    issuer: 'Ngulik Data',
    issued: 'Nov 2026',
    expires: '',
    credentialId: 'D6plD2e2ZPXR',
    url: 'https://ngulikdata.com/certificates/D6plD2e2ZPXR',
    image: '/certificates/D6plD2e2ZPXR.png',
    skills: ['Excel'],
    level: { id: 'Pemula', en: 'Beginner' },
    completed: { id: '26 November 2026', en: '26 November 2026' },
    scope: { id: '8 bab · 23 pelajaran · 30 latihan', en: '8 chapters · 23 lessons · 30 exercises' },
    desc: {
      id: 'Kelas dasar Excel, dari sel dan rumus pertama sampai SUM, referensi $, IF, dan VLOOKUP, lewat laporan penjualan toko.',
      en: 'An introductory Excel course, from cells and first formulas to SUM, $ references, IF and VLOOKUP, through a shop sales report.',
    },
    overview: {
      id: [
        'Kelas Excel dasar yang dibawakan lewat cerita laporan jualan sebuah toko sembako. Isinya dari mengenal workbook, sheet, dan sel, membedakan angka, teks, dan tanggal, menulis rumus dengan operator, sampai menghitung persen dan diskon.',
        'Setelah itu masuk ke referensi relatif dan absolut, fungsi dasar seperti SUM, AVERAGE, COUNT, dan ROUND, lalu mencicipi IF dan VLOOKUP, dan ditutup dengan menyusun laporan penjualan harian dari nol.',
      ],
      en: [
        'An introductory Excel course told through the sales report of a small grocery shop. It covers workbooks, sheets and cells, telling numbers, text and dates apart, writing formulas with operators, and calculating percentages and discounts.',
        'It then moves on to relative and absolute references, basic functions such as SUM, AVERAGE, COUNT and ROUND, a first taste of IF and VLOOKUP, and ends with building a daily sales report from scratch.',
      ],
    },
    learned: {
      id: [
        'Memahami workbook, sheet, sel, range, Name Box, dan Formula Bar',
        'Membedakan angka, teks, dan tanggal, termasuk angka yang terbaca sebagai teks',
        'Menulis rumus dengan urutan operasi yang benar, termasuk persen dan diskon',
        'Menyalin rumus dengan referensi relatif, absolut ($), dan campuran',
        'Memakai SUM, AVERAGE, COUNT, COUNTA, MAX, MIN, dan ROUND',
        'Menyusun laporan penjualan harian sederhana dari nol',
      ],
      en: [
        'Understanding workbooks, sheets, cells, ranges, the Name Box and the Formula Bar',
        'Telling numbers, text and dates apart, including numbers stored as text',
        'Writing formulas with the correct order of operations, including percentages and discounts',
        'Copying formulas with relative, absolute ($) and mixed references',
        'Using SUM, AVERAGE, COUNT, COUNTA, MAX, MIN and ROUND',
        'Building a simple daily sales report from scratch',
      ],
    },
    chapters: {
      id: ['Pendahuluan', 'Data & Sel', 'Rumus Pertama', 'Referensi Relatif & Absolut', 'Fungsi Dasar', 'Cicipan Logika & Lookup', 'Studi Kasus', 'Penutupan'],
      en: ['Introduction', 'Data & Cells', 'First Formulas', 'Relative & Absolute References', 'Basic Functions', 'A Taste of Logic & Lookup', 'Case Study', 'Wrap-up'],
    },
  },
  {
    name: 'English Proficiency Test, TOEFL Prediction Score 617 (EPT 78)',
    issuer: {
      id: 'Service English Unit, Fakultas Ilmu Budaya, Universitas Diponegoro',
      en: 'Service English Unit, Faculty of Humanities, Universitas Diponegoro',
    },
    issued: 'Jun 2026',
    expires: 'Jun 2028',
    credentialId: '755/UN7.F6/SR/VI/2026',
    url: 'https://seu.apps.undip.ac.id/news/category/18',
    image: '/certificates/toefl.png',
    skills: ['English'],
    result: { id: 'EPT 78 · TOEFL 617', en: 'EPT 78 · TOEFL 617' },
    testDate: { id: '26 Juni 2026', en: '26 June 2026' },
    desc: {
      id: 'Tes kemampuan bahasa Inggris online dari Service English Unit Undip dengan skor EPT 78, setara TOEFL Prediction 617.',
      en: 'An online English proficiency test by the Service English Unit at Undip, with an EPT score of 78, equivalent to a TOEFL Prediction score of 617.',
    },
    overview: {
      id: [
        'English Proficiency Test (EPT) ini diselenggarakan secara online oleh Service English Unit, Fakultas Ilmu Budaya, Universitas Diponegoro. Saya ikut tesnya tanggal 26 Juni 2026 dan dapat skor total 78, yang setara dengan skor 617 pada SEU Prediction Test for the TOEFL.',
        'Di tabel kesetaraan sertifikatnya, skor EPT 75 sampai 84 masuk rentang TOEFL Prediction 601 sampai 648. Sertifikatnya terbit 3 Juli 2026 dan berlaku dua tahun sejak tanggal tes.',
      ],
      en: [
        'This English Proficiency Test (EPT) is held online by the Service English Unit, Faculty of Humanities, Universitas Diponegoro. I took the test on 26 June 2026 and scored a total of 78, equivalent to 617 on the SEU Prediction Test for the TOEFL.',
        "In the certificate's equivalence table, EPT scores of 75 to 84 correspond to TOEFL Prediction scores of 601 to 648. The certificate was issued on 3 July 2026 and is valid for two years from the test date.",
      ],
    },
  },
]
