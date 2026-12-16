# Amer Hussain — Portfolio

Personal portfolio website of **Amer Hussain**, a React Native and Flutter app
developer and BSCS student at the University of Central Punjab.

GitHub: https://github.com/amerhussain1

## Projects shown on the site

- **NutriFit** — budget-aware 7-day diet planner for Pakistan (final-year project)
- **SkillSwap** — AI-powered skill exchange platform (collaboration)
- **Drop4Life** — blood donor discovery app (collaboration)
- **StudyMate** — AI smart study planner for university students
- **UAG International** — car services app with English → Arabic converter
- **School Management System** — parent app for attendance, marks and notices
- **Autofixia** — automobile management app
- **Loyalty Hub** — shops, offers and loyalty points web platform
- **My Portfolio Website** — this site
- **Railway Management System** — C++ train reservation system
- **Tiny Tube** — kid-safe video app with parental controls
- **Card Saver** — discount card management app
- **Calculator App** — React Native calculator
- **TICS Logo Design** — logo for Technology Innovation and Computing Society
- **UniSkin** — open-source contribution (7 issues reported, all fixed and merged)

Every project has its own detail page with pictures, features, technologies
and a GitHub button when the code is public. All project data lives in one
file: `src/data/projects.ts`. To add a project, add one entry there and its
pictures under `src/assets/projects/` — it will appear in the grid and get a
detail page automatically.

## Tech stack

- React + TypeScript + Vite
- Tailwind CSS + shadcn-ui
- React Router
- Framer Motion
- EmailJS (contact form, with an email fallback)

## Run locally

```sh
npm install
npm run dev
```

## Check and build

```sh
npm run typecheck
npm run lint
npm run build
npm run preview
```

## Deploy

This is a single-page app, so the host must rewrite unknown paths to
`index.html` (otherwise refreshing on `/portfolio` gives a 404).
`vercel.json` (Vercel) and `public/_redirects` (Netlify) are already included.
