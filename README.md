# my-portfolio

Personal portfolio site for Le Viet Hoang Thien: React + Vite + TypeScript + Tailwind CSS, static, no backend.

- **All content lives in [src/data/portfolio.ts](src/data/portfolio.ts).** Values set to `null` (links, dates, LinkedIn) are hidden until filled in. Search for `TODO`.

## Structure

```
src/
├── App.tsx                 # page layout: Header → sections → Footer
├── main.tsx
├── data/portfolio.ts       # ALL text (English), links and data (edit this, not the components)
├── data/portfolio.vi.ts    # Vietnamese text; links/logos are reused from portfolio.ts
├── i18n/                   # EN/VI switch: LanguageProvider, useContent()
├── hooks/useScrollSpy.ts   # scroll progress bar + active nav item
├── styles/index.css        # Tailwind + motion styles
├── components/
│   ├── ui/                 # small reusable pieces: Button, Chip, Icon, BrandIcon, Avatar,
│   │                       #   SocialLinks, Reveal (scroll-in effect), SectionHeading
│   └── layout/             # Header, Footer
└── sections/               # one folder per page section
    ├── hero/  projects/  skills/  about/  experience/  contact/
```

Imports use the `@/` alias for `src/` (e.g. `import { Button } from '@/components/ui'`).

## Develop

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview   # serve dist/
```

## Files to add

- `public/cv.pdf` (required: the "Download CV" button links to it)

## Deploy

- **Vercel:** import the repo; it detects Vite automatically (build `npm run build`, output `dist`).
- **GitHub Pages** (served at `/my-portfolio/`): build with `VITE_BASE=/my-portfolio/ npm run build` and publish `dist/`.
