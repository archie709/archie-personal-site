import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = path.resolve('dist');
const required = ['index.html', 'en/index.html', 'ja/index.html', 'thoughts/index.html', 'en/thoughts/index.html', 'ja/thoughts/index.html', '404.html'];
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

const read = file => readFile(path.join(root, file), 'utf8');
const sitemap = await read('sitemap.xml');
const redirects = await read('_redirects');
const languageRoutes = [
  { prefix: '', lang: 'zh-CN', home: '首页' },
  { prefix: 'en/', lang: 'en', home: 'Home' },
  { prefix: 'ja/', lang: 'ja', home: 'ホーム' },
];
for (const route of languageRoutes) {
  for (const page of ['index.html', 'thoughts/index.html']) {
    const html = await read(route.prefix + page);
    assert.ok(html.includes(`<html lang="${route.lang}">`), `Incorrect lang: ${route.prefix}${page}`);
    assert.doesNotMatch(html, /href="\/(work|notes|journal|about)\//, 'Old navigation remains');
    if (page === 'index.html') {
      assert.doesNotMatch(html, /agentic[- ]search/i);
      assert.match(html, /<h1 class="wordmark">Archie<\/h1>/);
      assert.doesNotMatch(html, /class="(header-controls|language-menu|identity|personal-intro|research-focus|cv-section)"|href="\/cv\//);
      const wall = html.match(/<ul class="wall"[^>]*>([\s\S]*?)<\/ul>/);
      assert.equal(wall?.[1].match(/<img\b/g)?.length, 6);
      for (const href of ['/projects/mark-go/about/', '/projects/minitiger/', '/projects/song-contest/', '/projects/cho-sec/', '/life/maclehose/']) {
        assert.ok(wall[1].includes(`href="${href}"`));
      }
    } else {
      assert.ok(html.includes(`href="/${route.prefix}">${route.home}`));
      assert.match(html, /<details class="language-menu">/);
      for (const target of languageRoutes) {
        assert.ok(html.includes(`href="/${target.prefix}thoughts/"`), 'Wrong language destination');
      }
    }
    const canonical = html.match(/rel="canonical" href="([^"]+)"/);
    if (canonical) {
      assert.equal(new URL(canonical[1]).pathname, `/${route.prefix}${page === 'index.html' ? '' : 'thoughts/'}`);
      assert.equal((html.match(/rel="alternate" hreflang=/g) || []).length, 4);
      assert.ok(sitemap.includes(`<loc>${canonical[1]}</loc>`));
    } else {
      assert.doesNotMatch(html, /hreflang=/);
      assert.doesNotMatch(sitemap, /<url>/);
    }
  }
}
for (const draft of ['organizing-a-campus-singing-contest']) {
  assert.equal(await stat(path.join(root, 'thoughts', draft)).catch(() => null), null);
  assert.ok(!sitemap.includes(draft));
  for (const file of files) assert.ok(!(await readFile(file, 'utf8')).includes(draft), `Draft leaked into ${file}`);
}
for (const source of ['/work/agentic-search', '/work/agentic-search/']) {
  assert.ok(redirects.includes(`${source} /#projects 302`));
}
for (const [source, target] of [['/about/', '/'], ['/work/', '/#projects'], ['/work/minitiger/', '/#minitiger'], ['/work/computational-biology/', '/#computational-biology'], ['/notes/*', '/thoughts/'], ['/journal/*', '/thoughts/']]) {
  assert.ok(redirects.includes(`${source} ${target} 301`), `Missing redirect: ${source}`);
  const [pathname, anchor] = target.split('#');
  const targetHTML = await read(path.join(pathname, 'index.html'));
  if (anchor) assert.ok(targetHTML.includes(`id="${anchor}"`));
}
for (const [, location] of sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)) {
  const url = new URL(location);
  assert.ok(await stat(path.join(root, decodeURIComponent(url.pathname), 'index.html')).catch(() => false), `Sitemap points to missing page: ${location}`);
  assert.doesNotMatch(url.pathname, /^\/(work|notes|journal|about)(\/|$)/);
}
assert.match(await read('404.html'), /name="robots" content="noindex, follow"/);
console.log('Verified localization, language routes, draft isolation, photo wall, redirects and sitemap.');
