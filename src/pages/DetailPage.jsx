import { useEffect } from 'react'
import { projects } from '@/content/projects'
import { awards } from '@/content/awards'
import { experience } from '@/content/experience'
import { certifications } from '@/content/certifications'
import { profile } from '@/content/profile'
import { ui } from '@/content/ui'
import { pick, useLang } from '@/lib/i18n'
import { detailHref, slugOf } from '@/lib/slug'
import { projectTitle } from '@/lib/display'
import { Container } from '@/components/common'
import ProjectDetail from './detail/ProjectDetail'
import AwardDetail from './detail/AwardDetail'
import ExperienceDetail from './detail/ExperienceDetail'
import CertificationDetail from './detail/CertificationDetail'

const sections = {
  projects: { list: projects, Page: ProjectDetail, titleOf: projectTitle },
  awards: { list: awards, Page: AwardDetail, titleOf: (a, lang) => pick(a.name, lang) },
  experience: { list: experience, Page: ExperienceDetail, titleOf: (e, lang) => pick(e.title, lang) },
  certifications: { list: certifications, Page: CertificationDetail, titleOf: (c, lang) => pick(c.name, lang) },
}

export default function DetailPage({ section, slug }) {
  const { lang, t } = useLang()
  const s = sections[section]
  const index = s.list.findIndex((item) => slugOf[section](item) === slug)
  const item = s.list[index]

  // Judul tab browser
  useEffect(() => {
    document.title = item ? `${s.titleOf(item, lang)} · ${profile.shortName}` : profile.name
    return () => {
      document.title = profile.name
    }
  }, [item, s, lang])

  if (!item) {
    return (
      <main className="py-24">
        <Container narrow>
          <p className="text-muted">{t(ui.notFound)}</p>
          <a href={`#${section}`} className="mt-4 inline-block font-medium text-accent hover:underline">
            ← {t(ui.backTo)} {t(ui.tabs[section])}
          </a>
        </Container>
      </main>
    )
  }

  const near = (i) => (i >= 0 && i < s.list.length ? { href: detailHref(section, s.list[i]), title: s.titleOf(s.list[i], lang) } : null)

  return <s.Page item={item} prev={near(index - 1)} next={near(index + 1)} />
}
