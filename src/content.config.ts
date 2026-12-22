import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const writing = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    published: z.coerce.date(),
    minutes: z.number(),
    kind: z.string(),
    badge: z.string(),
    tags: z.array(z.string()),
    facts: z.array(z.object({ label: z.string(), value: z.array(z.string()) })),
    short: z.string(),
    order: z.number(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { writing };
