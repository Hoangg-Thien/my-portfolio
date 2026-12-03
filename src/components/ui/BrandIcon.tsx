import type { SimpleIcon } from 'simple-icons'
import Icon from './Icon'

/** Brand colors that are too dark to see on the dark background fall back to the text color. */
function readable(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.06
}

interface BrandIconProps {
  logo: SimpleIcon | string
  color?: string
  className?: string
}

export default function BrandIcon({ logo, color, className = 'w-5 h-5' }: BrandIconProps) {
  if (typeof logo === 'string') {
    return <Icon name={logo} className={`text-[20px] text-primary ${className}`} />
  }
  const fill = color ?? (readable(logo.hex) ? `#${logo.hex}` : 'currentColor')
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill={fill} aria-hidden="true">
      <path d={logo.path} />
    </svg>
  )
}
