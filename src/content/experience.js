// ============================================================
//  TAB 3 — EXPERIENCE  (format seperti LinkedIn)
// ============================================================
//
//  Teks dua bahasa ditulis { id: '...', en: '...' }; teks biasa dipakai untuk kedua bahasa.
//  Alamat halaman detail dibuat dari judul bahasa Inggris, jadi tidak berubah saat ganti bahasa.
//
//  title    : jabatan
//  org      : organisasi / perusahaan / tempat PKL
//  type     : 'Internship' | 'Contract' | 'Organisation' | 'Freelance' | 'Part-time' ... (diterjemahkan otomatis)
//  period   : mis. 'Mar 2025 – May 2025'
//  location : boleh kosong ''
//  summary  : (opsional) paragraf pembuka di halaman detail — konteks organisasi dan peran
//  points   : poin-poin pekerjaan — { id: [...], en: [...] }
//  skills   : opsional, mis. ['Excel', 'Leadership'] (tampil di halaman detail)
//  id       : (opsional) kode foto — foto disimpan di src/assets/experience/<id>-1.jpg, <id>-2.jpg, ...
//  captions : penjelasan tiap foto, urut sesuai nomor foto — { title: { id, en }, text: { id, en } }
//             Foto aslinya ada di folder Gambar/pengalaman/.

export const experience = [
  // ---------------------------------------------------------------- PKL
  {
    title: { id: 'Data Administrator (PKL/Intern)', en: 'Data Administrator (PKL/Intern)' },
    org: 'PT Matahari Department Store, Java Mall Semarang',
    type: 'Internship',
    period: { id: '2025 · 2 bulan', en: '2025 · 2 months' },
    location: 'Semarang',
    summary: {
      id: 'Selama dua bulan menjalani PKL/intern di Matahari Department Store cabang Java Mall Semarang, saya membantu pengelolaan data penjualan toko, mulai dari merapikan laporan harian dan menyusunnya per departemen, hingga memanfaatkan data tersebut untuk mengukur departemen mana yang sudah efisien dan mana yang belum. Angka rupiah yang ditampilkan di portofolio ini telah diganti untuk menjaga kerahasiaan data perusahaan.',
      en: "During my two-month PKL/internship at the Java Mall Semarang branch of Matahari Department Store, I helped manage the store's sales data, from tidying up the daily reports and organising them by department to using that data to measure which departments were efficient and which were not. The rupiah figures shown in this portfolio have been changed to keep the company data confidential.",
    },
    points: {
      id: [
        'Menarik data penjualan harian dari sistem toko dan merekapnya menjadi laporan month to date dan month to month di Excel, dengan macro VBA untuk merapikan dan menyusun rekap secara otomatis.',
        'Menyusun laporan untuk supervisor mengenai barang yang stoknya habis, menipis, atau belum masuk dari pemasok.',
        'Merekap laporan penjualan harian menjadi data per departemen yang mencakup omzet, biaya diskon, jumlah pengunjung, dan capaian target.',
        'Mengukur efisiensi 21 departemen dengan Data Envelopment Analysis, lalu menyusun target bagi departemen yang belum efisien. Hasilnya menunjukkan bahwa departemen pada kelompok terbawah berpotensi menghemat sekitar 18% dari total diskon tanpa menurunkan penjualan.',
        'Mempresentasikan hasil analisis pada seminar PKL tanggal 19 Mei 2025 dan memperoleh nilai A.',
      ],
      en: [
        'Pulled daily sales data from the store system and built month-to-date and month-to-month reports in Excel, using a VBA macro to tidy and compile the recaps automatically.',
        'Reported to the supervisor which items were out of stock, running low or not yet delivered by suppliers.',
        'Turned the daily sales reports into per-department data covering turnover, discounts, visitor counts and sales-target achievement.',
        'Measured the efficiency of 21 departments with Data Envelopment Analysis (CCR and BCC models), then set input targets for the inefficient ones. The weakest group could have saved about 18% of all discounts without losing sales.',
        'Presented the results at the PKL seminar on 19 May 2025 and received an A.',
      ],
    },
    skills: ['Excel', 'Data Envelopment Analysis', 'Data analysis'],
    // Belum ada foto kegiatan: sementara pakai tangkapan layar dari proyek PKL
    images: ['/projects/pkl-dea/10-dashboard.png', '/projects/pkl-dea/05-dea-results.png'],
  },


  // ---------------------------------------------------------------- Tutor
  {
    id: 'tutor',
    captions: [
      {
        title: { id: 'Sesi belajar', en: 'Study session' },
        text: { id: 'Sesi tutor matematika bersama adik tingkat.', en: 'A mathematics tutoring session with junior students.' },
      },
      {
        title: { id: 'Membahas soal', en: 'Working through problems' },
        text: { id: 'Membahas soal langkah demi langkah di atas kertas.', en: 'Working through problems step by step on paper.' },
      },
      {
        title: { id: 'Selesai belajar', en: 'After the session' },
        text: { id: 'Foto bersama setelah sesi belajar selesai.', en: 'A photo together after the session.' },
      },
    ],
    title: { id: 'Pengajar Matematika dan Olimpiade', en: 'Mathematics and Olympiad Teacher' },
    org: { id: 'Les privat, olimpiade, dan persiapan ujian', en: 'Private lessons, olympiad and exam preparation' },
    type: 'Freelance',
    period: { id: 'Sampai sekarang', en: 'Present' },
    location: '',
    summary: {
      id: 'Hingga saat ini saya aktif mengajar matematika untuk siswa SD sampai SMA, dengan fokus utama pada persiapan olimpiade. Selain itu, saya juga mengajar persiapan TKA dan SNBT.',
      en: 'I still teach mathematics to students from primary to senior high school, with a focus on mathematics olympiad preparation. I also teach exam preparation such as TKA and SNBT.',
    },
    points: {
      id: [
        'Mengajar olimpiade matematika untuk jenjang SD, SMP, dan SMA, mulai dari penguatan konsep dasar hingga latihan soal tingkat kompetisi.',
        'Mengajar persiapan TKA dan SNBT dengan menekankan pemahaman konsep terlebih dahulu, kemudian dilanjutkan dengan strategi pengerjaan soal.',
        'Membimbing adik tingkat di Undip yang mengalami kesulitan pada mata kuliah matematika.',
      ],
      en: [
        'Teach mathematics olympiad to primary, junior and senior high school students, from the basic concepts to competition-level practice.',
        'Teach exam preparation such as TKA and SNBT, focusing on understanding the concepts and on strategies for answering questions.',
        'Tutor junior students at Undip in a range of mathematics courses.',
      ],
    },
    skills: [],
  },
  // ---------------------------------------------------------------- UMC
  {
    id: 'umc',
    captions: [
      {
        title: { id: 'Panitia UMC ke-26', en: 'The 26th UMC committee' },
        text: {
          id: 'Bersama panitia Undip Mathematics Competition ke-26, bertema "Math: A Celebration of Numbers".',
          en: 'With the committee of the 26th Undip Mathematics Competition, themed "Math: A Celebration of Numbers".',
        },
      },
      {
        title: { id: 'Hari kompetisi', en: 'Competition day' },
        text: { id: 'Foto bersama seluruh panitia dan peserta di aula pada hari kompetisi.', en: 'All committee members and participants in the hall on competition day.' },
      },
    ],
    title: { id: 'Manajer, Divisi Math Specialist', en: 'Manager, Math Specialist Division' },
    org: 'Undip Mathematics Competition (UMC)',
    type: 'Organisation',
    period: '2025',
    location: 'Universitas Diponegoro',
    summary: {
      id: 'Undip Mathematics Competition (UMC) merupakan kompetisi matematika tahunan yang diselenggarakan mahasiswa Matematika Undip, dan pada 2025 memasuki edisi ke-26 dengan tema "Math: A Celebration of Numbers". Dalam kepanitiaan yang berlangsung sekitar satu tahun ini, saya menjadi manajer Divisi Math Specialist yang beranggotakan 18 orang, dengan tugas utama menyusun soal lomba untuk jenjang SD, SMP, dan SMA. Di akhir kepanitiaan, divisi kami terpilih sebagai divisi terbaik.',
      en: 'The Undip Mathematics Competition (UMC) is a yearly maths competition run by mathematics students at Undip, and in 2025 it reached its 26th edition with the theme "Math: A Celebration of Numbers". Over a year-long committee term, I led the 18-member Math Specialist Division, whose main job was writing the competition problems for primary, junior high and senior high school levels. At the end of the term, Math Specialist was named the best division.',
    },
    points: {
      id: [
        'Mengoordinasikan 18 anggota divisi dalam menyusun soal lomba jenjang SD, SMP, dan SMA, mulai dari draf dan revisi hingga versi final beserta pembahasannya.',
        'Memimpin rapat besar setiap bulan untuk menentukan kelayakan soal, lalu mengonsultasikan soal-soal tersebut kepada dosen agar kebenaran dan tingkat kesulitannya teruji.',
        'Membangun template Excel untuk menyusun peringkat peserta secara otomatis berdasarkan poin, lengkap dengan aturan tiebreak ketika terdapat nilai yang sama. Setiap jenjang memiliki tiga sheet, yaitu data peserta, input poin, dan hasil peringkat.',
        'Membawa Math Specialist meraih predikat divisi terbaik di akhir kepanitiaan.',
      ],
      en: [
        'Led the 18 division members in writing competition problems for three levels, primary, junior high and senior high school, from first draft and revisions to final versions with full solutions.',
        'Held a large monthly meeting to review the problems and decide which were fit to use, then had them checked by lecturers so their difficulty and correctness were properly tested.',
        'Built an Excel template that ranks participants automatically by points, including tiebreak rules when scores are equal. Each level has three sheets, one for participant data, one for entering points and one for the final ranking.',
        'Led Math Specialist to be named the best division at the end of the committee term.',
      ],
    },
    skills: ['Leadership', 'Excel', 'Data validation'],
  },

  // ---------------------------------------------------------------- ASMAT
  {
    id: 'asmat',
    captions: [
      {
        title: { id: 'Keluarga ASMAT', en: 'The ASMAT family' },
        text: { id: 'Foto bersama pengurus Asosiasi Matematika Terapan (ASMAT).', en: 'A group photo of the Applied Mathematics Association (ASMAT) board.' },
      },
      {
        title: { id: 'Bersama rekan pengurus', en: 'With fellow board members' },
        text: { id: 'Bersama rekan-rekan pengurus ASMAT di kampus FSM Undip.', en: "With fellow ASMAT board members on Undip's science faculty campus." },
      },
      {
        title: { id: 'Sertifikat', en: 'Certificate' },
        text: {
          id: 'Sertifikat Ketua Bidang Akademik, Asosiasi Matematika Terapan, Fakultas Sains dan Matematika Universitas Diponegoro, periode 2024. Semarang, 10 Oktober 2024.',
          en: 'Certificate as Head of the Academic Division, Applied Mathematics Association, Faculty of Science and Mathematics, Universitas Diponegoro, 2024 term. Semarang, 10 October 2024.',
        },
      },
    ],
    title: { id: 'Kepala Bidang Akademik', en: 'Head of Academic Division' },
    org: { id: 'Asosiasi Matematika Terapan (ASMAT)', en: 'Applied Mathematics Association (ASMAT)' },
    type: 'Organisation',
    period: '2024 – 2025',
    location: { id: 'Matematika, Universitas Diponegoro', en: 'Mathematics, Universitas Diponegoro' },
    summary: {
      id: 'ASMAT merupakan biro di bawah himpunan mahasiswa Matematika Undip. Saya bergabung sebagai staf muda pada 2023, kemudian setahun berikutnya dipercaya menjadi Kepala Bidang Akademik. Bidang ini menangani kegiatan akademik, mulai dari seleksi asisten dan penyusunan bahan latihan soal hingga kegiatan belajar bersama di internal ASMAT.',
      en: 'ASMAT is a bureau under the mathematics student association at Undip. I joined as junior staff in 2023, and a year later I was trusted to lead the Academic Division. The division looks after how students learn, from selecting teaching assistants and preparing practice material to running study sessions inside ASMAT.',
    },
    points: {
      id: [
        'Memulai sebagai staf muda pada 2023, lalu dipercaya menjadi Kepala Bidang Akademik pada periode berikutnya.',
        'Menyelenggarakan seleksi asisten mata kuliah dan asisten dosen, mulai dari pembukaan pendaftaran hingga penentuan peserta yang lolos.',
        'Memimpin proyek buku kumpulan modul soal setebal lebih dari 500 halaman, berisi soal-soal tahun sebelumnya dari seluruh mata kuliah wajib sebagai bahan latihan menjelang ujian.',
        'Menyelenggarakan asistensi internal berupa sesi belajar bersama bagi anggota ASMAT untuk memperkuat pemahaman materi kuliah.',
        'Membangun dua website untuk ASMAT, yaitu situs pendaftaran open recruitment (2024) dan profil kabinet ASMAT Krama (2025).',
      ],
      en: [
        'Started at ASMAT as junior staff in 2023, then was trusted to lead the Academic Division the following term.',
        'Ran the selection of course assistants and lecturer assistants, from opening registration to choosing the students who were accepted.',
        'Led the problem-module book project, a collection of more than 500 pages of past exam problems from every compulsory course, for students to practise with before exams.',
        'Organised internal assistance, study sessions for ASMAT members so that understanding of course material grew across the bureau.',
        'Built two websites for ASMAT, the open-recruitment registration site (2024) and the profile of the ASMAT Krama cabinet (2025).',
      ],
    },
    skills: ['Leadership', 'Program planning'],
  },

  // ---------------------------------------------------------------- Asisten Analisis Real
  {
    id: 'ta-real-analysis',
    captions: [
      {
        title: { id: 'Kelas Analisis Real', en: 'Real Analysis class' },
        text: { id: 'Foto bersama mahasiswa kelas Analisis Real yang saya dampingi.', en: 'With the Real Analysis students I assisted.' },
      },
    ],
    title: { id: 'Asisten Dosen, Analisis Real', en: 'Teaching Assistant, Real Analysis' },
    org: 'Universitas Diponegoro',
    type: 'Contract',
    period: { id: 'Mar 2025 – Mei 2025', en: 'Mar 2025 – May 2025' },
    location: '',
    summary: {
      id: 'Saya menjadi asisten dosen mata kuliah Analisis Real dari Maret hingga Mei 2025. Mata kuliah ini dikenal menantang karena sebagian besar materinya berupa pembuktian, sehingga tugas saya banyak berfokus pada membantu mahasiswa memahami alur pembuktian.',
      en: 'Assisted the lecturer of the Real Analysis course from March to May 2025. Real Analysis has a reputation as a hard course because it is almost entirely proofs, so much of my job was helping students follow the proofs.',
    },
    points: {
      id: [
        'Memandu sesi tutorial bagi mahasiswa S1 sebagai pendamping dosen.',
        'Membantu mahasiswa memahami konsep dan mengerjakan soal dengan menjelaskan gagasan yang abstrak secara bertahap.',
      ],
      en: [
        'Ran tutorial sessions for undergraduate students alongside the lecturer.',
        'Helped students understand the concepts and work through problems, explaining abstract ideas slowly, one step at a time.',
      ],
    },
    skills: [],
  },

  // ---------------------------------------------------------------- Asisten Algoritma Pemrograman
  {
    id: 'ta-programming',
    captions: [
      {
        title: { id: 'Kelas Algoritma Pemrograman', en: 'Programming Algorithms class' },
        text: { id: 'Foto bersama mahasiswa di laboratorium komputer, tempat praktikum Python berlangsung.', en: 'With the students in the computer lab, where the Python sessions took place.' },
      },
    ],
    title: { id: 'Asisten Dosen, Algoritma Pemrograman', en: 'Teaching Assistant, Programming Algorithms' },
    org: 'Universitas Diponegoro',
    type: 'Contract',
    period: { id: 'Okt 2024 – Des 2024', en: 'Oct 2024 – Dec 2024' },
    location: '',
    summary: {
      id: 'Saya menjadi asisten dosen mata kuliah Algoritma Pemrograman dari Oktober hingga Desember 2024. Pada setiap sesi kelas, saya turut mengajar Python, khususnya modul NumPy yang banyak digunakan untuk perhitungan matematika seperti operasi vektor dan matriks.',
      en: 'Teaching assistant for the Programming Algorithms course from October to December 2024. In every class session I helped teach Python, especially the NumPy module, which is widely used for mathematical computing such as vector and matrix operations.',
    },
    points: {
      id: [
        'Mengajar pada setiap sesi kelas dengan materi Python untuk pemrograman matematika, khususnya NumPy.',
        'Mendampingi mahasiswa saat praktikum di laboratorium komputer dan membantu mereka yang mengalami kendala dalam menulis program.',
      ],
      en: [
        'Taught in every class session, covering Python for mathematical programming with a focus on the NumPy module.',
        'Supported undergraduate students during lab sessions in the computer lab and helped those who were stuck writing their programs.',
      ],
    },
    skills: ['Python', 'NumPy'],
  },

  // ---------------------------------------------------------------- LKMM-PD
  {
    title: { id: 'Fasilitator Kelompok dan Panitia', en: 'Group Facilitator and Committee Member' },
    org: 'LKMM-PD (Latihan Keterampilan Manajemen Mahasiswa Pra-Dasar)',
    type: 'Organisation',
    period: '2023, 2024',
    location: '',
    summary: {
      id: 'LKMM-PD merupakan pelatihan keterampilan manajemen bagi mahasiswa Undip. Saya terlibat dua kali, pertama sebagai panitia sekaligus fasilitator, kemudian kembali sebagai fasilitator pada tahun berikutnya.',
      en: 'LKMM-PD is a management skills training for students at Universitas Diponegoro. I took part in two editions, first on the committee and as a facilitator, then again as a facilitator the following year.',
    },
    points: {
      id: [
        'Menjadi panitia pada 2023 serta fasilitator kelompok pada 2023 dan 2024.',
        'Sebagai fasilitator, mendampingi satu kelompok peserta selama kegiatan dan menjadi penghubung antara kelompok tersebut dengan panitia.',
        'Membuat satu halaman web yang menghimpun seluruh formulir penilaian peserta, serta otomasi Excel untuk Bidang Akademik sehingga satu kali input langsung mengisi semua rekap.',
      ],
      en: [
        'Served on the committee in 2023, and as a group facilitator in 2023 and 2024.',
        'As a facilitator, looked after one group of participants throughout the training and acted as the link between that group and the committee.',
        'Built a single web page that brings together every participant assessment form, and an Excel automation for the Academic Division where one entry fills in every recap.',
      ],
    },
    skills: ['Excel'],
  },


]
