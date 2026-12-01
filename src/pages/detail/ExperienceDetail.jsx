import { ui } from '@/content/ui'
import { useLang } from '@/lib/i18n'
import { imagesOf } from '@/lib/display'
import { photosFor } from '@/lib/images'
import DetailLayout from '../DetailLayout'

export default function ExperienceDetail({ item, prev, next }) {
  const { t, term } = useLang()
  const points = t(item.points) || []
  // Foto otomatis dari src/assets/experience/<id>-1.jpg dst., penjelasannya dari `captions`
  const gallery = item.id
    ? photosFor('experience', item.id).map((image, i) => {
        const c = item.captions?.[i] || {}
        return { image, title: t(c.title), text: t(c.text) }
      })
    : []

  return (
    <DetailLayout
      back={{ href: '#experience', label: t(ui.tabs.experience) }}
      title={t(item.title)}
      subtitle={t(item.org)}
      paragraphs={item.summary ? [t(item.summary)] : []}
      gallery={gallery}
      images={imagesOf(item)}
      cover={gallery[0]?.image || imagesOf(item)[0]}
      meta={[
        { label: t(ui.meta.period), value: t(item.period) },
        { label: t(ui.meta.type), value: term(item.type) },
        { label: t(ui.meta.location), value: t(item.location) },
      ]}
      prev={prev}
      next={next}
    >
      {points.length > 0 && (
        <ul className="list-disc space-y-2 pl-5 marker:text-muted">
          {points.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      )}
      {item.skills?.length > 0 && (
        <p className="pt-2 text-sm text-muted">
          <span className="font-medium text-ink">{t(ui.skills)}:</span> {item.skills.map(term).join(' · ')}
        </p>
      )}
    </DetailLayout>
  )
}
