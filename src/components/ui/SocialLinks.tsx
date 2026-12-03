import { siGithub } from 'simple-icons'
import { profile } from '@/data/portfolio'

// LinkedIn's logo is not in simple-icons, so it is drawn here.
const linkedinPath =
  'M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z'
const mailPath =
  'M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z'

interface SocialLinksProps {
  size?: 'md' | 'lg'
  className?: string
}

export default function SocialLinks({ size = 'md', className = '' }: SocialLinksProps) {
  const links = [
    profile.github && { label: 'GitHub', href: profile.github, path: siGithub.path, external: true },
    profile.linkedin && { label: 'LinkedIn', href: profile.linkedin, path: linkedinPath, external: true },
    { label: 'Email', href: `mailto:${profile.email}`, path: mailPath, external: false },
  ].filter(Boolean) as { label: string; href: string; path: string; external: boolean }[]

  const box = size === 'lg' ? 'w-12 h-12' : 'w-10 h-10'
  const icon = size === 'lg' ? 'w-[22px] h-[22px]' : 'w-[18px] h-[18px]'

  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {links.map((l) => (
        <li key={l.label}>
          <a
            href={l.href}
            aria-label={l.label}
            title={l.label}
            {...(l.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className={`${box} inline-flex items-center justify-center rounded-full bg-surface-container text-on-surface border border-outline-variant hover:text-primary hover:border-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary`}
          >
            <svg viewBox="0 0 24 24" className={icon} fill="currentColor" aria-hidden="true">
              <path d={l.path} />
            </svg>
          </a>
        </li>
      ))}
    </ul>
  )
}
