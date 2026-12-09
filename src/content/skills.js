// Keahlian: tampil di bagian utama (Intro), di bawah foto dan perkenalan.
// logo = nama logo di src/components/SkillLogo.jsx
// note = kalimat kecil di bawah kelompok (opsional)
export const skillGroups = [
  {
    title: { id: 'Analisis Data', en: 'Data Analysis' },
    note: { id: 'Di Excel termasuk Macro VBA, XLOOKUP, dan INDEX MATCH.', en: 'In Excel, this includes Macro VBA, XLOOKUP and INDEX MATCH.' },
    items: [
      { name: 'Excel', logo: 'excel' },
      { name: 'Power BI', logo: 'powerbi' },
      { name: 'SQL', logo: 'postgresql' },
      { name: 'Python', logo: 'python' },
      { name: 'pandas', logo: 'pandas' },
      { name: 'NumPy', logo: 'numpy' },
      { name: 'R', logo: 'r' },
      { name: 'MATLAB', logo: 'matlab' },
    ],
  },
  {
    title: { id: 'Pemrograman Web', en: 'Web Programming' },
    items: [
      { name: 'HTML', logo: 'html' },
      { name: 'CSS', logo: 'css' },
      { name: 'JavaScript', logo: 'javascript' },
      { name: 'TypeScript', logo: 'typescript' },
      { name: 'JSX', logo: 'react' },
      { name: 'Next.js', logo: 'nextjs' },
    ],
  },
  {
    title: { id: 'Kemampuan Lainnya', en: 'Other Strengths' },
    items: [
      { name: { id: 'Statistika', en: 'Statistics' }, logo: 'stats' },
      { name: 'Problem Solving', logo: 'puzzle' },
      { name: { id: 'Pemodelan Matematika', en: 'Mathematical Modelling' }, logo: 'model' },
      { name: { id: 'Perbankan', en: 'Banking' }, logo: 'bank' },
      { name: { id: 'Bahasa Inggris', en: 'English' }, logo: 'globe' },
    ],
  },
]
