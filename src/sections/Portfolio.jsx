import { useRef } from 'react'
import { useHashTab } from '@/hooks/useHashTab'
import { ui } from '@/content/ui'
import { useLang } from '@/lib/i18n'
import { Container } from '@/components/common'
import { IconBriefcase, IconCertificate, IconInfo, IconMedal, IconProjects } from '@/components/icons'
import ProjectsTab from './tabs/ProjectsTab'
import AwardsTab from './tabs/AwardsTab'
import ExperienceTab from './tabs/ExperienceTab'
import CertificationsTab from './tabs/CertificationsTab'

// Urutan tab. Nama tab dan kalimat petunjuknya (hint) ada di content/ui.js.
const tabs = [
  { id: 'awards', Panel: AwardsTab, Icon: IconMedal },
  { id: 'projects', Panel: ProjectsTab, Icon: IconProjects },
  { id: 'experience', Panel: ExperienceTab, Icon: IconBriefcase },
  { id: 'certifications', Panel: CertificationsTab, Icon: IconCertificate },
]

export default function Portfolio() {
  const { t } = useLang()
  const [active, select] = useHashTab(
    tabs.map((tab) => tab.id),
    'work',
  )
  const refs = useRef({})
  const current = tabs.find((tab) => tab.id === active)

  // Panah kiri/kanan untuk pindah tab (aksesibilitas keyboard)
  const onKeyDown = (e) => {
    const i = tabs.findIndex((tab) => tab.id === active)
    const next = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null
    if (next === null) return
    e.preventDefault()
    const tab = tabs[(next + tabs.length) % tabs.length]
    select(tab.id)
    refs.current[tab.id]?.focus()
  }

  return (
    <section id="work" className="font-sans">
      {/* Bar tab (pill), menempel di atas saat di-scroll */}
      <div className="sticky top-0 z-20 bg-[#eef2f7]/90 pt-3 backdrop-blur-md sm:pt-5">
        <Container className="flex items-center justify-between gap-6">
          <div role="tablist" aria-label="Portfolio" className="grid w-full grid-cols-4 gap-1.5 py-2.5 sm:flex sm:w-auto sm:gap-2.5 sm:py-3" onKeyDown={onKeyDown}>
            {tabs.map((tab) => {
              const on = tab.id === active
              return (
                <button
                  key={tab.id}
                  ref={(el) => (refs.current[tab.id] = el)}
                  id={`tab-${tab.id}`}
                  role="tab"
                  type="button"
                  aria-selected={on}
                  aria-controls={`panel-${tab.id}`}
                  tabIndex={on ? 0 : -1}
                  onClick={() => select(tab.id)}
                  className={`flex min-w-0 shrink-0 flex-col items-center gap-1 rounded-xl border px-1 py-2 text-[11px] font-medium sm:flex-row sm:gap-2 sm:px-4 sm:text-[15px] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-accent/40 ${
                    on
                      ? 'border-transparent bg-blue-soft text-white shadow-[0_8px_20px_-10px_rgb(47_95_149/0.75)]'
                      : 'border-[#e2e8f0] bg-white text-ink/75 hover:border-[#cfd9e6] hover:text-accent'
                  }`}
                >
                  <tab.Icon className={`size-4 ${on ? 'text-gold-soft' : 'text-accent/70'}`} />
                  <span className="max-w-full truncate">{t(ui.tabs[tab.id])}</span>
                </button>
              )
            })}
          </div>
          {/* Petunjuk singkat di sisi kanan bar tab (laptop) */}
          {ui.hints[current.id] && (
            <p className="hidden shrink-0 items-center gap-1.5 text-sm text-muted lg:flex">
              <IconInfo className="size-3.5" />
              {t(ui.hints[current.id])}
            </p>
          )}
        </Container>
      </div>

      {/* Isi tab */}
      <div className="min-h-[70vh] bg-[linear-gradient(180deg,#eef2f7_0%,#f4f1ea_100%)] pt-4 pb-10 sm:pt-6">
        <Container>
          <div id={`panel-${current.id}`} role="tabpanel" aria-labelledby={`tab-${current.id}`}>
            {/* Di HP dan tablet: petunjuk cukup teks kecil di atas isi */}
            {ui.hints[current.id] && <p className="mb-4 text-center text-[13px] text-muted lg:hidden">{t(ui.hints[current.id])}</p>}
            <current.Panel />
          </div>
        </Container>
      </div>
    </section>
  )
}
