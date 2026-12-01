import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Served at https://buijs.dev/ (public/CNAME). English is the default language at /, Dutch lives under /nl/.
export default defineConfig({
    site: 'https://buijs.dev',
    i18n: {
        defaultLocale: 'en',
        locales: ['en', 'nl'],
        routing: { prefixDefaultLocale: false },
    },
    integrations: [
        sitemap({
            i18n: { defaultLocale: 'en', locales: { en: 'en', nl: 'nl' } },
        }),
    ],
    markdown: {
        shikiConfig: {
            themes: { light: 'github-light', dark: 'github-light' },
        },
    },
});
