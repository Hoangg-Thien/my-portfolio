import { useEffect, useRef, useState } from 'react'
import { Icon, Reveal, Section } from '@/components/ui'
import { useContent } from '@/i18n'

export default function EducationContact() {
  const { contact, education, profile } = useContent()
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const copyEmail = () => {
    navigator.clipboard?.writeText(profile.email).catch(() => {})
    setCopied(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 2000)
  }

  return (
    <Section id="contact" className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
      <Reveal as="article" className="h-full bg-surface-container-lowest border border-outline-variant rounded-lg p-6 md:p-8 flex flex-col justify-between gap-5">
        <div className="flex flex-col gap-3">
          <h2 className="font-headline text-headline-md text-on-surface">{education.title}</h2>
          <div className="flex flex-col gap-1">
            <h3 className="font-title text-title-md text-on-surface">{education.school}</h3>
            <p className="font-body text-body-md text-on-surface-variant">{education.degree}</p>
          </div>
          {education.details.map((d) => (
            <p key={d} className="font-body text-body-md text-on-surface-variant tabular-nums">
              {d}
            </p>
          ))}
        </div>
        <span className="font-label text-label-md text-primary">{education.location}</span>
      </Reveal>

      <Reveal as="article" delay={90} className="h-full bg-surface-container-low border border-outline-variant rounded-lg p-6 md:p-8 flex flex-col justify-between gap-5">
        <div className="flex flex-col gap-3">
          <h2 className="font-headline text-headline-md text-on-surface">{contact.title}</h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">{contact.text}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 px-4 py-2 rounded bg-primary text-on-primary hover:opacity-90 transition-opacity duration-state-change min-w-0"
          >
            <Icon name="mail" className="text-title-lg" />
            <span className="font-label text-label-lg break-all">{profile.email}</span>
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container transition-colors duration-state-change"
          >
            <Icon name={copied ? 'check' : 'content_copy'} className="text-title-lg text-primary" />
            <span className="font-label text-label-lg" aria-live="polite">
              {copied ? contact.copiedLabel : contact.copyLabel}
            </span>
          </button>
        </div>
      </Reveal>
    </Section>
  )
}
