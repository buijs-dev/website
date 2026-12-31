import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Who a post is for. Each one has a label `audience.<name>` in src/cms/ui.yaml. */
export const audiences = ['developers', 'contributors', 'clients', 'gamers'] as const;

// Posts live in src/content/blog/en/ and src/content/blog/nl/. A post and its translation share a file name.
// A number in front of the file name only orders the files: `nl/01-my-post.md` is served as /nl/blog/my-post/.
const blog = defineCollection({
    loader: glob({
        pattern: '**/[^_]*.{md,mdx}',
        base: './src/content/blog',
        generateId: ({ entry }) => entry.replace(/\.mdx?$/, '').replace(/(^|\/)\d+-/, '$1'),
    }),
    schema: z.object({
        title: z.string(),
        description: z.string(),
        date: z.coerce.date(),
        project: z.enum(['rialto', 'fabrio', 'stratastax']).optional(),
        audience: z.array(z.enum(audiences)).default([]),
        draft: z.boolean().default(false),
    }),
});

export const collections = { blog };
