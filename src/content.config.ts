import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().max(60),
    h1: z.string(),
    description: z.string().max(155),
    answer: z.string(),
    datePublished: z.coerce.date(),
    dateModified: z.coerce.date(),
    image: z.string(),
    related: z.array(z.object({ href: z.string(), title: z.string(), text: z.string() })),
  }),
});

export const collections = { blog };
