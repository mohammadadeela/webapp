# webapp.ps — Digital Studio

Arabic-first bilingual portfolio with interactive, multi-page website demos.

## Included

- Original webapp.ps brand logo
- Arabic and English RTL/LTR experience
- 14 interactive website demos with independent visual identities
- Clothing, restaurant, school, clinic, sports, events, real estate, POS, AI assistant, inventory, SaaS, AI video, property platform and barber demos
- Local generated image library with no external stock-image dependencies
- Responsive layouts, animated interactions, forms, carts, bookings, dashboards, reports and admin pages

## Run locally

```bash
npm install
npm run dev
```

Open the local address shown in the terminal.

## Production build

```bash
npm run typecheck
npm run build
```

The production files are created in `dist/public`.

## Deploy on Netlify

### Connect a Git repository

Netlify reads the included `netlify.toml` automatically:

- Build command: `npm run build`
- Publish directory: `dist/public`
- Node.js version: `20`

### Manual upload

Run `npm install` and `npm run build`, then upload the contents of
`dist/public` to Netlify. The included SPA redirect keeps all Arabic, English,
and demo routes working when they are opened directly or refreshed.

## Deploy on Vercel

The included `vercel.json` configures the project automatically:

- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist/public`
- SPA routing for the main portfolio, `/lucerne/*`, and `/aiwebvideo/*`

Connect this repository in Vercel and deploy with the repository root as the
Root Directory. No environment variables are required for the interactive demo
version.

## Repository

```bash
git remote add origin https://github.com/mohammadadeela/webapp.git
git branch -M main
git push -u origin main
```
