import type { ReactNode } from 'react'
import Icon from './Icon'

type ChipVariant = 'tech' | 'hero' | 'status'

interface ChipProps {
  children: ReactNode
  variant?: ChipVariant
  icon?: string
}

export default function Chip({ children, variant = 'tech', icon }: ChipProps) {
  if (variant === 'hero') {
    return (
      <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-secondary-container text-on-secondary-container">
        {icon && <Icon name={icon} className="text-label-lg text-primary" />}
        <span className="font-label text-label-md">{children}</span>
      </span>
    )
  }
  if (variant === 'status') {
    return (
      <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-tertiary-container text-on-tertiary-container font-label text-label-sm">
        {children}
      </span>
    )
  }
  return (
    <span className="inline-flex items-center px-2.5 py-1 rounded bg-surface-container text-on-surface-variant font-label text-label-sm">
      {children}
    </span>
  )
}
