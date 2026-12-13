# SHIYAMALA V — Professional Resume & Digital Portfolio

An interactive, print-ready resume and portfolio website built with **React 19**, **TypeScript**, and **Vite**, modeled after Shiyamala V's executive resume layout with built-in image insertion and PDF export.

## Key Features

- **Resume-Matched Layout**: Features Professional Summary, Education, Technical Skills, Academic Project (ANOVA Plant Growth Analysis), Website, Extracurricular Involvement, Core Competencies, Languages, and Certificates.
- **Image Inserting Option**:
  - **Profile Photo Uploader**: Click or drag-and-drop a portrait photo directly into the header frame (resized automatically and saved in `localStorage`, with change/remove controls and print support).
  - **Project & Certificate Images Gallery**: Insert multiple screenshots, ANOVA charts, or certificate photos with editable captions.
- **Print-to-PDF Resume Export**: Dedicated `@media print` stylesheet formats the page into a crisp, ATS-friendly navy-and-white resume PDF while hiding web-only controls.
- **Light & Dark Modes**: Theme toggle persisted in `localStorage`.
- **Single-File Data Configuration**: Update any resume content in [`src/data/profile.ts`](src/data/profile.ts).

## Project Structure

```text
├── index.html
├── package.json
└── src/
    ├── App.tsx
    ├── App.css
    ├── index.css
    ├── data/
    │   └── profile.ts              # Resume & portfolio content for Shiyamala V
    ├── utils/
    │   └── imageStorage.ts         # Client-side image resize & Data URL helper
    └── components/
        ├── Navbar.tsx              # Navigation, theme toggle & PDF trigger
        ├── Hero.tsx                # Header, contact bar, summary & profile photo uploader
        ├── EducationSection.tsx    # Degree, 12th, and 10th academic history
        ├── SkillsSection.tsx       # Programming, web, database, and tool skills
        ├── ProjectsSection.tsx     # Academic Project & Website sections
        ├── InvolvementSection.tsx  # Extracurriculars, competencies, languages & certificates
        ├── ShowcaseSection.tsx     # Project & certificate image inserting gallery
        ├── ContactSection.tsx      # Direct contact & PDF action card
        └── Icons.tsx               # Inline SVG icons
```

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
