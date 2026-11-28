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

- `profile`: name, tagline, about text, GitHub, email, LinkedIn and resume link (PDF in `public/`)
- `IMG.portrait`: the hero image (swap in your own photo, ideally a cut-out PNG with a transparent background)
- `services`: the "What I do" list
- `featuredProjects`: the stacking project cards (your pinned GitHub repos)
- `moreProjects`: the "More on GitHub" grid
- `achievements`: the scroll-driven Achievements slider
- `internships`: the Internships section
- `leadership`: Extracurriculars & Leadership

## Sections

Hero, Achievements (scroll slider), About, Internships, What I do, Projects, Extracurriculars & Leadership, Contact.

## Deploy

Vercel or Netlify: import the repo, build command `npm run build`, output folder `dist`.
