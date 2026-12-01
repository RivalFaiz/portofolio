import { ui } from '@/content/ui'
import { useLang } from '@/lib/i18n'
import { imagesOf, paragraphsOf } from '@/lib/display'
import DetailLayout, { ActionLink } from '../DetailLayout'

export default function ProjectDetail({ item, prev, next }) {
  const { lang, t } = useLang()
  const gallery = (item.gallery || []).map((g) => ({ ...g, title: t(g.title), text: t(g.text) }))

  return (
    <DetailLayout
      back={{ href: '#projects', label: t(ui.tabs.projects) }}
      title={t(item.title)}
      subtitle={t(item.context)}
      meta={[
        { label: t(ui.meta.tools), value: item.tools?.join(', ') },
        { label: t(ui.meta.year), value: item.year },
      ]}
      purpose={t(item.purpose)}
      paragraphs={paragraphsOf(item, lang)}
      gallery={gallery}
      images={imagesOf(item)}
      cover={imagesOf(item)[0]}
      coverTop
      actions={
        item.links?.length > 0 &&
        item.links.map((l, i) => (
          <ActionLink key={l.href} href={l.href} primary={i === 0}>
            {t(l.label)}
          </ActionLink>
        ))
      }
      prev={prev}
      next={next}
    />
  )
}
