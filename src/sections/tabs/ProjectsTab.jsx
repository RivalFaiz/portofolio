import { projects } from '@/content/projects'
import { ui } from '@/content/ui'
import { useLang } from '@/lib/i18n'
import { detailHref, slugOf } from '@/lib/slug'
import { imagesOf, projectTitle } from '@/lib/display'
import { thumb } from '@/lib/images'
import Carousel from '@/components/Carousel'
import { Card, CardBody, CardLink, CardMedia, CardMeta } from '@/components/common'

function ProjectCard({ project }) {
  const { lang, t, term } = useLang()
  const images = imagesOf(project).map(thumb)
  const title = projectTitle(project, lang)

  return (
    <Card>
      <CardMedia label={project.kind && term(project.kind)} empty={<span className="text-sm font-medium">{t(project.title)}</span>}>
        {images.length > 0 ? <Carousel images={images} alt={title} className="h-full" /> : undefined}
      </CardMedia>

      <CardBody
        title={<CardLink href={detailHref('projects', project)}>{t(project.title)}</CardLink>}
        subtitle={t(project.context)}
        desc={t(project.desc)}
      >
        <CardMeta
          items={[
            { label: t(ui.meta.tools), value: project.tools?.join(', ') },
            { label: t(ui.meta.year), value: project.year },
          ]}
        />
      </CardBody>
    </Card>
  )
}

export default function ProjectsTab() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
      {projects.map((p) => (
        <ProjectCard key={slugOf.projects(p)} project={p} />
      ))}
    </div>
  )
}
