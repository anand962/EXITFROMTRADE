// Zero-dependency static site builder for nbea.in.
//   node build.mjs          -> builds into dist/
//   node build.mjs --serve  -> builds, then serves dist/ on http://localhost:8080
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createServer } from 'node:http';
import { layout } from './src/layout.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const dist = join(root, 'dist');
const readJson = (name) => JSON.parse(readFileSync(join(root, 'src/data', name), 'utf8'));

const data = {
  site: readJson('site.json'),
  bearers: readJson('office-bearers.json'),
  news: readJson('news.json').sort((a, b) => b.date.localeCompare(a.date)),
  events: readJson('events.json').sort((a, b) => a.date.localeCompare(b.date)),
  obituaries: readJson('obituaries.json').sort((a, b) => (b.date || '').localeCompare(a.date || '')),
  gallery: readJson('gallery.json'),
};

// Old WordPress URLs -> new URLs. Stub pages are generated so links keep working on any host;
// _redirects (Netlify/Cloudflare) and .htaccess (Apache/cPanel) do proper 301s where supported.
const redirects = {
  '/about-us/': '/about/',
  '/members-directory-2/': '/office-bearers/',
  '/members-directory/': '/office-bearers/',
  '/membership-registration/': '/join/',
  '/news-events/': '/news/',
  '/contact-us/': '/contact/',
  '/wp-content/uploads/2023/09/Appeal20230904_E.pdf': '/documents/nbea-appeal-2023-english.pdf',
  '/wp-content/uploads/2023/09/Appeal20230904_K.pdf': '/documents/nbea-appeal-2023-kannada.pdf',
  '/wp-content/uploads/2023/09/Appeal20230904_RF.pdf': '/documents/nbea-souvenir-requisition-form.pdf',
  '/wp-content/uploads/2022/10/Objectives-of-NBEA.pdf': '/documents/nbea-objectives.pdf',
  '/wp-content/uploads/2022/10/NBEA-BY-LAW20210815_12114249.pdf': '/documents/nbea-bylaws.pdf',
};

async function build() {
  rmSync(dist, { recursive: true, force: true });
  mkdirSync(dist, { recursive: true });
  cpSync(join(root, 'public'), dist, { recursive: true });

  const pageDir = join(root, 'src/pages');
  const pages = [];
  for (const file of readdirSync(pageDir).filter((f) => f.endsWith('.mjs')).sort()) {
    const mod = await import(pathToFileURL(join(pageDir, file)).href + `?t=${Date.now()}`);
    pages.push(mod.default);
  }

  for (const page of pages) {
    const html = layout({ page, data, body: page.render(data) });
    const out = page.path === '/404.html' ? join(dist, '404.html') : join(dist, page.path, 'index.html');
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, html);
  }

  for (const [from, to] of Object.entries(redirects)) {
    if (from.endsWith('/')) {
      const out = join(dist, from, 'index.html');
      mkdirSync(dirname(out), { recursive: true });
      writeFileSync(out, `<!doctype html><meta charset="utf-8"><title>Moved</title><link rel="canonical" href="${to}"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${to}"><p>This page has moved to <a href="${to}">${to}</a>.</p>`);
    }
  }
  writeFileSync(join(dist, '_redirects'), Object.entries(redirects).map(([f, t]) => `${f} ${t} 301`).join('\n') + '\n');
  writeFileSync(join(dist, '.htaccess'), [
    'ErrorDocument 404 /404.html',
    'RewriteEngine On',
    ...Object.entries(redirects).map(([f, t]) => `RewriteRule ^${f.slice(1).replace(/\./g, '\\.')}?$ ${t} [R=301,L]`),
    '',
  ].join('\n'));

  const site = data.site.url;
  const urls = pages.filter((p) => p.path !== '/404.html').map((p) => `  <url><loc>${site}${p.path}</loc></url>`);
  writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
  writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);

  console.log(`Built ${pages.length} pages and ${Object.keys(redirects).length} redirects into dist/`);
}

function serve(port = 8080) {
  const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.pdf': 'application/pdf', '.xml': 'application/xml', '.txt': 'text/plain', '.json': 'application/json' };
  createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    let file = join(dist, p);
    if (!file.startsWith(dist)) { res.writeHead(403).end(); return; }
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
    if (!existsSync(file)) { res.writeHead(404, { 'content-type': types['.html'] }).end(readFileSync(join(dist, '404.html'))); return; }
    res.writeHead(200, { 'content-type': types[extname(file)] || 'application/octet-stream' }).end(readFileSync(file));
  }).listen(port, () => console.log(`Serving dist/ at http://localhost:${port}`));
}

await build();
if (process.argv.includes('--serve')) serve(Number(process.env.PORT) || 8080);
