# Siddhesh -- Developer portfolio

Dark, animated one-page portfolio built with React 18, TypeScript, Tailwind CSS 3, Framer Motion 12 and Lucide icons.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the build
```

## Edit your content

Everything personal is in `src/data.ts`:

- `profile`: name, tagline, about text, GitHub, and **email / LinkedIn / resume (empty placeholders, fill these in)**
- `IMG.portrait`: the hero image (swap in your own photo, ideally a cut-out PNG with a transparent background)
- `services`: the "What I do" list
- `featuredProjects`: the six stacking project cards (from your GitHub)
- `moreProjects`: the "More on GitHub" grid
- `leadership`: **Extracurriculars & Leadership, currently placeholders**

## Sections

Hero, Marquee, About, What I do, Projects, Extracurriculars & Leadership, Contact.

## Deploy

Vercel or Netlify: import the repo, build command `npm run build`, output folder `dist`.
