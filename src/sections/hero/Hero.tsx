import { Button, Chip, Icon, Reveal, SocialLinks } from '@/components/ui'
import Terminal from './Terminal'
import { useContent } from '@/i18n'

export default function Hero() {
  const { hero, profile, ui } = useContent()
  return (
    <section
      id="intro"
      className="relative overflow-hidden min-h-[calc(100svh-69px)] flex items-center border-b border-outline-variant"
    >
      <div aria-hidden="true" className="hero-bg absolute inset-0 pointer-events-none" />

      <div className="container-page relative grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-12 xl:gap-20 items-center py-16 md:py-20">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left gap-7">
          <Reveal>
            <Chip variant="hero" icon={hero.chipIcon}>
              {hero.chip}
            </Chip>
          </Reveal>

          <Reveal delay={100} className="flex flex-col gap-5">
            <h1 className="flex flex-col gap-1 font-display">
              <span className="text-headline-md md:text-headline-lg font-semibold text-on-surface-variant">
                {hero.greeting}
              </span>
              <span className="text-display-lg-mobile md:text-display-lg lg:text-[48px] lg:leading-[58px] xl:text-[56px] xl:leading-[66px] 2xl:text-display-lg text-on-surface lg:whitespace-nowrap">
                {hero.name}
              </span>
            </h1>
            <p className="font-body text-body-lg md:text-[20px] md:leading-[32px] text-on-surface-variant text-pretty max-w-xl">
              {hero.subtitle}
            </p>
          </Reveal>

          <Reveal delay={200} className="flex flex-col sm:flex-row items-center gap-5">
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button variant="primary" icon="description" href={`${import.meta.env.BASE_URL}${profile.cv}`} external>
                {hero.cvLabel}
              </Button>
              <Button variant="secondary" icon="arrow_downward" href="#projects">
                {hero.projectsLabel}
              </Button>
            </div>
            <SocialLinks />
          </Reveal>
        </div>

        <Reveal delay={300} className="w-full max-w-xl mx-auto lg:max-w-none">
          <Terminal />
        </Reveal>
      </div>

      <a
        href="#projects"
        aria-label={ui.scrollToProjects}
        className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-1 text-on-surface-variant hover:text-primary transition-colors duration-state-change"
      >
        <span className="font-label text-label-sm">{ui.scroll}</span>
        <Icon name="keyboard_arrow_down" className="text-title-lg" />
      </a>
    </section>
  )
}
