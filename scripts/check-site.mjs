import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = path.resolve('dist');
const required = ['index.html', 'work/index.html', 'notes/index.html', 'journal/index.html', 'about/index.html', 'work/minitiger/index.html', 'work/agentic-search/index.html', 'work/computational-biology/index.html', 'notes/building-a-baseline/index.html', 'journal/where-the-mountains-begin/index.html', 'journal/an-ordinary-afternoon/index.html', '404.html'];
for (const file of required) {
  assert.ok(await stat(path.join(root, file)).catch(() => false), `Missing required page: ${file}`);
}
async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (await Promise.all(entries.map(e => e.isDirectory() ? walk(path.join(dir, e.name)) : path.join(dir, e.name)))).flat();
}
const files = (await walk(root)).filter(f => f.endsWith('.html'));
let checked = 0;
for (const file of files) {
  const html = await readFile(file, 'utf8');
  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, `One h1 expected: ${file}`);
  assert.match(html, /<title>[^<]+<\/title>/, `Missing title: ${file}`);
  assert.match(html, /name="description" content="[^"]+"/, `Missing description: ${file}`);
  for (const [, attr, raw] of html.matchAll(/\b(href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:|data:)/.test(raw)) continue;
    const url = new URL(raw.replaceAll('&amp;', '&'), `http://local/${path.relative(root, file).replaceAll('\\', '/')}`);
    let target = path.join(root, decodeURIComponent(url.pathname));
    const info = await stat(target).catch(() => null);
    if (info?.isDirectory()) target = path.join(target, 'index.html');
    assert.ok(await stat(target).catch(() => false), `Broken ${attr}: ${raw} in ${file}`);
    if (url.hash && target.endsWith('.html')) {
      const dest = await readFile(target, 'utf8');
      assert.ok(dest.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), `Missing anchor: ${raw} in ${file}`);
    }
    checked++;
  }
}
console.log(`Verified ${files.length} HTML pages and ${checked} local links/assets/fragments.`);
