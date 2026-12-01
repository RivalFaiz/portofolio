import { profile } from '@/content/profile'
import { ui } from '@/content/ui'
import { LANGS, useLang } from '@/lib/i18n'
import { Container } from '@/components/common'

/* Pilihan bahasa: ID · EN */
function LangSwitch() {
  const { lang, setLang, t } = useLang()
  return (
    <div role="group" aria-label={t(ui.language)} className="flex items-center gap-1 text-sm">
      {LANGS.map((l, i) => (
        <span key={l} className="flex items-center gap-1">
          {i > 0 && (
            <span aria-hidden="true" className="text-rule">
              /
            </span>
          )}
          <button
            type="button"
            onClick={() => setLang(l)}
            aria-pressed={lang === l}
            className={`rounded px-1 py-0.5 uppercase transition-colors ${lang === l ? 'font-semibold text-ink' : 'text-muted hover:text-ink'}`}
          >
            {l}
          </button>
        </span>
      ))}
    </div>
  )
}

export default function Header() {
  return (
    <header className="relative z-10 pt-6 sm:pt-8">
      <Container className="flex items-center justify-between gap-4 text-[15px]">
        <a href="#top" className="font-medium">
          {profile.shortName}
        </a>
        <div className="flex items-center gap-4 sm:gap-6">
          <a href={`mailto:${profile.email}`} className="hidden text-muted transition-colors hover:text-ink sm:inline">
            {profile.email}
          </a>
          <LangSwitch />
        </div>
      </Container>
    </header>
  )
}
