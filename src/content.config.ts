import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    description: z.string().optional(),
    topic: z.enum(['defense', 'finance', 'local-ai']),
    series: z.string().optional(),
    seriesSlug: z.string().optional(),
    issue: z.number().int().positive().optional(),
    issueLabel: z.string().optional(),
    epigraph: z.string().optional(),
    epigraphAuthor: z.string().optional(),
    dropcap: z.boolean().default(true),
    draft: z.boolean().default(false),
    tags: z.array(z.string()).default([]),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
  }),
});

export const collections = { posts, pages };
