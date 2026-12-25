/**
 * Shared by all public surfaces. A missing date is never a publication date.
 * @param {{data: {draft?: boolean, date?: Date}}} entry
 */
export function isPublished(entry, now = new Date()) {
  // Metadata dates are calendar days; publication follows the author's timezone.
  const today = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(now);
  return entry.data.draft === false && entry.data.date instanceof Date
    && Number.isFinite(entry.data.date.valueOf()) && entry.data.date.toISOString().slice(0, 10) <= today;
}
/**
 * @param {Array<{data: {language: string, id: string, translationKey: string, draft?: boolean, date?: Date}}>} entries
 * @param {string} key
 */
export function translationLinks(entries, key, now = new Date()) {
  const links = { zh: '/thoughts/', en: '/en/thoughts/', ja: '/ja/thoughts/' };
  for (const entry of entries) {
    if (entry.data.translationKey === key && isPublished(entry, now) && Object.hasOwn(links, entry.data.language)) {
      const language = /** @type {keyof typeof links} */ (entry.data.language);
      links[language] = `${links[language]}${entry.data.id}/`;
    }
  }
  return links;
}
