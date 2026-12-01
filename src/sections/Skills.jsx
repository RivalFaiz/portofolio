import { skillGroups } from '@/content/skills'
import { ui } from '@/content/ui'
import { useLang } from '@/lib/i18n'
import { Container } from '@/components/common'
import SkillLogo from '@/components/SkillLogo'

/* Keahlian: tiga kelompok berdampingan, tiap keahlian berupa label kecil dengan logo */
export default function Skills() {
  const { t } = useLang()
  return (
    <section aria-labelledby="keahlian" className="pb-12 sm:pb-14">
      <Container>
        <div className="border-t border-rule pt-10">
          <h2 id="keahlian" className="text-xs font-medium tracking-[0.16em] text-muted uppercase">
            {t(ui.skills)}
          </h2>
          <div className="mt-6 grid gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {skillGroups.map((g) => (
              <div key={t(g.title)}>
                <h3 className="font-serif text-xl text-navy">{t(g.title)}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <li
                      key={t(s.name)}
                      className="inline-flex items-center gap-2 rounded-full border border-rule bg-white py-1 pr-3.5 pl-1 text-sm text-ink shadow-[0_1px_2px_rgb(27_43_75/0.04)]"
                    >
                      <SkillLogo name={s.logo} />
                      {t(s.name)}
                    </li>
                  ))}
                </ul>
                {g.note && <p className="mt-3 text-sm text-muted">{t(g.note)}</p>}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
