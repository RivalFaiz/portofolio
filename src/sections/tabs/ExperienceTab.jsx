import { experience } from '@/content/experience'
import { education } from '@/content/education'
import { ui } from '@/content/ui'
import { useLang } from '@/lib/i18n'
import { detailHref, slugOf } from '@/lib/slug'
import { photosFor, thumb } from '@/lib/images'
import { Item, ItemLink, Panel, WithSidebar } from '@/components/common'
import { IconCap } from '@/components/icons'

export default function ExperienceTab() {
  const { t } = useLang()
  return (
    <WithSidebar
      main={
        <Panel>
          {experience.map((e) => {
            const points = t(e.points) || []
            const cover = (e.id && photosFor('experience', e.id)[0]) || e.images?.[0] || null
            return (
              <ItemLink key={slugOf.experience(e)} href={detailHref('experience', e)}>
                <div className="flex gap-4">
                  {/* Foto kecil (kalau ada) — foto lengkapnya di halaman detail */}
                  {cover && (
                    <img src={thumb(cover)} alt="" loading="lazy" className="mt-1 size-14 shrink-0 rounded-lg bg-frame object-cover sm:size-16" />
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col gap-x-6 sm:flex-row sm:items-baseline sm:justify-between">
                      <h4 className="leading-snug font-semibold text-ink">{t(e.title)}</h4>
                      {e.period && (
                        <span className="mt-1 w-fit shrink-0 rounded-full bg-[#e9eff7] px-2.5 py-0.5 text-xs font-medium text-accent sm:mt-0">{t(e.period)}</span>
                      )}
                    </div>
                    <p className="mt-0.5 text-sm text-muted">{t(e.org)}</p>
                    {/* Ringkasan: paragraf pembuka (atau poin pertama). Selengkapnya di halaman detail. */}
                    {(e.summary || points[0]) && (
                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink/75">{e.summary ? t(e.summary) : points[0]}</p>
                    )}
                  </div>
                </div>
              </ItemLink>
            )
          })}
        </Panel>
      }
      side={
        <Panel title={t(ui.education)} icon={<IconCap />}>
          {education.map((ed) => (
            <Item key={ed.school}>
              <h4 className="leading-snug font-semibold text-ink">{ed.school}</h4>
              <p className="mt-0.5 text-sm text-muted">
                {t(ed.degree)} · {ed.period}
              </p>
              {ed.detail && <p className="mt-2 text-sm text-ink/75">{t(ed.detail)}</p>}
            </Item>
          ))}
        </Panel>
      }
    />
  )
}
