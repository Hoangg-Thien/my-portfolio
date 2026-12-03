import { Icon, SocialLinks } from '@/components/ui'
import { useContent } from '@/i18n'

export default function Footer() {
  const { footer } = useContent()
  return (
    <footer className="border-t border-outline-variant bg-surface">
      <div className="container-page py-6 flex flex-wrap items-center justify-between gap-4">
        <span className="font-body text-body-md text-on-surface-variant">{footer.copyright}</span>
        <div className="flex items-center gap-6">
          <SocialLinks />
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-surface-container-low text-on-surface border border-outline-variant hover:border-primary hover:text-primary transition-colors duration-state-change"
          >
            <Icon name="arrow_upward" className="text-label-lg" />
            <span className="font-label text-label-md">{footer.backToTop}</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
