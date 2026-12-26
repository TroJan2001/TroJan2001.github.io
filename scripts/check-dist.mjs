// Runs after every build and stops the deployment if something unsafe or broken slipped in.
import { readdir, readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
// Google's ownership file (Search Console) is one line of text and not a page. It has to stay for good.
const files = (await readdir(dist, { recursive: true })).filter((f) => f.endsWith('.html') && !/^google[0-9a-f]+\.html$/.test(f));
const problems = [];
const exists = async (p) => stat(p).then(() => true, () => false);

for (const file of files) {
  const html = await readFile(join(dist, file), 'utf8');
  const say = (m) => problems.push(`${file}: ${m}`);
  if (!html.includes('Content-Security-Policy')) say('no Content-Security-Policy');
  if (/<script(?![^>]*\bsrc=)[^>]*>/i.test(html)) say('inline script');
  if (/<style[\s>]/i.test(html)) say('inline style block');
  if (/<[a-z][^>]*\sstyle=/i.test(html)) say('style attribute');
  if (/<[a-z][^>]*\son[a-z]+=/i.test(html)) say('inline event handler');
  if (/(?:src|srcset)="https?:/i.test(html)) say('loads a file from another site');
  if (/[\w.+-]+@[\w-]+\.(?:com|edu|org|net)\b/i.test(html)) say('plain-text email address');
  for (const [tag] of html.matchAll(/<a [^>]*target="_blank"[^>]*>/g)) if (!tag.includes('noopener')) say(`link without noopener: ${tag}`);
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const [, href] of html.matchAll(/<a [^>]*href="([^"]+)"/g)) {
    if (href.startsWith('#')) { if (!ids.has(href.slice(1))) say(`broken link ${href}`); continue; }
    if (!href.startsWith('/')) { if (!href.startsWith('https://')) say(`not https: ${href}`); continue; }
    const [path, hash] = href.split('#');
    const target = join(dist, path.endsWith('/') ? `${path}index.html` : path);
    if (!(await exists(target))) say(`broken link ${href}`);
    else if (hash && !(await readFile(target, 'utf8')).includes(`id="${hash}"`)) say(`broken link ${href}`);
  }
}
if (!(await exists(join(dist, '.well-known/security.txt')))) problems.push('security.txt is missing');

if (problems.length) {
  console.error(`check-dist: ${problems.length} problem(s)\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log(`check-dist: ${files.length} pages, no problems`);
