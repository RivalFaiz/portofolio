// Unggah semua foto portofolio ke Supabase Storage (versi kecil + besar, format WebP).
//
// Cara pakai:
//   1. Buat file .env.local di folder portofolio berisi:
//        SUPABASE_URL=https://xxxxxxxx.supabase.co
//        SUPABASE_SERVICE_KEY=eyJ...   (Settings > API > service_role — RAHASIA, jangan dibagikan / di-upload ke GitHub)
//   2. Jalankan:  node scripts/upload-images.mjs
//
// Hasilnya: bucket publik "portfolio" berisi thumb/<path>.webp (lebar 720) dan full/<path>.webp (lebar 1600),
// plus file src/content/imageManifest.json yang dipakai website untuk tahu foto apa saja yang ada.

import { readFileSync, readdirSync, statSync, writeFileSync, existsSync } from 'node:fs'
import { join, relative, extname } from 'node:path'
import sharp from 'sharp'

const ROOT = new URL('..', import.meta.url).pathname.replace(/^\/(\w:)/, '$1')
const ASSETS = join(ROOT, 'src/assets')
const BUCKET = 'portfolio'

// baca .env.local sederhana
const envFile = join(ROOT, '.env.local')
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*)\s*$/)
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '')
  }
}
const URL_ = process.env.SUPABASE_URL?.replace(/\/$/, '')
const KEY = process.env.SUPABASE_SERVICE_KEY
if (!URL_ || !KEY) {
  console.error('SUPABASE_URL dan SUPABASE_SERVICE_KEY belum diisi di .env.local')
  process.exit(1)
}
const auth = { Authorization: `Bearer ${KEY}`, apikey: KEY }

// 1. buat bucket publik (kalau sudah ada, abaikan)
const res = await fetch(`${URL_}/storage/v1/bucket`, {
  method: 'POST',
  headers: { ...auth, 'Content-Type': 'application/json' },
  body: JSON.stringify({ id: BUCKET, name: BUCKET, public: true }),
})
if (!res.ok && res.status !== 409 && !(await res.text()).includes('already exists')) {
  console.error('Gagal membuat bucket:', res.status)
  process.exit(1)
}

// 2. kumpulkan semua foto
const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f)
    return statSync(p).isDirectory() ? walk(p) : [p]
  })
const files = walk(ASSETS).filter((p) => /\.(jpe?g|png|webp|svg)$/i.test(p))

const upload = async (path, body, type) => {
  const r = await fetch(`${URL_}/storage/v1/object/${BUCKET}/${path}`, {
    method: 'POST',
    headers: { ...auth, 'Content-Type': type, 'x-upsert': 'true', 'Cache-Control': 'max-age=31536000' },
    body,
  })
  if (!r.ok) throw new Error(`${path}: ${r.status} ${await r.text()}`)
}

const manifest = []
let n = 0
for (const file of files) {
  const rel = '/' + relative(ASSETS, file).replaceAll('\\', '/') // mis. /projects/colimp/01-home.jpg
  const base = rel.slice(0, -extname(rel).length)
  if (/\.svg$/i.test(file)) {
    const svg = readFileSync(file)
    await upload(`thumb${base}.svg`, svg, 'image/svg+xml')
    await upload(`full${base}.svg`, svg, 'image/svg+xml')
  } else {
    const thumb = await sharp(file).resize({ width: 720, withoutEnlargement: true }).webp({ quality: 72 }).toBuffer()
    const full = await sharp(file).resize({ width: 1600, withoutEnlargement: true }).webp({ quality: 82 }).toBuffer()
    await upload(`thumb${base}.webp`, thumb, 'image/webp')
    await upload(`full${base}.webp`, full, 'image/webp')
  }
  manifest.push(rel)
  console.log(`${++n}/${files.length}  ${rel}`)
}

writeFileSync(join(ROOT, 'src/content/imageManifest.json'), JSON.stringify({ base: `${URL_}/storage/v1/object/public/${BUCKET}`, files: manifest.sort() }, null, 1))
console.log(`\nSelesai: ${n} foto diunggah ke bucket "${BUCKET}". Manifest ditulis ke src/content/imageManifest.json`)
