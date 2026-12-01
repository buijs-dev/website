import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Posts live in src/content/blog/en/ and src/content/blog/nl/. A post and its translation share a file name.
const blog = defineCollection({
    loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/blog' }),
    schema: z.object({
        title: z.string(),
        description: z.string(),
        date: z.coerce.date(),
        project: z.enum(['rialto', 'fabrio', 'stratastax']).optional(),
        draft: z.boolean().default(false),
    }),
});

export const collections = { blog };
