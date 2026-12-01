import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';
import { localePath } from '../i18n/ui';

export type Post = CollectionEntry<'blog'>;

/** 'en/my-post' -> { lang: 'en', slug: 'my-post' } */
export const splitId = (id: string): { lang: Lang; slug: string } => {
    const [lang, ...rest] = id.split('/');
    return { lang: lang as Lang, slug: rest.join('/') };
};

export const postUrl = (post: Post): string => {
    const { lang, slug } = splitId(post.id);
    return localePath(lang, `/blog/${slug}/`);
};

/** Published posts in one language, newest first. Drafts show only in `astro dev`. */
export const getPosts = async (lang: Lang): Promise<Post[]> => {
    const posts = await getCollection(
        'blog',
        (p) => splitId(p.id).lang === lang && (import.meta.env.DEV || !p.data.draft),
    );
    return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
};

export const readingMinutes = (post: Post): number =>
    Math.max(1, Math.round((post.body ?? '').split(/\s+/).length / 220));
