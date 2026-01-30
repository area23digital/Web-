<div align="center">
  <img width="1200" height="475" alt="Area 23 Digital" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Area 23 Digital — Growth Systems Agency

A high-performance bilingual (EN/ES) agency website for **Area 23 Digital**, focused on growth systems: strategy, paid media, CRM automation, and conversion optimization. Built with React, TypeScript, and Vite, with a dark aesthetic and smooth animations.

## Features

- **Bilingual**: English and Spanish with language toggle and persisted preference
- **Sections**: Hero, Problem, Approach, Comparison, Services, Stats, Testimonials, Ideal Client, Pricing, FAQ, Final CTA, Footer
- **Responsive**: Mobile-first layout with Tailwind CSS
- **Modern stack**: React 19, TypeScript, Vite 6

## Prerequisites

- [Node.js](https://nodejs.org/) (v18+ recommended)

## Run locally

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the dev server**
   ```bash
   npm run dev
   ```
   The app will be available at [http://localhost:3000](http://localhost:3000).

## Scripts

| Command        | Description              |
|----------------|--------------------------|
| `npm run dev`  | Start development server |
| `npm run build`| Build for production     |
| `npm run preview` | Preview production build |

## Project structure

```
├── App.tsx           # Main app and language state
├── index.tsx         # Entry point
├── index.html        # HTML template and global styles
├── types.ts          # TypeScript types
├── translations.ts   # EN/ES copy
├── components/       # Section components (Navbar, Hero, etc.)
├── vite.config.ts   # Vite config
└── package.json
```

## License

Private project. All rights reserved.
