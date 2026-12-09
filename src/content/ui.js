// ============================================================
//  TEKS ANTARMUKA (dua bahasa)
// ============================================================

export const ui = {
  getInTouch: { id: 'Hubungi saya', en: 'Get in touch' },
  downloadCv: { id: 'Unduh CV', en: 'Download CV' },
  seeProjects: { id: 'Lihat proyek', en: 'See projects' },
  language: { id: 'Bahasa', en: 'Language' },

  tabs: {
    projects: { id: 'Proyek', en: 'Projects' },
    awards: { id: 'Penghargaan', en: 'Awards' },
    experience: { id: 'Pengalaman', en: 'Experience' },
    certifications: { id: 'Sertifikasi', en: 'Certifications' },
  },
  hints: {
    projects: { id: 'Klik untuk melihat detail.', en: 'Click to see the details.' },
    awards: { id: 'Klik untuk melihat detail.', en: 'Click to see the details.' },
    experience: { id: 'Klik untuk melihat detail.', en: 'Click to see the details.' },
    certifications: { id: 'Klik untuk melihat detail.', en: 'Click to see the details.' },
  },

  education: { id: 'Pendidikan', en: 'Education' },
  skills: { id: 'Keahlian', en: 'Skills' },
  certification: { id: 'Sertifikasi', en: 'Certification' },
  showCredential: { id: 'Lihat kredensial', en: 'Show credential' },
  learned: { id: 'Yang saya pelajari', en: 'What I learned' },
  chapters: { id: 'Daftar bab', en: 'Chapters' },
  tasks: { id: 'Rincian tugas selama PKL/intern', en: 'Tasks during the PKL/internship' },

  meta: {
    type: { id: 'Jenis', en: 'Type' },
    tools: { id: 'Alat', en: 'Tools' },
    year: { id: 'Tahun', en: 'Year' },
    award: { id: 'Penghargaan', en: 'Award' },
    level: { id: 'Tingkat', en: 'Level' },
    issuer: { id: 'Penyelenggara', en: 'Issuer' },
    period: { id: 'Periode', en: 'Period' },
    location: { id: 'Lokasi', en: 'Location' },
    issued: { id: 'Terbit', en: 'Issued' },
    validUntil: { id: 'Berlaku hingga', en: 'Valid until' },
    credentialId: { id: 'ID kredensial', en: 'Credential ID' },
    completed: { id: 'Selesai', en: 'Completed' },
    result: { id: 'Hasil', en: 'Result' },
    testDate: { id: 'Tanggal tes', en: 'Test date' },
    scope: { id: 'Isi kursus', en: 'Course size' },
  },

  backTo: { id: 'Kembali ke', en: 'Back to' },
  closerLook: { id: 'Lihat lebih dekat', en: 'A closer look' },
  purpose: { id: 'Tujuan', en: 'Purpose' },
  openFull: { id: 'Buka ukuran penuh', en: 'Open full size' },
  previous: { id: 'Sebelumnya', en: 'Previous' },
  next: { id: 'Berikutnya', en: 'Next' },
  notFound: { id: 'Halaman ini tidak ada.', en: "This page doesn't exist." },

  photo: { id: 'Foto', en: 'Photo' },
  photoOf: { id: (i, n) => `foto ${i} dari ${n}`, en: (i, n) => `photo ${i} of ${n}` },
  prevPhoto: { id: 'Foto sebelumnya', en: 'Previous photo' },
  nextPhoto: { id: 'Foto berikutnya', en: 'Next photo' },
  showPhoto: { id: 'Tampilkan foto', en: 'Show photo' },

  contact: { id: 'Hubungi saya lewat email di', en: 'Reach me by email at' },
  contactOr: { id: 'atau WhatsApp di', en: 'or on WhatsApp at' },
  lastUpdated: { id: 'Terakhir diperbarui', en: 'Last updated' },
}

// Istilah baku: ditulis dalam bahasa Inggris di data, diterjemahkan otomatis saat bahasa Indonesia aktif.
// Tambahkan di sini kalau memakai istilah baru (kategori, jenis, tingkat, penghargaan, keahlian).
export const terms = {
  // jenis & kategori proyek
  Thesis: 'Skripsi',
  Internship: 'PKL/Intern',
  'Data Analysis': 'Analisis Data',
  Modelling: 'Pemodelan',
  Personal: 'Pribadi',
  'Course project': 'Tugas kuliah',
  Research: 'Riset',
  Organisation: 'Organisasi',
  // penghargaan & tingkat
  Recipient: 'Penerima',
  'Gold Medal': 'Medali Emas',
  'Silver Medal': 'Medali Perak',
  '1st Place': 'Juara 1',
  '2nd Place': 'Juara 2',
  International: 'Internasional',
  National: 'Nasional',
  // jenis pengalaman
  Contract: 'Kontrak',
  Freelance: 'Lepas',
  // keahlian
  'Data validation': 'Validasi data',
  'Data analysis': 'Analisis data',
  Leadership: 'Kepemimpinan',
  'Program planning': 'Perencanaan program',
  English: 'Bahasa Inggris',
}
