import { Icon, Reveal, Section, SectionHeading } from '@/components/ui'
import { useContent } from '@/i18n'

export default function About() {
  const { about } = useContent()
  return (
    <Section id="about">
      <SectionHeading title={about.title} subtitle={about.subtitle} />

      <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-6 lg:gap-10 items-start">
        <Reveal className="flex flex-col gap-5 max-w-prose">
          <p className="font-body text-[20px] leading-[34px] text-on-surface text-pretty">{about.lead}</p>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty">{about.body}</p>

          <div className="flex flex-col gap-3 mt-2 pt-6 border-t border-outline-variant">
            <h3 className="font-title text-title-md text-on-surface">{about.hobby.title}</h3>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">{about.hobby.text}</p>
            <ul aria-hidden="true" className="flex flex-wrap gap-2.5 pt-1">
              {about.hobby.icons.map((icon) => (
                <li
                  key={icon}
                  className="w-11 h-11 rounded-full bg-surface-container-low border border-outline-variant inline-flex items-center justify-center text-primary"
                >
                  <Icon name={icon} className="text-[22px]" />
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <ul className="flex flex-col gap-4">
          {about.cards.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 90} className="flex gap-4 bg-surface-container-low border border-outline-variant rounded-lg p-5">
              <span className="w-10 h-10 shrink-0 rounded-full bg-surface-container inline-flex items-center justify-center">
                <Icon name={c.icon} className="text-[22px] text-primary" />
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="font-title text-title-md text-on-surface">{c.title}</h3>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">{c.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  )
}
