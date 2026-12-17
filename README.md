# Syed Nazil — Portfolio

Next.js (App Router) + TypeScript + Tailwind CSS v4 + Framer Motion. One scrolling page, deployable to Vercel with zero config.

## Edit content
Everything (text, numbers, links, image paths, galleries) lives in **`content/site.ts`**.
Search it for `[[` to find placeholders that still need real values.
In headlines, wrap a word in `*asterisks*` to make it the italic accent word.

## Commands
| Command | What it does |
|---|---|
| `npm install` | install dependencies |
| `npm run dev` | local dev server at http://localhost:3000 |
| `npm run build` / `npm start` | production build / serve it |
| `npm run screenshots` | re-capture website screenshots (all sites) — or `npm run screenshots bluebay alphahealthkare` for specific ones |
| `npm run og` | regenerate `public/og.png` (social preview) |

`dev` and `build` regenerate `content/image-meta.json` (image sizes + blur placeholders) automatically, so new images in `public/assets` just work.
The screenshot and OG scripts use your installed Chrome or Edge.

## Adding your CV
Put the PDF in `public/cv/` and set `contact.cv` in `content/site.ts` to e.g. `"/cv/syed-nazil-cv.pdf"`. The button hides while it's empty or a placeholder.
