import { profile, UPDATED } from '@/content/profile'
import { ui } from '@/content/ui'
import { useLang } from '@/lib/i18n'
import { Container } from '@/components/common'

/* Penutup halaman: pita navy tua dengan garis emas tipis */
export default function Footer() {
  const { t } = useLang()
  return (
    <footer className="relative overflow-hidden bg-navy text-white/80">
      {/* garis emas tipis di atas + cahaya lembut */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,#b39262_30%,#b39262_70%,transparent)]" />
      <div aria-hidden="true" className="absolute -top-32 right-[-10%] size-[30rem] rounded-full bg-[radial-gradient(closest-side,rgb(58_95_143/0.45),transparent)]" />

      <Container className="relative py-14 sm:py-16">
        <p className="font-serif text-2xl text-white sm:text-3xl">{profile.name}</p>
        <p className="mt-4 max-w-xl">
          {t(ui.contact)}{' '}
          <a
            href={`mailto:${profile.email}`}
            className="text-white underline decoration-gold/70 underline-offset-4 transition-colors hover:decoration-gold"
          >
            {profile.email}
          </a>
          {profile.whatsapp && (
            <>
              {' '}
              {t(ui.contactOr)}{' '}
              <a
                href={`https://wa.me/${profile.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                className="whitespace-nowrap text-white underline decoration-gold/70 underline-offset-4 transition-colors hover:decoration-gold"
              >
                {profile.phone}
              </a>
            </>
          )}
          .
        </p>
        <div className="mt-6 flex gap-5 text-sm">
          <a href={profile.github} target="_blank" rel="noreferrer" className="transition-colors hover:text-white">
            GitHub ↗
          </a>
          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="transition-colors hover:text-white">
              LinkedIn ↗
            </a>
          )}
          {profile.instagram && (
            <a href={profile.instagram} target="_blank" rel="noreferrer" className="transition-colors hover:text-white">
              Instagram ↗
            </a>
          )}
        </div>
        <p className="mt-10 border-t border-white/10 pt-4 text-sm text-white/50">
          {t(ui.lastUpdated)} {t(UPDATED)}.
        </p>
      </Container>
    </footer>
  )
}
