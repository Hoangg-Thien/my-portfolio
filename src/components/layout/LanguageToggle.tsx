import { languages, useContent, useLanguage } from '@/i18n'

export default function LanguageToggle() {
  const { lang, setLang } = useLanguage()
  const { ui } = useContent()

  return (
    <div
      role="group"
      aria-label={ui.language}
      className="inline-flex items-center rounded-full border border-outline-variant bg-surface-container-low p-0.5"
    >
      {languages.map((l) => {
        const active = l === lang
        return (
          <button
            key={l}
            type="button"
            lang={l}
            aria-pressed={active}
            onClick={() => setLang(l)}
            className={`px-2.5 py-1 rounded-full font-label text-label-sm transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${
              active ? 'bg-primary text-on-primary' : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            {l.toUpperCase()}
          </button>
        )
      })}
    </div>
  )
}
