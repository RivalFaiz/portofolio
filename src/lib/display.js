import { pick, termIn } from '@/lib/i18n'

/* Helper tampilan yang dipakai di kartu dan halaman detail */

// Urutan prioritas: gallery (foto + penjelasan) → images (beberapa foto) → image (satu foto)
export const imagesOf = (item) => {
  if (item.gallery?.length) {
    const photos = item.gallery.map((g) => g.image).filter(Boolean)
    // `cover` (opsional) jadi foto pertama di kartu
    return item.cover ? [item.cover, ...photos.filter((p) => p !== item.cover)] : photos
  }
  if (item.images?.length) return item.images
  return item.image ? [item.image] : []
}

// "Website – Colimp", "Skripsi – ...", dst.
export const projectTitle = (p, lang) => {
  const title = pick(p.title, lang)
  return p.kind ? `${termIn(p.kind, lang)} · ${title}` : title
}

// Paragraf pembuka: `overview` (teks atau daftar paragraf), kalau kosong pakai `desc`
export const paragraphsOf = (item, lang) => {
  const overview = pick(item.overview, lang)
  if (Array.isArray(overview)) return overview
  if (overview) return [overview]
  const desc = pick(item.desc, lang)
  return desc ? [desc] : []
}
