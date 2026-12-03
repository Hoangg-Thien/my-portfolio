import { useContent } from '@/i18n'
import { useState } from 'react'
import ProjectCard from './ProjectCard'
import ProjectFilter, { type FilterValue } from './ProjectFilter'
import { Reveal, Section, SectionHeading } from '@/components/ui'

export default function Projects() {
  const { projects, projectsSection } = useContent()
  const [filter, setFilter] = useState<FilterValue>('all')

  const options: { id: FilterValue; label: string }[] = [
    { id: 'all', label: `${projectsSection.allLabel} (${projects.length})` },
    ...projectsSection.filters,
  ]
  const visible = filter === 'all' ? projects : projects.filter((p) => p.category === filter)

  return (
    <Section id="projects">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <SectionHeading title={projectsSection.title} subtitle={projectsSection.subtitle} />
        <ProjectFilter options={options} selected={filter} onSelect={setFilter} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch">
        {visible.map((p, i) => (
          <Reveal key={p.title} delay={i * 90} className="h-full">
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
