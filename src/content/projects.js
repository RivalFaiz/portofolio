// ============================================================
//  TAB 1 — PROJECTS
//  Tugas kuliah, PKL, riset, proyek pribadi, organisasi.
// ============================================================
//
//  Teks dua bahasa ditulis { id: '...', en: '...' }; teks biasa dipakai untuk kedua bahasa.
//  Alamat halaman detail dibuat dari judul bahasa Inggris, jadi tidak berubah saat ganti bahasa.
//
//  kind     : jenis proyek dalam bahasa Inggris — tampil di depan judul, mis. 'Website', 'Thesis', 'Machine Learning'
//             (diterjemahkan otomatis lewat content/ui.js)
//  title    : nama proyek  →  tampil sebagai "Website – Colimp"
//  category : 'Course project' | 'Internship' | 'Research' | 'Personal' | 'Organisation'  (baris info JENIS)
//  context  : mata kuliah / tempat PKL / organisasi
//  year     : tahun (boleh kosong '')
//  desc     : 1–2 kalimat ringkasan — tampil di kartu
//  overview : paragraf pembuka di halaman detail — { id: [...], en: [...] }
//  tools    : alat yang dipakai, mis. ['Python', 'pandas', 'Excel']
//  gallery  : foto-foto + penjelasannya, tampil berurutan di halaman detail.
//             { image: '/projects/nama/01.png', title: { id, en }, text: { id, en } }
//             Foto pertama juga jadi gambar kartu (kecuali diisi `cover`).
//             File fotonya disimpan di src/assets/ — mis. '/projects/colimp/01-home.jpg' = src/assets/projects/colimp/01-home.jpg
//             (otomatis dikecilkan & diubah ke WebP saat build, jadi boleh pakai screenshot ukuran besar).
//  cover    : (opsional) gambar khusus untuk kartu, mis. '/projects/churn/08-dashboard.png'
//  links    : tombol di halaman detail (yang pertama berwarna gelap) — { label: { id, en }, href }

export const projects = [
  // ---------------------------------------------------------------- Colimp
  {
    kind: 'Website',
    title: 'Colimp.id',
    purpose: {
      id: 'Mengumpulkan soal olimpiade dari berbagai referensi, termasuk ONMIPA dan IMC, beserta data medalisnya dalam satu tempat. Sebelumnya belum ada website yang menyatukan semua itu, padahal olimpian butuh tempat belajar yang rapi dan mudah dicari.',
      en: 'To bring olympiad problems from many sources, including ONMIPA and the IMC, together with medalist records in one place. No website had collected all of this before, even though olympians need a tidy, searchable place to study.',
    },
    category: 'Personal',
    context: { id: 'Bank soal olimpiade berbasis komunitas', en: 'Community-driven olympiad problem bank' },
    year: '2026',
    desc: {
      id: 'Bank soal olimpiade matematika tingkat universitas yang saya bangun dan kini ikut diisi komunitas. Isinya lebih dari 3.200 soal, 350+ solusi dari pengguna, dan database peraih medali ONMIPA.',
      en: 'A university maths olympiad problem bank I built that is now filled in by its community, with over 3,200 problems, 350+ user solutions and a database of ONMIPA medalists.',
    },
    overview: {
      id: [
        'Colimp.id berisi soal olimpiade matematika tingkat universitas dari banyak sumber. Ada ONMIPA-PT dari 2011 sampai 2026, soal asli IMC sejak 1994, soal seleksi dan pelatnas IMC Indonesia, sampai soal pilihan dari buku seperti Berkeley Problems in Mathematics dan Putnam. Totalnya sekarang lebih dari 3.200 soal, dan banyak di antaranya sudah lengkap dengan pembahasan.',
        'Selain soal, ada database 1.295 medali ONMIPA-PT dari bidang matematika, fisika, kimia, dan biologi. Medali itu milik 898 orang dari 60 universitas, dan dari data inilah situsnya menyusun klasemen universitas per tahun maupun sepanjang masa.',
        'Yang paling saya syukuri, Colimp.id sekarang tidak hanya saya isi sendiri. Pengguna bisa menulis solusi, mengusulkan soal, atau melaporkan kesalahan, dan sudah lebih dari 350 solusi yang mereka ketik. Datanya disimpan di PostgreSQL lewat Supabase, dan situs ini juga saya ajukan sebagai HKI untuk syarat kelulusan. Saya juga mengelola akun @aduhmath untuk membagikan soal-soal olimpiade sekaligus mengenalkan Colimp.id kepada lebih banyak orang.',
      ],
      en: [
        'Colimp.id collects university-level maths olympiad problems from many sources, including ONMIPA-PT from 2011 to 2026, the original IMC problems since 1994, the Indonesian IMC selection and training camp problems, and curated problems from books such as Berkeley Problems in Mathematics and the Putnam. It now holds more than 3,200 problems, many of them with full solutions.',
        'Alongside the problems there is a database of 1,295 ONMIPA-PT medals in mathematics, physics, chemistry and biology. They belong to 898 people from 60 universities, and the site uses this data to build yearly and all-time university standings.',
        'What I am most grateful for is that I no longer fill Colimp.id on my own. Users can write solutions, propose problems or report mistakes, and they have typed more than 350 solutions so far. The data lives in PostgreSQL on Supabase, and I also registered the site as intellectual property (HKI) for my graduation requirements. I also run the @aduhmath account, where I share olympiad problems and introduce Colimp.id to more people.',
      ],
    },
    tools: ['PostgreSQL', 'Supabase', 'JavaScript'],
    gallery: [
      {
        image: '/projects/colimp/01-home.jpg',
        title: { id: 'Halaman utama', en: 'Home page' },
        text: {
          id: 'Halaman depan menjelaskan isi Colimp.id dan memberi akses sekali klik ke setiap koleksi soal, database medalis, dan alat belajar.',
          en: 'The landing page explains what Colimp.id covers and gives one-click access to every problem collection, the medalist database and the study tools.',
        },
      },
      {
        image: '/projects/colimp/03-onmipa.jpg',
        title: { id: 'Arsip soal ONMIPA', en: 'ONMIPA problem archive' },
        text: {
          id: 'Soal ONMIPA-PT dari 2011 sampai 2026 bisa dipilih per tahun, bidang, tingkat, dan hari lomba. Setiap tahun juga dibuka dengan ringkasan singkat, misalnya ONMIPA 2026 yang diadakan di Universitas Airlangga dengan ITB sebagai juara umum.',
          en: 'ONMIPA-PT problems from 2011 to 2026 can be browsed by year, field, round and day. Each year opens with a short summary, for example that ONMIPA 2026 was held at Universitas Airlangga with ITB as overall champion.',
        },
      },
      {
        image: '/projects/colimp/09-imc.jpg',
        title: { id: 'Arsip soal IMC', en: 'IMC problem archive' },
        text: {
          id: 'Bagian IMC punya empat koleksi. Soal asli IMC tersedia dari 1994 sampai 2026 dan bersumber dari situs resminya. Ada juga soal seleksi nasional IMC Indonesia dari beberapa tahun sejak 2011, ditambah soal pelatnas dan simulasi.',
          en: 'The IMC section has four collections. The original IMC problems cover 1994 to 2026 and come from the official site. There are also Indonesian national selection problems from several years since 2011, plus training camp and mock exam problems.',
        },
      },
      {
        image: '/projects/colimp/04-solusi.jpg',
        title: { id: 'Soal dan pembahasan', en: 'Problems with solutions' },
        text: {
          id: 'Setiap soal ditulis rapi dengan notasi matematika dan diberi label topik. Petunjuk dan pembahasan disembunyikan dulu supaya pembaca bisa mencoba sendiri. Satu soal boleh punya beberapa solusi, dan setiap solusi mencantumkan nama penulisnya.',
          en: 'Every problem is typeset properly and tagged by topic. Hints and solutions stay folded so you can try first. A problem can have several solutions, and each one carries the name of its author.',
        },
      },
      {
        image: '/projects/colimp/10-tambah-solusi.jpg',
        title: { id: 'Menulis solusi sendiri', en: 'Writing your own solution' },
        text: {
          id: 'Tombol "Tambah solusi lain" membuka editor ini. Solusi ditulis dengan LaTeX dan hasilnya langsung terlihat di Live Preview. Setelah dikirim, admin meninjaunya dulu, lalu solusi terbit sebagai alternatif dengan nama penulisnya. Dari fitur inilah lebih dari 350 solusi pengguna terkumpul.',
          en: 'The "Tambah solusi lain" (add another solution) button opens this editor. Solutions are written in LaTeX and rendered right away in the Live Preview. Once sent, an admin reviews them first, then the solution is published as an alternative with the name of its author. This is how more than 350 user solutions have been collected.',
        },
      },
      {
        image: '/projects/colimp/11-upload-soal.jpg',
        title: { id: 'Mengusulkan soal', en: 'Proposing a problem' },
        text: {
          id: 'Pengguna bisa mengusulkan soal untuk koleksi Community Picks dengan pratinjau LaTeX, atau cukup merekomendasikan buku dan arsip soal. Soal dari foto juga bisa diubah ke LaTeX dengan bantuan AI lewat prompt yang sudah disediakan.',
          en: 'Users can propose problems for the Community Picks collection with a LaTeX preview, or simply recommend books and problem archives. A problem from a photo can be turned into LaTeX with AI using a ready-made prompt.',
        },
      },
      {
        image: '/projects/colimp/12-akun.jpg',
        title: { id: 'Akun Personal', en: 'Personal account' },
        text: {
          id: 'Akun cukup dibuat dengan username dan password, tanpa email. Dari sini pengguna bisa memantau solusi yang mereka kirim, mulai dari pending, mendapat feedback admin, sampai terbit. Soal juga bisa disimpan dan disusun menjadi trainlist untuk latihan.',
          en: 'An account only needs a username and a password, no email. From here users can follow the solutions they send, from pending and admin feedback to published. They can also save problems and put them into a trainlist for practice.',
        },
      },
      {
        image: '/projects/colimp/02-medalis.jpg',
        title: { id: 'Database peraih medali', en: 'Medalist database' },
        text: {
          id: 'Semua peraih medali ONMIPA-PT di empat bidang, diurutkan dari emas sampai honourable mention. Peraih nilai tertinggi diberi tanda absolute winner, yang lanjut ke IMC diberi lencana, dan setiap nama serta kampus punya halaman profilnya sendiri. Medali perak saya di 2026 juga tercatat di sini.',
          en: 'Every ONMIPA-PT medalist in four fields, sorted from gold down to honourable mention. The top scorer is marked as absolute winner, those who went on to the IMC get a badge, and every name and university has its own profile. My own silver medal from 2026 is listed here too.',
        },
      },
      {
        image: '/projects/colimp/13-klasemen-tahunan.jpg',
        title: { id: 'Klasemen universitas per tahun', en: 'Yearly university standings' },
        text: {
          id: 'Perolehan medali setiap universitas dalam satu tahun, bisa dipilih per bidang. Urutannya ditentukan jumlah emas lebih dulu, lalu perak dan perunggu. Di 2026, ITB menjadi juara umum dengan 18 medali.',
          en: 'The medal count of every university in a given year, with a filter per field. The order is decided by golds first, then silvers and bronzes. In 2026, ITB was the overall champion with 18 medals.',
        },
      },
      {
        image: '/projects/colimp/14-klasemen-sepanjang-masa.jpg',
        title: { id: 'Klasemen sepanjang masa', en: 'All-time standings' },
        text: {
          id: 'Akumulasi semua tahun sejak 2011. ITB memimpin dengan 74 emas dari total 276 medali, disusul UGM dan UI. Data 2014 yang belum tersedia ditulis apa adanya di halaman ini.',
          en: 'All years combined since 2011. ITB leads with 74 golds out of 276 medals, followed by UGM and UI. The missing 2014 data is stated openly on the page.',
        },
      },
      {
        image: '/projects/colimp/05-random.jpg',
        title: 'Random the Problem',
        text: {
          id: 'Mengambil 1–10 soal acak dari lebih dari 3.200 soal. Pengguna bisa memilih template simulasi babak wilayah atau nasional, atau mengatur sendiri bidang, topik, sumber, dan status pembahasan untuk setiap soal.',
          en: 'Draws 1–10 random problems from the whole collection of more than 3,200. You can pick a simulation template for the regional or national round, or set the field, topic, source and solution status for each slot yourself.',
        },
      },
      {
        image: '/projects/colimp/06-peta-topik.jpg',
        title: { id: 'Peta topik', en: 'Topic map' },
        text: {
          id: 'Heatmap topik ONMIPA-PT matematika dari 2011 sampai 2026, makin gelap berarti makin banyak soal. Nilai dan vektor eigen, kombinatorika dasar, serta ring dan ideal muncul setiap tahun, jadi mahasiswa bisa tahu topik mana yang sebaiknya dipelajari lebih dulu.',
          en: 'A heatmap of ONMIPA-PT mathematics topics from 2011 to 2026, where darker means more problems. Eigenvalues and eigenvectors, basic counting, and rings and ideals show up every year, so students can see which topics to study first.',
        },
      },
      {
        image: '/projects/colimp/07-teorema.jpg',
        title: { id: 'Pustaka teorema', en: 'Theorem library' },
        text: {
          id: 'Ada 36 teorema penting dari lima bidang, masing-masing dengan syarat yang tepat, intuisinya, dan kapan biasanya dipakai. Ada juga halaman berisi 35 masalah matematika terkenal yang belum terpecahkan, tujuh di antaranya Masalah Milenium berhadiah satu juta dolar.',
          en: 'There are 36 key theorems across five fields, each with its exact conditions, the intuition behind it and when it is usually used. Another page lists 35 famous unsolved problems, seven of them Millennium Prize Problems worth a million dollars each.',
        },
      },
      {
        image: '/projects/colimp/08-good-problems.jpg',
        title: 'Good Problems',
        text: {
          id: 'Kumpulan soal pilihan dari buku dan literatur seperti Berkeley Problems in Mathematics dan Putnam, dipisahkan dari ONMIPA dan IMC, dan bisa difilter berdasarkan bidang, sumber, dan topik.',
          en: 'A curated collection of problems from books and literature such as Berkeley Problems in Mathematics and the Putnam, kept separate from ONMIPA and IMC and filterable by field, source and topic.',
        },
      },
    ],
    links: [{ label: { id: 'Kunjungi Colimp.id', en: 'Visit Colimp.id' }, href: 'https://colimp.id' }],
  },

  // ---------------------------------------------------------------- PKL: DEA
  {
    kind: 'Internship',
    title: { id: 'Efisiensi Departemen dengan Data Envelopment Analysis', en: 'Department Efficiency with Data Envelopment Analysis' },
    purpose: {
      id: 'Memenuhi mata kuliah Praktik Kerja Lapangan (PKL) di program studi Matematika.',
      en: 'To complete the internship (PKL) course of my mathematics degree.',
    },
    category: 'Internship',
    context: 'PT Matahari Department Store, Java Mall Semarang',
    year: '2025',
    desc: {
      id: 'Mengukur efisiensi 21 departemen di Matahari Java Mall Semarang dengan Data Envelopment Analysis, lalu menghitung berapa karyawan, diskon, dan luas display yang sebenarnya cukup untuk departemen yang belum efisien.',
      en: 'Measuring the efficiency of 21 departments at Matahari Java Mall Semarang with Data Envelopment Analysis, then working out how much staff, discount and display space the weaker departments actually need.',
    },
    overview: {
      id: [
        'Ini proyek PKL/intern saya di PT Matahari Department Store cabang Java Mall Semarang. Omzet yang besar belum tentu berarti sebuah departemen bekerja efisien, karena bisa saja omzet itu didapat dengan karyawan, diskon, dan ruang yang berlebihan. Karena itu saya membandingkan 21 departemen dengan metode Data Envelopment Analysis, yang menilai seberapa baik setiap departemen mengubah sumber dayanya menjadi hasil dibandingkan departemen lain.',
        'Sumber daya yang dihitung adalah jumlah karyawan, besarnya diskon, dan luas area display. Hasilnya diukur dari omzet, jumlah pengunjung, dan capaian target penjualan. Saya memakai data 2024 tanpa Maret dan April, karena lonjakan belanja saat Ramadan dan Lebaran bisa membuat perbandingannya tidak adil.',
        'Rata-rata efisiensinya sekitar 87%. Kebanyakan pemborosan ternyata bukan karena salah kelola, melainkan karena ukuran departemennya belum pas dengan hasil yang dicapai. Delapan departemen sudah efisien penuh dan bisa jadi contoh, enam cukup menyesuaikan ukurannya, dan tujuh perlu membenahi pemakaian karyawan, diskon, dan ruang. Kalau semua mengikuti targetnya, toko bisa menghemat sekitar Rp1,6 miliar diskon tanpa mengurangi hasil.',
        'Perhitungannya memakai software DEAP 2.1, dan semua tabel di laporan saya gabungkan dalam satu workbook Excel.',
        'Angka rupiah di portofolio ini (omzet, diskon, dan penjualan harian) sudah diganti demi menjaga kerahasiaan data perusahaan. Skor efisiensi, kelas, dan peringkat departemen tetap sama dengan hasil aslinya.',
      ],
      en: [
        'This was my PKL/internship project at PT Matahari Department Store, Java Mall Semarang. High turnover does not automatically mean a department is efficient, since it might be using more staff, discount and space than it needs. So I compared 21 departments with Data Envelopment Analysis, a method that rates how well each department turns its resources into results compared with the others.',
        'The resources are the number of staff, the size of the discounts and the display area. The results are turnover, visitor numbers and sales-target achievement. I used 2024 data without March and April, because the Ramadan and Eid shopping peak would make the comparison unfair.',
        'Average efficiency is around 87%. Most of the waste turns out not to come from poor management but from departments being the wrong size for what they achieve. Eight departments are fully efficient and can serve as examples, six only need to adjust their size, and seven need to rethink how they use staff, discounts and space. If every department met its target, the store could save about Rp1.6 billion of discount without losing results.',
        'The calculations were done in DEAP 2.1, and I combined every table in the report into one Excel workbook.',
        'The rupiah figures in this portfolio (turnover, discounts and daily sales) have been changed to keep the company data confidential. The efficiency scores, classes and ranking of the departments are the same as in the original results.',
      ],
    },
    // Rincian tugas selama PKL/intern: [judul, penjelasan]
    tasks: {
      id: [
        ['Mengenal struktur toko', 'Mempelajari struktur toko yang terbagi menjadi empat divisi dan 24 departemen, termasuk perbedaan antara barang yang dibeli langsung oleh Matahari (direct purchase) dan barang titipan vendor (consignment).'],
        ['Merapikan laporan penjualan harian', 'Merapikan dan menginput laporan penjualan harian ke dalam format Excel yang seragam, sehingga data setiap hari mudah dibaca dan siap diolah.'],
        ['Merekap data per departemen', 'Menyusun laporan harian sepanjang 2024 menjadi rekap per departemen yang mencakup omzet, biaya diskon, jumlah pengunjung, dan capaian target penjualan.'],
        ['Melengkapi data sumber daya', 'Mengumpulkan data jumlah karyawan dan luas area display (gross space) setiap departemen sebagai bahan perhitungan efisiensi.'],
        ['Memeriksa kewajaran data', 'Mengamati pola omzet harian dan menemukan lonjakan besar pada Maret dan April karena Ramadan dan Idul Fitri. Kedua bulan tersebut tidak diikutkan agar penilaian tidak terdistorsi oleh momen musiman.'],
        ['Berdiskusi dengan pihak operasional', 'Berdiskusi dengan pihak operasional toko untuk memahami isi data, termasuk alasan tiga departemen yang omzetnya hampir nol. Ketiganya kemudian dikeluarkan sehingga analisis berfokus pada 21 departemen.'],
        ['Mengukur efisiensi departemen', 'Menghitung skor efisiensi 21 departemen dengan Data Envelopment Analysis model CCR dan BCC di DEAP 2.1, lalu memisahkan apakah ketidakefisienan berasal dari cara pengelolaan atau dari ukuran departemen.'],
        ['Menyusun target perbaikan', 'Menghitung target jumlah karyawan, diskon, dan luas area display bagi departemen yang belum efisien, dengan departemen yang sudah efisien sebagai acuan.'],
        ['Membuat workbook dan dashboard', 'Menggabungkan seluruh data, perhitungan, dan hasil analisis ke dalam satu workbook Excel yang dilengkapi dashboard ringkasan.'],
        ['Melaporkan hasil', 'Menyusun laporan PKL dan mempresentasikannya pada seminar PKL tanggal 19 Mei 2025, dengan nilai akhir A.'],
      ],
      en: [
        ['Learning how the store is organised', 'Studied the store structure of four divisions and 24 departments, including the difference between goods Matahari buys outright (direct purchase) and goods held on consignment from vendors.'],
        ['Tidying the daily sales reports', 'Cleaned up and entered the daily sales reports into one consistent Excel format, so that each day of data was easy to read and ready to process.'],
        ['Building per-department recaps', 'Turned a full year of 2024 daily reports into per-department recaps covering turnover, discount cost, visitor numbers and sales-target achievement.'],
        ['Completing the resource data', 'Collected the number of staff and the display area (gross space) of each department as inputs for the efficiency calculation.'],
        ['Checking the data for anomalies', 'Looked at the daily turnover pattern and found a large spike in March and April because of Ramadan and Eid. Those two months were left out so that seasonal peaks would not distort the results.'],
        ['Discussing the data with store operations', 'Talked with the store operations team to understand the data, including why three departments had almost no turnover. Those three were then excluded, leaving 21 departments in the analysis.'],
        ['Measuring department efficiency', 'Calculated efficiency scores for the 21 departments with Data Envelopment Analysis (CCR and BCC models) in DEAP 2.1, then separated whether inefficiency came from management or from department size.'],
        ['Setting improvement targets', 'Worked out target staff numbers, discounts and display area for the inefficient departments, using the efficient departments as benchmarks.'],
        ['Building the workbook and dashboard', 'Combined all the data, calculations and results into one Excel workbook with a summary dashboard.'],
        ['Reporting the results', 'Wrote the PKL report and presented it at the PKL seminar on 19 May 2025, receiving a final grade of A.'],
      ],
    },
    tools: ['DEAP 2.1', 'Excel'],
    cover: '/projects/pkl-dea/10-dashboard.png',
    gallery: [
      {
        image: '/projects/pkl-dea/01-overview.png',
        title: { id: 'Dibuka seperti laporan penelitian', en: 'Opens like a research report' },
        text: {
          id: 'Halaman pertama workbook dibuat seperti laporan penelitian, berisi ringkasan, tujuan, cara kerja, hasil utama, dan daftar isi. Tampilannya sengaja hitam-putih supaya mirip laporan resmi.',
          en: 'The first sheet of the workbook is laid out like a research report, with a summary, the aim, the method, the main results and a table of contents. It is deliberately black and white to look like a formal report.',
        },
      },
      {
        image: '/projects/pkl-dea/02-daily-sales.png',
        title: { id: 'Memilih periode data', en: 'Choosing the period' },
        text: {
          id: 'Grafik penjualan harian sepanjang 2024 memperlihatkan lonjakan besar di bulan Maret dan April, saat Ramadan dan Lebaran, hampir tiga kali lipat bulan biasa. Karena lonjakan ini dipengaruhi musim, bukan kinerja departemen, kedua bulan itu tidak dipakai dalam perhitungan.',
          en: 'Daily sales across 2024 show a big jump in March and April, during Ramadan and Eid, almost three times a normal month. Because the jump comes from the season rather than from how well departments perform, those two months were left out.',
        },
      },
      {
        image: '/projects/pkl-dea/04-dea-data.png',
        title: { id: 'Data setiap departemen', en: 'Data for each department' },
        text: {
          id: 'Tabel ini berisi data 21 departemen yang dibandingkan, mulai dari jumlah karyawan, diskon, dan luas display, sampai omzet, jumlah pengunjung, dan capaian target. Tiga departemen yang hampir tidak punya penjualan di 2024 tidak diikutkan.',
          en: 'This table holds the data for the 21 departments being compared, from staff, discounts and display area to turnover, visitors and target achievement. Three departments with almost no sales in 2024 were left out.',
        },
      },
      {
        image: '/projects/pkl-dea/05-dea-results.png',
        title: { id: 'Skor efisiensi', en: 'Efficiency scores' },
        text: {
          id: 'Setiap departemen mendapat skor antara 0 dan 100%, dan 100% berarti sudah efisien penuh. Rata-ratanya sekitar 87%. Hampir semua departemen yang belum efisien ternyata terlalu besar untuk hasil yang dicapainya, dan hanya Active Shoes yang justru terlalu kecil.',
          en: 'Every department gets a score between 0 and 100%, where 100% means fully efficient. The average is about 87%. Almost every department that falls short turns out to be too big for what it achieves, and only Active Shoes is too small.',
        },
      },
      {
        image: '/projects/pkl-dea/06-ranking.png',
        title: { id: 'Tiga kelompok departemen', en: 'Three groups of departments' },
        text: {
          id: 'Dari skor tersebut, departemen dibagi menjadi tiga kelompok. Delapan departemen sudah efisien penuh, enam sudah dikelola dengan baik tapi ukurannya belum pas, dan tujuh masih perlu banyak perbaikan. Skor terendah dimiliki departemen Girl dan Infant & Essential.',
          en: 'Based on the scores, the departments fall into three groups. Eight are fully efficient, six are well run but not the right size, and seven still need a lot of improvement. Girl and Infant & Essential have the lowest scores.',
        },
      },
      {
        image: '/projects/pkl-dea/07-slack-targets.png',
        title: { id: 'Target yang lebih hemat', en: 'Leaner targets' },
        text: {
          id: 'Skor efisiensi juga bisa diubah menjadi target yang konkret. Mens Shoes, misalnya, sebenarnya bisa mencapai hasil yang sama dengan sekitar 6 karyawan, bukan 11, dan dengan diskon hampir separuhnya. Kalau semua departemen yang kurang efisien mengikuti targetnya, toko bisa menghemat sekitar Rp1,6 miliar diskon.',
          en: 'The scores can also be turned into concrete targets. Mens Shoes, for example, could reach the same results with about 6 staff instead of 11 and with almost half the discount. If every department that falls short met its target, the store could save about Rp1.6 billion of discount.',
        },
      },
      {
        image: '/projects/pkl-dea/08-dea-model.png',
        title: { id: 'Melihat satu departemen lebih dekat', en: 'A closer look at one department' },
        text: {
          id: 'Di sheet ini kita bisa memilih satu departemen dan melihat dengan departemen mana ia dibandingkan. Infant & Essential, misalnya, dibandingkan dengan Intimate, Local Brand, dan Toys, dan ternyata hanya butuh sekitar 60% sumber dayanya untuk hasil yang sama.',
          en: 'On this sheet you can pick a department and see which departments it is compared with. Infant & Essential, for example, is compared with Intimate, Local Brand and Toys, and turns out to need only about 60% of its resources for the same results.',
        },
      },
      {
        image: '/projects/pkl-dea/09-data-check.png',
        title: { id: 'Memeriksa data', en: 'Checking the data' },
        text: {
          id: 'Data omzet bulanan saya cocokkan lagi dengan catatan penjualan harian. Ternyata data Agustus keliru karena isinya sama dengan Mei. Setelah dibetulkan, skornya hanya berubah sedikit dan tidak ada departemen yang pindah kelompok, jadi kesimpulannya tetap sama.',
          en: 'I checked the monthly turnover against the daily sales records. The August figures turned out to be wrong, a copy of May. After fixing them, the scores barely changed and no department moved group, so the conclusions still hold.',
        },
      },
      {
        image: '/projects/pkl-dea/10-dashboard.png',
        title: 'Dashboard',
        text: {
          id: 'Ringkasan satu halaman untuk manajemen, berisi angka-angka utama, skor setiap departemen dari yang terbaik, jumlah departemen di tiap kelompok, dan berapa diskon yang bisa dihemat.',
          en: 'A one-page summary for management with the headline numbers, every department\'s score from best to worst, the number of departments in each group, and how much discount could be saved.',
        },
      },
      {
        image: '/projects/pkl-dea/11-conclusion.png',
        title: { id: 'Kesimpulan dan rekomendasi', en: 'Conclusion and recommendations' },
        text: {
          id: 'Halaman penutup berisi kesimpulan dan saran untuk setiap kelompok departemen. Departemen yang paling kurang efisien disarankan meninjau jumlah karyawan, diskon, dan pemakaian ruangnya, sedangkan yang sudah dikelola baik cukup menyesuaikan ukurannya. Perlu diingat, efisiensi di sini dibandingkan dengan departemen lain di toko yang sama.',
          en: 'The closing sheet has the conclusions and advice for each group of departments. The least efficient departments should review their staff, discounts and use of space, while the well-run ones only need to adjust their size. Keep in mind that efficiency here is measured against the other departments in the same store.',
        },
      },
    ],
    links: [],
  },

  // ---------------------------------------------------------------- Harga rumah (ML)
  {
    kind: 'Machine Learning',
    title: { id: 'Harga Rumah di Jakarta Selatan', en: 'House Prices in South Jakarta' },
    purpose: {
      id: 'Menyelesaikan salah satu tugas mata kuliah Metode Statistika Multivariat (2024).',
      en: 'An assignment for the Multivariate Statistical Methods course (2024).',
    },
    category: 'Course project',
    context: { id: 'Regresi linear dengan Python · 1.001 listing rumah', en: 'Linear regression in Python · 1,001 house listings' },
    year: '2024',
    desc: {
      id: 'Memperkirakan harga rumah di Jakarta Selatan dari luas tanah, luas bangunan, jumlah kamar, dan garasi dengan regresi linear, dikerjakan di notebook Jupyter.',
      en: 'Estimating house prices in South Jakarta from land area, building area, rooms and garage with linear regression, in a Jupyter notebook.',
    },
    overview: {
      id: [
        'Saya ingin tahu seberapa jauh harga rumah di Jakarta Selatan bisa ditebak hanya dari luas tanah, luas bangunan, jumlah kamar tidur dan kamar mandi, serta ada atau tidaknya garasi. Datanya 1.001 iklan rumah dari dataset publik.',
        'Sebelum mulai, saya membuang 70 iklan yang dobel dan 7 rumah yang lebih mirip kos-kosan. Datanya lalu dibagi dua, sebagian untuk melatih model dan sebagian lagi untuk menguji tebakannya pada rumah yang belum pernah dilihat.',
        'Modelnya regresi linear, salah satu model paling sederhana, karena hasilnya mudah dijelaskan. Misalnya, rumah dengan bangunan 10% lebih luas rata-rata harganya sekitar 6,6% lebih mahal, dan adanya garasi menambah harga sekitar 11%.',
        'Ternyata ukuran rumah yang paling menentukan harga, terutama luas bangunan dan luas tanah. Jumlah kamar hampir tidak berpengaruh kalau luasnya sudah diketahui. Model ini bisa menjelaskan sekitar 77% perbedaan harga antar rumah, tapi tebakannya biasanya masih meleset sekitar 24%, karena data lokasi rumahnya tidak tersedia.',
      ],
      en: [
        'I wanted to see how well you can guess the price of a house in South Jakarta just from its land area, building area, number of bedrooms and bathrooms, and whether it has a garage. The data is 1,001 house listings from a public dataset.',
        'First I removed 70 duplicate listings and 7 houses that looked more like boarding houses. Then the data was split in two, one part to train the model and the other to test its guesses on houses it had never seen.',
        'The model is linear regression, one of the simplest models there is, because its results are easy to explain. For example, a house with 10% more building area costs about 6.6% more on average, and a garage adds about 11%.',
        'It turns out size matters most, especially building area and land area. The number of rooms hardly matters once you know the size. The model explains about 77% of the price differences between houses, but its guesses are still usually around 24% off, because the data has no information about location.',
      ],
    },
    tools: ['Python', 'pandas', 'scikit-learn'],
    cover: '/projects/harga-rumah/06-prediksi.png',
    gallery: [
      {
        image: '/projects/harga-rumah/01-notebook.png',
        title: 'Notebook',
        text: {
          id: 'Semua pekerjaan ada di satu notebook Jupyter, mulai dari membaca data, merapikan kolom, sampai membersihkan data yang tidak wajar. Setiap langkah diberi penjelasan singkat dalam bahasa Indonesia.',
          en: 'All the work is in one Jupyter notebook, from reading the data and tidying the columns to cleaning out odd entries. Each step has a short explanation in Indonesian.',
        },
      },
      {
        image: '/projects/harga-rumah/02-distribusi.png',
        title: { id: 'Harga yang timpang', en: 'Very uneven prices' },
        text: {
          id: 'Kebanyakan rumah harganya di bawah Rp20 miliar, tapi ada beberapa yang sampai ratusan miliar. Karena bedanya sangat jauh, harga diubah ke skala logaritma supaya rumah-rumah yang sangat mahal tidak mengacaukan model.',
          en: 'Most houses cost less than Rp20 billion, but a few reach hundreds of billions. Because the gap is so large, prices were put on a logarithmic scale so the very expensive houses would not throw the model off.',
        },
      },
      {
        image: '/projects/harga-rumah/03-luas-vs-harga.png',
        title: { id: 'Luas dibandingkan harga', en: 'Size against price' },
        text: {
          id: 'Grafik ini menunjukkan di mana rumah paling banyak berkumpul, makin gelap berarti makin banyak rumah. Terlihat jelas bahwa makin luas tanah dan bangunannya, makin mahal pula harganya, dan polanya cukup rapi untuk ditangkap model sederhana.',
          en: 'This chart shows where most houses sit, with darker meaning more houses. It is clear that the bigger the land and building, the higher the price, and the pattern is tidy enough for a simple model to pick up.',
        },
      },
      {
        image: '/projects/harga-rumah/04-korelasi.png',
        title: { id: 'Hubungan antar-variabel', en: 'How the variables relate' },
        text: {
          id: 'Angka di tabel ini menunjukkan seberapa kuat dua hal saling berkaitan, dari 0 sampai 1. Luas tanah dan luas bangunan paling erat hubungannya dengan harga (sekitar 0,85), sedangkan jumlah kamar dan garasi jauh lebih lemah.',
          en: 'The numbers in this table show how strongly two things move together, from 0 to 1. Land area and building area are most closely linked to price (about 0.85), while the number of rooms and having a garage matter much less.',
        },
      },
      {
        image: '/projects/harga-rumah/05-outlier.png',
        title: { id: 'Rumah dengan harga tidak wajar', en: 'Houses with unusual prices' },
        text: {
          id: 'Beberapa rumah punya harga per meter yang jauh lebih murah atau lebih mahal dari kebanyakan rumah. Saya sempat mencoba membuangnya, tapi ternyata tebakan model tidak jadi lebih baik. Jadi semua rumah tetap dipakai, dan modelnya tetap sederhana.',
          en: 'A few houses have a price per square metre far below or above most others. I tried removing them, but the model\'s guesses did not get any better. So every house stayed in, and the model stayed simple.',
        },
      },
      {
        image: '/projects/harga-rumah/06-prediksi.png',
        title: { id: 'Menguji tebakan model', en: 'Testing the model\'s guesses' },
        text: {
          id: 'Di grafik kiri, setiap titik adalah satu rumah yang belum pernah dilihat model. Makin dekat titiknya ke garis putus-putus, makin tepat tebakannya. Kebanyakan titik mengikuti garis itu, dan separuh tebakan meleset tidak lebih dari 24% dari harga sebenarnya.',
          en: 'In the left chart, each dot is a house the model had never seen. The closer a dot is to the dashed line, the better the guess. Most dots follow the line, and half of the guesses are within 24% of the real price.',
        },
      },
    ],
    links: [{ label: { id: 'Baca notebook-nya', en: 'Read the notebook' }, href: 'projects/harga-rumah/notebook.html' }],
  },

  // ---------------------------------------------------------------- Telco churn (Excel)
  {
    kind: 'Data Analysis',
    title: 'Telco Customer Churn',
    purpose: {
      id: 'Belajar dan melatih alur kerja analisis data secara utuh, dari data mentah sampai rekomendasi, hanya dengan Excel.',
      en: 'To learn and practise the full data-analysis workflow, from raw data to recommendations, using nothing but Excel.',
    },
    category: 'Personal',
    context: { id: 'Analisis menyeluruh di Excel · dataset publik (IBM, Kaggle)', en: 'End-to-end analysis in Excel · public dataset (IBM, Kaggle)' },
    year: '2026',
    desc: {
      id: 'Kenapa pelanggan perusahaan telekomunikasi berhenti berlangganan? Analisis 7.043 pelanggan yang seluruhnya dikerjakan di Excel, dari data mentah sampai dashboard dan rekomendasi.',
      en: 'Why do customers of a telecom company leave? An analysis of 7,043 customers done entirely in Excel, from raw data to a dashboard and recommendations.',
    },
    overview: {
      id: [
        'Sebuah perusahaan telekomunikasi kehilangan banyak pelanggan, dan proyek ini mencari tahu pelanggan seperti apa yang paling mungkin berhenti, berapa pendapatan yang hilang, serta di mana tim retensi sebaiknya fokus. Seluruh analisisnya dikerjakan di Microsoft Excel, mulai dari data mentah sampai saran.',
        'Datanya dataset contoh dari IBM yang tersedia di Kaggle, berisi 7.043 pelanggan perusahaan telekomunikasi fiktif beserta data diri, layanan yang dipakai, jenis kontrak, cara bayar, dan apakah mereka berhenti. Semua angka di workbook dihitung langsung dengan rumus Excel, jadi setiap hasil bisa dilacak sampai ke data aslinya.',
        'Hasilnya, sekitar 1 dari 4 pelanggan berhenti (26,5%), dan mereka menyumbang 30,5% pendapatan bulanan. Pelanggan yang paling mudah berhenti adalah yang berlangganan bulanan, yang baru di tahun pertama, pengguna internet fiber optic, dan yang membayar dengan electronic check. Kalau keempat ciri itu ada sekaligus, 71% di antaranya berhenti.',
      ],
      en: [
        'A telecom company is losing customers, and this project looks at which customers are most likely to leave, how much revenue is lost, and where the retention team should focus. The whole analysis is done in Microsoft Excel, from raw data to recommendations.',
        'The data is an IBM sample dataset available on Kaggle, covering 7,043 customers of a fictional telecom company with their details, services, contract type, payment method and whether they left. Every number in the workbook is worked out with Excel formulas, so each result can be traced back to the raw data.',
        'About 1 in 4 customers left (26.5%), and they made up 30.5% of monthly revenue. The customers most likely to leave are those on monthly contracts, those in their first year, fiber optic users and those paying by electronic check. When all four apply at once, 71% of them leave.',
      ],
    },
    tools: ['Excel'],
    cover: '/projects/churn/08-dashboard.png',
    gallery: [
      {
        image: '/projects/churn/01-overview.png',
        title: { id: 'Angka utama dan rencana', en: 'Headline numbers and the plan' },
        text: {
          id: 'Halaman pertama langsung menampilkan lima angka terpenting, lalu pertanyaan yang ingin dijawab dan enam langkah pengerjaannya, dari memahami masalah sampai memberi saran.',
          en: 'The first sheet leads with the five most important numbers, then the question being answered and the six steps of the work, from understanding the problem to giving advice.',
        },
      },
      {
        image: '/projects/churn/02-raw-data.png',
        title: { id: 'Data mentah, apa adanya', en: 'Raw data, untouched' },
        text: {
          id: 'Data aslinya disimpan apa adanya di sheet tersendiri, supaya setiap perubahan setelahnya bisa dilacak. Setiap baris berisi satu pelanggan, lengkap dengan data diri, layanan, kontrak, cara bayar, tagihan, dan apakah ia berhenti.',
          en: 'The original data is kept untouched on its own sheet, so every later change can be traced. Each row is one customer, with their details, services, contract, payment method, charges and whether they left.',
        },
      },
      {
        image: '/projects/churn/03-blank-totalcharges.png',
        title: { id: 'Data yang kosong', en: 'Blank values' },
        text: {
          id: 'Ada sebelas pelanggan yang total tagihannya kosong. Setelah diperiksa, ternyata mereka semua pelanggan baru yang belum pernah ditagih, jadi nilainya memang nol, bukan data yang hilang.',
          en: 'Eleven customers have a blank total charge. A closer look shows they are all brand-new customers who have never been billed, so the value really is zero rather than missing.',
        },
      },
      {
        image: '/projects/churn/04-cleaning-log.png',
        title: { id: 'Catatan pembersihan data', en: 'Cleaning log' },
        text: {
          id: 'Setiap pemeriksaan data dicatat di sini, misalnya apakah ada pelanggan ganda, data kosong, atau nilai yang aneh. Di sebelahnya tertulis apa yang saya lakukan untuk memperbaikinya, jadi prosesnya mudah diperiksa ulang.',
          en: 'Every data check is recorded here, such as whether there are duplicate customers, blank values or odd numbers. Next to each one is what I did to fix it, so the process is easy to review.',
        },
      },
      {
        image: '/projects/churn/05-clean-data.png',
        title: { id: 'Data bersih, siap dianalisis', en: 'Clean data, ready for analysis' },
        text: {
          id: 'Di sheet ini data yang sudah diperbaiki siap dipakai. Saya juga menambah beberapa kolom bantu untuk mengelompokkan pelanggan berdasarkan lama berlangganan dan besar tagihan, supaya analisisnya lebih mudah. Kolom tambahan ditandai dengan judul berwarna toska.',
          en: 'On this sheet the corrected data is ready to use. I also added a few helper columns that group customers by how long they have subscribed and how big their bill is, to make the analysis easier. The added columns have teal headers.',
        },
      },
      {
        image: '/projects/churn/06-analysis.png',
        title: { id: 'Dari mana churn berasal?', en: 'Where does churn come from?' },
        text: {
          id: 'Dari 7.043 pelanggan, 1.869 berhenti, atau sekitar 1 dari 4. Pelanggan yang berhenti rata-rata baru 18 bulan berlangganan, sementara yang bertahan rata-rata sudah 37 bulan. Tingkat berhenti paling tinggi ada pada pelanggan kontrak bulanan, pelanggan di tahun pertama, pengguna fiber optic, dan yang membayar dengan electronic check, semuanya di atas 40%.',
          en: 'Of 7,043 customers, 1,869 left, about 1 in 4. Those who left had subscribed for 18 months on average, while those who stayed averaged 37. The highest churn is among monthly-contract customers, first-year customers, fiber optic users and those paying by electronic check, all above 40%.',
        },
      },
      {
        image: '/projects/churn/07-contract-tenure.png',
        title: { id: 'Menggabungkan faktor', en: 'Combining the factors' },
        text: {
          id: 'Kalau dua faktor dilihat bersamaan, perbedaannya makin jelas. Separuh pelanggan kontrak bulanan di tahun pertama berhenti, sedangkan pelanggan kontrak dua tahun hampir tidak ada yang pergi. Pada 631 pelanggan yang punya empat ciri paling berisiko sekaligus, 71% di antaranya berhenti.',
          en: 'Looking at two factors together makes the difference even clearer. Half of first-year monthly-contract customers left, while almost no two-year customers did. Among the 631 customers with all four risk traits at once, 71% left.',
        },
      },
      {
        image: '/projects/churn/08-dashboard.png',
        title: 'Dashboard',
        text: {
          id: 'Ringkasan satu halaman untuk manajer, berisi lima angka utama dan grafik tingkat berhenti berdasarkan jenis kontrak, lama berlangganan, layanan internet, cara bayar, bantuan teknis, dan besar tagihan. Grafiknya otomatis ikut berubah kalau datanya diperbarui.',
          en: 'A one-page summary for a manager, with five headline numbers and charts of churn by contract type, tenure, internet service, payment method, tech support and bill size. The charts update automatically when the data changes.',
        },
      },
      {
        image: '/projects/churn/09-conclusion.png',
        title: { id: 'Kesimpulan dan rekomendasi', en: 'Conclusion and recommendations' },
        text: {
          id: 'Halaman terakhir berisi enam temuan utama dan lima saran untuk mengurangi pelanggan yang berhenti, misalnya menawarkan kontrak yang lebih panjang sejak awal, mendampingi pelanggan di tahun pertama, dan memberi insentif untuk pembayaran otomatis. Karena datanya dari perusahaan fiktif dan hanya satu periode, hasilnya menunjukkan pola, bukan sebab yang pasti.',
          en: 'The last sheet has six key findings and five suggestions for keeping customers, such as offering longer contracts early, supporting customers in their first year and rewarding automatic payment. Since the data comes from a fictional company and a single period, it shows patterns rather than definite causes.',
        },
      },
    ],
    links: [
      { label: { id: 'Unduh workbook Excel', en: 'Download the Excel workbook' }, href: 'projects/churn/analisis-churn-telco.xlsx' },
      { label: { id: 'Dataset di Kaggle', en: 'Dataset on Kaggle' }, href: 'https://www.kaggle.com/datasets/blastchar/telco-customer-churn' },
    ],
  },

  // ---------------------------------------------------------------- Dashboard Power BI
  {
    kind: 'Data Analysis',
    title: { id: 'Dashboard Penjualan dan Profit', en: 'Sales and Profit Dashboard' },
    purpose: {
      id: 'Melatih kemampuan Power BI, mulai dari merapikan data dan membuat perhitungan sampai merancang dashboard yang mudah dibaca.',
      en: 'To practise Power BI, from cleaning data and building calculations to designing a dashboard that is easy to read.',
    },
    category: 'Personal',
    context: { id: 'Dashboard Power BI · data sampel resmi Microsoft', en: 'Power BI dashboard · official Microsoft sample data' },
    year: '2026',
    desc: {
      id: 'Dashboard Power BI dua halaman untuk melihat dari mana profit datang dan seberapa besar diskon memangkas margin.',
      en: 'A two-page Power BI dashboard on where the profit comes from and how much discounting cuts into the margin.',
    },
    overview: {
      id: [
        'Dashboard ini menjawab pertanyaan yang biasa muncul di rapat penjualan, misalnya berapa yang terjual, produk dan negara mana yang paling menguntungkan, dan apakah diskon yang diberikan sebanding dengan hasilnya. Datanya contoh data keuangan dari Microsoft, berisi 700 transaksi dari September 2013 sampai Desember 2014 di lima negara.',
        'Datanya saya rapikan dan terjemahkan ke bahasa Indonesia, lalu saya susun supaya bisa dilihat per bulan. Semua angkanya dihitung otomatis, jadi tampilan dashboard langsung berubah setiap kali kita memilih tahun, segmen, atau negara tertentu.',
        'Secara keseluruhan, keuntungannya sekitar 14% dari penjualan. Tapi makin besar diskonnya, makin kecil keuntungan yang tersisa, dari 22% tanpa diskon sampai tinggal 9% pada diskon tinggi. Pelanggan pemerintah menyumbang sekitar dua pertiga keuntungan, sedangkan pelanggan korporasi justru merugi, terutama saat diberi diskon sedang atau tinggi.',
      ],
      en: [
        'This dashboard answers the questions that tend to come up in a sales meeting, such as how much was sold, which products and countries make the most money, and whether the discounts pay off. The data is a Microsoft sample of financial data, with 700 transactions from September 2013 to December 2014 across five countries.',
        'I cleaned the data and translated it into Indonesian, then arranged it so it can be viewed month by month. Every number is calculated automatically, so the dashboard updates as soon as you pick a year, segment or country.',
        'Overall, profit is about 14% of sales. But the bigger the discount, the less profit is left, from 22% with no discount down to 9% at a high discount. Government customers bring in about two thirds of the profit, while enterprise customers actually lose money, especially when they get medium or high discounts.',
      ],
    },
    tools: ['Power BI', 'Power Query', 'DAX'],
    gallery: [
      {
        image: '/projects/powerbi/01-ringkasan.png',
        title: { id: 'Halaman ringkasan', en: 'Summary page' },
        text: {
          id: 'Halaman pertama memberi gambaran cepat lewat lima angka utama, tren penjualan dan profit per bulan, serta profit per segmen, negara, dan produk. Penjualan memuncak pada Oktober dan Desember 2014, sekitar $12 juta per bulan. Prancis dan Jerman memberi profit terbesar, dan Paseo jadi produk paling menguntungkan ($4,8 juta). Tiga filter di kanan atas (tahun, segmen, negara) mengubah semua visual sekaligus.',
          en: 'The first page gives the quick picture with five headline numbers, the monthly sales and profit trend, and profit by segment, country and product. Sales peaked in October and December 2014 at around $12 million a month. France and Germany bring in the most profit, and Paseo is the most profitable product ($4.8 million). The three filters at the top right (year, segment, country) change every visual at once.',
        },
      },
      {
        image: '/projects/powerbi/02-diskon.png',
        title: { id: 'Diskon dan profit', en: 'Discounts and profit' },
        text: {
          id: 'Halaman kedua khusus membahas diskon. Makin besar diskonnya, makin kecil keuntungan yang tersisa. Masalah terbesar ada di pelanggan korporasi, yang keuntungannya sudah tipis tanpa diskon dan justru merugi begitu diberi diskon sedang atau tinggi. Total kerugiannya $777 ribu, jadi diskon besar untuk pelanggan korporasi sebaiknya dibatasi.',
          en: 'The second page is all about discounts. The bigger the discount, the less profit is left. The biggest problem is enterprise customers, whose profit is already thin without a discount and turns into a loss with a medium or high one. The losses add up to $777 thousand, so big discounts for enterprise customers should be limited.',
        },
      },
      {
        image: '/projects/powerbi/03-power-query.png',
        title: { id: 'Menyiapkan data', en: 'Preparing the data' },
        text: {
          id: 'Sebelum dibuat dashboard, data mentahnya saya rapikan dulu di Power Query. Nama kolom dirapikan, istilah bahasa Inggris diterjemahkan ke bahasa Indonesia, dan kelompok diskon diurutkan dari tanpa diskon sampai diskon tinggi. Setiap langkah tercatat, jadi mudah diulang kalau datanya diperbarui.',
          en: 'Before building the dashboard I cleaned the raw data in Power Query. Column names were tidied up, English terms translated into Indonesian, and the discount levels put in order from none to high. Every step is recorded, so it is easy to repeat when the data is updated.',
        },
      },
    ],
    links: [
      { label: { id: 'Dataset dari Microsoft', en: 'Dataset from Microsoft' }, href: 'https://learn.microsoft.com/en-us/power-bi/create-reports/sample-financial-download' },
    ],
  },

  // ---------------------------------------------------------------- Sarang walet (computer vision)
  {
    kind: 'Machine Learning',
    title: { id: 'Klasifikasi Jenis Sarang Walet', en: 'Swiftlet Nest Classification' },
    purpose: {
      id: 'Tugas mata kuliah Pemodelan Matematika (2025).',
      en: 'An assignment for the Mathematical Modelling course (2025).',
    },
    category: 'Course project',
    context: { id: 'Klasifikasi gambar dengan PyTorch · 250 foto sarang', en: 'Image classification with PyTorch · 250 nest photos' },
    year: '2025',
    desc: {
      id: 'Model AI yang menebak jenis sarang walet mentah dari fotonya, apakah bulu berat, sedang, atau ringan, dan benar pada 92% foto uji.',
      en: 'An AI model that grades raw swiftlet nests from a photo as heavy, medium or light feathers, and gets 92% of the test photos right.',
    },
    overview: {
      id: [
        'Sarang walet mentah dibedakan dari banyaknya bulu yang menempel, karena makin banyak bulu makin lama pula membersihkannya. Tugas saya membuat model yang bisa menebak jenis sarang dari fotonya, apakah bulu berat, bulu sedang, atau bulu ringan.',
        'Sebelum mulai, foto-fotonya saya periksa dulu. Dari 288 foto, 38 ternyata dobel. Kalau dibiarkan, model bisa terlihat lebih pintar dari aslinya karena diuji dengan foto yang sudah pernah ia lihat. Setelah dibersihkan tersisa 250 foto, dan 50 di antaranya saya simpan khusus untuk ujian akhir.',
        'Modelnya memakai ResNet18, model pengenal gambar yang sudah lebih dulu dilatih dengan lebih dari sejuta foto. Karena sudah terbiasa mengenali bentuk, tekstur, dan pola, model ini cukup diajari sedikit lagi untuk membedakan banyaknya bulu. Cara ini cocok untuk data yang sedikit seperti ini, dan modelnya bisa dilatih di laptop biasa tanpa kartu grafis khusus.',
        'Sebagai pembanding, saya juga mencoba cara yang lebih sederhana, yaitu menghitung seberapa banyak bagian gelap (bulu) di foto. Cara itu hanya benar sekitar 68%, sedangkan ResNet18 yang sudah disesuaikan benar sekitar 85% saat dicoba berulang kali pada bagian data yang berbeda.',
        'Pada ujian akhir dengan 50 foto, model menebak benar 46 foto (92%). Kesalahannya hanya terjadi di antara jenis yang berdekatan, misalnya bulu berat dikira bulu sedang, dan bulu berat tidak pernah tertukar dengan bulu ringan.',
      ],
      en: [
        'Raw swiftlet nests are graded by how many feathers are stuck to them, because more feathers means more time spent cleaning. My task was to build a model that guesses the grade from a photo, heavy, medium or light feathers.',
        'First I checked the photos. Of the 288 photos, 38 were duplicates. Left in, they would make the model look smarter than it is, because it would be tested on photos it had already seen. After cleaning there were 250 photos, and I kept 50 of them aside for the final test.',
        'The model is ResNet18, an image-recognition model that has already been trained on more than a million photos. Because it already knows how to recognise shapes, textures and patterns, it only needs a little extra training to tell feather levels apart. This works well for a small dataset like this one, and the model can be trained on an ordinary laptop without a special graphics card.',
        'For comparison I also tried a simpler approach, measuring how much of the nest is dark (feathers). That was only right about 68% of the time, while the adapted ResNet18 was right about 85% of the time when tested repeatedly on different parts of the data.',
        'In the final test with 50 photos, the model got 46 right (92%). Its mistakes were only between neighbouring grades, for example heavy mistaken for medium, and heavy was never confused with light.',
      ],
    },
    tools: ['Python', 'PyTorch', 'scikit-learn'],
    cover: '/projects/sarang-walet/02-sampel.png',
    gallery: [
      {
        image: '/projects/sarang-walet/01-notebook.png',
        title: 'Notebook',
        text: {
          id: 'Semua pekerjaan ada di satu notebook Jupyter, mulai dari membaca foto, mencari foto yang dobel, sampai melihat contoh-contohnya. Setiap langkah diberi penjelasan singkat dalam bahasa Indonesia.',
          en: 'All the work is in one Jupyter notebook, from reading the photos and finding duplicates to looking at examples. Each step has a short explanation in Indonesian.',
        },
      },
      {
        image: '/projects/sarang-walet/02-sampel.png',
        title: { id: 'Tiga jenis sarang', en: 'Three grades of nest' },
        text: {
          id: 'Enam contoh dari setiap jenis. Bedanya sudah terlihat sekilas. Sarang bulu berat (BB) penuh bercak gelap, bulu ringan (BR) hampir bersih, dan bulu sedang (BS) ada di tengah-tengah.',
          en: 'Six examples of each grade. The difference is visible at a glance. Heavy-feather nests (BB) are full of dark specks, light ones (BR) are almost clean, and medium ones (BS) are in between.',
        },
      },
      {
        image: '/projects/sarang-walet/03-proporsi-bulu.png',
        title: { id: 'Menghitung banyaknya bulu', en: 'Measuring the feathers' },
        text: {
          id: 'Cara paling sederhana adalah menghitung berapa persen bagian sarang yang berwarna gelap, karena bagian gelap itu kebanyakan bulu. Rata-ratanya memang sesuai jenisnya, sekitar 26% untuk bulu berat, 18% untuk bulu sedang, dan 7% untuk bulu ringan. Tapi banyak sarang yang angkanya mirip, jadi cara ini saja belum cukup akurat.',
          en: 'The simplest approach is to measure what share of the nest is dark, since the dark parts are mostly feathers. The averages do match the grades, about 26% for heavy, 18% for medium and 7% for light. But many nests have similar numbers, so this alone is not accurate enough.',
        },
      },
      {
        image: '/projects/sarang-walet/04-evaluasi.png',
        title: { id: 'Hasil ujian akhir', en: 'Final test results' },
        text: {
          id: 'Grafik kiri menunjukkan model makin jarang salah selama dilatih. Tabel di kanan merangkum hasil ujian dengan 50 foto, dan 46 di antaranya ditebak benar. Empat foto yang salah semuanya tertukar dengan jenis yang berdekatan.',
          en: 'The left chart shows the model making fewer mistakes as it trains. The table on the right sums up the test with 50 photos, 46 of which were guessed correctly. The four wrong ones were all mixed up with a neighbouring grade.',
        },
      },
      {
        image: '/projects/sarang-walet/05-salah-tebak.png',
        title: { id: 'Melihat kesalahannya', en: 'Looking at the mistakes' },
        text: {
          id: 'Empat foto yang salah memang sulit dibedakan, karena bulunya tipis dan menyebar, dan modelnya sendiri juga ragu. Karena itu saya menyarankan agar tebakan yang kurang yakin diperiksa ulang oleh orang.',
          en: 'The four wrong photos are genuinely hard to call, with thin, scattered feathers, and the model itself was unsure. So I suggest having a person double-check the guesses the model is not confident about.',
        },
      },
    ],
    links: [{ label: { id: 'Baca notebook-nya', en: 'Read the notebook' }, href: 'projects/sarang-walet/notebook.html' }],
  },

  // ---------------------------------------------------------------- COVID SIR
  {
    kind: 'Modelling',
    title: { id: 'Model SIR untuk Gelombang Delta COVID-19', en: 'SIR Model of the COVID-19 Delta Wave' },
    purpose: {
      id: 'Tugas mata kuliah Pemodelan Matematika (2025).',
      en: 'An assignment for the Mathematical Modelling course (2025).',
    },
    category: 'Course project',
    context: { id: 'Persamaan diferensial dengan Python · data Johns Hopkins', en: 'Differential equations in Python · Johns Hopkins data' },
    year: '2025',
    desc: {
      id: 'Mencocokkan model epidemi SIR ke kasus harian gelombang Delta di Indonesia tahun 2021, lalu menguji seberapa jauh model ini bisa dipercaya untuk meramal.',
      en: 'Fitting an SIR epidemic model to Indonesia\'s daily cases in the 2021 Delta wave, then testing how far it can be trusted for forecasting.',
    },
    overview: {
      id: [
        'Model SIR membagi penduduk menjadi tiga kelompok, yaitu yang masih bisa tertular, yang sedang sakit, dan yang sudah sembuh, lalu menghitung bagaimana orang berpindah dari satu kelompok ke kelompok lain. Di proyek ini model itu saya coba pada data kasus harian COVID-19 di Indonesia selama gelombang Delta, Mei sampai Oktober 2021.',
        'Saya memilih model ini karena sederhana dan setiap angkanya punya arti yang jelas, seperti seberapa cepat penyakit menular dan berapa lama seseorang bisa menularkan. Dari situ bisa dihitung R₀, yaitu rata-rata jumlah orang yang tertular dari satu penderita di awal wabah.',
        'Model ini bisa mengikuti naik-turunnya gelombang Delta dengan cukup baik, dan hasilnya R₀ sekitar 1,5. Artinya, di awal gelombang satu orang yang sakit rata-rata menularkan ke satu sampai dua orang lain.',
        'Yang paling menarik justru batasannya. Angka R₀ ternyata sangat bergantung pada asumsi berapa lama orang bisa menularkan. Selain itu, kalau model hanya diberi data sebelum puncak, tebakannya tentang kapan dan setinggi apa puncak akan terjadi meleset sangat jauh. Jadi model ini lebih cocok untuk memahami gelombang yang sudah lewat daripada untuk meramal.',
      ],
      en: [
        'The SIR model splits a population into three groups, people who can still catch the disease, people who are sick, and people who have recovered, and works out how people move from one group to the next. In this project I applied it to Indonesia\'s daily COVID-19 cases during the Delta wave, from May to October 2021.',
        'I chose this model because it is simple and each number has a clear meaning, such as how fast the disease spreads and how long someone stays infectious. From those you can work out R₀, the average number of people one sick person infects at the start of an outbreak.',
        'The model follows the rise and fall of the Delta wave quite well, and gives an R₀ of about 1.5. In other words, at the start of the wave one sick person passed the virus on to one or two others on average.',
        'The most interesting part turned out to be the limits. R₀ depends heavily on how long people are assumed to stay infectious. And when the model only sees data from before the peak, its guess of when the peak comes and how high it gets is wildly off. So the model is better for understanding a wave after it has happened than for forecasting.',
      ],
    },
    tools: ['Python', 'SciPy', 'pandas'],
    cover: '/projects/covid-sir/03-model-sir.png',
    gallery: [
      {
        image: '/projects/covid-sir/01-notebook.png',
        title: 'Notebook',
        text: {
          id: 'Notebook dibuka dengan penjelasan model SIR dan arti setiap angkanya, lalu mengubah data jumlah kasus total menjadi kasus baru per hari.',
          en: 'The notebook opens with an explanation of the SIR model and what each number means, then turns the running case totals into new cases per day.',
        },
      },
      {
        image: '/projects/covid-sir/02-kasus-harian.png',
        title: { id: 'Memilih gelombang', en: 'Choosing the wave' },
        text: {
          id: 'Indonesia mengalami dua gelombang besar, Delta pada Juli 2021 dengan puncak sekitar 50 ribu kasus per hari, dan Omicron pada Februari 2022 dengan sekitar 56 ribu. Saat Omicron datang, sebagian besar penduduk sudah divaksin atau pernah terinfeksi, sehingga asumsi SIR sederhana kurang cocok. Karena itu model difokuskan ke gelombang Delta.',
          en: 'Indonesia had two large waves, Delta in July 2021 peaking at around 50,000 cases a day, and Omicron in February 2022 at around 56,000. By the time Omicron arrived most people had been vaccinated or infected, so the simple SIR assumptions no longer fit well. That is why the model focuses on the Delta wave.',
        },
      },
      {
        image: '/projects/covid-sir/03-model-sir.png',
        title: { id: 'Model dibandingkan data', en: 'Model against data' },
        text: {
          id: 'Garis merah adalah hasil model, sedangkan area abu-abu adalah data asli. Keduanya cukup mirip, dan total kasusnya hampir sama, sekitar 2,5 juta. Puncak data asli sedikit lebih tinggi dan lebih cepat, kemungkinan karena PPKM Darurat yang mulai 3 Juli. Grafik kanan menunjukkan perpindahan penduduk dari kelompok yang bisa tertular ke kelompok yang sudah sembuh.',
          en: 'The red line is the model and the grey area is the real data. They are quite close, and the total number of cases is almost the same, about 2.5 million. The real peak is slightly higher and earlier, probably because of the emergency restrictions (PPKM Darurat) from 3 July. The right chart shows people moving from the group that can still catch the virus to the group that has recovered.',
        },
      },
      {
        image: '/projects/covid-sir/04-proyeksi.png',
        title: { id: 'Bisakah model meramal puncak?', en: 'Can the model forecast the peak?' },
        text: {
          id: 'Model saya coba latih hanya dengan data sampai 5 Juli, sebelum puncak terjadi. Hasilnya, model meramal puncak di akhir Oktober dengan 1,28 juta kasus per hari, padahal kenyataannya puncak terjadi 10 hari kemudian dengan sekitar 50 ribu kasus. Ini menunjukkan bahwa model sederhana seperti ini berbahaya kalau dipakai untuk meramal dari data awal.',
          en: 'I trained the model only on data up to 5 July, before the peak. It then forecast a peak in late October with 1.28 million cases a day, while the real peak came just 10 days later at about 50,000. It shows that a simple model like this is risky to use for forecasting from early data.',
        },
      },
    ],
    links: [{ label: { id: 'Baca notebook-nya', en: 'Read the notebook' }, href: 'projects/covid-sir/notebook.html' }],
  },

  // ---------------------------------------------------------------- K-Means
  {
    kind: 'Machine Learning',
    title: { id: 'Segmentasi Pelanggan dengan K-Means', en: 'Customer Segmentation with K-Means' },
    purpose: {
      id: 'Tugas mata kuliah Metode Statistika Multivariat (2024).',
      en: 'An assignment for the Multivariate Statistical Methods course (2024).',
    },
    category: 'Course project',
    context: { id: 'Clustering dengan Python · 440 pelanggan grosir (Kaggle)', en: 'Clustering in Python · 440 wholesale customers (Kaggle)' },
    year: '2024',
    desc: {
      id: 'Mengelompokkan pelanggan distributor grosir berdasarkan pola belanjanya dengan K-means. Tanpa melihat label, kelompok yang terbentuk 86% cocok dengan jenis pelanggannya.',
      en: 'Grouping a wholesale distributor\'s customers by spending pattern with K-means. Without seeing any labels, the groups match the customer type 86% of the time.',
    },
    overview: {
      id: [
        'Sebuah distributor grosir di Portugal punya 440 pelanggan yang belanjanya berbeda-beda, mulai dari produk segar, susu, dan bahan makanan kemasan sampai produk beku, deterjen, dan kertas. Saya ingin tahu apakah pelanggan ini bisa dikelompokkan secara alami hanya dari pola belanjanya.',
        'Saya memakai K-means, cara pengelompokan yang menaruh pelanggan dengan pola belanja mirip ke kelompok yang sama. Sebelumnya, angka belanjanya disesuaikan dulu supaya beberapa pelanggan yang belanjanya sangat besar tidak mendominasi hasil.',
        'Hasil terbaik didapat dengan dua kelompok, yaitu pembeli bahan segar dan pembeli kebutuhan toko. Menariknya, saat dicocokkan dengan jenis usaha pelanggannya, 86% hasilnya sesuai. Kelompok pertama kebanyakan hotel, restoran, dan kafe, sedangkan kelompok kedua kebanyakan toko retail, padahal informasi jenis usaha itu tidak pernah saya berikan ke model.',
      ],
      en: [
        'A wholesale distributor in Portugal has 440 customers who spend very differently, from fresh food, milk and groceries to frozen goods, detergents and paper. I wanted to see whether these customers fall into natural groups based on their spending alone.',
        'I used K-means, a method that puts customers with similar spending patterns into the same group. Before that, the spending figures were adjusted so a few very big customers would not dominate the result.',
        'The best result came with two groups, fresh-food buyers and shop-supply buyers. Interestingly, when checked against each customer\'s type of business, 86% matched. The first group is mostly hotels, restaurants and cafés, and the second mostly retail shops, even though I never gave the model that information.',
      ],
    },
    tools: ['Python', 'scikit-learn', 'pandas'],
    cover: '/projects/kmeans/05-pca.png',
    gallery: [
      {
        image: '/projects/kmeans/01-notebook.png',
        title: 'Notebook',
        text: {
          id: 'Notebook dibuka dengan penjelasan datanya, yaitu 440 pelanggan dengan belanja tahunan di enam kategori produk.',
          en: 'The notebook opens by describing the data, 440 customers with their yearly spending in six product categories.',
        },
      },
      {
        image: '/projects/kmeans/02-distribusi.png',
        title: { id: 'Belanja yang timpang', en: 'Very uneven spending' },
        text: {
          id: 'Di setiap kategori, kebanyakan pelanggan belanja sedikit dan hanya segelintir yang belanja sangat banyak. Panel kiri memakai angka asli, sedangkan panel kanan memakai angka yang sudah disesuaikan, sehingga sebarannya lebih seimbang.',
          en: 'In every category most customers spend a little and only a handful spend a lot. The left panel uses the raw figures, and the right panel uses adjusted figures, which spread out more evenly.',
        },
      },
      {
        image: '/projects/kmeans/03-korelasi.png',
        title: { id: 'Kategori yang dibeli bersamaan', en: 'Categories bought together' },
        text: {
          id: 'Makin besar dan hijau lingkarannya, makin sering dua kategori dibeli bersamaan. Pelanggan yang banyak membeli bahan makanan kemasan ternyata juga banyak membeli deterjen dan kertas, ciri khas toko retail.',
          en: 'The bigger and greener the circle, the more often two categories are bought together. Customers who buy a lot of groceries also buy a lot of detergents and paper, which is typical of retail shops.',
        },
      },
      {
        image: '/projects/kmeans/04-memilih-k.png',
        title: { id: 'Menentukan jumlah kelompok', en: 'Choosing how many groups' },
        text: {
          id: 'Saya mencoba membagi pelanggan menjadi dua sampai delapan kelompok. Pembagian menjadi dua kelompok menghasilkan pemisahan yang paling jelas, jadi itulah yang dipakai.',
          en: 'I tried splitting the customers into two to eight groups. Two groups gave the clearest separation, so that is what I used.',
        },
      },
      {
        image: '/projects/kmeans/05-pca.png',
        title: { id: 'Dua kelompok pelanggan', en: 'Two customer groups' },
        text: {
          id: 'Setiap titik adalah satu pelanggan, digambar di dua dimensi supaya mudah dilihat. Kedua kelompok terpisah cukup jelas, dan tanda X menunjukkan pusat setiap kelompok.',
          en: 'Each dot is one customer, drawn in two dimensions so it is easy to see. The two groups are fairly well separated, and the X marks the centre of each group.',
        },
      },
      {
        image: '/projects/kmeans/06-profil.png',
        title: { id: 'Profil dan pengecekan', en: 'Profiles and the check' },
        text: {
          id: 'Kelompok pertama (252 pelanggan) banyak membeli produk segar dan beku, sedangkan kelompok kedua (188 pelanggan) banyak membeli bahan makanan kemasan, susu, dan deterjen. Saat dicocokkan dengan jenis usahanya, 97% kelompok pertama ternyata hotel, restoran, atau kafe, dan 71% kelompok kedua adalah toko retail.',
          en: 'The first group (252 customers) buys a lot of fresh and frozen food, while the second (188 customers) buys a lot of groceries, milk and detergents. Checked against their type of business, 97% of the first group are hotels, restaurants or cafés, and 71% of the second are retail shops.',
        },
      },
    ],
    links: [{ label: { id: 'Baca notebook-nya', en: 'Read the notebook' }, href: 'projects/kmeans/notebook.html' }],
  },

  // ---------------------------------------------------------------- Iris
  {
    kind: 'Machine Learning',
    title: { id: 'Klasifikasi Jenis Bunga Iris', en: 'Iris Flower Classification' },
    purpose: {
      id: 'Tugas mata kuliah Metode Statistika Multivariat (2024).',
      en: 'An assignment for the Multivariate Statistical Methods course (2024).',
    },
    category: 'Course project',
    context: { id: 'Klasifikasi dengan Python · dataset Iris (Kaggle)', en: 'Classification in Python · Iris dataset (Kaggle)' },
    year: '2024',
    desc: {
      id: 'Membedakan tiga spesies bunga iris dari ukuran kelopak dan mahkotanya. Dari empat model yang dibandingkan, saya memilih decision tree karena aturannya mudah dibaca, dengan akurasi 96,7% di data uji.',
      en: 'Telling three iris species apart from their petal and sepal measurements. Of the four models compared, I chose a decision tree because its rules are easy to read, with 96.7% accuracy on the test set.',
    },
    overview: {
      id: [
        'Dataset Iris berisi 150 bunga dari tiga jenis, yaitu setosa, versicolor, dan virginica. Setiap bunga diukur panjang dan lebar kelopak serta mahkotanya, dan tugasnya menebak jenis bunga hanya dari keempat ukuran itu.',
        'Saya mencoba empat model yang cara kerjanya berbeda, dan keempatnya sama-sama benar sekitar 95 sampai 97%. Karena hasilnya mirip, saya memilih decision tree, model yang bekerja seperti diagram tanya-jawab, sehingga cara ia mengambil keputusan mudah dibaca.',
        'Model itu ternyata cukup melihat ukuran mahkota bunganya saja. Bunga dengan mahkota sepanjang 2,45 cm atau kurang pasti setosa, lalu dua jenis lainnya dibedakan dari lebar dan panjang mahkotanya. Saat diuji pada 30 bunga yang belum pernah dilihat, model menebak benar 29.',
      ],
      en: [
        'The Iris dataset has 150 flowers of three kinds, setosa, versicolor and virginica. Each flower has the length and width of its sepals and petals measured, and the task is to tell the kind from those four numbers alone.',
        'I tried four models that work in different ways, and all of them were right about 95 to 97% of the time. Since the results were so close, I picked a decision tree, a model that works like a yes-or-no flowchart, so it is easy to see how it decides.',
        'The model turns out to need only the petals. A flower with petals of 2.45 cm or shorter is always setosa, and the other two kinds are told apart by petal width and length. Tested on 30 flowers it had never seen, the model got 29 right.',
      ],
    },
    tools: ['Python', 'scikit-learn', 'pandas'],
    cover: '/projects/iris/04-evaluasi.png',
    gallery: [
      {
        image: '/projects/iris/01-notebook.png',
        title: 'Notebook',
        text: {
          id: 'Notebook dibuka dengan penjelasan dataset dan pemeriksaan data. Jumlah bunga tiap jenis seimbang, tidak ada data kosong, dan 3 data yang dobel dibuang.',
          en: 'The notebook opens by describing the dataset and checking the data. Each kind has the same number of flowers, nothing is missing, and 3 duplicate rows were removed.',
        },
      },
      {
        image: '/projects/iris/02-eksplorasi.png',
        title: { id: 'Melihat sebaran ukuran', en: 'Looking at the measurements' },
        text: {
          id: 'Setiap kotak membandingkan dua ukuran bunga, dan setiap warna mewakili satu jenis. Setosa (hijau) terpisah sangat jelas karena mahkotanya jauh lebih kecil, sedangkan versicolor dan virginica sebagian bertumpuk.',
          en: 'Each box compares two flower measurements, and each colour stands for one kind. Setosa (green) stands well apart because its petals are much smaller, while versicolor and virginica partly overlap.',
        },
      },
      {
        image: '/projects/iris/03-pohon-keputusan.png',
        title: { id: 'Aturan yang bisa dibaca', en: 'Rules you can read' },
        text: {
          id: 'Beginilah cara model mengambil keputusan, seperti diagram tanya-jawab. Pertanyaan pertamanya cukup melihat panjang mahkota, dan kalau 2,45 cm atau kurang, bunganya pasti setosa. Sisanya dibedakan dari lebar mahkota.',
          en: 'This is how the model decides, like a yes-or-no flowchart. The first question only looks at petal length, and if it is 2.45 cm or less, the flower is always setosa. The rest are told apart by petal width.',
        },
      },
      {
        image: '/projects/iris/04-evaluasi.png',
        title: { id: 'Hasil pengujian', en: 'Test results' },
        text: {
          id: 'Dari 30 bunga yang dipakai untuk menguji, 29 ditebak benar. Satu-satunya kesalahan adalah versicolor yang dikira virginica, tepat di daerah tempat ukuran kedua jenis itu memang mirip.',
          en: 'Of the 30 flowers used for testing, 29 were guessed correctly. The only mistake was a versicolor taken for a virginica, right where the measurements of the two kinds overlap.',
        },
      },
    ],
    links: [{ label: { id: 'Baca notebook-nya', en: 'Read the notebook' }, href: 'projects/iris/notebook.html' }],
  },

  // ---------------------------------------------------------------- Skripsi
  {
    kind: 'Thesis',
    title: { id: 'Neraca Bank di Bawah Regulasi NSFR', en: 'Bank Balance Sheets under NSFR Regulation' },
    purpose: {
      id: 'Tugas akhir untuk meraih gelar Sarjana Matematika, dengan meneliti cara bank menjaga NSFR agar tetap memenuhi aturan.',
      en: 'My final project for my undergraduate degree in mathematics, studying how a bank can keep its NSFR within the rules.',
    },
    category: 'Research',
    context: { id: 'Skripsi, Universitas Diponegoro', en: "Bachelor's thesis, Universitas Diponegoro" },
    year: '2026',
    desc: {
      id: 'Model matematika tentang bagaimana simpanan, kredit, dan modal bank bergerak di bawah aturan NSFR, disesuaikan dengan data OJK dengan selisih rata-rata hanya 1,74%.',
      en: 'A mathematical model of how a bank\'s deposits, loans and capital move under the NSFR rule, fitted to OJK data with an average error of only 1.74%.',
    },
    overview: {
      id: [
        'Bank di Indonesia wajib menjaga Net Stable Funding Ratio (NSFR), aturan yang memastikan bank punya cukup dana yang stabil untuk membiayai pinjaman jangka panjangnya. Di skripsi ini saya meneliti bagaimana keuangan bank bergerak di bawah aturan itu, dan apa yang sebaiknya dilakukan bank ketika rasionya kurang.',
        'Saya membuat model matematika yang menggambarkan bagaimana simpanan, kredit, dan modal bank berubah dari waktu ke waktu. Model ini saya sesuaikan dengan data bank Indonesia dari OJK, dan hasilnya hanya berbeda rata-rata 1,74% dari data asli. Dari model ini juga didapat perbandingan kredit terhadap simpanan yang paling ideal, yaitu sekitar 89%.',
        'Setelah itu saya menambahkan strategi untuk menyesuaikan NSFR secara bertahap dari waktu ke waktu, lalu mensimulasikannya di MATLAB.',
      ],
      en: [
        'Banks in Indonesia must keep a Net Stable Funding Ratio (NSFR), a rule that makes sure a bank has enough stable funding to finance its long-term lending. In my thesis I studied how a bank\'s finances move under that rule, and what a bank should do when its ratio falls short.',
        'I built a mathematical model of how a bank\'s deposits, loans and capital change over time. I fitted it to Indonesian bank data from OJK, and it differs from the real data by only 1.74% on average. The model also points to an ideal loan-to-deposit ratio of about 89%.',
        'I then added a strategy for adjusting NSFR gradually over time and simulated it in MATLAB.',
      ],
    },
    tools: ['MATLAB', 'ODE', 'PSO', 'Optimal control'],
    gallery: [
      {
        image: '/projects/thesis/01-workflow.svg',
        title: { id: 'Alur penelitian', en: 'Research workflow' },
        text: {
          id: 'Lima tahap penelitian, mulai dari mengumpulkan data bank dari OJK, membuat model keuangan bank, menyesuaikan model dengan data, menyusun strategi penyesuaian NSFR, sampai mendapatkan perbandingan kredit terhadap simpanan yang paling ideal.',
          en: 'The five stages of the research, from collecting bank data from OJK and building a model of the bank\'s finances to fitting it to the data, designing an NSFR adjustment strategy and finding the ideal loan-to-deposit ratio.',
        },
      },
    ],
    links: [],
  },

  // ---------------------------------------------------------------- Harivald Academy
  {
    kind: 'Website',
    title: 'Harivald Academy',
    purpose: {
      id: 'Memenuhi tugas proyek mata kuliah Metode Numerik.',
      en: 'The group project for the Numerical Methods course.',
    },
    category: 'Course project',
    context: { id: 'Metode Numerik, Universitas Diponegoro', en: 'Numerical Methods, Universitas Diponegoro' },
    year: '2024',
    desc: {
      id: 'Website untuk mencari akar persamaan f(x) = 0 dengan metode Bisection, Regula Falsi, Newton-Raphson, dan Secant, lengkap dengan tabel iterasi dan materi belajarnya.',
      en: 'A website for finding the roots of f(x) = 0 with the bisection, regula falsi, Newton-Raphson and secant methods, with iteration tables and learning material.',
    },
    overview: {
      id: [
        'Harivald Academy adalah tugas besar mata kuliah Metode Numerik yang saya kerjakan bersama kelompok pada 2024. Pengguna cukup mengetik sebuah persamaan, memilih metode, lalu website mencari nilai x yang membuat persamaan itu bernilai nol dan menampilkan setiap langkah perhitungannya dalam tabel.',
        'Ada empat metode yang bisa dipilih, dan setiap langkahnya ditampilkan supaya mudah diikuti. Website ini juga punya halaman Learn yang menjelaskan setiap metode dari awal dengan bahasa yang sederhana.',
      ],
      en: [
        'Harivald Academy was the final group project for the Numerical Methods course, built in 2024. You type an equation and choose a method, and the site finds the value of x that makes the equation equal zero, showing every step of the calculation in a table.',
        'There are four methods to choose from, and every step is shown so it is easy to follow. The site also has a Learn page that explains each method from the beginning in plain language.',
      ],
    },
    tools: ['React', 'Material Tailwind', 'math.js', 'KaTeX'],
    gallery: [
      {
        image: '/projects/harivald/01-home.png',
        title: { id: 'Halaman utama', en: 'Home screen' },
        text: {
          id: 'Pengguna mengetik fungsi dengan variabel x, lalu mengisi interval dan galat (toleransi). Metode dan kriteria berhenti dipilih di sidebar kiri. Kartu "Tentang" menjelaskan bahwa website ini dibuat untuk tugas besar Metode Numerik.',
          en: 'You type a function in x, then the interval and the tolerance (galat). The method and stopping criterion are chosen in the left sidebar. The "Tentang" (about) card explains that the site was made for the Numerical Methods final project.',
        },
      },
      {
        image: '/projects/harivald/03-bisection-table.png',
        title: { id: 'Metode Bisection', en: 'Bisection method' },
        text: {
          id: 'Contoh pencarian akar untuk persamaan 3ˣ + x³ − x = 0. Setiap baris tabel adalah satu langkah, dan rentang pencariannya makin menyempit sampai akarnya ditemukan di langkah ke-8.',
          en: 'An example of finding the root of 3ˣ + x³ − x = 0. Each row of the table is one step, and the search range keeps narrowing until the root is found at step 8.',
        },
      },
      {
        image: '/projects/harivald/02-contoh-langkah.png',
        title: { id: 'Penjelasan langkah demi langkah', en: 'Explained step by step' },
        text: {
          id: 'Website tidak hanya memberi jawaban akhir, tapi juga menjelaskan setiap langkahnya dengan kalimat, sampai akhirnya ditemukan akar x ≈ −1,1211.',
          en: 'The site does not just give the final answer, it explains every step in words until it reaches the root x ≈ −1.1211.',
        },
      },
      {
        image: '/projects/harivald/04-criteria.png',
        title: { id: 'Memilih kriteria berhenti', en: 'Choosing a stopping criterion' },
        text: {
          id: 'Pengguna bisa memilih kapan perhitungan berhenti, misalnya saat hasilnya sudah cukup dekat dengan nol atau setelah jumlah langkah tertentu.',
          en: 'Users can choose when the calculation stops, for example once the result is close enough to zero or after a set number of steps.',
        },
      },
      {
        image: '/projects/harivald/05-newton.png',
        title: { id: 'Metode Newton-Raphson', en: 'Newton-Raphson method' },
        text: {
          id: 'Metode Newton-Raphson dimulai dari satu tebakan awal. Untuk persamaan x³ − 2x − 5 = 0, akarnya, 2,09455, sudah ditemukan hanya dalam 4 langkah.',
          en: 'The Newton-Raphson method starts from a single first guess. For x³ − 2x − 5 = 0 it finds the root, 2.09455, in just 4 steps.',
        },
      },
      {
        image: '/projects/harivald/06-learn-bisection.png',
        title: { id: 'Materi Bisection', en: 'Learn page for bisection' },
        text: {
          id: 'Halaman Learn menjelaskan setiap metode langkah demi langkah, mulai dari cara memilih rentang awal sampai cara mempersempitnya.',
          en: 'The Learn page explains each method step by step, from choosing the starting range to narrowing it down.',
        },
      },
      {
        image: '/projects/harivald/07-learn-newton.png',
        title: { id: 'Materi Newton-Raphson', en: 'Learn page for Newton-Raphson' },
        text: {
          id: 'Tab Newton-Raphson menjelaskan ide dasar metodenya, rumus yang dipakai, dan contoh soal yang dikerjakan sampai selesai.',
          en: 'The Newton-Raphson tab explains the basic idea of the method, the formula it uses and a worked example from start to finish.',
        },
      },
    ],
    links: [{ label: { id: 'Buka situsnya', en: 'Live site' }, href: 'https://rivalfaiz.github.io/metode_numerik/' }],
  },

  // ---------------------------------------------------------------- Cipher tool
  {
    kind: 'Website',
    title: 'math.py Cipher Tool',
    purpose: {
      id: 'Memenuhi tugas proyek mata kuliah Kriptografi.',
      en: 'The project assignment for the Cryptography course.',
    },
    category: 'Course project',
    context: { id: 'Kriptografi, Universitas Diponegoro', en: 'Cryptography, Universitas Diponegoro' },
    year: '2023',
    desc: {
      id: 'Website untuk mengenkripsi dan mendekripsi teks dengan cipher Caesar, Vigenère, Playfair, dan dua cipher buatan mahasiswa, salah satunya rancangan kelompok saya.',
      en: 'A website for encrypting and decrypting text with the Caesar, Vigenère and Playfair ciphers and two ciphers designed by students, one of them by my group.',
    },
    overview: {
      id: [
        'math.py adalah alat berbasis web yang kami buat untuk mata kuliah pilihan Kriptografi di Universitas Diponegoro. Teks bisa langsung dienkripsi dan didekripsi dengan lima cipher. Tiga di antaranya cipher klasik, yaitu Caesar, Vigenère, dan Playfair, sedangkan dua lainnya dirancang mahasiswa di kelas itu, yaitu cipher RGB dan cipher Pyraminx yang dibuat kelompok saya.',
      ],
      en: [
        'math.py is a web tool we built for the Cryptography elective at Universitas Diponegoro. It encrypts and decrypts text on the spot with five ciphers. Three are classical, Caesar, Vigenère and Playfair, and the other two were designed by students in the class, the RGB cipher and the Pyraminx cipher made by my group.',
      ],
    },
    tools: ['JavaScript', 'HTML', 'CSS'],
    gallery: [
      {
        image: '/projects/cipher/01-home.jpg',
        title: { id: 'Halaman depan', en: 'Landing page' },
        text: {
          id: 'Halaman depan "All About Cryptography" dari Dr 16 memperkenalkan alat ini dan dua fitur utamanya, yaitu enkripsi langsung dan penjelasan beranimasi.',
          en: 'The "All About Cryptography" landing page by Dr 16 introduces the tool and its two main features, real-time encryption and animated explanations.',
        },
      },
      {
        image: '/projects/cipher/02-caesar.jpg',
        title: { id: 'Cipher Caesar, secara langsung', en: 'Caesar cipher, in real time' },
        text: {
          id: 'Pilih cipher, masukkan kunci, lalu ketik pesan. Hasilnya langsung berubah sambil mengetik. Dengan kunci 3, "KRIPTOGRAFI MATEMATIKA" menjadi "NULSWRJUDIL#PDWHPDWLND". Panel di kanan untuk dekripsi, dan setiap hasil punya tombol salin.',
          en: 'Pick a cipher, enter a key and type a message, and the result updates as you type. With key 3, "KRIPTOGRAFI MATEMATIKA" becomes "NULSWRJUDIL#PDWHPDWLND". The panel on the right decrypts, and every result has a copy button.',
        },
      },
      {
        image: '/projects/cipher/03-vigenere.jpg',
        title: { id: 'Cipher Vigenère', en: 'Vigenère cipher' },
        text: {
          id: 'Mengenkripsi dengan kata kunci, bukan satu pergeseran. Di sini kuncinya "UNDIP". Seperti cipher lain di alat ini, cipher ini bekerja pada himpunan karakter yang lebih luas, bukan hanya A–Z.',
          en: 'Encrypts with a keyword instead of a single shift. Here the key is "UNDIP". Like the other ciphers in the tool, it works on an extended character set rather than only A–Z.',
        },
      },
      {
        image: '/projects/cipher/04-playfair.jpg',
        title: { id: 'Playfair dengan matriks kunci 10×10', en: 'Playfair with a 10×10 key matrix' },
        text: {
          id: 'Alih-alih grid klasik 5×5, versi ini membuat matriks kunci 10×10 sehingga bisa menangani angka dan simbol. Matriksnya dibentuk dari karakter unik pada kunci dan ditampilkan di bawah alat, dengan "δ" sebagai pemisah huruf yang berulang dalam satu pasangan.',
          en: 'Instead of the classic 5×5 grid, this version builds a 10×10 key matrix so it can handle digits and symbols as well. The matrix is generated from the unique characters of the key and shown under the tool, with "δ" used to split repeated letters in a pair.',
        },
      },
      {
        image: '/projects/cipher/05-rgb.jpg',
        title: { id: 'Cipher RGB', en: 'RGB cipher' },
        text: {
          id: 'Cipher ini dibuat kelompok lain di kelas yang sama. Teks diubah menjadi warna, sehingga ciphertext-nya berupa deretan kotak warna RGB, dan untuk mendekripsi cukup masukkan tripel RGB seperti (1,2,3).',
          en: 'This cipher was made by another group in the same class. Text is turned into colour, so the ciphertext is a row of RGB swatches, and to decrypt you simply enter RGB triples such as (1,2,3).',
        },
      },
      {
        image: '/projects/cipher/06-pyraminx.jpg',
        title: { id: 'Cipher Pyraminx, rancangan kelompok saya', en: 'Pyraminx cipher, designed by my group' },
        text: {
          id: 'Ini cipher rancangan kelompok kami. Karakter disusun pada kunci berbentuk segitiga "Pyraminx". Setiap huruf plaintext dicari posisinya, lalu diganti dengan karakter di posisi yang sama pada kunci, dan kuncinya bergeser setiap kali satu karakter selesai. Segitiganya ditampilkan di samping penjelasan algoritmanya.',
          en: 'This is the cipher my group designed. Characters are arranged on a triangular "Pyraminx" key. Each plaintext letter is located and swapped for the character in the same position on the key, and the key shifts after every character. The triangle is shown next to a step-by-step explanation of the algorithm.',
        },
      },
    ],
    links: [{ label: { id: 'Buka situsnya', en: 'Live site' }, href: 'https://rivalfaiz.github.io/KriptograpiDr16' }],
  },

  // ---------------------------------------------------------------- Panduan kriptografi
  {
    kind: 'Website',
    title: { id: 'Panduan Kriptografi math.py', en: 'math.py Cryptography Guide' },
    purpose: {
      id: 'Melatih kemampuan programming sambil membuat sesuatu yang berguna untuk adik tingkat.',
      en: 'To practise programming while making something useful for junior students.',
    },
    category: 'Personal',
    context: { id: 'Kriptografi, Universitas Diponegoro', en: 'Cryptography, Universitas Diponegoro' },
    year: '2023',
    desc: {
      id: 'Panduan untuk adik tingkat yang sedang menimbang mengambil mata kuliah Kriptografi, ditulis dari pengalaman saya sendiri.',
      en: 'A guide for junior students thinking about taking the Cryptography elective, written from my own experience.',
    },
    overview: {
      id: [
        'Panduan ini saya tulis untuk adik tingkat yang sedang menimbang apakah akan mengambil mata kuliah pilihan Kriptografi di Universitas Diponegoro. Isinya ringkasan materi sebelum dan sesudah UTS dengan bahasa yang sederhana, alasan saya merasa mata kuliah ini layak diambil, dan tautan ke cipher tool math.py supaya pembaca bisa langsung mencoba.',
      ],
      en: [
        'I wrote this guide for junior students who are deciding whether to take the Cryptography elective at Universitas Diponegoro. It sums up what the course covers before and after the midterm in plain language, explains why I think it is worth taking, and links to the math.py cipher tool so readers can try things out straight away.',
      ],
    },
    tools: ['React', 'Tailwind CSS'],
    gallery: [
      {
        image: '/projects/guide/01-intro.jpg',
        title: { id: 'Pendahuluan', en: 'Introduction' },
        text: {
          id: 'Panduan dibuka dengan tujuannya. Ini bukan buku teks kriptografi yang lengkap, melainkan gambaran jujur tentang apa yang dipelajari setiap minggu dan apa yang membuatnya menarik.',
          en: 'The guide opens with its purpose. It is not a full cryptography textbook, but an honest look at what the elective covers week by week and what makes it interesting.',
        },
      },
      {
        image: '/projects/guide/02-istilah.jpg',
        title: { id: 'Istilah dasar lebih dulu', en: 'Key terms first' },
        text: {
          id: 'Materi minggu 1 sampai 7 dimulai dari istilah dasar seperti plaintext, ciphertext, kunci, enkripsi, dekripsi, tabel ASCII, dan bilangan biner. Setiap istilah diberi contoh kecil, misalnya "Matematika" yang menjadi "Pdwhpdwlnd" dengan pergeseran Caesar 3.',
          en: 'Weeks 1 to 7 start with the basic vocabulary, such as plaintext, ciphertext, key, encryption, decryption, the ASCII table and binary numbers. Each term comes with a small example, like "Matematika" becoming "Pdwhpdwlnd" under a Caesar shift of 3.',
        },
      },
      {
        image: '/projects/guide/03-caesar.jpg',
        title: { id: 'Sekilas cipher klasik', en: 'Classical ciphers at a glance' },
        text: {
          id: 'Sebuah tabel merangkum lima sistem klasik yang dipelajari, yaitu Caesar, Playfair, Hill, Vigenère, dan mesin Enigma, beserta ide dasar dan penemunya. Setiap cipher lalu dibahas lebih lengkap di tabnya masing-masing.',
          en: 'A table sums up the five classical systems in the course, Caesar, Playfair, Hill, Vigenère and the Enigma machine, with the idea behind each and who invented it. Each cipher is then explained in full on its own tab.',
        },
      },
      {
        image: '/projects/guide/05-hill.jpg',
        title: { id: 'Cipher Hill', en: 'Hill cipher' },
        text: {
          id: 'Setiap cipher punya tab sendiri. Bagian cipher Hill menunjukkan di mana aljabar linear berperan, yaitu saat blok-blok plaintext dikalikan dengan matriks kunci untuk menghasilkan ciphertext.',
          en: 'Each cipher has its own tab. The Hill cipher section shows where linear algebra comes in, as blocks of plaintext are multiplied by a key matrix to produce the ciphertext.',
        },
      },
      {
        image: '/projects/guide/06-enigma.jpg',
        title: { id: 'Mesin Enigma', en: 'Enigma machine' },
        text: {
          id: 'Bagian Enigma menjelaskan mesin berbasis rotor yang dipakai Jerman pada Perang Dunia II, mengapa mesin ini dianggap sangat aman, dan bagaimana tim Alan Turing di Bletchley Park akhirnya memecahkannya.',
          en: "The Enigma section explains the rotor-based machine used by Germany in World War II, why it was considered so secure, and how Alan Turing's team at Bletchley Park eventually broke it.",
        },
      },
      {
        image: '/projects/guide/07-minggu-8-14.jpg',
        title: { id: 'Kriptografi modern (minggu 8–14)', en: 'Modern cryptography (weeks 8–14)' },
        text: {
          id: 'Setelah UTS, mata kuliah beralih ke kriptografi modern, seperti pembangkitan kunci simetris dibandingkan kunci publik dan privat, serta algoritma seperti RSA, RSA-CRT, ElGamal, dan DES.',
          en: 'After the midterm the course moves on to modern cryptography, such as key generation with symmetric versus public and private keys, and algorithms such as RSA, RSA-CRT, ElGamal and DES.',
        },
      },
      {
        image: '/projects/guide/08-kesimpulan.jpg',
        title: { id: 'Kesimpulan', en: 'Conclusion' },
        text: {
          id: 'Panduan ditutup dengan alasan kenapa mata kuliah ini layak diambil. Kriptografi menunjukkan cara matematika melindungi informasi, sekaligus memberi ruang untuk membuat sesuatu sendiri seperti cipher tool tadi.',
          en: 'The guide ends with why the course is worth taking. Cryptography shows how mathematics protects information, and it leaves room to build something of your own, like the cipher tool.',
        },
      },
    ],
    links: [{ label: { id: 'Buka situsnya', en: 'Live site' }, href: 'https://rivalfaiz.github.io/kripto_mathpy' }],
  },

  // ---------------------------------------------------------------- LKMM-PD
  {
    kind: 'Website',
    title: { id: 'Alat Data LKMM-PD', en: 'LKMM-PD Data Tools' },
    purpose: {
      id: 'Membantu penilai mengisi semua penilaian peserta secara terpadu dari satu tempat, tanpa harus mencari formulirnya satu per satu.',
      en: 'To let assessors fill in every participant assessment from one place, without hunting for each form.',
    },
    category: 'Organisation',
    context: 'LKMM-PD',
    year: '2023',
    desc: {
      id: 'Satu halaman web yang mengumpulkan semua formulir penilaian peserta, ditambah otomasi Excel yang mengisi semua rekap dari satu input.',
      en: 'One web page that gathers every participant assessment form, plus Excel automation that fills every recap from a single input.',
    },
    overview: {
      id: [
        'LKMM-PD adalah pelatihan manajemen untuk mahasiswa di Universitas Diponegoro, dan saya ikut sebagai panitia sekaligus fasilitator kelompok. Fasilitator harus mengisi banyak jenis penilaian, dan masing-masing ada di spreadsheet yang berbeda.',
        'Karena itu saya membuat satu halaman yang mengumpulkan semua formulir penilaian, dikelompokkan per tahap acara, sehingga setiap formulir bisa dibuka dengan sekali ketuk. Untuk Divisi Akademik, saya juga membuat otomasi Excel yang mengisi semua rekap cukup dari satu input.',
      ],
      en: [
        'LKMM-PD is a management training programme for students at Universitas Diponegoro, where I served on the committee and as a group facilitator. Facilitators had to fill in many kinds of assessment, each in a different spreadsheet.',
        'So I built one page that gathers every assessment form, grouped by stage of the event, so each form is a single tap away. For the Academic Division I also set up Excel automation that fills every recap from one input.',
      ],
    },
    tools: ['HTML', 'CSS', 'JavaScript', 'Excel'],
    gallery: [
      {
        image: '/projects/lkmmpd/01-hub.jpg',
        title: { id: 'Satu halaman untuk semua formulir', en: 'One page for every form' },
        text: {
          id: 'Halaman utama mengelompokkan penilaian per tahap, yaitu sebelum acara (Pra-Hari), saat acara (Hari), dan hukuman, dalam tombol besar yang mudah diketuk di HP.',
          en: 'The home screen groups the assessments by phase (before the event, during the event and penalties) as large buttons that are easy to tap on a phone.',
        },
      },
      {
        image: '/projects/lkmmpd/02-pra-hari.jpg',
        title: { id: 'Sebelum acara', en: 'Before the event' },
        text: {
          id: 'Membuka satu tahap hanya menampilkan formulir di tahap itu, dengan tombol kembali. Penilaian pra-acara berupa tugas twibbon dan esai, serta kegiatan kelompok "A day with kelompok".',
          en: 'Opening a phase shows only its forms, with a back button to return. The pre-event assessments are the twibbon and essay task, and the "A day with kelompok" group activity.',
        },
      },
      {
        image: '/projects/lkmmpd/03-hari.jpg',
        title: { id: 'Saat acara', en: 'During the event' },
        text: {
          id: 'Tahap hari-H mengumpulkan semua penilaian selama acara, mulai dari presensi, atribut, dan keaktifan, pre-test dan post-test, resume, CoCard, buku tugas, analisis kelemahan, sampai forum diskusi kelompok. Setiap tombol langsung membuka lembar penilaiannya.',
          en: 'The event-day stage gathers every assessment during the training, from attendance, attributes and participation to pre- and post-tests, summaries, CoCards, workbooks, weakness analysis and group discussion forums. Each button opens the matching assessment sheet.',
        },
      },
      {
        image: '/projects/lkmmpd/04-toggle.jpg',
        title: { id: 'Tema siang dan malam', en: 'Day and night themes' },
        text: {
          id: 'Tombol kecil di pojok mengganti latar dari tema bawaan ke tema malam.',
          en: 'A small switch in the corner changes the background from the default theme to a night theme.',
        },
      },
    ],
    links: [{ label: { id: 'Buka situsnya', en: 'Live site' }, href: 'https://rivalfaiz.github.io/PenilaianLKMMPD' }],
  },

  // ---------------------------------------------------------------- Oprec ASMAT
  {
    kind: 'Website',
    title: { id: 'Open Recruitment ASMAT', en: 'ASMAT Open Recruitment' },
    purpose: {
      id: 'Memperkenalkan ASMAT kepada calon pendaftar dan memudahkan mereka mencari informasi tentang ASMAT, dari syarat pendaftaran sampai tugas setiap bidang.',
      en: 'To introduce ASMAT to prospective members and make it easy to find out about it, from the requirements to what each division does.',
    },
    category: 'Organisation',
    context: { id: 'Asosiasi Matematika Terapan (ASMAT)', en: 'Applied Mathematics Association (ASMAT)' },
    year: '2024',
    desc: {
      id: 'Situs pendaftaran anggota baru ASMAT yang mengumpulkan syarat, berkas, dan penjelasan setiap bidang di satu tempat.',
      en: 'The registration site for new ASMAT members, with the requirements, documents and a description of each division in one place.',
    },
    overview: {
      id: [
        'ASMAT (Asosiasi Matematika Terapan) adalah biro di bawah himpunan mahasiswa Matematika Universitas Diponegoro. Untuk open recruitment, saya membuat situs yang menjelaskan siapa saja yang boleh mendaftar, berkas apa yang perlu disiapkan, dan apa tugas setiap bidang. Formulir yang perlu diunduh juga tersedia di sana, dan di akhir calon anggota langsung diarahkan ke formulir pendaftaran.',
      ],
      en: [
        'ASMAT (Applied Mathematics Association) is a bureau under the mathematics student association at Universitas Diponegoro. For its open recruitment I built a site that explains who can apply, which documents to prepare and what each division does. The forms to download are there too, and at the end candidates go straight to the registration form.',
      ],
    },
    tools: ['HTML', 'CSS', 'JavaScript'],
    gallery: [
      {
        image: '/projects/oprec-asmat/01-hero.jpg',
        title: { id: 'Halaman depan', en: 'Landing page' },
        text: {
          id: 'Memperkenalkan ASMAT, tagline-nya, dan empat bidangnya (Akademik, Media Kreatif, Pengembangan, dan Riset) dengan tombol "Daftar sekarang" yang jelas.',
          en: 'Introduces ASMAT, its tagline and its four divisions (Academic, Creative Media, Development and Research) with a clear "Daftar sekarang" (register now) button.',
        },
      },
      {
        image: '/projects/oprec-asmat/02-syarat.jpg',
        title: { id: 'Syarat dan berkas', en: 'Requirements and documents' },
        text: {
          id: 'Bagian ini menjelaskan siapa yang boleh mendaftar, batas waktunya, dan berkas yang perlu disiapkan untuk staf muda maupun staf ahli, seperti CV, KRS, motivation letter, dan surat komitmen. Formulir pendaftaran dan surat komitmen bisa langsung diunduh dari sini.',
          en: 'This section explains who can apply, the deadline and the documents junior and senior staff need, such as a CV, study plan, motivation letter and commitment letter. The registration form and commitment letter can be downloaded right here.',
        },
      },
      {
        image: '/projects/oprec-asmat/04-bidang.jpg',
        title: { id: 'Tentang setiap bidang', en: 'About each division' },
        text: {
          id: 'Calon anggota bisa berpindah antara empat bidang untuk membaca tugas dan program kerja masing-masing. Misalnya, bidang Akademik menjalankan tutor internal, asistensi mata kuliah, dan modul kumpulan soal.',
          en: 'Candidates can switch between the four divisions to read what each one does and its work programmes. For example, the Academic division runs internal tutoring, course assistance and problem-set modules.',
        },
      },
    ],
    links: [{ label: { id: 'Buka situsnya', en: 'Live site' }, href: 'https://rivalfaiz.github.io/Oprec-ASMAT' }],
  },

  // ---------------------------------------------------------------- Profil ASMAT Krama
  {
    kind: 'Website',
    title: { id: 'Profil ASMAT Krama', en: 'ASMAT Krama Profile' },
    purpose: {
      id: 'Website profil yang saya buat agar kabinet ASMAT Krama bisa dikenal dan dilihat secara umum.',
      en: 'A profile website I built so the ASMAT Krama cabinet can be seen and known by the public.',
    },
    category: 'Organisation',
    context: { id: 'Asosiasi Matematika Terapan (ASMAT)', en: 'Applied Mathematics Association (ASMAT)' },
    year: '2025',
    desc: {
      id: 'Situs profil kabinet ASMAT Krama yang menjelaskan makna nama, slogan, visi, dan misinya.',
      en: 'The profile site of the ASMAT Krama cabinet, explaining the meaning of its name, its slogan, vision and mission.',
    },
    overview: {
      id: [
        'Kabinet ASMAT 2025 bernama Kabinet Krama. Situs ini saya buat supaya siapa pun bisa mengenal kabinet ini lebih dekat, mulai dari makna namanya, slogan, visi, dan misinya. Di sana juga ada tautan ke media sosial dan halaman pendaftaran ASMAT.',
      ],
      en: [
        'The 2025 ASMAT cabinet is called Kabinet Krama. I built this site so anyone can get to know the cabinet better, from the meaning of its name to its slogan, vision and mission. It also links to ASMAT\'s social media and registration page.',
      ],
    },
    tools: ['HTML', 'CSS', 'JavaScript'],
    gallery: [
      {
        image: '/projects/asmat-krama/01-hero.jpg',
        title: { id: 'Halaman sambutan', en: 'Welcome page' },
        text: {
          id: 'Halaman pembuka menampilkan identitas kabinet, "ASMAT KRAMA 2025", dan slogannya, "Bersama dalam Harmoni, Berkarya dengan Integritas". Di sisi kiri ada tautan ke Instagram, X, Line, dan halaman pendaftaran.',
          en: 'The opening page shows the cabinet\'s identity, "ASMAT KRAMA 2025", and its slogan, "Bersama dalam Harmoni, Berkarya dengan Integritas". On the left are links to Instagram, X, Line and the registration page.',
        },
      },
      {
        image: '/projects/asmat-krama/02-filosofi.jpg',
        title: { id: 'Makna di balik nama', en: 'The meaning behind the name' },
        text: {
          id: 'Nama kabinet berasal dari Cakra Maitri, disingkat KRAMA. "Cakra" melambangkan dinamika, "maitri" berarti harmoni, dan dalam bahasa Jawa "krama" berarti sopan. Di bawahnya, slogan kabinet diuraikan baris demi baris.',
          en: 'The cabinet\'s name comes from Cakra Maitri, shortened to KRAMA. "Cakra" stands for dynamism, "maitri" means harmony, and in Javanese "krama" means polite. Below it, the slogan is explained line by line.',
        },
      },
      {
        image: '/projects/asmat-krama/04-visi-misi.jpg',
        title: { id: 'Visi dan misi', en: 'Vision and mission' },
        text: {
          id: 'Visi kabinet adalah menjadikan ASMAT biro yang dinamis, inovatif, dan berkualitas, dan halaman ini memuat poin-poin misi untuk mencapainya.',
          en: 'The cabinet\'s vision is to make ASMAT a dynamic, innovative and high-quality bureau, and this page lists the mission points that lead there.',
        },
      },
    ],
    links: [{ label: { id: 'Buka situsnya', en: 'Live site' }, href: 'https://rivalfaiz.github.io/asmat' }],
  },
]
