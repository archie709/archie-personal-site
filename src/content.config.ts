import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Coercing null/booleans/numbers silently invents dates such as 1970-01-01.
const realDate = z.union([
  z.date(),
  z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use a real YYYY-MM-DD date')
    .refine(value => {
      const parsed = new Date(value);
      return Number.isFinite(parsed.valueOf()) && parsed.toISOString().slice(0, 10) === value;
    }, 'Use a valid calendar date')
    .transform(value => new Date(value)),
]);

const thoughts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/thoughts' }),
  schema: z.object({
    id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use a lowercase slug with hyphens'),
    title: z.string().trim().min(1),
    description: z.string().trim().min(1),
    language: z.enum(['zh', 'en', 'ja']),
    date: realDate.optional(),
    updated: realDate.optional(),
    draft: z.boolean().default(true),
    tags: z.array(z.string()).default([]),
    translationKey: z.string().trim().min(1),
  }).superRefine((data, ctx) => {
    if (!data.draft && !data.date) ctx.addIssue({ code: 'custom', path: ['date'], message: 'Published articles require a real publication date' });
    if (data.updated && data.date && data.updated < data.date) ctx.addIssue({ code: 'custom', path: ['updated'], message: 'Updated date cannot precede publication' });
  }),
});
export const collections = { thoughts };
