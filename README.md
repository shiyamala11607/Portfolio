# Professional Resume & Portfolio

An interactive, print-ready personal portfolio and resume website built with **React 19**, **TypeScript**, and **Vite**. Designed for recruiters, hiring managers, and engineering teams, it presents your career history, selected project case studies, technical competencies, and credentials in a clean web layout that exports directly to an executive PDF resume.

## Key Features

- **Single-File Resume Configuration**: Update your name, contact links, summary, experience, projects, skills, education, and certifications in [`src/data/profile.ts`](src/data/profile.ts).
- **Print-to-PDF Resume Export**: Dedicated `@media print` styling reformats the page into a clean, ATS-friendly resume with a formal contact header and hides web-only controls.
- **Light & Dark Themes**: Persisted theme switcher (`localStorage`) respecting system `prefers-color-scheme`.
- **Interactive Project Filtering**: Filter featured projects and case studies by category (`All`, `Full-Stack`, `Systems`, `AI & Tooling`).
- **Recruiter-Friendly Actions**: One-click email copy, direct `mailto:` contact card, and quick links to LinkedIn and GitHub.

## Sections Included

- **Hero & Executive Summary**: Availability status, role title, location, contact links, summary, and key career metrics.
- **Professional Experience**: Chronological timeline with roles, companies, impact bullets, and tech stacks.
- **Featured Projects**: Filterable case studies highlighting role, problem/solution, measurable outcomes, and live/repository links.
- **Core Skills & Competencies**: Grouped technical stack across languages, frontend, backend/data, and cloud/observability.
- **Education & Certifications**: Academic background and industry credentials.
- **Contact**: Direct call-to-action with email copy and PDF print trigger.

## Project Structure

```text
├── index.html
├── package.json
└── src/
    ├── App.tsx
    ├── App.css
    ├── index.css
    ├── data/
    │   └── profile.ts              # Central resume & portfolio data
    └── components/
        ├── Navbar.tsx              # Navigation, theme toggle & PDF trigger
        ├── Hero.tsx                # Profile header, summary & key metrics
        ├── ExperienceSection.tsx   # Career timeline
        ├── ProjectsSection.tsx     # Filterable project case studies
        ├── SkillsSection.tsx       # Technical skill groups
        ├── EducationSection.tsx    # Degrees & certifications
        ├── ContactSection.tsx      # Contact CTA card
        └── Icons.tsx               # Inline SVG icons
```

## Customizing Your Profile

1. Edit [`src/data/profile.ts`](src/data/profile.ts) (`profileData`) with your personal details, experience, projects, skills, education, and certifications.
2. Update the page `<title>` and `<meta name="description">` in [`index.html`](index.html).

## Getting Started

```bash
# Install dependencies
npm install

# Start the local development server
npm run dev

# Run linter (oxlint)
npm run lint

# Type-check and build for production
npm run build

# Preview the production build locally
npm run preview
```
