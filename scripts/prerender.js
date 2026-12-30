// Runs after both Vite builds. Turns dist/index.html into one real HTML file per
// route, so GitHub Pages can serve every address directly, plus 404.html and the
// sitemap.
import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const { render, routes, moved, notFound, SITE, NAME, EMAIL, GITHUB, LINKEDIN, RESUME, LEGACY_RESUMES } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
);

// Raise the number when og.png changes: LinkedIn and others cache it by address.
const OG_IMAGE = `${SITE}/og.png?v=9`;
const OG_ALT = `${NAME}. I design and ship products end to end.`;

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const meta = (key, name, content) => `<meta ${key}="${name}" content="${escape(content)}" />`;

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: NAME,
  url: `${SITE}/`,
  email: `mailto:${EMAIL}`,
  jobTitle: 'Software Development Engineer II',
  worksFor: { '@type': 'Organization', name: 'GoDaddy' },
  sameAs: [LINKEDIN, GITHUB]
};

function head({ path: route, title, description }) {
  const tags = [`<title>${escape(title)}</title>`];
  if (route === notFound.path) return [...tags, meta('name', 'robots', 'noindex')].join('\n  ');

  const url = SITE + route;
  tags.push(
    meta('name', 'description', description),
    `<link rel="canonical" href="${url}" />`,
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', NAME),
    meta('property', 'og:url', url),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:image', OG_IMAGE),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:type', 'image/png'),
    meta('property', 'og:image:alt', OG_ALT),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', title),
    meta('name', 'twitter:description', description),
    meta('name', 'twitter:image', OG_IMAGE),
    meta('name', 'twitter:image:alt', OG_ALT)
  );
  if (route === '/') tags.push(`<script type="application/ld+json">${JSON.stringify(person)}</script>`);
  return tags.join('\n  ');
}

const template = await readFile(path.join(dist, 'index.html'), 'utf8');
for (const placeholder of ['<!--head-->', '<!--app-html-->']) {
  if (!template.includes(placeholder)) throw new Error(`dist/index.html is missing ${placeholder}`);
}

for (const route of [...routes, notFound]) {
  const html = template
    .replace('<!--head-->', () => head(route))
    .replace('<!--app-html-->', () => render(route));
  const file = path.join(dist, route.path.endsWith('/') ? `${route.path}index.html` : route.path);
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, html);
}

// Links to an old address were shared, so it stays and leads on. GitHub Pages can't redirect by itself.
for (const [from, to] of Object.entries(moved)) {
  const file = path.join(dist, from, 'index.html');
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(
    file,
    `<!doctype html><html lang="en"><meta charset="utf-8"><title>Moved | ${NAME}</title><meta name="robots" content="noindex"><link rel="canonical" href="${SITE}${to}"><meta http-equiv="refresh" content="0; url=${to}"><p>This page moved to <a href="${to}">${SITE}${to}</a>.</p></html>\n`
  );
}

const lastmod = new Date().toISOString().slice(0, 10);
const urls = routes.map(({ path: route }) => `  <url><loc>${SITE}${route}</loc><lastmod>${lastmod}</lastmod></url>`);
await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
);

// Older résumé filenames were shared in the past, so the current file answers to them too.
const resume = path.join(dist, RESUME);
if (existsSync(resume)) {
  for (const name of LEGACY_RESUMES) await copyFile(resume, path.join(dist, name));
}

await rm(ssrDir, { recursive: true, force: true });
