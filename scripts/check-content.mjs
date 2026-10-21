/** Integration fixtures are temporary, explicitly synthetic, and always removed. */
import { spawn } from 'node:child_process';
import { mkdir, writeFile, readFile, unlink, stat } from 'node:fs/promises';
import assert from 'node:assert/strict';

const created = [];
const origin = 'https://site.test';
const fixture = (language, id, key, extra = 'draft: false\ndate: 2020-01-02') => `---\nid: ${id}\ntitle: Integration fixture ${id}\ndescription: Synthetic automated test content, removed after testing.\nlanguage: ${language}\ntranslationKey: ${key}\n${extra}\n---\n\n## Fixture heading\n\nA test paragraph with [a link](https://example.com).\n\n> Fixture quotation.\n\n- One\n- Two\n\n![Fixture image](/favicon.svg)\n\n\`\`\`js\nconst testValue = 1;\n\`\`\`\n`;
async function add(file, body) {
  await writeFile(file, body, { flag: 'wx' });
  created.push(file);
}
async function build(env = { ...process.env, PUBLIC_SITE_URL: origin }) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, ['node_modules/astro/bin/astro.mjs', 'build'], { env, stdio: ['ignore', 'pipe', 'pipe'] });
    let output = '';
    child.stdout.on('data', data => { output += data; });
    child.stderr.on('data', data => { output += data; });
    child.on('error', reject);
    child.on('close', code => resolve({ code, output }));
  });
}
const html = file => readFile(`dist/${file}`, 'utf8');
async function expectFailure(file, body, expected) {
  await add(file, body);
  try {
    const result = await build();
    assert.notEqual(result.code, 0, `Invalid content unexpectedly built:\n${body}`);
    assert.match(result.output, expected);
  } finally {
    await unlink(file);
    created.splice(created.indexOf(file), 1);
  }
}
try {
  for (const lang of ['zh', 'en', 'ja']) await mkdir(`src/content/thoughts/${lang}`, { recursive: true });
  await mkdir('public/cv', { recursive: true });
  await add('src/content/thoughts/zh/test-fixture-source.md', fixture('zh', 'test-published-zh', 'integration-shared'));
  await add('src/content/thoughts/en/test-fixture-translated.md', fixture('en', 'test-english-different-slug', 'integration-shared'));
  await add('src/content/thoughts/ja/test-fixture-draft.md', fixture('ja', 'test-japanese-draft', 'integration-shared', 'draft: true'));
  await add('src/content/thoughts/ja/test-fixture-published.md', fixture('ja', 'test-japanese-only', 'integration-ja-only'));
  await add('src/content/thoughts/zh/test-fixture-future.md', fixture('zh', 'test-future', 'integration-future', 'draft: false\ndate: 2099-01-01'));
  await add('src/content/thoughts/zh/test-fixture-old.md', fixture('zh', 'test-older', 'integration-older', 'draft: false\ndate: 2019-01-01'));
  if (!await stat('public/cv/archie-cv-en.pdf').catch(() => null)) {
    await add('public/cv/archie-cv-en.pdf', '%PDF-1.4\n% Synthetic availability test fixture; not a CV.\n%%EOF\n');
  }
  const result = await build();
  assert.equal(result.code, 0, result.output);
  const chinese = await html('thoughts/test-published-zh/index.html');
  const english = await html('en/thoughts/test-english-different-slug/index.html');
  const japanese = await html('ja/thoughts/test-japanese-only/index.html');
  assert.ok(chinese.includes('href="/en/thoughts/test-english-different-slug/"'));
  assert.ok(english.includes('href="/thoughts/test-published-zh/"'));
  assert.ok(chinese.includes('href="/ja/thoughts/"'));
  assert.ok(chinese.includes(`rel="canonical" href="${origin}/thoughts/test-published-zh/"`));
  assert.ok(chinese.includes(`hreflang="en" href="${origin}/en/thoughts/test-english-different-slug/"`));
  assert.ok(!chinese.includes('hreflang="ja"'));
  assert.ok(!japanese.includes('hreflang="x-default"'));
  assert.ok(!japanese.includes('hreflang="zh-CN"'));
  for (const marker of ['<h2 id="fixture-heading">', '<blockquote>', '<ul>', '<img', '<pre']) assert.ok(chinese.includes(marker), `Markdown element missing: ${marker}`);
  const sitemap = await html('sitemap.xml');
  for (const slug of ['test-published-zh', 'test-english-different-slug', 'test-japanese-only', 'test-older']) assert.ok(sitemap.includes(`/${slug}/`));
  for (const slug of ['test-future', 'test-japanese-draft']) assert.ok(!sitemap.includes(slug));
  assert.equal(await stat('dist/thoughts/test-future/index.html').catch(() => null), null);
  assert.equal(await stat('dist/ja/thoughts/test-japanese-draft/index.html').catch(() => null), null);
  for (const file of ['index.html', 'thoughts/index.html']) {
    const page = await html(file);
    assert.ok(page.indexOf('test-published-zh') < page.indexOf('test-older'), 'Articles are not newest first');
    assert.ok(!page.includes('test-future'));
  }
  assert.ok(!(await html('en/thoughts/index.html')).includes('test-published-zh'));
  assert.ok((await html('en/index.html')).includes('href="/cv/archie-cv-en.pdf" download'));
  await expectFailure('src/content/thoughts/zh/test-fixture-invalid.md', fixture('zh', 'test-missing-date', 'integration-invalid', 'draft: false'), /Published articles require a real publication date/);
  await expectFailure('src/content/thoughts/zh/test-fixture-invalid.md', fixture('en', 'test-wrong-language', 'integration-invalid'), /Article language must match its directory/);
  await expectFailure('src/content/thoughts/zh/test-fixture-invalid.md', fixture('zh', 'test-duplicate-key', 'integration-shared'), /Duplicate article id or translationKey/);
  await expectFailure('src/content/thoughts/zh/test-fixture-invalid.md', fixture('zh', 'test-published-zh', 'integration-different-key'), /Duplicate article id or translationKey/);
  for (const date of ['null', '', '0', 'true', '"2025-02-30"']) {
    await expectFailure('src/content/thoughts/zh/test-fixture-invalid.md', fixture('zh', 'test-invalid-date', 'integration-invalid', `draft: false\ndate: ${date}`), /date/);
  }
  const fallbackBuild = await build({ ...process.env, PUBLIC_SITE_URL: '', CF_PAGES_URL: 'https://fallback.test' });
  assert.equal(fallbackBuild.code, 0, fallbackBuild.output);
  assert.ok((await html('index.html')).includes('rel="canonical" href="https://archie-personal-site.pages.dev/"'), 'A Cloudflare preview URL replaced the stable production canonical');
  console.log('PASS: Markdown detail, translated slug, missing/draft translations, language filtering, sorting, draft/future exclusion, canonical/hreflang/sitemap, existing CV and invalid metadata.');
} finally {
  for (const file of created.reverse()) await unlink(file);
  const result = await build(process.env);
  assert.equal(result.code, 0, `Final real-content rebuild failed:\n${result.output}`);
  console.log('Removed all synthetic fixtures and rebuilt the real site.');
}
