import Carousel from '@/components/Carousel'
import { ui } from '@/content/ui'
import { useLang } from '@/lib/i18n'
import { full } from '@/lib/images'

/* Foto bernomor + judul + penjelasan, berurutan ke bawah */
function Walkthrough({ gallery }) {
  const { t } = useLang()
  return (
    <section className="mt-14">
      <h2 className="text-xs font-medium tracking-[0.16em] text-muted uppercase">{t(ui.closerLook)}</h2>
      <ol className="mt-6 space-y-14 sm:space-y-16">
        {gallery.map((g, i) => (
          <li key={g.image}>
            <figure>
              {/* Satu cerita bisa berisi beberapa foto; semuanya disusun atas-bawah agar tetap besar dan jelas */}
              <div className="space-y-3">
                {(g.images || [g.image]).map((src, j) => (
                  <a
                    key={src}
                    href={full(src)}
                    target="_blank"
                    rel="noreferrer"
                    className="block overflow-hidden rounded-2xl border border-rule bg-frame transition-opacity hover:opacity-95"
                    title={t(ui.openFull)}
                  >
                    {/* Foto potret dibatasi tingginya supaya tidak memenuhi layar; klik untuk ukuran penuh */}
                    <img
                      src={full(src)}
                      alt={g.title ? (j ? `${g.title} (${j + 1})` : g.title) : `${t(ui.photo)} ${i + 1}`}
                      loading={i === 0 && j === 0 ? 'eager' : 'lazy'}
                      className="mx-auto max-h-[80vh] w-full object-contain"
                    />
                  </a>
                ))}
              </div>
              {(g.title || g.text) && (
                <figcaption className="mt-5 grid gap-x-5 gap-y-1 sm:grid-cols-[2.75rem_1fr]">
                  <span className="font-serif text-2xl leading-none text-gold sm:pt-0.5">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    {g.title && <h3 className="text-lg font-semibold text-ink">{g.title}</h3>}
                    {g.text && <p className="mt-1.5 leading-relaxed text-ink/80">{g.text}</p>}
                  </div>
                </figcaption>
              )}
            </figure>
          </li>
        ))}
      </ol>
    </section>
  )
}

/* Tata letak halaman detail — dipakai Projects, Awards, Experience, Certifications */
export default function DetailLayout({
  back,
  title,
  subtitle,
  meta = [],
  purpose,
  paragraphs = [],
  gallery = [],
  images = [],
  cover,
  coverTop = false,
  imageAlt,
  actions,
  prev,
  next,
  children,
}) {
  const { t } = useLang()
  const shownMeta = meta.filter((m) => m && m.value)

  return (
    <main className="relative isolate overflow-x-clip pt-6 pb-16 sm:pt-8 sm:pb-24">
      {/* Latar: hanya cahaya biru samar di kanan atas, dasar tetap putih */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-64 right-[-18%] -z-10 size-[46rem] rounded-full bg-[radial-gradient(closest-side,rgb(196_212_234/0.65),transparent)]"
      />

      {/* Bagian pembuka gaya artikel majalah: judul di tengah, lalu satu gambar lebar */}
      <div className="mx-auto w-full max-w-5xl px-5 sm:px-8">
        <a href={back.href} className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink">
          <span aria-hidden="true">←</span> {t(ui.backTo)} {back.label}
        </a>

        <header className="mx-auto mt-10 max-w-3xl animate-[fadeUp_0.6s_ease-out_both] text-center sm:mt-14">
          <h1 className="font-serif text-[2.2rem] leading-[1.08] font-medium tracking-tight text-balance text-navy sm:text-[3rem]">
            {title}
          </h1>
          {subtitle && <p className="mx-auto mt-5 max-w-2xl text-[17px] leading-snug text-balance text-muted">{subtitle}</p>}

          {/* ornamen: garis emas dengan belah ketupat di tengah */}
          <div aria-hidden="true" className="mt-7 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-gold/70" />
            <span className="size-1.5 rotate-45 bg-gold" />
            <span className="h-px w-12 bg-gold/70" />
          </div>

          {/* info ringkas dalam satu baris */}
          {shownMeta.length > 0 && (
            <dl className="mt-7 flex flex-wrap items-start justify-center gap-y-4">
              {shownMeta.map((m, i) => (
                <div key={m.label} className={`px-5 sm:px-7 ${i > 0 ? 'sm:border-l sm:border-rule' : ''}`}>
                  <dt className="text-[10px] font-medium tracking-[0.16em] text-gold uppercase">{m.label}</dt>
                  <dd className="mt-1 text-[15px] text-ink">{m.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </header>

        {/* Gambar sampul: selalu utuh, tidak dipotong */}
        {cover &&
          (coverTop ? (
            <figure className="mt-9 overflow-hidden rounded-2xl bg-white shadow-[0_30px_70px_-40px_rgb(22_38_61/0.5)] sm:mt-14">
              <img src={full(cover)} alt={imageAlt || title} className="aspect-[4/3] w-full object-contain p-2 sm:aspect-[16/8] sm:p-6" />
            </figure>
          ) : (
            <figure className="mt-9 flex justify-center sm:mt-14">
              <img
                src={full(cover)}
                alt={imageAlt || title}
                className="max-h-[75vh] w-auto max-w-full rounded-2xl shadow-[0_30px_70px_-40px_rgb(22_38_61/0.5)]"
              />
            </figure>
          ))}
      </div>

      <div className="mx-auto w-full max-w-3xl px-5 sm:px-8">
        <div>
        {/* Tanpa gallery berpenjelasan: tampilkan foto sebagai carousel di atas */}
        {gallery.length === 0 && images.length > (cover ? 1 : 0) && (
          <div className="mt-10 aspect-16/10 overflow-hidden rounded-2xl bg-frame">
            <Carousel images={images.map(full)} alt={imageAlt || title} fit="contain" className="h-full" />
          </div>
        )}


        {purpose && (
          <div className="mt-14 rounded-r-xl border-l-2 border-gold bg-[#f8f3ea] py-3.5 pr-4 pl-4">
            <p className="text-[10px] font-medium tracking-[0.12em] text-muted uppercase">{t(ui.purpose)}</p>
            <p className="mt-1.5 leading-relaxed text-ink">{purpose}</p>
          </div>
        )}

        <div className="mt-8 space-y-4 text-[17px] leading-relaxed text-ink/85">
          {paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {children}
        </div>

        {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}

        {gallery.length > 0 && <Walkthrough gallery={gallery} />}

        {/* Navigasi ke item sebelum / sesudahnya */}
        {(prev || next) && (
          <nav className="mt-16 grid gap-3 border-t border-rule pt-6 sm:grid-cols-2" aria-label="More">
            {prev ? (
              <a href={prev.href} className="-m-3 rounded-xl p-3 transition-colors hover:bg-band/70">
                <span className="text-xs text-muted">← {t(ui.previous)}</span>
                <span className="mt-1 block text-sm font-semibold text-ink">{prev.title}</span>
              </a>
            ) : (
              <span />
            )}
            {next && (
              <a href={next.href} className="-m-3 rounded-xl p-3 transition-colors hover:bg-band/70 sm:text-right">
                <span className="text-xs text-muted">{t(ui.next)} →</span>
                <span className="mt-1 block text-sm font-semibold text-ink">{next.title}</span>
              </a>
            )}
          </nav>
        )}
        </div>
      </div>
    </main>
  )
}

/* Tombol di halaman detail */
export function ActionLink({ href, children, primary = false }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[15px] font-medium transition ${
        primary ? 'bg-blue-soft text-white shadow-[0_10px_24px_-12px_rgb(47_95_149/0.75)] hover:brightness-105' : 'border border-rule text-ink hover:border-ink'
      }`}
    >
      {children} <span aria-hidden="true">↗</span>
    </a>
  )
}
