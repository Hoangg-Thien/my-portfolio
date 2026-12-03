import type { ReactNode } from 'react'

interface SectionProps {
  id: string
  children: ReactNode
  /** Full-width tinted band, to break the page into visible blocks. */
  band?: boolean
  className?: string
}

export default function Section({ id, children, band = false, className = 'flex flex-col gap-10' }: SectionProps) {
  return (
    <section
      id={id}
      className={`scroll-mt-16 py-20 md:py-28 ${band ? 'bg-surface-container-lowest border-y border-outline-variant' : ''}`}
    >
      <div className={`container-page ${className}`}>{children}</div>
    </section>
  )
}
