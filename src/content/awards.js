// ============================================================
//  TAB 2 — AWARDS  (kartu, sama seperti Projects)
// ============================================================
//
//  Teks dua bahasa ditulis { id: '...', en: '...' }; teks biasa dipakai untuk kedua bahasa.
//
//  id       : kode singkat — dipakai untuk nama file foto dan alamat halaman (lihat di bawah)
//  name     : nama lengkap lomba (tampil tebal)
//  short    : singkatan / edisi, mis. 'ONMIPA-PT' (tampil di bawah nama, boleh kosong '')
//  issuer   : penyelenggara
//  award    : penghargaannya dalam bahasa Inggris, mis. 'Gold Medal', '1st Place' (diterjemahkan otomatis)
//  level    : 'International' | 'National' | 'Regional' ... (diterjemahkan otomatis)
//  year     : tahun
//  desc     : keterangan singkat — tampil di kartu
//  overview : penjelasan lengkap — tampil di halaman detail (daftar paragraf)
//  captions : penjelasan untuk tiap foto, urut sesuai nomor foto (foto -1 = captions[0], dst.)
//             { title: { id, en }, text: { id, en } }
//  focus    : (opsional) bagian foto yang ditampilkan di kartu, mis. '50% 80%' kalau orangnya di bawah.
//             Default '50% 30%'.
//
//  ── FOTO (otomatis) ──
//  Simpan foto di folder  src/assets/awards/  dengan nama diawali id penghargaannya:
//    imc-2026-1.jpg, imc-2026-2.jpg, onmipa-2026-1.jpg, ...
//    Beberapa foto untuk satu cerita: imc-2026-2a.jpg, imc-2026-2b.jpg (tampil bersusun atas-bawah)
//  Foto pertama jadi gambar kartu (atau isi `cover: 6` supaya foto ke-6 yang dipakai di kartu);
//  semua foto + penjelasannya tampil berurutan di halaman detail.
//  Foto aslinya ada di folder Gambar/prestasi/.

export const awards = [
  {
    id: 'diktisaintek-2026',
    featured: true, // ditonjolkan (kartu bernuansa emas)
    name: 'Anugerah DIKTISAINTEK',
    short: { id: 'Anugerah Sains dan Teknologi, Kategori Individu', en: 'Science and Technology Award, Individual Category' },
    issuer: { id: 'Menteri Pendidikan Tinggi, Sains, dan Teknologi', en: 'Minister of Higher Education, Science, and Technology' },
    award: 'Recipient',
    level: 'National',
    year: '2026',
    desc: {
      id: 'Diberikan sebagai penghargaan atas Honourable Mention saya di International Mathematics Competition for University Students (IMC) ke-33 tahun 2026 di Bulgaria, saat saya menjadi satu dari lima mahasiswa yang mewakili Indonesia.',
      en: 'Awarded in recognition of my Honourable Mention at the 33rd International Mathematics Competition for University Students (IMC) 2026 in Bulgaria, where I was one of five students representing Indonesia.',
    },
    overview: {
      id: [
        'Anugerah DIKTISAINTEK adalah penghargaan dari Menteri Pendidikan Tinggi, Sains, dan Teknologi. Pada 6 November 2026 di Jakarta, saya menerimanya dalam kategori Anugerah Sains dan Teknologi, Kategori Individu.',
        'Penghargaan ini diberikan atas Honourable Mention saya di International Mathematics Competition for University Students (IMC) ke-33 tahun 2026 di Bulgaria, saat saya menjadi satu dari lima mahasiswa yang mewakili Indonesia sebagai delegasi Kemendiktisaintek.',
      ],
      en: [
        'The Anugerah DIKTISAINTEK is an award from the Minister of Higher Education, Science, and Technology. On 6 November 2026 in Jakarta I received it in the Science and Technology Award, Individual Category.',
        'It recognises my Honourable Mention at the 33rd International Mathematics Competition for University Students (IMC) 2026 in Bulgaria, where I was one of five students representing Indonesia, delegated by Kemendiktisaintek.',
      ],
    },
    captions: [
      {
        title: { id: 'Menerima penghargaan', en: 'Receiving the award' },
        text: { id: 'Menerima Anugerah DIKTISAINTEK di atas panggung pada malam penganugerahan di Jakarta.', en: 'Receiving the Anugerah DIKTISAINTEK on stage at the award ceremony in Jakarta.' },
      },
      {
        title: { id: 'Malam penganugerahan', en: 'The ceremony' },
        text: { id: 'Seluruh penerima Anugerah DIKTISAINTEK 2026 di atas panggung di akhir acara.', en: 'All recipients of the Anugerah DIKTISAINTEK 2026 on stage at the end of the evening.' },
      },
      {
        title: { id: 'Bersama penerima lain', en: 'With fellow recipients' },
        text: { id: 'Foto bersama sesama penerima, memegang piala dan sertifikat.', en: 'A photo with fellow recipients, holding the awards and certificates.' },
      },
      {
        title: { id: 'Foto bersama', en: 'Group photo' },
        text: { id: 'Para penerima di depan latar Anugerah DIKTISAINTEK 2026.', en: 'Recipients in front of the Anugerah DIKTISAINTEK 2026 backdrop.' },
      },
      {
        title: { id: 'Merayakan', en: 'Celebrating' },
        text: { id: 'Swafoto setelah acara selesai.', en: 'A celebratory selfie after the ceremony.' },
      },
      {
        title: { id: 'Sertifikat', en: 'Certificate' },
        text: {
          id: 'Honourable Mention, Anugerah Sains dan Teknologi, Kategori Individu, untuk International Mathematics Competition (IMC) 2026. Ditandatangani Menteri Pendidikan Tinggi, Sains, dan Teknologi, Jakarta, 6 November 2026.',
          en: 'Honourable Mention, Anugerah Sains dan Teknologi, Individual Category, for the International Mathematics Competition (IMC) 2026. Signed by the Minister of Higher Education, Science, and Technology, Jakarta, 6 November 2026.',
        },
      },
    ],
  },
  {
    id: 'imc-2026',
    featured: true, // ditonjolkan (kartu bernuansa emas)
    name: 'International Mathematics Competition for University Students',
    short: { id: 'IMC edisi ke-33', en: 'IMC 33rd edition' },
    issuer: 'University College London',
    award: 'Honourable Mention',
    level: 'International',
    year: '2026',
    cover: 6,
    desc: {
      id: 'Diselenggarakan di Bulgaria. Satu dari lima mahasiswa yang terpilih mewakili Indonesia sebagai delegasi Kemendiktisaintek.',
      en: 'Held in Bulgaria. One of five students selected to represent Indonesia, delegated by Kemendiktisaintek.',
    },
    overview: {
      id: [
        'International Mathematics Competition for University Students (IMC) adalah salah satu kompetisi matematika mahasiswa paling bergengsi di dunia, diselenggarakan oleh University College London. Edisi ke-33 berlangsung 27 Juli sampai 3 Agustus 2026 di Blagoevgrad, Bulgaria, dengan American University in Bulgaria sebagai tuan rumah.',
        'Setiap tahun Indonesia mengirim delegasi nasional. Pada 2026 terpilih lima mahasiswa sebagai delegasi Kemendiktisaintek, dan saya salah satunya. Setelah terpilih, kami dibina selama dua minggu di Departemen Matematika FMIPA UGM, lalu berangkat ke Bulgaria pada 26 Juli 2026. Saya meraih Honourable Mention, pencapaian yang paling saya banggakan sejauh ini.',
      ],
      en: [
        'The International Mathematics Competition for University Students (IMC) is one of the most prestigious mathematics competitions for university students worldwide, organised by University College London. The 33rd edition was held from 27 July to 3 August 2026 in Blagoevgrad, Bulgaria, hosted by the American University in Bulgaria.',
        'Indonesia sends a national delegation every year. In 2026 five students were selected, delegated by Kemendiktisaintek, and I was one of them. After the selection we trained for two weeks at the Department of Mathematics, FMIPA UGM, then flew to Bulgaria on 26 July 2026. I received an Honourable Mention, the result I am proudest of so far.',
      ],
    },
    captions: [
      {
        title: { id: 'Bimbingan di UGM', en: 'Training at UGM' },
        text: {
          id: 'Setelah terpilih menjadi delegasi Indonesia, kami berlima dibina selama dua minggu di Departemen Matematika FMIPA UGM sebagai persiapan menuju IMC.',
          en: 'After being selected for the Indonesian delegation, the five of us trained for two weeks at the Department of Mathematics, FMIPA UGM, to prepare for the IMC.',
        },
      },
      {
        title: { id: 'Keberangkatan', en: 'Departure' },
        text: {
          id: 'Delegasi berangkat dari Indonesia menuju Bulgaria pada 26 Juli 2026.',
          en: 'The delegation left Indonesia for Bulgaria on 26 July 2026.',
        },
      },
      {
        title: { id: 'Tiba di Bulgaria', en: 'Arriving in Bulgaria' },
        text: {
          id: 'Setelah perjalanan panjang, kami tiba di Bulgaria dan bergabung dengan peserta dari berbagai negara di American University in Bulgaria, Blagoevgrad.',
          en: 'After a long journey we arrived in Bulgaria and joined students from many countries at the American University in Bulgaria, Blagoevgrad.',
        },
      },
      {
        title: { id: 'Hari kompetisi', en: 'Competition days' },
        text: {
          id: 'Kompetisi berlangsung dua hari di ruang lomba bersama mahasiswa dari berbagai universitas di dunia, ditemani rekan satu tim dan pendamping dari Indonesia.',
          en: 'The competition ran over two days in the exam hall with students from universities around the world, alongside my teammates and our companion from Indonesia.',
        },
      },
      {
        title: { id: 'Ekskursi', en: 'Excursion' },
        text: {
          id: 'Di sela kompetisi, peserta diajak mengikuti ekskursi untuk mengenal Bulgaria lebih dekat.',
          en: 'Between the competition days, participants joined an excursion to see more of Bulgaria.',
        },
      },
      {
        title: { id: 'Awarding', en: 'Awarding' },
        text: {
          id: 'Penganugerahan di Dr. Carl Djerassi Theater Hall, American University in Bulgaria. Kelima delegasi Indonesia pulang membawa penghargaan, dan saya meraih Honourable Mention.',
          en: 'The award ceremony at the Dr. Carl Djerassi Theater Hall, American University in Bulgaria. All five Indonesian students came home with an award, and I received an Honourable Mention.',
        },
      },
      {
        title: { id: 'Sertifikat', en: 'Certificate' },
        text: {
          id: 'Honourable Mention, International Mathematics Competition for University Students ke-33, 27 Juli sampai 3 Agustus 2026, Blagoevgrad, Bulgaria.',
          en: 'Honourable Mention, 33rd International Mathematics Competition for University Students, 27 July to 3 August 2026, Blagoevgrad, Bulgaria.',
        },
      },
      {
        title: { id: 'Kembali ke Indonesia', en: 'Back in Indonesia' },
        text: {
          id: 'Sepulang dari Bulgaria, delegasi diterima di Kemendiktisaintek. Prestasi ini juga diunggah akun Instagram resmi Republik Indonesia bersama Kemendiktisaintek.',
          en: 'Back from Bulgaria, the delegation was received at Kemendiktisaintek. The result was also featured by the official Instagram account of the Republic of Indonesia together with Kemendiktisaintek.',
        },
      },
    ],
  },
  {
    id: 'onmipa-2026',
    featured: true, // ditonjolkan (kartu bernuansa emas)
    name: { id: 'Olimpiade Nasional Matematika dan Ilmu Pengetahuan Alam Perguruan Tinggi', en: 'National Mathematics and Natural Sciences Olympiad' },
    short: { id: 'ONMIPA-PT, bidang Matematika', en: 'ONMIPA-PT, Mathematics' },
    issuer: 'Kemendiktisaintek',
    award: 'Silver Medal',
    level: 'National',
    year: '2026',
    desc: {
      id: 'Olimpiade mahasiswa tingkat nasional terbesar di Indonesia. Lolos dari tahap universitas, wilayah, hingga nasional.',
      en: "Indonesia's largest national university olympiad. Progressed through the university, regional and national stages.",
    },
    overview: {
      id: [
        'ONMIPA-PT (Olimpiade Nasional Matematika dan Ilmu Pengetahuan Alam Perguruan Tinggi) adalah olimpiade mahasiswa tingkat nasional terbesar di Indonesia, diselenggarakan oleh Kemendiktisaintek dan diikuti delegasi dari perguruan tinggi besar di seluruh Indonesia.',
        'Kompetisinya terdiri dari tiga tahap, yaitu seleksi universitas, seleksi wilayah, dan final nasional. Saya lolos ketiganya dan meraih medali perak bidang matematika di final nasional, 8–11 Juni 2026 di Universitas Airlangga, Surabaya. Para peraih medali diundang ke seleksi delegasi Indonesia untuk IMC.',
      ],
      en: [
        "ONMIPA-PT (Olimpiade Nasional Matematika dan Ilmu Pengetahuan Alam Perguruan Tinggi) is Indonesia's largest national olympiad for university students, organised by Kemendiktisaintek, with delegations from all major universities across the country.",
        'It runs in three stages, namely university selection, regional selection and the national finals. I progressed through all three and won a silver medal in mathematics at the national finals, held from 8 to 11 June 2026 at Universitas Airlangga, Surabaya. Medalists are invited to the selection for the Indonesian delegation to the IMC.',
      ],
    },
    captions: [
      {
        title: { id: 'Medali perak', en: 'Silver medal' },
        text: { id: 'Bersama medali perak bidang matematika di final nasional, Universitas Airlangga, Surabaya.', en: 'With the silver medal in mathematics at the national finals at Universitas Airlangga, Surabaya.' },
      },
      {
        title: { id: 'Penyerahan medali', en: 'Awarding' },
        text: { id: 'Menerima medali di atas panggung saat penutupan, diambil dari siaran langsung.', en: 'Receiving the medal on stage at the closing ceremony, captured from the live broadcast.' },
      },
      {
        title: { id: 'Tim Undip', en: "Undip's team" },
        text: { id: 'Delegasi Universitas Diponegoro di final nasional ONMIPA 2026.', en: "Universitas Diponegoro's delegation at the ONMIPA 2026 national finals." },
      },
      {
        title: { id: 'Pemusatan pembinaan', en: 'Training camp' },
        text: { id: 'Pemusatan pembinaan delegasi ONMIPA Undip sebelum babak nasional.', en: "The training camp for Undip's ONMIPA delegation before the national round." },
      },
      {
        title: { id: 'Sertifikat', en: 'Certificate' },
        text: { id: 'Medali perak bidang matematika, ONMIPA-PT 2026, 8–11 Juni 2026, Universitas Airlangga, Surabaya.', en: 'Silver medal, mathematics, ONMIPA-PT 2026, 8 to 11 June 2026, Universitas Airlangga, Surabaya.' },
      },
    ],
  },
  {
    id: 'matics-2026',
    name: 'Mathematics, Actuarial, and Information Systems Competition and Summit',
    short: { id: 'Matics, Olimpiade Matematika', en: 'Matics, Mathematics Olympiad' },
    issuer: { id: 'Himpunan Mahasiswa Matematika, Universitas Hasanuddin', en: 'Mathematics Student Association, Universitas Hasanuddin' },
    award: '1st Place',
    level: 'National',
    year: '2026',
    desc: {
      id: 'Kompetisi dan summit nasional di bidang matematika, aktuaria, dan sistem informasi. Juara 1 olimpiade matematika, bertanding berdua dalam satu tim.',
      en: 'A national competition and summit in mathematics, actuarial science and information systems. First place in the mathematics olympiad, competing as a team of two.',
    },
    overview: {
      id: [
        'Matics (Mathematics, Actuarial, and Information Systems Competition and Summit) adalah kompetisi dan summit nasional yang diselenggarakan Himpunan Mahasiswa Matematika FMIPA Universitas Hasanuddin, mempertemukan mahasiswa dari seluruh Indonesia.',
        'Bersama satu rekan dari Universitas Diponegoro, saya meraih juara 1 olimpiade matematika pada Februari 2026. Selain berkompetisi, acara ini jadi kesempatan untuk berkenalan dengan mahasiswa dari kampus lain dan bertukar gagasan tentang matematika dan penerapannya.',
      ],
      en: [
        'Matics (Mathematics, Actuarial, and Information Systems Competition and Summit) is a national competition and summit hosted by the Mathematics Student Association of FMIPA Universitas Hasanuddin, bringing together university students from across Indonesia.',
        'Together with a teammate from Universitas Diponegoro, I won first place in the mathematics olympiad in February 2026. Beyond competing, it was a chance to meet students from other universities and exchange ideas on mathematics and its applications.',
      ],
    },
    captions: [
      {
        title: { id: 'Juara 1', en: 'First place' },
        text: { id: 'Di atas panggung bersama rekan setim setelah meraih juara 1 olimpiade matematika.', en: 'On stage with my teammate after winning first place in the mathematics olympiad.' },
      },
      {
        title: { id: 'Babak presentasi', en: 'Presentation round' },
        text: { id: 'Menjelaskan penyelesaian soal di papan tulis pada babak presentasi.', en: 'Explaining a solution at the whiteboard during the presentation round.' },
      },
      {
        title: { id: 'Sertifikat', en: 'Certificate' },
        text: {
          id: 'Juara 1 Olimpiade Matematika, Matics 2026, diselenggarakan Himpunan Mahasiswa Matematika FMIPA Universitas Hasanuddin.',
          en: '1st place, Mathematics Olympiad, Matics 2026, organised by the Mathematics Student Association of FMIPA Universitas Hasanuddin.',
        },
      },
    ],
  },
  {
    id: 'lsm-2026',
    name: 'Lomba dan Seminar Matematika',
    short: 'LSM XXXIV',
    issuer: { id: 'Himpunan Mahasiswa Pendidikan Matematika, Universitas Negeri Yogyakarta', en: 'Mathematics Student Association, Universitas Negeri Yogyakarta' },
    award: '2nd Place',
    level: 'National',
    year: '2026',
    desc: {
      id: 'Lomba dan seminar matematika tingkat nasional untuk mahasiswa. Meraih juara 2 di antara peserta dari berbagai perguruan tinggi di Indonesia.',
      en: 'A national mathematics competition and seminar for university students. Placed second among participants from universities across Indonesia.',
    },
    overview: {
      id: [
        'Lomba dan Seminar Matematika (LSM) adalah lomba dan seminar matematika tingkat nasional untuk mahasiswa yang diselenggarakan himpunan mahasiswa FMIPA Universitas Negeri Yogyakarta. Edisi ke-34 bertema "SIGMA" dan berlangsung pada 14 Februari 2026.',
        'Saya meraih juara 2 lomba matematika antarperguruan tinggi, di antara peserta dari berbagai kampus di Indonesia.',
      ],
      en: [
        'Lomba dan Seminar Matematika (LSM) is a national mathematics competition and seminar for university students, hosted by the Mathematics Student Association of FMIPA Universitas Negeri Yogyakarta. The 34th edition, under the theme "SIGMA", was held on 14 February 2026.',
        'I placed second in the inter-university mathematics competition, among participants from universities across Indonesia.',
      ],
    },
    captions: [
      {
        title: { id: 'Penyerahan piala', en: 'Awarding' },
        text: { id: 'Menerima piala dan sertifikat juara 2.', en: 'Receiving the second-place trophy and certificate.' },
      },
      {
        title: { id: 'Bersama para juara', en: 'With the other winners' },
        text: { id: 'Foto di photo booth bersama teman-teman dan sesama juara setelah penyerahan.', en: 'A photo-booth moment with friends and fellow winners after the awarding.' },
      },
      {
        title: { id: 'Sertifikat', en: 'Certificate' },
        text: {
          id: 'Juara 2 Lomba Matematika antar-PT tingkat nasional, LSM XXXIV, FMIPA Universitas Negeri Yogyakarta, 14 Februari 2026.',
          en: '2nd place, national inter-university mathematics competition, LSM XXXIV, FMIPA Universitas Negeri Yogyakarta, 14 February 2026.',
        },
      },
    ],
  },
  {
    id: 'magd-2025',
    name: 'Mathematical Analysis and Geometry Day',
    short: 'MaG-D XVI',
    issuer: 'Institut Teknologi Bandung (ITB)',
    award: 'Silver Medal',
    level: 'National',
    year: '2025',
    desc: {
      id: 'Kompetisi nasional bidang analisis dan geometri di ITB, dengan soal-soal yang menuntut pembuktian yang ketat.',
      en: 'A national competition in mathematical analysis and geometry at ITB, built on problems that require rigorous proofs.',
    },
    overview: {
      id: [
        'Mathematical Analysis and Geometry Day (MaG-D) adalah kompetisi matematika nasional untuk mahasiswa yang diselenggarakan Kelompok Keahlian Analisis dan Geometri, Institut Teknologi Bandung (ITB). Peserta mengerjakan soal yang menuntut pembuktian ketat dan penalaran analitis yang kuat.',
        'Edisi ke-16 berlangsung pada 17 Mei dan 14 Juni 2025 di ITB, diikuti mahasiswa dari berbagai perguruan tinggi di Indonesia. Saya meraih medali perak.',
      ],
      en: [
        'Mathematical Analysis and Geometry Day (MaG-D) is a national mathematics competition for university students hosted by the Analysis and Geometry Research Group at Institut Teknologi Bandung (ITB). Participants solve problems that require rigorous proofs and strong analytical reasoning.',
        'The 16th edition took place on 17 May and 14 June 2025 at ITB, with students from universities across Indonesia. I won a silver medal.',
      ],
    },
    captions: [
      {
        title: { id: 'Hari ujian', en: 'Exam day' },
        text: { id: 'Menulis pembuktian saat ujian MaG-D.', en: 'Writing proofs during the MaG-D exam.' },
      },
      {
        title: { id: 'Di ITB', en: 'At ITB' },
        text: { id: 'Peserta dari Undip di kampus ITB, Bandung.', en: "Undip's participants on the ITB campus in Bandung." },
      },
      {
        title: { id: 'Sertifikat', en: 'Certificate' },
        text: {
          id: 'Medali perak, Mathematical Analysis and Geometry Day XVI, 17 Mei dan 14 Juni 2025, Institut Teknologi Bandung.',
          en: 'Silver medal, Mathematical Analysis and Geometry Day XVI, 17 May and 14 June 2025, Institut Teknologi Bandung.',
        },
      },
    ],
  },
  {
    id: 'pelangi-2024',
    name: 'Pelangi Matematika',
    short: { id: 'Edisi ke-30', en: '30th edition' },
    issuer: { id: 'BEM Program Studi Pendidikan Matematika, Universitas Negeri Jakarta', en: 'Mathematics Student Association, Universitas Negeri Jakarta' },
    award: '1st Place',
    level: 'National',
    year: '2024',
    desc: {
      id: 'Kompetisi matematika tingkat nasional untuk mahasiswa. Meraih juara 1 bersama tim UNDIP 1.',
      en: 'A national mathematics competition for university students. Won first place with team UNDIP 1.',
    },
    overview: {
      id: [
        'Pelangi Matematika adalah kompetisi matematika tingkat nasional untuk mahasiswa yang diselenggarakan mahasiswa Pendidikan Matematika Universitas Negeri Jakarta. Edisi ke-30 bertema "EXPONENT" (Exploring Potential of Numerical Excellence in Theoretical Mathematics) dan berlangsung 29 September sampai 12 Oktober 2024.',
        'Bertanding sebagai tim UNDIP 1, kami meraih juara 1 di antara peserta dari berbagai perguruan tinggi di Indonesia.',
      ],
      en: [
        'Pelangi Matematika is a national mathematics competition for university students, hosted by the Mathematics Student Association of Universitas Negeri Jakarta. The 30th edition, themed "EXPONENT" (Exploring Potential of Numerical Excellence in Theoretical Mathematics), ran from 29 September to 12 October 2024.',
        'Competing as team UNDIP 1, we won first place among participants from universities across Indonesia.',
      ],
    },
    captions: [
      {
        title: { id: 'Tim', en: 'The team' },
        text: { id: 'Tim UNDIP 1 saat lomba berlangsung.', en: 'Team UNDIP 1 during the competition.' },
      },
      {
        title: { id: 'Sertifikat', en: 'Certificate' },
        text: {
          id: 'Juara 1 Pelangi Matematika XXX, tema EXPONENT, 29 September sampai 12 Oktober 2024, Universitas Negeri Jakarta.',
          en: '1st place, Pelangi Matematika XXX, theme EXPONENT, 29 September to 12 October 2024, Universitas Negeri Jakarta.',
        },
      },
    ],
  },
  {
    id: 'calculus-2024',
    name: { id: 'Lomba Makalah dan Poster Kalkulus', en: 'Calculus Paper and Poster Competition' },
    short: { id: 'Edisi ke-2, kategori makalah', en: '2nd edition, paper category' },
    issuer: { id: 'Komunitas Analisis Matematika Indonesia dan ITB', en: 'Indonesian Mathematical Analysis Community and ITB' },
    award: 'Gold Medal',
    level: 'National',
    year: '2024',
    focus: '50% 62%',
    desc: {
      id: 'Lomba makalah dan poster kalkulus tingkat nasional. Medali emas untuk makalah riset dan presentasi tentang penalaran matematika, sebagai tim berdua.',
      en: 'A national calculus paper and poster competition. Gold medal for a research paper and presentation on mathematical reasoning, as a team of two.',
    },
    overview: {
      id: [
        'Lomba Makalah dan Poster Kalkulus adalah kompetisi nasional yang diselenggarakan Komunitas Analisis Matematika Indonesia (KAMINDO) bekerja sama dengan Institut Teknologi Bandung (ITB). Edisi kedua mengangkat tema "Penguatan Penalaran melalui Kalkulus".',
        'Sebagai tim UNDIP-Matematika-1 yang beranggotakan dua orang, kami meraih medali emas kategori makalah untuk makalah riset dan presentasinya, diumumkan di Bandung pada 31 Juli 2024.',
      ],
      en: [
        'The Calculus Paper and Poster Competition is a national competition organised by the Indonesian Mathematical Analysis Community (KAMINDO) together with Institut Teknologi Bandung (ITB). The second edition had the theme "Strengthening reasoning through calculus".',
        'As team UNDIP-Matematika-1, a team of two, we won the gold medal in the paper category for our research paper and its presentation, announced in Bandung on 31 July 2024.',
      ],
    },
    captions: [
      {
        title: { id: 'Merayakan', en: 'Celebration' },
        text: { id: 'Merayakan medali emas bersama rekan setim di kampus ITB.', en: 'Celebrating the gold medal with my teammate on the ITB campus.' },
      },
      {
        title: { id: 'Hari presentasi', en: 'Presentation day' },
        text: { id: 'Mempresentasikan makalah di depan juri dan penonton.', en: 'Presenting our paper to the judges and the audience.' },
      },
      {
        title: { id: 'Sertifikat', en: 'Certificate' },
        text: {
          id: 'Medali emas kategori makalah, Lomba Makalah dan Poster Kalkulus ke-2, diselenggarakan KAMINDO bersama Institut Teknologi Bandung, Bandung, 31 Juli 2024.',
          en: 'Gold medal, paper category, 2nd Calculus Paper and Poster Competition, organised by KAMINDO with Institut Teknologi Bandung, Bandung, 31 July 2024.',
        },
      },
    ],
  },
]
