import { useEffect, useRef, useState } from 'react'
import { ui } from '@/content/ui'
import { useLang } from '@/lib/i18n'

const INTERVAL = 4500 // jeda antar-foto saat bergeser otomatis (ms)
const RESUME_AFTER = 8000 // setelah pengunjung menggeser sendiri, tunggu sekian ms sebelum lanjut otomatis

// Jeda awal sedikit berbeda untuk tiap carousel, supaya kartu-kartu tidak bergeser bersamaan
const offsetFor = (key = '') => ([...key].reduce((a, c) => a + c.charCodeAt(0), 0) % 7) * 300

/* Foto yang bisa digeser: usap di HP, tombol panah di laptop, titik penanda di bawah.
   Bergeser otomatis saat terlihat di layar; berhenti sementara saat disentuh / disorot kursor.
   Pakai scroll-snap bawaan browser — ringan, tanpa library.
   fit: 'cover' (penuh, terpotong sedikit — untuk kartu) | 'contain' (utuh — untuk halaman detail)
   position: bagian foto yang diutamakan saat dipotong, mis. 'top' (screenshot) atau '50% 30%' (foto orang) */
export default function Carousel({ images, alt = '', className = '', fit = 'cover', position = 'top', autoplay = true }) {
  const { lang, t } = useLang()
  const track = useRef(null)
  const hovering = useRef(false)
  const lastTouch = useRef(0)
  const [index, setIndex] = useState(0)
  const many = images.length > 1
  const offset = offsetFor(images[0])

  const go = (i) => {
    const el = track.current
    const next = Math.max(0, Math.min(images.length - 1, i))
    el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' })
  }
  const touched = () => {
    lastTouch.current = Date.now()
  }
  const onScroll = () => {
    const el = track.current
    setIndex(Math.round(el.scrollLeft / el.clientWidth))
  }

  // Geser otomatis: hanya kalau terlihat di layar, tab aktif, tidak disorot, dan pengunjung tidak minta gerak dikurangi
  useEffect(() => {
    if (!many || !autoplay) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const el = track.current
    let visible = false
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0.6 })
    io.observe(el)

    let timer
    const tick = () => {
      const idle = Date.now() - lastTouch.current > RESUME_AFTER
      if (visible && idle && !hovering.current && !document.hidden) {
        const i = Math.round(el.scrollLeft / el.clientWidth)
        const next = i >= images.length - 1 ? 0 : i + 1
        el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' })
      }
      timer = setTimeout(tick, INTERVAL)
    }
    timer = setTimeout(tick, INTERVAL + offset)
    return () => {
      clearTimeout(timer)
      io.disconnect()
    }
  }, [many, autoplay, images.length, offset])

  const arrow =
    'absolute top-1/2 z-20 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-ink shadow-sm transition-opacity hover:bg-white focus-visible:opacity-100 disabled:hidden sm:opacity-0 sm:group-hover/car:opacity-100'

  return (
    // Di kartu: klik foto membuka detail; tombol panah & titik (z-20) tetap bisa dipakai
    <div
      className={`group/car relative overflow-hidden ${className}`}
      aria-roledescription="carousel"
      onMouseEnter={() => (hovering.current = true)}
      onMouseLeave={() => (hovering.current = false)}
      onFocus={() => (hovering.current = true)}
      onBlur={() => (hovering.current = false)}
    >
      <div
        ref={track}
        onScroll={many ? onScroll : undefined}
        onPointerDown={touched}
        onTouchStart={touched}
        onWheel={touched}
        className="flex h-full snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((src, i) =>
          // Hanya foto yang tampil + foto berikutnya yang diunduh; sisanya menyusul saat bergeser
          i <= index + 1 ? (
            <img
              key={src}
              src={src}
              alt={many ? `${alt} · ${ui.photoOf[lang](i + 1, images.length)}` : alt}
              loading="lazy"
              draggable="false"
              className={`h-full w-full shrink-0 snap-center ${fit === 'contain' ? 'object-contain' : 'object-cover'}`}
              style={fit === 'contain' ? undefined : { objectPosition: position }}
            />
          ) : (
            <div key={src} className="h-full w-full shrink-0 snap-center" aria-hidden="true" />
          ),
        )}
      </div>

      {many && (
        <>
          <button
            type="button"
            aria-label={t(ui.prevPhoto)}
            onClick={() => {
              touched()
              go(index - 1)
            }}
            disabled={index === 0}
            className={`${arrow} left-2`}
          >
            ‹
          </button>
          <button
            type="button"
            aria-label={t(ui.nextPhoto)}
            onClick={() => {
              touched()
              go(index + 1)
            }}
            disabled={index === images.length - 1}
            className={`${arrow} right-2`}
          >
            ›
          </button>
          <div className="absolute bottom-2.5 left-1/2 z-20 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/30 px-2 py-1.5 backdrop-blur-sm">
            {images.map((src, i) => (
              <button
                key={src}
                type="button"
                aria-label={`${t(ui.showPhoto)} ${i + 1}`}
                aria-current={i === index}
                onClick={() => {
                  touched()
                  go(i)
                }}
                className={`size-1.5 rounded-full transition-colors ${i === index ? 'bg-white' : 'bg-white/45'}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
