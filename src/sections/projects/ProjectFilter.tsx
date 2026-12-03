import { useContent } from '@/i18n'
import type { ProjectCategory } from '@/data/portfolio'

export type FilterValue = 'all' | ProjectCategory

interface ProjectFilterProps {
  options: { id: FilterValue; label: string }[]
  selected: FilterValue
  onSelect: (value: FilterValue) => void
}

export default function ProjectFilter({ options, selected, onSelect }: ProjectFilterProps) {
  const { ui } = useContent()
  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label={ui.filterProjects}>
      {options.map((opt) => {
        const active = opt.id === selected
        return (
          <button
            key={opt.id}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(opt.id)}
            className={`inline-flex items-center px-3.5 py-1.5 rounded-full border border-outline-variant transition-colors duration-state-change ease-state-change ${
              active
                ? 'bg-secondary-container text-on-secondary-container'
                : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
            }`}
          >
            <span className="font-label text-label-md">{opt.label}</span>
          </button>
        )
      })}
    </div>
  )
}
