import { photosFor } from '@/lib/images'
import { ui } from '@/content/ui'
import { useLang } from '@/lib/i18n'
import { paragraphsOf } from '@/lib/display'
import DetailLayout from '../DetailLayout'

export default function AwardDetail({ item, prev, next }) {
  const { lang, t, term } = useLang()
  // Foto diambil otomatis dari src/assets/awards/; penjelasannya dari `captions` (urutan sama dengan nomor foto)
  const gallery = photosFor('awards', item.id).map((image, i) => {
    const c = item.captions?.[i] || {}
    return { image, title: t(c.title), text: t(c.text) }
  })

  return (
    <DetailLayout
      back={{ href: '#awards', label: t(ui.tabs.awards) }}
      title={t(item.name)}
      subtitle={[t(item.short), t(item.issuer)].filter(Boolean).join(' · ')}
      meta={[
        { label: t(ui.meta.award), value: term(item.award) },
        { label: t(ui.meta.level), value: term(item.level) },
        { label: t(ui.meta.year), value: item.year },
      ]}
      paragraphs={paragraphsOf(item, lang)}
      gallery={gallery}
      cover={gallery[(item.cover || 1) - 1]?.image}
      prev={prev}
      next={next}
    />
  )
}
