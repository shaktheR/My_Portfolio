# Portfolio

A straightforward, static portfolio website. It has no admin dashboard, login, database, or external content service.

## Run locally

```bash
npm install
npm run dev
```

## Personalize the content

Edit `src/data/portfolio.js` to update your name, introduction, skills, projects, and contact details. Add project images to `public/` and refer to them with paths such as `/project-one.jpg`.

Build the static site with `npm run build`; the output is in `dist/` and can be hosted on any static web host.
