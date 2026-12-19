# Little Roots Academy — Curriculum & Portal Mockups

Standalone GitHub Pages site for the Little Roots Ages 2–6 curriculum and paper-to-portal system. Built with Vite, React, TypeScript, and Tailwind so it can later merge into the main Little Roots website.

Live site (after Pages is enabled and `main` is deployed): [https://vrilsolutions00.github.io/little-roots-curriculum/](https://vrilsolutions00.github.io/little-roots-curriculum/)

## What’s inside

- 52-week curriculum explorer seeded from the real Little Roots themes
- Classroom, season, quarter, and search filters
- Week drawer with Monday–Friday focus, Tennessee Early Learning Developmental Standards tags, printables, and a 2-minute home prompt
- Printable QR worksheet, blank master, and cubby sticker mockups
- 09:00 batch print and end-of-day scan simulator
- Homeroom tablet mockup with check-in, classroom send, and Morning Mini Studio
- Parent portal phone mockup

3D Mini avatars live in `public/avatars/`.

## Local development

```bash
npm install
npm run dev
```

The Vite `base` is `/little-roots-curriculum/`, so local URLs include that prefix.

```bash
npm run build
npm run preview
```

## GitHub Pages

Pushes to `main` run `.github/workflows/deploy.yml` with `actions/configure-pages`, `actions/upload-pages-artifact`, and `actions/deploy-pages`.

In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**.

Sample demo data is used for children, scans, and portal activity.
