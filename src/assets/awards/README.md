# Foto penghargaan

Taruh foto penghargaan (dari LinkedIn, sertifikat, medali, dokumentasi lomba) di folder ini.

Nama file diawali **id** penghargaan dari `src/content/awards.js`, lalu nomor urut:

| Penghargaan | Contoh nama file |
|---|---|
| Anugerah DIKTISAINTEK 2026 | `diktisaintek-2026-1.jpg`, `diktisaintek-2026-2.jpg`, … |
| IMC 2026 | `imc-2026-1.jpg`, `imc-2026-2.jpg` |
| ONMIPA-PT 2026 | `onmipa-2026-1.jpg` |
| Matics 2026 | `matics-2026-1.jpg` |
| LSM XXXIV 2026 | `lsm-2026-1.jpg` |
| MAG Day 2025 | `magd-2025-1.jpg` |
| Pelangi Matematika 2024 | `pelangi-2024-1.jpg` |
| Calculus Paper & Poster 2024 | `calculus-2024-1.jpg` |

Format: jpg, jpeg, png, webp. Foto otomatis muncul di tab Awards — tidak perlu mengubah kode.

## Penjelasan tiap foto

Di `src/content/awards.js`, isi `captions` dengan urutan yang sama seperti nomor foto:

```js
captions: [
  { title: 'Certificate', text: 'Penjelasan foto -1' },
  { title: 'On stage', text: 'Penjelasan foto -2' },
],
```

Foto + penjelasannya tampil berurutan (01, 02, 03 …) di halaman detail penghargaan.
