# Harsh Bhuteja — Portfolio

AI-integrated full stack developer portfolio built with Next.js App Router,
TypeScript, Tailwind CSS, and Framer Motion.

## Design direction

- **Theme**: dark "ink" background (`#0B0E11`) — deliberately not pure black,
  easy on the eyes.
- **Accents**: muted seafoam teal (`#7DD3C0`) + soft lavender (`#C9A9E9`),
  no neon.
- **Type**: Space Grotesk (headlines), Inter (body), JetBrains Mono (labels,
  nav, code accents).
- **Signature element**: an animated "embedding space" constellation in the
  hero (`components/ConstellationAvatar.tsx`) — nodes and links that
  represent vector embeddings/RAG, standing in for a profile photo and tying
  directly to Harsh's specialty in retrieval-augmented generation.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm run start
```

> Note: the build fetches Space Grotesk / Inter / JetBrains Mono from Google
> Fonts at build time. Make sure the build machine has internet access
> (this is automatic on Vercel).

## Editing content

Every piece of text — bio, skills, projects, education, certifications — lives
in a single file: **`lib/data.ts`**. Update that file and every section
(Hero, About, Skills, Projects, Journey, Contact, Footer, and the
`/api/profile` route) updates automatically.

To swap or add a project screenshot, drop the image into `public/projects/`
and reference it in `lib/data.ts`.

Your resume PDF lives at `public/resume.pdf` — replace that file to update
every "Resume" download link on the site.

## Folder structure

```
app/
  layout.tsx        Root layout, fonts, SEO metadata
  page.tsx           Assembles all sections
  globals.css        Design tokens, base styles
  sitemap.ts          Sitemap route
  api/profile/route.ts   Machine-readable JSON profile (for AI crawlers, tools)
components/
  Navbar.tsx
  Footer.tsx
  ConstellationAvatar.tsx   Signature animated hero visual
  sections/
    Hero.tsx
    About.tsx
    Skills.tsx
    Projects.tsx
    Journey.tsx        Education + Certifications + Achievements
    Contact.tsx
  ui/
    button.tsx
    badge.tsx
    card.tsx
lib/
  data.ts             All portfolio content — single source of truth
  utils.ts            cn() class-merge helper
public/
  resume.pdf
  llms.txt            AI-crawler-readable summary
  robots.txt
  projects/           Project screenshots
```

## Deploying to Vercel

1. Push this project to a GitHub repo.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Framework preset: **Next.js** (auto-detected). No environment variables
   needed.
4. Deploy. You'll get a free `*.vercel.app` domain — no custom domain setup
   required.

## Tech stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- lucide-react icons
- shadcn/ui-style primitives (Button, Badge, Card — hand-rolled, no CLI
  dependency)
