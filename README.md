# RipeVision — ripevision.co

The repo root **is the finished website**. `index.html` works on GitHub Pages, any static host, or by double-clicking it — no build step needed to view or deploy.

## Deploy on GitHub Pages
Settings → Pages → Build and deployment → **Deploy from a branch** → `main` / `(root)`. Custom domain: `ripevision.co` (the `CNAME` file is included).

## Editing the site
Source code lives in `source/` (React + Three.js). After changing it, rebuild — this rewrites `index.html` and `assets/` in the root:
```bash
cd source
npm install
npm run dev     # live rebuild + http://localhost:5173
npm run build   # production build → commit the updated index.html and assets/
```
> Don't replace `index.html` by hand; it's generated from `source/index.template.html`.

- `source/src/three/scanner.ts` — hero: person holding the prototype, crate, live camera feed, capture flash, dive into the screen
- `source/src/three/fruits.ts` — procedural banana, papaya, tomato and crate models
- `source/src/three/fruitViewer.ts` + `source/src/sections/Fruits.tsx` — 3D "What we detect" carousel
- `source/src/three/survey3d.ts` — 58 respondent cubes regrouping per question
- `source/src/three/orb.ts` — audio-reactive interview orb
- `source/src/data/survey-data.ts` — raw survey rows
- `img/`, `clips/`, `fonts/` — media used by the page
