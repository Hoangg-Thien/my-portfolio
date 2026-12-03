import { Fragment, useState } from 'react'
import { Icon, Reveal, Section, SectionHeading } from '@/components/ui'
import { useContent } from '@/i18n'

/** Renders **text** as bold (used to highlight your name in an author list). */
function withBold(text: string) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-on-surface">
        {part}
      </strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  )
}

export default function Experience() {
  const { experience } = useContent()
  const [active, setActive] = useState(0)
  const item = experience.items[active]

  return (
    <Section id="experience" band>
      <SectionHeading title={experience.title} subtitle={experience.subtitle} />

      <Reveal className="grid grid-cols-1 md:grid-cols-[260px_1fr] gap-6 md:gap-10">
        <div
          role="tablist"
          aria-label={experience.title}
          className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible border-b md:border-b-0 md:border-l border-outline-variant"
        >
          {experience.items.map((it, i) => {
            const selected = i === active
            return (
              <button
                key={it.tab}
                role="tab"
                id={`exp-tab-${i}`}
                aria-selected={selected}
                aria-controls="exp-panel"
                onClick={() => setActive(i)}
                className={`shrink-0 text-left px-4 py-3 font-label text-label-lg transition-colors duration-state-change -mb-px md:mb-0 md:-ml-px border-b-2 md:border-b-0 md:border-l-2 ${
                  selected
                    ? 'border-primary text-primary bg-surface-container-low'
                    : 'border-transparent text-on-surface-variant hover:text-on-surface hover:bg-surface-container-lowest'
                }`}
              >
                {it.tab}
              </button>
            )
          })}
        </div>

        <div
          key={active}
          id="exp-panel"
          role="tabpanel"
          aria-labelledby={`exp-tab-${active}`}
          className="animate-fade-in flex flex-col gap-4 min-h-[180px]"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
            <h3 className="font-headline text-headline-md text-on-surface">{item.title}</h3>
            <span className="inline-flex items-center gap-1.5 font-label text-label-md text-on-surface-variant tabular-nums">
              <Icon name="calendar_month" className="text-[18px]" />
              {item.dates}
            </span>
          </div>
          <span className="font-label text-label-lg text-primary">{item.org}</span>
          <ul className="flex flex-col gap-3 max-w-3xl">
            {item.bullets.map((b) => (
              <li key={b} className="flex gap-3 font-body text-body-lg text-on-surface-variant text-pretty">
                <span aria-hidden="true" className="mt-[12px] w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                <span>{withBold(b)}</span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  )
}
