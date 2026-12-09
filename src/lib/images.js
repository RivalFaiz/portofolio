/* Semua foto disimpan di src/assets/ dan dioptimalkan otomatis saat build (vite-imagetools):
     thumb → lebar maks. 720 px, WebP  — untuk kartu (ringan, cepat tampil)
     full  → lebar maks. 1600 px, WebP — untuk halaman detail dan "buka ukuran penuh"
   Foto yang lebih kecil dari ukuran itu tidak diperbesar.

   Di file content, foto ditulis seperti biasa dengan path relatif ke src/assets,
   mis. '/projects/colimp/01-home.jpg'  →  src/assets/projects/colimp/01-home.jpg */

const thumbs = import.meta.glob('../assets/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', {
  eager: true,
  import: 'default',
  query: { w: '720', format: 'webp', quality: '72' },
})
const fulls = import.meta.glob('../assets/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', {
  eager: true,
  import: 'default',
  query: { w: '1600', format: 'webp', quality: '82' },
})
// SVG tidak perlu diubah
const vectors = import.meta.glob('../assets/**/*.svg', { eager: true, import: 'default', query: '?url' })

const ROOT = '../assets'
const key = (path) => ROOT + path

export const thumb = (path) => thumbs[key(path)] ?? vectors[key(path)] ?? path
export const full = (path) => fulls[key(path)] ?? vectors[key(path)] ?? path

/* Foto otomatis berdasarkan nama file: src/assets/<folder>/<id>-1.jpg, <id>-2.jpg, ...
   Dipakai untuk penghargaan (folder 'awards') dan pengalaman (folder 'experience').
   Beberapa foto untuk satu cerita diberi huruf: <id>-2a.jpg, <id>-2b.jpg, ... Di halaman detail
   foto-foto itu tampil bersusun atas-bawah dengan satu keterangan; di kartu dipakai foto pertamanya. */
export function photoGroupsFor(folder, id) {
  const prefix = `${ROOT}/${folder}/${id}-`
  const groups = new Map()
  for (const k of Object.keys(fulls)) {
    if (!k.startsWith(prefix)) continue
    const m = k.slice(prefix.length).match(/^(\d+)([a-z]?)\.\w+$/)
    if (!m) continue
    const n = parseInt(m[1], 10)
    if (!groups.has(n)) groups.set(n, [])
    groups.get(n).push([m[2], k.slice(ROOT.length)])
  }
  return [...groups.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([, list]) => list.sort((a, b) => a[0].localeCompare(b[0])).map(([, path]) => path))
}

export function photosFor(folder, id) {
  return photoGroupsFor(folder, id).map((group) => group[0])
}
