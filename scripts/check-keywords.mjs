// Audit the approved campaign against the actual built HTML.
// No additional keyword targets are included. Search phrases can be rendered
// naturally ("hire an embedded programmer") rather than awkward exact matches.
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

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
if (urls.length !== 28 || new Set(urls).size !== 28) throw new Error('Expected 28 distinct sitemap URLs');
for (const path of pages.keys()) {
  if (!urls.includes(canonicalOrigin + path)) throw new Error(`Missing sitemap URL: ${path}`);
}
console.log('PASS: all 20 approved keywords mapped to 11 landing pages; 28 unique sitemap URLs.');
