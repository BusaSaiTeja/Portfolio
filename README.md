# Saiteja Busa · Portfolio

A single-page portfolio built with Vite, React, and TypeScript. The site is designed around the work between an Oracle schema and a mobile screen.

## Run locally

Use Node.js 22 or later.

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

Open the `/Portfolio/` URL printed by Vite. `npm run build` checks types and writes the static site to `dist/`. To run the type check separately, use `npm run typecheck`.

## Edit content

Edit `src/data/content.ts` for profile details, section copy, case studies, skills, education, certifications, links, and metadata. The Vite build turns those fields into the static title, social metadata, and Person schema. The bundled 1200 × 630 social preview is `public/og.jpg`.

See `TODO_CONTENT.md` for items awaiting confirmation. The Desk displays `[FILL]` inside incomplete project entries, including in production. To add a cover or screenshot, place it under `public/` and set `media.cover` or `media.screenshots` with the path relative to `public/`, dimensions, and alt text. The `platform` field places projects on the phone, laptop, or notebook. Project detail URLs use `#work/phone/<slug>` and `#work/laptop/<slug>`.

## Contact form

Create a Formspree form and put its public form ID in `.env.local`.

```dotenv
VITE_FORMSPREE_ID=your_form_id
```

For GitHub Pages, add `VITE_FORMSPREE_ID` as a repository Actions variable. The workflow passes it to the Vite build. With an ID, the form submits to Formspree and displays an inline confirmation after a successful response. Without one, it opens a prefilled email draft. [Formspree submission documentation](https://help.formspree.io/articles/building-your-form/submit-forms-with-javascript-ajax/)

## Deploy to GitHub Pages

1. In the `BusaSaiTeja/Portfolio` repository, open **Settings → Pages** and select **GitHub Actions** as the source.
2. Push to `main` or run the **Deploy to GitHub Pages** workflow manually. The workflow installs dependencies, runs ESLint and the TypeScript build, and deploys `dist/`.
3. Visit `https://busasaiteja.github.io/Portfolio/` after the Pages deployment succeeds.

The Vite base path is `/Portfolio/`. If the repository name or site URL changes, update `vite.config.ts` and the canonical URL in `src/data/content.ts`.

## Motion

Edit `src/motion/motion.ts` to tune the shared easing, durations, stagger, scroll easing, and desktop scene breakpoint. The standard reveal uses `cubic-bezier(.22, 1, .36, 1)` over 700 ms, with a 45 ms letter stagger. The navigation curtain uses `cubic-bezier(.76, 0, .24, 1)` over 440 ms in each direction. The terminal intro runs for about 2.2 seconds including its exit.

`src/motion/scenes.ts` connects Lenis to GSAP’s ticker and controls the desktop hero’s viewport-bounded phone zoom and work timeline. About scrolls with the page. The Desk uses a 900 ms `expo.inOut` zoom and a shared-element phone app transition. The Technical Matrix groups skill tags into six engineering domains with optional domain filters. Animation settings live in `src/motion/motion.ts`. Reduced motion defaults to the project list.

Run Lighthouse against `npm run preview` with a fresh browser profile for a production first-visit measurement.

```sh
npx lighthouse http://localhost:4173/Portfolio/
npx lighthouse http://localhost:4173/Portfolio/ --preset=desktop
```
