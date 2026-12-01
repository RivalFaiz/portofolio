// Teks dua bahasa ditulis { id: '...', en: '...' }; teks biasa dipakai untuk kedua bahasa.
export const UPDATED = { id: 'November 2026', en: 'November 2026' } // ubah setiap kali kamu memperbarui isi

export const profile = {
  name: 'M. Rival Faiz Faturohman',
  shortName: 'Rival Faiz',
  headline: '', // teks kecil di atas nama (kosongkan '' kalau tidak dipakai), mis. { id: '...', en: '...' }
  role: { id: 'Lulusan Matematika, Universitas Diponegoro', en: 'Mathematics graduate, Universitas Diponegoro' },
  location: 'Semarang, Indonesia',
  email: 'rivalfaizf@gmail.com',
  photo: '/profile/main.jpeg', // = public/profile/main.jpeg, dipakai apa adanya tanpa kompresi
  // CV yang bisa diunduh (file ada di public/cv/), otomatis mengikuti bahasa yang dipilih
  resumeUrl: { id: '/cv/CV_M_Rival_Faiz_Faturohman_ID.pdf', en: '/cv/CV_M_Rival_Faiz_Faturohman_EN.pdf' },
  github: 'https://github.com/rivalfaiz',
  linkedin: 'https://www.linkedin.com/in/m-rival-faiz-faturohman-0952612b2/',
  instagram: 'https://www.instagram.com/rivalfaizf/',
  whatsapp: '6282127252504', // nomor untuk link wa.me (kode negara 62, tanpa 0 di depan)
  phone: '0821-2725-2504', // nomor yang ditampilkan
  // Paragraf "About" — ditulis dengan suara kamu sendiri
  intro: {
    // **...** = disorot, *...* = miring
    id: [
      'Lulusan Matematika Universitas Diponegoro dengan kemampuan analitis dan problem solving.',
      'Terpilih sebagai salah satu dari lima delegasi Indonesia pada **International Mathematics Competition for University Students (IMC) ke-33 di Bulgaria**. Meraih IPK 3,98 serta memiliki pengalaman riset dalam pemodelan dinamika neraca perbankan berdasarkan regulasi *Net Stable Funding Ratio* (NSFR). Saat ini, saya berfokus mengembangkan kompetensi di bidang *data analytics* dengan mengintegrasikan kemampuan matematis, pemikiran analitis, dan pendekatan kuantitatif untuk menghasilkan *business insights* serta mendukung pengambilan keputusan strategis berbasis data.',
    ],
    en: [
      'Mathematics graduate from Universitas Diponegoro with strong analytical and problem-solving skills.',
      'Selected as one of five Indonesian delegates at the **33rd International Mathematics Competition for University Students (IMC) in Bulgaria**. Graduated with a GPA of 3.98 and has research experience in modelling bank balance sheet dynamics under the *Net Stable Funding Ratio* (NSFR) regulation. I am currently focused on developing competence in *data analytics* by combining mathematical ability, analytical thinking and a quantitative approach to produce *business insights* and support strategic, data-driven decision-making.',
    ],
  },
}
