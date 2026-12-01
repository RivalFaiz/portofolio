import { awards } from '@/content/awards'
import { ui } from '@/content/ui'
import { useLang } from '@/lib/i18n'
import { detailHref } from '@/lib/slug'
import { photosFor, thumb } from '@/lib/images'
import Carousel from '@/components/Carousel'
import { Card, CardBody, CardLink, CardMedia, CardMeta, MedalIcon } from '@/components/common'

function AwardCard({ award }) {
  const { t, term } = useLang()
  // `cover` (opsional, nomor foto) jadi gambar pertama di kartu
  const all = photosFor('awards', award.id)
  const ordered = award.cover ? [all[award.cover - 1], ...all.filter((_, i) => i !== award.cover - 1)] : all
  const photos = ordered.filter(Boolean).map(thumb)
  const name = t(award.name)

  return (
    <Card featured={award.featured}>
      <CardMedia
        featured={award.featured}
        label={term(award.award)}
        empty={
          <span className="flex size-12 items-center justify-center rounded-full bg-white text-accent shadow-sm">
            <MedalIcon className="size-6" />
          </span>
        }
      >
        {photos.length > 0 ? (
          <Carousel images={photos} alt={`${term(award.award)}, ${name}`} position={award.focus || '50% 30%'} className="h-full" />
        ) : undefined}
      </CardMedia>

      {/* Nama lengkap lomba (tebal), lalu singkatan · penyelenggara */}
      <CardBody
        title={<CardLink href={detailHref('awards', award)}>{name}</CardLink>}
        subtitle={[t(award.short), t(award.issuer)].filter(Boolean).join(' · ')}
        desc={t(award.desc)}
      >
        <CardMeta
          items={[
            { label: t(ui.meta.level), value: term(award.level) },
            { label: t(ui.meta.year), value: award.year },
          ]}
        />
      </CardBody>
    </Card>
  )
}

export default function AwardsTab() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
      {awards.map((a) => (
        <AwardCard key={a.id} award={a} />
      ))}
    </div>
  )
}
