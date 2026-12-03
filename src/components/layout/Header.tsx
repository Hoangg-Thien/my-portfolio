import { useState } from 'react'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { Avatar, Icon } from '@/components/ui'
import LanguageToggle from './LanguageToggle'
import { useContent } from '@/i18n'

const sectionIds = ['projects', 'skills', 'about', 'experience', 'contact']

export default function Header() {
  const { nav, profile, ui } = useContent()
  const [open, setOpen] = useState(false)
  const { active, barRef, select } = useScrollSpy(sectionIds)

  const linkClass = (id: string) =>
    `relative font-label text-label-lg transition-colors duration-state-change ${
      active === id ? 'text-primary' : 'text-on-surface-variant hover:text-on-surface'
    }`

  return (
    <header className="sticky top-0 z-50 bg-surface/85 backdrop-blur-md border-b border-outline-variant">
      <div className="container-page py-4 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="inline-flex items-center gap-3 text-on-surface hover:text-primary transition-colors duration-state-change"
        >
          <Avatar />
          <span className="font-headline text-title-md">{profile.shortName}</span>
        </a>

        <nav aria-label={ui.mainNav} className="hidden md:flex items-center gap-7 ml-auto">
          {nav.map((item) => {
            const id = item.href.slice(1)
            const isActive = active === id
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => select(id)}
                aria-current={isActive ? 'location' : undefined}
                className={linkClass(id)}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-1.5 h-0.5 rounded-full bg-primary origin-left transition-transform duration-surface-enter ease-surface-enter ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            )
          })}
        </nav>

        <div className="hidden md:block pl-5 border-l border-outline-variant">
          <LanguageToggle />
        </div>

        <div className="md:hidden flex items-center gap-2">
          <LanguageToggle />
          <button
            type="button"
            className="inline-flex items-center justify-center w-10 h-10 rounded text-on-surface hover:bg-surface-container-low transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
            aria-label={open ? ui.closeMenu : ui.openMenu}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? 'close' : 'menu'} className="text-headline-md" />
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label={ui.mainNav}
          className="md:hidden animate-fade-in border-t border-outline-variant px-page-margin py-2 flex flex-col"
        >
          {nav.map((item) => {
            const id = item.href.slice(1)
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={active === id ? 'location' : undefined}
                className={`${linkClass(id)} py-3`}
                onClick={() => {
                  select(id)
                  setOpen(false)
                }}
              >
                {item.label}
              </a>
            )
          })}
        </nav>
      )}

      {/* Scroll progress */}
      <div aria-hidden="true" className="absolute left-0 right-0 -bottom-px h-0.5 bg-transparent">
        <div ref={barRef} className="h-full bg-primary origin-left" style={{ transform: 'scaleX(0)' }} />
      </div>
    </header>
  )
}
