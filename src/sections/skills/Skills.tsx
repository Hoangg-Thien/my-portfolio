import { useContent } from '@/i18n'
import { BrandIcon, Icon, Reveal, Section, SectionHeading } from '@/components/ui'

export default function Skills() {
  const { skillsSection } = useContent()
  return (
    <Section id="skills" band>
      <SectionHeading title={skillsSection.title} subtitle={skillsSection.subtitle} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {skillsSection.groups.map((g, gi) => (
          <Reveal as="article" key={g.title} delay={gi * 90} className="h-full bg-surface-container-low border border-outline-variant rounded-lg p-6 flex flex-col gap-5">
            <h3 className="flex items-center gap-2.5 font-title text-title-lg text-on-surface">
              <Icon name={g.icon} className="text-title-lg text-primary" />
              {g.title}
            </h3>
            {g.rows.map((row, i) => (
              <div key={i} className="flex flex-col gap-2.5">
                {row.label && <span className="font-label text-label-md text-on-surface-variant">{row.label}</span>}
                <ul className="grid grid-cols-2 gap-2.5">
                  {row.items.map((s) => (
                    <li
                      key={s.name}
                      className="flex items-center gap-2.5 px-3 py-2.5 rounded bg-surface-container text-on-surface border border-transparent hover:border-outline-variant hover:bg-surface-container-high transition-colors duration-state-change"
                    >
                      <BrandIcon logo={s.logo} color={s.color} />
                      <span className="font-label text-label-md">{s.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
