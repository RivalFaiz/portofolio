import { certifications } from '@/content/certifications'
import { skills } from '@/content/skills'
import { ui } from '@/content/ui'
import { useLang } from '@/lib/i18n'
import { thumb } from '@/lib/images'
import { detailHref } from '@/lib/slug'
import { CardLink, Item, OpenCue, Panel, WithSidebar } from '@/components/common'
import { IconSpark } from '@/components/icons'

/* Gambar sertifikat. Kalau belum ada gambar, tampil skornya (mis. TOEFL) dengan latar lembut. */
function CertMedia({ cert }) {
  const { t } = useLang()
  if (cert.image) {
    return (
      <div className="relative overflow-hidden rounded-xl bg-[#f4f2ee] ring-1 ring-black/5">
        <OpenCue className="absolute top-3 right-3 z-10" />
        <img
          src={thumb(cert.image)}
          alt={t(cert.name)}
          loading="lazy"
          className="aspect-[40/21] w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
    )
  }
  return (
    <div className="relative flex aspect-[40/21] flex-col items-center justify-center overflow-hidden rounded-xl bg-[linear-gradient(140deg,#16263d_0%,#1f3a5f_60%,#2c568a_100%)] text-center text-white">
      <div aria-hidden="true" className="absolute inset-3 rounded-lg border border-white/15" />
      <div aria-hidden="true" className="absolute -top-16 -right-10 size-48 rounded-full bg-[#b39262]/25 blur-3xl" />
      {cert.score ? (
        <>
          <span className="relative font-serif text-5xl leading-none sm:text-6xl">{cert.score.value}</span>
          <span className="relative mt-3 text-[11px] font-medium tracking-[0.16em] text-gold-soft uppercase">{cert.score.label}</span>
        </>
      ) : (
        <span className="relative px-6 font-serif text-xl">{t(cert.name)}</span>
      )}
    </div>
  )
}

function CertCard({ cert }) {
  const { t, term } = useLang()
  return (
    <article className="group relative flex cursor-pointer flex-col rounded-2xl border border-[#e6ebf2] bg-white p-2.5 shadow-[0_1px_2px_rgb(31_58_95/0.05)] transition-[box-shadow,translate] duration-300 has-[a:focus-visible]:ring-2 has-[a:focus-visible]:ring-accent hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-18px_rgb(31_58_95/0.35)] sm:p-3">
      <CertMedia cert={cert} />
      <div className="flex flex-1 flex-col px-2 pt-4 pb-1.5">
        <h4 className="text-[16px] leading-snug font-semibold text-ink">
          <CardLink href={detailHref('certifications', cert)}>{t(cert.name)}</CardLink>
        </h4>
        {cert.desc && <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink/75">{t(cert.desc)}</p>}
        <p className="mt-1 text-sm text-muted">
          {t(cert.issuer)} · {cert.issued}
        </p>

        {cert.skills?.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {cert.skills.map((s) => (
              <span key={s} className="rounded-full bg-[#e9eff7] px-2.5 py-0.5 text-xs font-medium text-accent">
                {term(s)}
              </span>
            ))}
          </div>
        )}

        {/* baris bawah: ID / masa berlaku di kiri, tombol kredensial di kanan */}
        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <p className="min-w-0 text-[11px] leading-snug text-muted">
            {cert.credentialId && (
              <>
                <span className="block tracking-[0.12em] uppercase">{t(ui.meta.credentialId)}</span>
                <span className="block truncate text-ink/70">{cert.credentialId}</span>
              </>
            )}
            {!cert.credentialId && cert.expires && (
              <>
                <span className="block tracking-[0.12em] uppercase">{t(ui.meta.validUntil)}</span>
                <span className="block text-ink/70">{cert.expires}</span>
              </>
            )}
          </p>
          {cert.url && (
            <a
              href={cert.url}
              target="_blank"
              rel="noreferrer"
              className="relative z-20 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-blue-soft px-3.5 py-1.5 text-[13px] font-medium text-white shadow-[0_8px_18px_-10px_rgb(47_95_149/0.7)] transition-[filter] hover:brightness-105"
            >
              {t(ui.showCredential)} <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default function CertificationsTab() {
  const { t } = useLang()
  return (
    <WithSidebar
      main={
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
          {certifications.map((c) => (
            <CertCard key={t(c.name)} cert={c} />
          ))}
        </div>
      }
      side={
        <Panel title={t(ui.skills)} icon={<IconSpark />}>
          {skills.map(([group, items]) => (
            <Item key={t(group)}>
              <p className="text-sm font-semibold text-ink">{t(group)}</p>
              <p className="mt-0.5 text-sm leading-relaxed text-ink/75">{t(items)}</p>
            </Item>
          ))}
        </Panel>
      }
    />
  )
}
