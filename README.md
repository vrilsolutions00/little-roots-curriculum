# Little Roots Academy — Staff & Parent Portals

Standalone GitHub Pages site for the Little Roots Ages 2–6 curriculum and paper-to-portal system. Built with Vite, React, TypeScript, and Tailwind so it can later merge into the main Little Roots website.

Live site (after Pages is enabled and `main` is deployed): [https://vrilsolutions00.github.io/little-roots-curriculum/](https://vrilsolutions00.github.io/little-roots-curriculum/)

The working academy portal is at [https://vrilsolutions00.github.io/little-roots-curriculum/portal/](https://vrilsolutions00.github.io/little-roots-curriculum/portal/). Two installable Android home-screen apps share that site:

- [LR Check-In](https://vrilsolutions00.github.io/little-roots-curriculum/portal/check-in/) — lobby kiosk
- [LR Staff](https://vrilsolutions00.github.io/little-roots-curriculum/portal/staff/) — staff sign-in

## Two separate portals

Hash routing keeps GitHub Pages happy and keeps the portals apart:

- [`#/staff`](https://vrilsolutions00.github.io/little-roots-curriculum/#/staff) — Staff / Admin Portal for teachers and directors
- [`#/parent`](https://vrilsolutions00.github.io/little-roots-curriculum/#/parent) — Parent Portal, mobile-first, with no staff tools or other children’s data

A subtle demo link in the corner switches between the two views for review.

## Staff portal

- Teacher login with Teacher 1–5 or Director / Admin
- Full Roster vs My Classroom scope cards, locked for 12 hours in `localStorage`
- Opens straight to Today: live date, curriculum focus, attendance, Homeroom send, and Mini Studio
- Collapsible left navigation with an instant Full Roster / My Classroom toggle
- QR Print & Scan, 52-week Curriculum explorer, and Settings

## Parent portal

Shows one child’s 3D Mini, Sprout Points, check-in status, today’s worksheets by subject, teacher moments, a classroom-aware Weekly Parent Insight Friday recap, optional weekend play (all-ages episode preview and a 1-page garden scavenger hunt), and tonight’s 2-minute home activity. The Friday recap follows the selected child’s classroom and age group, with Tennessee Early Learning Developmental Standards tucked behind a quiet disclosure.

3D Mini avatars live in `public/avatars/`. Sample demo data is used for children, scans, and portal activity.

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
