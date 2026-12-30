// Generate full, route-specific HTML using the same React pages and metadata
// the browser uses. No extra runtime service or server dependency is needed.
import { build } from 'vite';
import react from '@vitejs/plugin-react';
import { mkdir, readFile, writeFile, rm, access } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const output = resolve('dist');
const temporary = resolve('.prerender');
const template = await readFile(resolve(output, 'index.html'), 'utf8');
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (ch) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[ch]);

function headFor(seo) {
  const title = escapeHtml(seo.title);
  const description = escapeHtml(seo.description);
  const canonical = escapeHtml(seo.canonicalUrl);
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta name="robots" content="${seo.noindex ? 'noindex, nofollow' : 'index, follow'}" />`,
    seo.noindex ? '' : `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:type" content="${escapeHtml(seo.ogType || 'website')}" />`,
    '<meta property="og:site_name" content="R2R Global" />',
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    seo.noindex ? '' : `<meta property="og:url" content="${canonical}" />`,
    '<meta name="twitter:card" content="summary" />',
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
  ].filter(Boolean).join('\n    ');
}

try {
  await build({
    configFile: false,
    plugins: [react()],
    build: {
      ssr: 'src/entry-server.jsx',
      outDir: temporary,
      emptyOutDir: true,
      rollupOptions: { output: { entryFileNames: 'entry-server.mjs' } },
    },
  });
  const { routes, render, SITE_URL } = await import(
    pathToFileURL(resolve(temporary, 'entry-server.mjs')).href
  );
  if (new Set(routes).size !== routes.length) throw new Error('Duplicate routes');
  const titles = new Set();
  const descriptions = new Set();
  const knownPaths = new Set(routes);
  const seoBlock = /<!-- Primary SEO -->[\s\S]*?<!-- Business Schema -->/;
  const rootBlock = /<div id="root"><\/div>/;
  if (!seoBlock.test(template) || !rootBlock.test(template)) {
    throw new Error('HTML template markers missing');
  }

  for (const pathname of [...routes, '/404']) {
    const is404 = pathname === '/404';
    const { markup, seo } = render(pathname);
    if (seo.noindex !== is404 || !seo.title || !seo.description ||
        (!is404 && seo.canonicalUrl !== SITE_URL + pathname)) {
      throw new Error(`Invalid SEO metadata for ${pathname}`);
    }
    if (titles.has(seo.title) || descriptions.has(seo.description)) {
      throw new Error(`Duplicate SEO metadata for ${pathname}`);
    }
    titles.add(seo.title);
    descriptions.add(seo.description);
    if ((markup.match(/<h1(?:\s|>)/g) || []).length !== 1) {
      throw new Error(`Expected one visible H1 for ${pathname}`);
    }
    // Validate internal navigation and the emitted assets referenced by SSR.
    for (const match of markup.matchAll(/(?:src|href)="(\/[^"#?]*)(?:[?#][^"]*)?"/g)) {
      const url = match[1];
      if (url.startsWith('/assets/')) {
        await access(resolve(output, url.slice(1)));
      } else if (!url.startsWith('//') && !knownPaths.has(url)) {
        throw new Error(`Unregistered internal link ${url} on ${pathname}`);
      }
    }
    const html = template
      .replace(seoBlock, () => `<!-- Primary SEO -->\n    ${headFor(seo)}\n\n    <!-- Business Schema -->`)
      .replace(rootBlock, () => `<div id="root" data-prerendered-path="${escapeHtml(pathname)}">${markup}</div>`);
    const filename = resolve(output, pathname === '/' ? 'index.html' : pathname.slice(1) + '.html');
    await mkdir(dirname(filename), { recursive: true });
    await writeFile(filename, html);
    console.log(`[prerender] ${pathname} → ${filename.slice(output.length + 1)}`);
  }
  // Generate from the route list to prevent sitemap drift.
  await writeFile(resolve(output, 'sitemap.xml'),
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    routes.map((pathname) => `  <url><loc>${escapeHtml(SITE_URL + pathname)}</loc></url>`).join('\n') +
    '\n</urlset>\n'
  );
  const robots = await readFile(resolve(output, 'robots.txt'), 'utf8');
  if (!robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`)) {
    throw new Error('robots.txt does not point to the canonical sitemap');
  }
  await access(resolve(output, 'favicon.svg'));
  console.log(`Prerender verified: ${routes.length} indexable routes + 404; unique metadata, H1s, links, assets and sitemap.`);
} finally {
  await rm(temporary, { recursive: true, force: true });
}
