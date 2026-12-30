# altaiyeb.info

Aimen Altaiyeb's portfolio. React, Vite and Sass, with no UI or animation library.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # writes dist/
npm run preview  # serves dist/ the way GitHub Pages does, on http://localhost:4173
```

## Pages

| Address | File |
| --- | --- |
| `/` | `src/pages/Home.jsx` |
| `/ramblett/` | `src/pages/Ramblett.jsx` |
| `/ramblett/build/` | `src/pages/Build.jsx` |
| `/godaddy/` | `src/pages/GoDaddy.jsx` |
| `/projects/` | `src/pages/Projects.jsx` |
| `/work/` | leads on to `/godaddy/` (`moved` in `src/routes.js`) |
| anything else | `src/pages/NotFound.jsx` |

`src/routes.js` holds each page's address, title and description. `scripts/prerender.js` writes a real HTML file for each one, plus `404.html` and `sitemap.xml`, so every address works when opened directly.

## Where things are

- `src/pages`: each page's words and styles
- `src/components`: header, footer, animations, pictures
- `src/styles`: colors, type and shared layout
- `src/lib/site.js`: email, profile links and the résumé file name
- `src/lib/shots.js`: every picture on the site
- `tools/og.html`: the source of the share image, `public/og.png`

[DESIGN.md](DESIGN.md) has the design rules and explains how to add pictures.

## Résumé

Save the PDF as `public/Aimen_Altaiyeb_Resume.pdf`. The footer link and three older file names appear at the next build. Without the file, there is no link.

## Deploy

A push to `master` builds the site and publishes `dist/` to `gh-pages` (`.github/workflows/deploy.yml`). `public/CNAME` holds the domain.
