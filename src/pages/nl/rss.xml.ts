import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { t } from '../../i18n/ui';
import { getPosts, postUrl } from '../../lib/posts';

export async function GET(context: APIContext) {
    const posts = await getPosts('nl');
    return rss({
        title: t('nl', 'blog.rss'),
        description: t('nl', 'blog.intro'),
        site: context.site!,
        items: posts.map((post) => ({
            title: post.data.title,
            description: post.data.description,
            pubDate: post.data.date,
            link: postUrl(post),
        })),
        customData: '<language>nl</language>',
    });
}
