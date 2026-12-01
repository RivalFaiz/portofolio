import { pick } from '@/lib/i18n'

/* Alamat halaman detail, mis. #/projects/colimp.
   Selalu dibuat dari teks bahasa Inggris, jadi alamatnya sama di kedua bahasa. */

export function slugify(text = '') {
  return text
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

const en = (v) => pick(v, 'en')

// Cara membuat slug untuk tiap jenis isi (bisa ditimpa dengan field `slug` di data)
export const slugOf = {
  projects: (p) => p.slug || slugify(en(p.title)),
  awards: (a) => a.slug || a.id,
  experience: (e) => e.slug || slugify(`${en(e.title)} ${en(e.org)}`),
  certifications: (c) => c.slug || slugify(en(c.name)),
}

export const detailHref = (section, item) => `#/${section}/${slugOf[section](item)}`
