import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
const shared = {
  title: z.string(), description: z.string(), date: z.coerce.date(),
  tags: z.array(z.string()).default([]), featured: z.boolean().default(false),
  draft: z.boolean().default(false), sample: z.boolean().default(false),
};
const localImage = z.string().startsWith('/images/');
const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({ ...shared, subtitle: z.string(), order: z.number(), area: z.string(), status: z.string(), diagram: z.enum(['recommendation', 'search', 'biology']) }),
});
const notes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notes' }),
  schema: z.object({ ...shared, category: z.string() }),
});
const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
  schema: z.object({ ...shared, kind: z.enum(['photo-essay', 'entry']), cover: localImage, coverAlt: z.string(), coverCaption: z.string(), location: z.string().optional(), gallery: z.array(z.object({ src: localImage, alt: z.string(), caption: z.string() })).default([]) }),
});
export const collections = { work, notes, journal };
