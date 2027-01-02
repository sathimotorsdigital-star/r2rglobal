// Audit the approved campaign against the actual built HTML.
// No additional keyword targets are included. Search phrases can be rendered
// naturally ("hire an embedded programmer") rather than awkward exact matches.
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { articles, articlePath } from '../src/data/blog.js';

const map = [
  ['PCB Design Services', '/services/pcb-design'],
  ['Custom PCB Design', '/services/pcb-design'],
  ['PCB Design Company in India', '/'],
  ['Electronics R&D Services', '/services/custom-circuit-development'],
  ['Microcontroller Programming Services', '/services/microcontroller-programming'],
  ['IC Programming Services', '/services/ic-programming'],
  ['Electronic Circuit Design Services', '/services/circuit-design'],
  ['LED Circuit Board Design', '/services/led-pcb'],
  ['Electronics Product Development Company', '/services/custom-circuit-development'],
  ['Embedded Systems Development', '/services/embedded-systems-development'],
  ['PCB Design and Development', '/services/pcb-design'],
  ['Hire Embedded Programmer', '/services/embedded-systems-development', 'Hire an Embedded Programmer'],
  ['Custom LED Circuit Design', '/services/led-pcb'],
  ['PCB Layout Design Services', '/services/pcb-design'],
  ['Firmware Development Services', '/services/microcontroller-programming'],
  ['Power Electronics Design Services', '/services/custom-power-electronics'],
  ['SMPS Circuit Design', '/services/smps-charger-circuit'],
  ['EV Charger Circuit Design', '/services/ev-charger-circuit'],
  ['PCB Design Company in Delhi NCR', '/'],
  ['IC Programming Services Near Me', '/services/ic-programming'],
];
const canonicalOrigin = 'https://www.r2rglobal.in';
const out = resolve('dist');
const normalize = (s) => s.replace(/<!--.*?-->/gs, ' ').replace(/<[^>]+>/g, ' ')
  .replace(/&amp;/g, '&').replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"')
  .replace(/\s+/g, ' ').trim().toLowerCase();
const pages = new Map();
for (const [keyword, path, naturalVariant] of map) {
  if (!pages.has(path)) {
    const html = await readFile(resolve(out, path === '/' ? 'index.html' : path.slice(1) + '.html'), 'utf8');
    const main = html.match(/<main\b[^>]*>[\s\S]*?<\/main>/i)?.[0];
    if (!main) throw new Error(`No main HTML for ${path}`);
    if (!html.includes(`<link rel="canonical" href="${canonicalOrigin}${path}"`)) throw new Error(`Wrong canonical for ${path}`);
    pages.set(path, normalize(main));
  }
  if (!pages.get(path).includes(normalize(naturalVariant || keyword))) throw new Error(`Missing approved target ${keyword} on ${path}`);
  console.log(`PASS ${keyword} -> ${path}`);
}
if (map.length !== 20 || new Set(map.map(([keyword]) => keyword)).size !== 20 || pages.size !== 11) throw new Error('Approved keyword/page mapping changed');
const sitemap = await readFile(resolve(out, 'sitemap.xml'), 'utf8');
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const expectedCount = 28 + 1 + articles.length + 1;
if (urls.length !== expectedCount || new Set(urls).size !== expectedCount) throw new Error(`Expected ${expectedCount} distinct sitemap URLs`);
for (const path of pages.keys()) {
  if (!urls.includes(canonicalOrigin + path)) throw new Error(`Missing sitemap URL: ${path}`);
}
const privacyHtml = await readFile(resolve(out, 'privacy-policy.html'), 'utf8');
if (!urls.includes(canonicalOrigin + '/privacy-policy') || !privacyHtml.includes('<link rel="canonical" href="' + canonicalOrigin + '/privacy-policy"') || !privacyHtml.includes('Meta Pixel')) throw new Error('Privacy policy missing');
const homeHtml = await readFile(resolve(out, 'index.html'), 'utf8');
if (!homeHtml.includes('href="/privacy-policy"')) throw new Error('Privacy policy footer link missing');
console.log('PASS privacy policy and footer link');
const blogIndex = await readFile(resolve(out, 'blog.html'), 'utf8');
if (!urls.includes(canonicalOrigin + '/blog') || !blogIndex.includes('<link rel="canonical" href="' + canonicalOrigin + '/blog"')) throw new Error('Blog index missing');
for (const article of articles) {
  const path = articlePath(article);
  const html = await readFile(resolve(out, path.slice(1) + '.html'), 'utf8');
  if (!urls.includes(canonicalOrigin + path) || !blogIndex.includes('href="' + path + '"')) throw new Error('Blog article not discoverable: ' + path);
  if (!html.includes('<link rel="canonical" href="' + canonicalOrigin + path + '"') || !html.includes('content="article"')) throw new Error('Invalid article metadata: ' + path);
  const main = html.match(/<main\b[^>]*>[\s\S]*?<\/main>/i)?.[0];
  if (!main || !normalize(main).includes(normalize(article.title))) throw new Error('Article body missing: ' + path);
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
  if (!schemas.some(s => s['@type'] === 'Article' && s.url === canonicalOrigin + path && s.headline === article.title)) throw new Error('Article schema missing: ' + path);
  for (const slug of article.relatedServices) {
    const servicePath = '/services/' + slug;
    const servicePage = await readFile(resolve(out, servicePath.slice(1) + '.html'), 'utf8');
    if (!main.includes('href="' + servicePath + '"') || !servicePage.includes('href="' + path + '"')) throw new Error('Missing reciprocal guide link: ' + slug);
  }
  if (!main.includes('https://wa.me/') || !main.includes('tel:')) throw new Error('Missing enquiry buttons: ' + path);
  console.log('PASS article: ' + path);
}
// Existing portfolio examples are crawlable and point interested buyers to the
// right service and a project-qualified enquiry, without creating thin URLs.
const projectHtml = await readFile(resolve(out, 'projects.html'), 'utf8');
const projectIds = ['led-reflector-board', 'smps-charger-pcb', 'ev-charger-board', 'solar-mppt-board', 'running-indicator-board', 'matrix-led-board', 'pid-controller-board', 'metering-board'];
for (const id of projectIds) {
  const article = [...projectHtml.matchAll(/<article\b[^>]*>[\s\S]*?<\/article>/g)].map(m => m[0]).find(html => html.includes(`id="${id}"`));
  if (!article || !article.includes('Planning a similar project?') || !article.includes('What to review before approval') || !article.includes('https://wa.me/') || !article.includes('href="/services/')) {
    throw new Error(`Incomplete portfolio example: ${id}`);
  }
}
const portfolioServicePaths = ['/services/pcb-design', '/services/led-pcb', '/services/custom-power-electronics', '/services/circuit-design'];
for (const path of portfolioServicePaths) {
  const html = await readFile(resolve(out, path.slice(1) + '.html'), 'utf8');
  if (!projectIds.some(id => html.includes(`href="/projects#${id}"`))) throw new Error(`Missing specific project link from ${path}`);
}
if (!projectHtml.includes('<link rel="canonical" href="' + canonicalOrigin + '/projects"') || !urls.includes(canonicalOrigin + '/projects')) throw new Error('Portfolio canonical or sitemap entry missing');
console.log('PASS: 8 portfolio examples with requirements, related service links, and project-qualified WhatsApp enquiries.');
console.log(`PASS: all 20 approved keywords mapped to 11 landing pages; ${expectedCount} unique sitemap URLs, including blog and ${articles.length} articles.`);

// High-priority commercial links must also be visible on the service hubs.
for (const [hub, slugs] of [
  ['services.html', ['pcb-design', 'custom-circuit-development', 'microcontroller-programming', 'ic-programming', 'circuit-design', 'led-pcb', 'embedded-systems-development']],
  ['solutions.html', ['custom-power-electronics', 'smps-charger-circuit', 'ev-charger-circuit']],
]) {
  const html = await readFile(resolve(out, hub), 'utf8');
  const main = html.match(/<main\b[^>]*>[\s\S]*?<\/main>/i)?.[0] ?? '';
  const positions = slugs.map(slug => main.indexOf('href="/services/' + slug + '"'));
  if (positions.some((pos, i) => pos < 0 || (i > 0 && pos <= positions[i - 1]))) throw new Error('Priority commercial links missing or out of order on ' + hub);
  for (const slug of slugs) {
    if (!new RegExp('<h3[^>]*>\\s*<a[^>]*href="/services/' + slug + '"').test(main)) throw new Error('Missing descriptive heading link for ' + slug);
  }
  console.log('PASS priority commercial heading links: ' + hub);
}
