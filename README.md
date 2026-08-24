# Jayapraveen — Video Editor Portfolio

A premium, cinematic Next.js portfolio built with **TypeScript, Tailwind CSS, Framer Motion, and Lucide React**, based on the uploaded resume.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm run start
```

## Before you deploy — a few things to swap in

1. **Project thumbnails** — `public/images/projects/*.svg` are generated film-strip style placeholders for the three resume projects (Social Media Reels, Cinematic Travel Edit, Promotional Video). Replace with real exported frames, GIFs, or embed actual video players in `components/Work.tsx`.
2. **Resume** — `public/resume.pdf` is the real resume file you uploaded, already wired to the "Download Resume" button in the Hero.
3. **Contact form** — `Contact.tsx` currently simulates a successful submission after ~1s (no email is actually sent). Wire the `onSubmit` handler up to an API route, or a service like Formspree / Resend, to make it functional.
4. **Social links** — only phone, email and location are shown, since that's what the resume provided. Add Instagram / Behance / YouTube channel links in `Hero.tsx`, `Footer.tsx`, and `Contact.tsx` if you have them.
5. **Fonts** — real fonts are self-hosted via `@fontsource` (no external network calls): **Bebas Neue** for cinematic display headings, **Plus Jakarta Sans** for body text, **JetBrains Mono** for eyebrow/timecode labels.

## Structure

```
app/
  layout.tsx        Root layout, metadata, custom cursor mount
  page.tsx           Assembles all sections
  globals.css        Design tokens, custom cursor, film-grain, letterbox styles

components/
  Navbar.tsx          Glass navbar + full-screen mobile menu
  Hero.tsx             Cinematic letterbox reveal, animated headline, contact info
  About.tsx            Intro + animated stat counters
  Skills.tsx           Tool/skill wall + infinite marquee ticker
  Work.tsx              Showreel-style project panels with play button overlay
  Strengths.tsx         Icon grid of resume strengths
  Education.tsx        Education card + languages
  Contact.tsx           Contact form with animated success state
  Footer.tsx             Minimal footer
  CustomCursor.tsx     Dot + ring cursor, shows "PLAY" on project hover
  Magnetic.tsx           Magnetic hover wrapper for buttons
  SectionHeading.tsx  Reusable eyebrow + title + subtitle

data/
  projects.ts   Project content (from resume)
  skills.ts     Skill list (from resume)
  types.ts      Shared TypeScript types
```

## Notes

- Custom cursor auto-disables on touch/coarse-pointer devices.
- `prefers-reduced-motion` is respected globally.
- Accent colors: warm amber/orange (`--accent` / `--accent-bright`) as primary, with a violet secondary (`--accent-2`) used sparingly for depth — a nod to Premiere Pro's brand color.
- Build verified with `npm run build` and `npm run lint` — both pass clean.
