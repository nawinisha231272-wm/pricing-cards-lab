# Pricing Cards Lab

Pricing Cards Lab is a small front-end research project built with Next.js, React, TypeScript, Tailwind CSS v4, and Framer Motion. It explores dark, experimental pricing cards for a fictional fintech product and packages them inside a complete single-page marketing experience.

## Scope

- One standalone landing page with a hero, pricing section, comparison matrix, supporting research sections, FAQ, and final CTA.
- Front-end only. There is no backend, auth flow, analytics, CMS, or deployment setup in this repo.
- All content is mock content intended for design and UX exploration.

## Prerequisites

- Node.js 20 or newer
- `npm`

## Run Locally

```bash
git clone <your-github-url>/pricing-cards-lab.git
cd pricing-cards-lab
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` starts the local Next.js development server.
- `npm run build` creates the production build.
- `npm run start` runs the production build locally.
- `npm run lint` runs the Next.js ESLint checks.

## Project Structure

```text
pricing-cards-lab/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
├── data/
├── lib/
├── public/
├── package.json
└── README.md
```

- `app/` contains the App Router entrypoints and global styles.
- `components/` contains reusable UI pieces such as the pricing card, billing toggle, and FAQ accordion.
- `data/` contains typed mock pricing data and content models.
- `lib/` contains small shared utilities.
- `public/` contains static assets used by the page.

## GitHub Bootstrap

If you are starting from the local project files and want to publish this as a new public GitHub repository named `pricing-cards-lab`, use:

```bash
git init
git add .
git commit -m "Initial commit"
gh repo create pricing-cards-lab --public --source=. --remote=origin --push
```

If you prefer to create the repository in GitHub first, then connect it manually:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin git@github.com:<your-username>/pricing-cards-lab.git
git push -u origin main
```

## Notes

- The pricing content is stored in typed objects under `data/pricing.ts`, which makes it easy to swap in another theme or pricing model.
- The design is intentionally dark and experimental, so test it at mobile, tablet, and desktop breakpoints when adapting it.
