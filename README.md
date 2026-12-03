# Personal Portfolio Website

A modern, responsive personal portfolio built to showcase my backend development skills, projects, and research experience. Designed with a clean dark, developer-focused look and subtle animations.

## Features

- **Modern UI/UX:** Clean dark theme with a terminal-style hero section.
- **Bilingual:** Switch between English and Vietnamese from the header.
- **Responsive Layout:** Optimized for mobile, tablet, and desktop.
- **Project Showcase:** Filterable project cards with source code and live demo links.
- **Smooth Navigation:** Scroll progress bar and active section highlight in the header.
- **Subtle Animations:** Content fades in on scroll and respects reduced-motion settings.
- **Fast Performance:** Static site built with Vite and deployed on Vercel.

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Icons:** Material Symbols, Simple Icons
- **Deployment:** Vercel

## Project Structure

```text
├── public/
│   └── LeVietHoangThien_CV.pdf   # Resume opened by the "Resume" button
├── src/
│   ├── components/
│   │   ├── ui/                   # Reusable pieces (Button, Chip, Icon, Section, ...)
│   │   └── layout/               # Header, Footer, LanguageToggle
│   ├── sections/                 # Page sections (hero, projects, skills, about, experience, contact)
│   ├── data/                     # All site content (portfolio.ts = EN, portfolio.vi.ts = VI)
│   ├── i18n/                     # Language switching
│   ├── hooks/                    # Scroll progress and active section
│   ├── styles/index.css          # Tailwind directives and animations
│   ├── App.tsx                   # Main application root
│   └── main.tsx                  # Application entry point
├── tailwind.config.js
└── package.json
```

## Run Locally

```bash
npm install
npm run dev
```

## Contact & Connect

- **GitHub:** [@Hoangg-Thien](https://github.com/Hoangg-Thien)
- **Email:** [leviethoangthien2005@gmail.com](mailto:leviethoangthien2005@gmail.com)
- **LinkedIn:** [Le Viet Hoang Thien](https://www.linkedin.com/in/hoagthien23)
