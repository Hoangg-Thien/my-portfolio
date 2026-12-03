import { useContent } from '@/i18n'
import type { Project } from '@/data/portfolio'
import { Chip, Icon } from '@/components/ui'

export default function ProjectCard({ project }: { project: Project }) {
  const { ui } = useContent()
  const links = project.links.filter((l) => l.href)

  return (
    <article className="bg-surface-container-lowest border border-outline-variant rounded-lg p-6 h-full flex flex-col gap-4 hover:border-primary/60 hover:-translate-y-1 hover:shadow-[0_12px_32px_-16px_rgba(136,213,168,0.22)] transition-[transform,border-color,box-shadow] duration-surface-enter ease-surface-enter">
      <header className="flex flex-col gap-1">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="font-headline text-title-lg text-on-surface">{project.title}</h3>
          {project.dates && (
            <span className="font-label text-label-sm text-on-surface-variant tabular-nums">{project.dates}</span>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-label text-label-md text-primary">{project.label}</span>
          {project.inProgress && <Chip variant="status">{ui.inProgress}</Chip>}
        </div>
      </header>

      <div className="flex flex-col gap-4 flex-1">
        <p className="font-body text-body-md text-on-surface-variant text-pretty">{project.description}</p>

        {project.bullets.length > 0 && (
          <ul className="list-disc pl-5 flex flex-col gap-1.5 font-body text-body-md text-on-surface-variant marker:text-outline">
            {project.bullets.map((b) => (
              <li key={b} className="text-pretty">
                {b}
              </li>
            ))}
          </ul>
        )}

        {project.credit && (
          <p className="font-label text-label-sm text-on-surface-variant">
            {project.credit.prefix}{' '}
            {project.credit.href ? (
              <a
                href={project.credit.href}
                target="_blank"
                rel="noopener noreferrer"
                className="italic text-primary hover:opacity-80 transition-opacity duration-state-change"
              >
                {project.credit.title}
              </a>
            ) : (
              <em>{project.credit.title}</em>
            )}
          </p>
        )}

        {project.chips.length > 0 && (
          <div className="flex flex-wrap items-center gap-2">
            {project.chips.map((c) => (
              <Chip key={c}>{c}</Chip>
            ))}
          </div>
        )}
      </div>

      {links.length > 0 && (
        <footer className="mt-auto flex flex-wrap items-center gap-5 pt-4 border-t border-surface-container-high">
          {links.map((link, i) => (
            <a
              key={link.label}
              href={link.href!}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-1.5 font-label text-label-lg ${
                i === 0
                  ? 'text-primary hover:opacity-80 transition-opacity'
                  : 'text-on-surface-variant hover:text-on-surface transition-colors'
              } duration-state-change`}
            >
              <Icon name={link.icon} className="text-title-lg" />
              <span>{link.label}</span>
            </a>
          ))}
        </footer>
      )}
    </article>
  )
}
