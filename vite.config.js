import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { imagetools } from 'vite-imagetools'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // imagetools: foto di src/assets dikecilkan & diubah ke WebP saat build (lihat src/lib/images.js)
  // './' agar situs jalan di rivalfaiz.github.io/portofolio/ maupun di root (rute memakai hash)
  base: './',
  plugins: [react(), tailwindcss(), imagetools()],
  resolve: {
    // '@/…' → src/. Root-relative ('/src') instead of an absolute path: on Windows an
    // absolute path can differ in drive-letter case (D:\ vs d:\), which made Vite bundle
    // React twice and crash the production build.
    alias: [{ find: /^@\//, replacement: '/src/' }],
    dedupe: ['react', 'react-dom'],
  },
})
