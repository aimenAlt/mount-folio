// Serves dist/ the way GitHub Pages does: folders redirect to a trailing slash,
// and anything unknown gets 404.html with a 404 status. Usage: npm run preview
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createGzip } from 'node:zlib';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const port = Number(process.env.PORT) || 4173;
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif', '.mp4': 'video/mp4',
  '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain', '.pdf': 'application/pdf'
};

createServer((req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');
  let file = path.join(dist, path.normalize(decodeURIComponent(pathname)));
  let status = 200;
  if (existsSync(file) && statSync(file).isDirectory()) {
    if (!pathname.endsWith('/')) return res.writeHead(301, { location: `${pathname}/` }).end();
    file = path.join(file, 'index.html');
  }
  if (!existsSync(file)) {
    status = 404;
    file = path.join(dist, '404.html');
  }
  const type = types[path.extname(file)] || 'application/octet-stream';
  const headers = { 'content-type': type, 'cache-control': 'max-age=600' };
  const body = createReadStream(file);
  if (/text|xml|javascript/.test(type) && /gzip/.test(req.headers['accept-encoding'])) {
    res.writeHead(status, { ...headers, 'content-encoding': 'gzip' });
    return body.pipe(createGzip()).pipe(res);
  }
  res.writeHead(status, headers);
  return body.pipe(res);
}).listen(port, () => console.log(`http://localhost:${port}`));
