import { useContent } from '@/i18n'

export default function Terminal() {
  const { heroTerminal } = useContent()
  return (
    <div className="rounded-lg border border-outline-variant bg-surface-container-lowest/90 backdrop-blur-sm shadow-[0_30px_80px_-40px_rgba(0,0,0,0.8)] overflow-hidden">
      <div className="flex items-center gap-2 px-4 py-3 border-b border-outline-variant bg-surface-container-low">
        <span className="w-3 h-3 rounded-full bg-surface-container-highest" />
        <span className="w-3 h-3 rounded-full bg-surface-container-highest" />
        <span className="w-3 h-3 rounded-full bg-surface-container-highest" />
        <span className="ml-3 font-mono text-label-sm text-on-surface-variant">{heroTerminal.title}</span>
      </div>

      <div className="p-5 md:p-7 font-mono text-[13px] md:text-[14.5px] leading-[24px] md:leading-[26px] flex flex-col gap-4">
        {heroTerminal.lines.map((line) => (
          <div key={line.cmd}>
            <div>
              <span className="text-primary select-none">$ </span>
              <span className="text-on-surface">{line.cmd}</span>
            </div>
            {line.out.map((o) => (
              <div
                key={o}
                className={
                  line.highlight ? 'text-primary' : line.dirs ? 'text-secondary' : 'text-on-surface-variant'
                }
              >
                {o}
              </div>
            ))}
          </div>
        ))}
        <div>
          <span className="text-primary select-none">$ </span>
          <span aria-hidden="true" className="caret inline-block w-2 h-[1.1em] bg-primary align-middle" />
        </div>
      </div>
    </div>
  )
}
