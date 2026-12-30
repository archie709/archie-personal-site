import type { APIRoute } from 'astro';
import { site } from '../config';
import { markGoIntro, miniTigerIntro, contestIntro, researchIntro } from '../data/projects';
import { languages, homePath, thoughtsPath, articlePath, htmlLanguages } from '../i18n';
import { publishedThoughts, articleLanguages } from '../lib/content';

const xml = (value: string) => value.replace(/[<>&"']/g, char => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' })[char]!);
export const GET: APIRoute = async () => {
  const rows: string[] = [];
  if (site.url) {
    const absolute = (path: string) => xml(new URL(path, site.url).href);
    const row = (href: string, alternatives: { language: typeof languages[number]; href: string }[], updated?: Date) => {
      rows.push(`<url><loc>${absolute(href)}</loc>${updated ? `<lastmod>${updated.toISOString()}</lastmod>` : ''}${alternatives.map(item => `<xhtml:link rel="alternate" hreflang="${htmlLanguages[item.language]}" href="${absolute(item.href)}"/>`).join('')}</url>`);
    };
    for (const route of [homePath, thoughtsPath]) {
      const alternatives = languages.map(language => ({ language, href: route(language) }));
      for (const item of alternatives) row(item.href, alternatives);
    }
    row('/projects/yunxiu/', [{ language: 'zh', href: '/projects/yunxiu/' }]);
    row('/projects/yunxiu/about/', [{ language: 'zh', href: '/projects/yunxiu/about/' }]);
    row('/projects/mark-go/', [{ language: 'zh', href: '/projects/mark-go/' }]);
    row(markGoIntro, [{ language: 'zh', href: markGoIntro }]);
    row(researchIntro, [{ language: 'zh', href: researchIntro }]);
    row(contestIntro, [{ language: 'zh', href: contestIntro }]);
    row(miniTigerIntro, [{ language: 'zh', href: miniTigerIntro }]);
    row('/life/maclehose/', [{ language: 'zh', href: '/life/maclehose/' }]);
    for (const entry of await publishedThoughts()) {
      const { alternatives } = await articleLanguages(entry);
      row(articlePath(entry.data.language, entry.data.id), alternatives, entry.data.updated || entry.data.date);
    }
  }
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${rows.join('')}</urlset>`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
