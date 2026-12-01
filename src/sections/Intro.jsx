import { useState } from 'react'
import { profile } from '@/content/profile'
import { ui } from '@/content/ui'
import { useLang } from '@/lib/i18n'
// Foto utama ada di public/profile/main.jpeg dan disajikan apa adanya (tidak dikompres ulang)
const fotoHD = 'profile/main.jpeg'
import { Container } from '@/components/common'
import { education } from '@/content/education'

/* Pendidikan: garis waktu tipis dengan titik emas, ditaruh di bawah foto */
function Education({ className = '' }) {
  const { t } = useLang()
  return (
    <section className={className}>
      <h2 className="text-xs font-medium tracking-[0.16em] text-muted uppercase">{t(ui.education)}</h2>
      <ol className="mt-4 space-y-5 border-l border-rule pl-5">
        {education.map((ed) => (
          <li key={ed.school} className="relative">
            <span aria-hidden="true" className="absolute top-[0.45rem] left-[-1.47rem] size-1.75 rotate-45 bg-gold" />
            <p className="font-medium leading-snug text-ink">{ed.school}</p>
            <p className="mt-0.5 text-sm text-muted">
              {t(ed.degree)} · {ed.period}
            </p>
            {ed.detail && <p className="mt-1 text-sm text-ink/70">{t(ed.detail)}</p>}
          </li>
        ))}
      </ol>
    </section>
  )
}

/* Ikon kecil (garis tipis, ukuran 18px) */
const icons = {
  pin: <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Zm0-8.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />,
  cap: <path d="m3 9 9-4.5L21 9l-9 4.5L3 9Zm3.5 1.8V15c0 1.4 2.5 3 5.5 3s5.5-1.6 5.5-3v-4.2M21 9v5" />,
  mail: <path d="M4 6.5h16v11H4zM4.5 7l7.5 6 7.5-6" />,
  arrow: <path d="M7 17 17 7M9 7h8v8" />,
  down: <path d="M12 5v14m-6-6 6 6 6-6" />,
}
function Icon({ name, className = 'size-[18px]' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {icons[name]}
    </svg>
  )
}
// Logo GitHub & LinkedIn (bentuk resmi, diisi warna)
const GitHubLogo = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="size-[18px]" aria-hidden="true">
    <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
  </svg>
)
const WhatsAppLogo = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="size-[18px]" aria-hidden="true">
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.28-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.41Z" />
  </svg>
)
const InstagramLogo = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-[18px]" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
  </svg>
)
const LinkedInLogo = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="size-[17px]" aria-hidden="true">
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4V21H3V9.5Zm7 0h3.8v1.6h.06c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.14V21h-4v-5.1c0-1.22-.02-2.79-1.7-2.79-1.7 0-1.96 1.33-1.96 2.7V21h-4V9.5Z" />
  </svg>
)

/* Foto kotak polos, dengan keterangan kecil di bawahnya. Kalau foto belum ada, tampil inisial. */
function Photo({ caption }) {
  const [failed, setFailed] = useState(false)
  const initials = profile.shortName
    .split(' ')
    .map((w) => w[0])
    .join('')

  return (
    <figure className="mx-auto w-full max-w-[21rem]">
      <div className="aspect-square w-full overflow-hidden rounded-md bg-[#dde4ed]">
        {profile.photo && !failed ? (
          <img src={fotoHD} alt={profile.name} onError={() => setFailed(true)} decoding="async" fetchPriority="high" className="h-full w-full object-cover object-top" />
        ) : (
          <div className="flex h-full items-center justify-center">
            <span className="font-serif text-6xl text-accent/30 italic">{initials}</span>
          </div>
        )}
      </div>
      {caption && <figcaption className="mt-4 space-y-1.5 border-t border-rule pt-4 text-sm text-muted">{caption}</figcaption>}
    </figure>
  )
}

/* Paragraf dengan bagian **...** yang disorot */
/* **...** jadi sorotan, *...* jadi huruf miring */
function Highlighted({ text }) {
  return text.split('**').map((part, i) =>
    i % 2 ? (
      <mark key={i} className="rounded-sm bg-highlight box-decoration-clone px-1 font-medium text-ink">
        {part}
      </mark>
    ) : (
      part.split('*').map((bit, j) => (j % 2 ? <em key={`${i}-${j}`}>{bit}</em> : bit))
    ),
  )
}

/* Kalimat pertama jadi kalimat pembuka, sisanya paragraf biasa */
function splitLead(text) {
  const i = text.indexOf('. ')
  return i < 0 ? [text, ''] : [text.slice(0, i + 1), text.slice(i + 2)]
}

export default function Intro() {
  const { t } = useLang()
  const [lead, rest] = splitLead(t(profile.intro).join(' '))

  return (
    <section id="top" className="relative isolate overflow-x-clip pt-8 pb-8 sm:pt-14 sm:pb-10 lg:pt-20 lg:pb-12">
      {/* Latar: satu cahaya biru samar di kanan atas, dan garis emas tipis penutup */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-28 bottom-0 -z-10">
        <div className="absolute -top-56 right-[-10%] size-[42rem] rounded-full bg-[radial-gradient(closest-side,rgb(196_212_234/0.7),transparent)]" />
      </div>

      <Container className="grid items-start gap-10 md:grid-cols-12 md:gap-12 lg:gap-20">
        {/* Teks */}
        <div className="order-2 animate-[fadeUp_0.7s_ease-out_both] md:order-1 md:col-span-7">
          {profile.headline && (
            <p className="mb-3 text-xs font-medium tracking-[0.16em] text-accent uppercase sm:text-sm">{t(profile.headline)}</p>
          )}
          <h1 className="font-serif text-[2.6rem] leading-[1.02] font-medium tracking-tight text-navy sm:text-5xl lg:text-[4rem]">
            {profile.name}
          </h1>

          <div aria-hidden="true" className="mt-7 flex items-center gap-2">
            <span className="h-px w-14 bg-gold" />
            <span className="size-1.5 rotate-45 bg-gold" />
          </div>

          {/* Kalimat pembuka lebih besar, lalu sisanya */}
          <p className="mt-7 max-w-xl font-serif text-[1.45rem] leading-snug text-ink sm:text-[1.6rem]">{lead}</p>
          {rest && (
            <p className="mt-5 max-w-xl leading-relaxed text-ink/75">
              <Highlighted text={rest} />
            </p>
          )}

          {/* Unduh CV: satu tombol kecil berwarna biru lembut */}
          {profile.resumeUrl && (
            <a
              href={t(profile.resumeUrl)}
              download
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-blue-soft px-5 py-2.5 text-sm font-medium text-white shadow-[0_10px_22px_-12px_rgb(47_95_149/0.75)] transition-[filter] hover:brightness-105"
            >
              <Icon name="down" className="size-4" />
              {t(ui.downloadCv)}
              <span className="text-white/70">PDF</span>
            </a>
          )}

          {/* Kontak: semuanya tautan kecil dengan ikon, tanpa tombol besar */}
          <div className={`flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted ${profile.resumeUrl ? 'mt-5' : 'mt-8'}`}>
            {[
              { href: `mailto:${profile.email}`, label: 'Email', icon: <Icon name="mail" /> },
              profile.whatsapp && { href: `https://wa.me/${profile.whatsapp}`, label: 'WhatsApp', icon: <WhatsAppLogo /> },
              profile.linkedin && { href: profile.linkedin, label: 'LinkedIn', icon: <LinkedInLogo /> },
              profile.instagram && { href: profile.instagram, label: 'Instagram', icon: <InstagramLogo /> },
              profile.github && { href: profile.github, label: 'GitHub', icon: <GitHubLogo /> },
            ]
              .filter(Boolean)
              .map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target={l.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noreferrer"
                  className="group inline-flex items-center gap-1.5 transition-colors hover:text-[#2f5f95]"
                >
                  <span className="opacity-70 transition-opacity group-hover:opacity-100">{l.icon}</span>
                  <span className="underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-[#2f5f95]/40">
                    {l.label}
                  </span>
                </a>
              ))}
          </div>

          {/* Di HP kolom foto sempit, jadi pendidikan ditaruh di sini */}
          <Education className="mt-10 md:hidden" />
        </div>

        {/* Foto */}
        <div className="order-1 w-56 animate-[fadeUp_0.7s_0.1s_ease-out_both] sm:w-64 md:order-2 md:col-span-5 md:w-full md:justify-self-end md:pt-2">
          <Photo
            caption={
              <>
                <span className="flex items-center gap-2">
                  <Icon name="cap" className="size-4 shrink-0 text-gold" />
                  {t(profile.role)}
                </span>
                <span className="flex items-center gap-2">
                  <Icon name="pin" className="size-4 shrink-0 text-gold" />
                  {profile.location}
                </span>
              </>
            }
          />
          <Education className="mx-auto mt-8 hidden w-full max-w-[21rem] md:block" />
        </div>
      </Container>
    </section>
  )
}
