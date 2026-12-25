import test from 'node:test';
import assert from 'node:assert/strict';
import { isPublished, translationLinks } from '../src/lib/publication.mjs';

const now = new Date('2026-10-21T12:00:00Z');
const entry = (language, id, extra = {}) => ({ data: { language, id, translationKey: 'shared', draft: false, date: new Date('2025-01-01'), ...extra } });

test('publication requires a real date, non-draft state and no future date', () => {
  assert.equal(isPublished(entry('zh', 'real'), now), true);
  for (const extra of [{ draft: true }, { date: undefined }, { date: new Date('invalid') }, { date: new Date('2099-01-01') }]) {
    assert.equal(isPublished(entry('zh', 'hidden', extra), now), false);
  }
});

test('publication dates become visible at midnight in Shanghai', () => {
  const article = entry('zh', 'today', { date: new Date('2026-10-23') });
  assert.equal(isPublished(article, new Date('2026-10-22T15:59:59Z')), false);
  assert.equal(isPublished(article, new Date('2026-10-22T16:00:00Z')), true);
});

test('translations use the actual slug and fall back for missing, draft or future versions', () => {
  const source = entry('zh', 'chinese-slug');
  const english = entry('en', 'different-english-slug');
  const draft = entry('ja', 'unpublished', { draft: true });
  const links = translationLinks([source, english, draft], source.data.translationKey, now);
  assert.deepEqual(links, { zh: '/thoughts/chinese-slug/', en: '/en/thoughts/different-english-slug/', ja: '/ja/thoughts/' });
  assert.equal(translationLinks([source, entry('ja', 'future', { date: new Date('2099-01-01') })], 'shared', now).ja, '/ja/thoughts/');
  assert.equal(translationLinks([entry('en', 'unrelated', { translationKey: 'other' })], 'shared', now).en, '/en/thoughts/');
});
