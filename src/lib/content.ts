import { getCollection, type CollectionEntry } from 'astro:content';
import { isPublished, translationLinks } from './publication.mjs';
import { languages, type Language } from '../i18n';

export type Thought = CollectionEntry<'thoughts'>;
export async function allThoughts(): Promise<Thought[]> {
  const entries = await getCollection('thoughts');
  const ids = new Set<string>();
  const translations = new Set<string>();
  for (const entry of entries) {
    const { language, id, translationKey } = entry.data;
    if (entry.filePath?.replaceAll('\\', '/').split('/').at(-2) !== language) {
      throw new Error(`Article language must match its directory: ${entry.filePath}`);
    }
    const slugKey = `${language}/${id}`;
    const groupKey = `${language}/${translationKey}`;
    if (ids.has(slugKey) || translations.has(groupKey)) throw new Error(`Duplicate article id or translationKey: ${slugKey}`);
    ids.add(slugKey); translations.add(groupKey);
  }
  return entries;
}
export async function publishedThoughts(language?: Language): Promise<Thought[]> {
  return (await allThoughts()).filter(entry => isPublished(entry) && (!language || entry.data.language === language))
    .sort((a, b) => b.data.date!.valueOf() - a.data.date!.valueOf() || a.data.id.localeCompare(b.data.id));
}
export async function articleLanguages(entry: Thought) {
  const published = await publishedThoughts();
  const links = translationLinks(published, entry.data.translationKey);
  const alternatives = languages.filter(language => published.some(item => item.data.language === language && item.data.translationKey === entry.data.translationKey))
    .map(language => ({ language, href: links[language] }));
  return { links, alternatives };
}
export function dateLabel(date: Date, language: Language) {
  return new Intl.DateTimeFormat({ zh: 'zh-CN', en: 'en-GB', ja: 'ja-JP' }[language], { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(date);
}
