import type { AnchorHTMLAttributes } from 'react'
import Icon from './Icon'

type ButtonVariant = 'primary' | 'secondary' | 'neutral'

interface ButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: ButtonVariant
  icon?: string
  external?: boolean
}

const focus =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

const variants: Record<ButtonVariant, string> = {
  primary: `px-6 py-3 bg-primary text-on-primary hover:opacity-90 transition-opacity`,
  secondary: `px-6 py-3 bg-surface-container-lowest text-primary border border-outline-variant hover:bg-surface-container-low transition-colors`,
  neutral: `px-4 py-2.5 bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low transition-colors`,
}

export default function Button({ variant = 'primary', icon, external, children, className = '', ...rest }: ButtonProps) {
  const iconColor = variant === 'neutral' ? 'text-primary' : ''
  return (
    <a
      {...rest}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`inline-flex items-center justify-center gap-2 rounded ${variants[variant]} ${focus} duration-state-change ease-state-change ${className}`}
    >
      {icon && <Icon name={icon} className={`text-title-lg ${iconColor}`} />}
      <span className="font-label text-label-lg">{children}</span>
    </a>
  )
}
