# Portfolio

A straightforward, static portfolio website. It has no admin dashboard, login, database, or external content service.

## Run locally

```bash
npm install
npm run dev
```

## Personalize the content

Edit `src/data/portfolio.js` to update your name, introduction, skills, projects, and profile content. Add project images to `public/`. The profile photo is `public/profile.jpg`.

Build the static site with `npm run build`; the output is in `dist/`. GitHub Pages deploys automatically when changes are pushed to `main`. The build creates a `404.html` fallback so project links also work when opened or refreshed directly.
