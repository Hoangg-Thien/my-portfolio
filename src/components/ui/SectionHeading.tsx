import Reveal from './Reveal'

interface SectionHeadingProps {
  title: string
  subtitle: string
}

export default function SectionHeading({ title, subtitle }: SectionHeadingProps) {
  return (
    <Reveal className="flex flex-col gap-2">
      <h2 className="font-headline text-headline-lg text-on-surface">{title}</h2>
      <p className="font-body text-body-lg text-on-surface-variant">{subtitle}</p>
    </Reveal>
  )
}
