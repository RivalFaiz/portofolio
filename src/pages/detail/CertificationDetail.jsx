import { ui } from '@/content/ui'
import { useLang } from '@/lib/i18n'
import { paragraphsOf } from '@/lib/display'
import DetailLayout, { ActionLink } from '../DetailLayout'

export default function CertificationDetail({ item, prev, next }) {
  const { lang, t, term } = useLang()
  const learned = t(item.learned) || []
  const chapters = t(item.chapters) || []

  return (
    <DetailLayout
      back={{ href: '#certifications', label: t(ui.tabs.certifications) }}
      title={t(item.name)}
      subtitle={t(item.issuer)}
      cover={item.image}
      coverTop
      meta={[
        { label: t(ui.meta.level), value: t(item.level) },
        { label: t(ui.meta.result), value: t(item.result) },
        { label: t(ui.meta.completed), value: t(item.completed) },
        { label: t(ui.meta.testDate), value: t(item.testDate) },
        { label: t(ui.meta.scope), value: t(item.scope) },
        { label: t(ui.meta.validUntil), value: item.expires },
        { label: t(ui.meta.credentialId), value: item.credentialId },
      ]}
      paragraphs={paragraphsOf(item, lang)}
      actions={
        item.url && (
          <ActionLink href={item.url} primary>
            {t(ui.showCredential)}
          </ActionLink>
        )
      }
      prev={prev}
      next={next}
    >
      {learned.length > 0 && (
        <section className="pt-4">
          <h2 className="text-xs font-medium tracking-[0.16em] text-muted uppercase">{t(ui.learned)}</h2>
          <ul className="mt-4 space-y-2.5">
            {learned.map((x) => (
              <li key={x} className="flex gap-3">
                <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-gold" />
                <span>{x}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {chapters.length > 0 && (
        <section className="pt-6">
          <h2 className="text-xs font-medium tracking-[0.16em] text-muted uppercase">{t(ui.chapters)}</h2>
          <ol className="mt-4 grid gap-2 sm:grid-cols-2">
            {chapters.map((c, i) => (
              <li key={c} className="flex items-baseline gap-3 rounded-xl border border-rule bg-white px-4 py-2.5 text-[15px]">
                <span className="font-serif text-gold">{String(i + 1).padStart(2, '0')}</span>
                {c}
              </li>
            ))}
          </ol>
        </section>
      )}

      {item.skills?.length > 0 && (
        <p className="pt-4 text-sm text-muted">
          <span className="font-medium text-ink">{t(ui.skills)}:</span> {item.skills.map(term).join(' · ')}
        </p>
      )}
    </DetailLayout>
  )
}
