// All text on buijs.dev, in one place. The content lives in the YAML files next to this one;
// this module reads them, checks that every text has an English and a Dutch version, and exports them typed.
// Blog posts are Markdown in src/content/blog. Project names, roles and taglines come from Fondamenta.
import { parse } from 'yaml';
import { z } from 'astro/zod';
import type { ProjectId } from '@buijs-dev/fondamenta';

const files = import.meta.glob<string>('./*.yaml', { query: '?raw', import: 'default', eager: true });

const localized = z.strictObject({ en: z.string().min(1), nl: z.string().min(1) });

/** Every key in ui.yaml. Add a line here when you add a key there. */
const uiKeys = [
    'site.name',
    'site.title',
    'site.titleSuffix',
    'site.description',
    'family.label',
    'nav.label',
    'nav.work',
    'nav.blog',
    'nav.about',
    'nav.contact',
    'crumb.home',
    'crumb.label',
    'hero.tagline',
    'home.writing',
    'home.allPosts',
    'home.noPosts',
    'home.testimonials',
    'home.contact',
    'home.contactText',
    'contact.github',
    'contact.linkedin',
    'footer.rss',
    'project.status',
    'project.links',
    'project.posts',
    'project.noPosts',
    'project.slices',
    'project.slice',
    'project.inStack',
    'project.below',
    'project.above',
    'blog.title',
    'blog.intro',
    'blog.filter',
    'blog.all',
    'blog.more',
    'blog.translation',
    'blog.rss',
    'post.draft',
    'post.minutes',
    'post.audience',
    'audience.developers',
    'audience.contributors',
    'audience.clients',
    'audience.gamers',
    'about.title',
    'notfound.title',
    'notfound.back',
] as const;

export type UiKey = (typeof uiKeys)[number];

const uiSchema = z.strictObject(Object.fromEntries(uiKeys.map((k) => [k, localized])) as Record<UiKey, typeof localized>);

const aboutSchema = z.strictObject({
    intro: localized,
    story: z.array(localized),
    doHead: localized,
    do: z.array(localized),
    toolsHead: localized,
    tools: z.array(z.strictObject({ label: localized, value: localized })),
});

const portfolioSchema = z.strictObject({
    body: z.array(localized).min(1),
    status: localized,
    links: z.array(z.strictObject({ label: localized, url: z.url() })),
    /** Slices on the way to 1.0.0; `current` is the one in progress. */
    slices: z.strictObject({ current: z.number().int().min(0), state: localized, names: z.array(localized) }).optional(),
});

const projectsSchema = z.strictObject({
    specSlices: z.array(localized),
    projects: z.strictObject({ stratastax: portfolioSchema, fabrio: portfolioSchema, rialto: portfolioSchema }),
});

const siteSchema = z.strictObject({
    contact: z.strictObject({ email: z.email(), github: z.url(), linkedin: z.url() }),
    testimonials: z.array(z.strictObject({ quote: z.string().min(1), name: z.string().min(1), role: z.string().min(1) })),
});

function load<T extends z.ZodType>(name: string, schema: T): z.infer<T> {
    const raw = files[`./${name}.yaml`];
    if (raw === undefined) throw new Error(`src/cms/${name}.yaml is missing`);
    const result = schema.safeParse(parse(raw));
    if (!result.success) throw new Error(`src/cms/${name}.yaml is not valid:\n${z.prettifyError(result.error)}`);
    return result.data;
}

export const ui = load('ui', uiSchema);
export const about = load('about', aboutSchema);
export type Portfolio = z.infer<typeof portfolioSchema>;
export const portfolio: Record<ProjectId, Portfolio> = load('projects', projectsSchema).projects;
const site = load('site', siteSchema);
export const contact = site.contact;
export const testimonials = site.testimonials;
