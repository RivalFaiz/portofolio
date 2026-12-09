import { ui } from '@/content/ui'
import { useLang } from '@/lib/i18n'
import { imagesOf, paragraphsOf } from '@/lib/display'
import DetailLayout, { ActionLink } from '../DetailLayout'

export default function ProjectDetail({ item, prev, next }) {
  const { lang, t } = useLang()
  const gallery = (item.gallery || []).map((g) => ({ ...g, title: t(g.title), text: t(g.text) }))
  const tasks = t(item.tasks) || []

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
    >
      {/* Rincian tugas (dipakai proyek PKL): nomor emas, judul, lalu penjelasan singkat */}
      {tasks.length > 0 && (
        <section className="pt-6">
          <h2 className="text-xs font-medium tracking-[0.16em] text-muted uppercase">{t(ui.tasks)}</h2>
          <ol className="mt-5 divide-y divide-rule border-y border-rule">
            {tasks.map(([title, text], i) => (
              <li key={title} className="grid grid-cols-[2.25rem_1fr] gap-x-3 py-4">
                <span className="font-serif text-xl leading-none text-gold">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="font-semibold leading-snug text-ink">{title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink/75">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}
    </DetailLayout>
  )
}
