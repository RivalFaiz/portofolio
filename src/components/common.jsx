/* Lebar konten halaman (narrow: untuk halaman detail) */
export function Container({ children, className = '', narrow = false }) {
  return <div className={`mx-auto w-full px-5 sm:px-8 ${narrow ? 'max-w-3xl' : 'max-w-6xl'} ${className}`}>{children}</div>
}

/* Tanda panah kecil: memberi tahu pengunjung bahwa sesuatu bisa diklik */
export function OpenCue({ className = '' }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none flex size-8 items-center justify-center rounded-full bg-white/95 text-ink shadow-sm transition-colors group-hover:bg-[#3a6ea5] group-hover:text-white ${className}`}
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="size-4">
        <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  )
}

/* Link yang membuat seluruh kartu bisa diklik */
export function CardLink({ href, children }) {
  return (
    <a href={href} className="outline-none after:absolute after:inset-0 after:z-10 after:rounded-2xl">
      {children}
    </a>
  )
}

/* Satu baris di dalam Panel yang bisa diklik (ada tanda › di kanan) */
export function ItemLink({ href, children }) {
  return (
    <li>
      <a
        href={href}
        className="group -mx-3 flex items-center gap-4 rounded-xl px-3 py-5 transition-colors outline-none hover:bg-band/70 focus-visible:ring-2 focus-visible:ring-accent"
      >
        <div className="min-w-0 flex-1">{children}</div>
        <span aria-hidden="true" className="text-xl text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-ink">
          ›
        </span>
      </a>
    </li>
  )
}

/* Kotak ikon kecil (judul panel) */
export function IconTile({ children, className = 'size-9' }) {
  return <span className={`flex shrink-0 items-center justify-center rounded-xl bg-[#e9eff7] text-accent ${className}`}>{children}</span>
}

/* Kartu putih berisi daftar (Experience, Education, Certifications, Skills) */
export function Panel({ title, icon, children }) {
  return (
    <section className="rounded-2xl border border-[#e6ebf2] bg-white px-5 py-1 shadow-[0_1px_2px_rgb(31_58_95/0.05)] sm:px-7">
      {title && (
        <h3 className="flex items-center gap-3 pt-5 text-[15px] font-semibold text-ink">
          {icon && <IconTile>{icon}</IconTile>}
          {title}
        </h3>
      )}
      <ul className="divide-y divide-rule">{children}</ul>
    </section>
  )
}

/* Satu baris di dalam Panel */
export function Item({ children }) {
  return <li className="py-5">{children}</li>
}

/* Kartu putih untuk Projects & Awards */
// featured: kartu istimewa, sedikit hangat (krem keemasan) supaya menonjol tanpa ramai
export function Card({ children, featured = false }) {
  return (
    <article
      className={`group relative flex cursor-pointer flex-col rounded-2xl border p-2.5 transition-[box-shadow,translate,border-color] duration-300 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-accent hover:-translate-y-0.5 sm:p-3 ${
        featured
          ? 'border-[#e2cda4] bg-[linear-gradient(160deg,#f6e9d2_0%,#faf2e4_45%,#fdf8ef_100%)] shadow-[0_14px_34px_-18px_rgb(179_146_98/0.7)] hover:border-[#d4b783] hover:shadow-[0_20px_44px_-18px_rgb(179_146_98/0.75)]'
          : 'border-[#e6ebf2] bg-white shadow-[0_1px_2px_rgb(31_58_95/0.05)] hover:border-[#d5dfec] hover:shadow-[0_16px_36px_-18px_rgb(31_58_95/0.35)]'
      }`}
    >
      {children}
    </article>
  )
}

/* Area gambar di atas kartu. Tanpa gambar: latar "kertas berpetak" + isi `empty`.
   Panah di pojok kanan atas = tanda kartu bisa diklik. */
export function CardMedia({ children, empty, label, featured = false }) {
  return (
    <div className="relative aspect-16/10 overflow-hidden rounded-xl bg-frame">
      {/* Label di pojok kiri atas foto, mis. jenis proyek atau peringkat */}
      {label && (
        <span
          className={`pointer-events-none absolute top-3 left-3 z-10 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide shadow-sm backdrop-blur-sm ${
            featured ? 'bg-[linear-gradient(135deg,#c9a66b,#a8854f)] text-white' : 'bg-white/90 text-accent'
          }`}
        >
          {featured && (
            <svg viewBox="0 0 24 24" fill="currentColor" className="size-3" aria-hidden="true">
              <path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6-4.5-4.2 6.1-.7z" />
            </svg>
          )}
          {label}
        </span>
      )}
      {children ?? (
        <div className="flex h-full items-center justify-center bg-[linear-gradient(to_right,rgb(0_0_0/0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgb(0_0_0/0.04)_1px,transparent_1px)] bg-[size:22px_22px] p-6 text-center text-muted">
          {empty}
        </div>
      )}
      <OpenCue className="absolute top-3 right-3 z-10" />
    </div>
  )
}

/* Isi teks kartu: judul, subjudul, deskripsi (maks. 3 baris supaya kartu seragam), baris info */
export function CardBody({ title, subtitle, desc, children }) {
  return (
    <div className="flex flex-1 flex-col px-2 pt-4 pb-1.5">
      <h3 className="text-[17px] leading-snug font-semibold text-ink">{title}</h3>
      {subtitle && <p className="mt-1 line-clamp-2 text-sm leading-snug text-muted">{subtitle}</p>}
      {desc && <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink/75">{desc}</p>}
      {children}
    </div>
  )
}

/* Baris info 3 kolom di bawah kartu — selalu rata bawah & satu baris */
export function CardMeta({ items }) {
  return (
    // mt-auto: selalu di dasar kartu. Kolom 1 lebih lebar, kolom 3 (tahun) lebih sempit.
    <div className="mt-auto pt-5">
      <dl
        className={`grid gap-3 border-t border-rule pt-4 ${
          items.length === 2 ? 'grid-cols-[minmax(0,1fr)_minmax(0,0.45fr)]' : 'grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)_minmax(0,0.6fr)]'
        }`}
      >
        {items.map((m) => (
          <div key={m.label} className="min-w-0">
            <dt className="text-[10px] font-medium tracking-[0.12em] text-muted uppercase">{m.label}</dt>
            <dd className="mt-1 truncate text-xs font-semibold text-ink" title={m.value}>
              {m.value || '-'}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

/* Tata letak 2 kolom di laptop: daftar utama + kolom samping */
export function WithSidebar({ main, side }) {
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
      <div className="min-w-0">{main}</div>
      <aside className="space-y-5 lg:sticky lg:top-20">{side}</aside>
    </div>
  )
}

/* Ikon medali sederhana */
export function MedalIcon({ className = 'size-5' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden="true">
      <circle cx="12" cy="15" r="5" />
      <path d="M8.5 11 6 3h4l2 5 2-5h4l-2.5 8" strokeLinejoin="round" />
    </svg>
  )
}
