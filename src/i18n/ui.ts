export const languages = { en: 'English', nl: 'Nederlands' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

export type Localized = Record<Lang, string>;

export const ui = {
    en: {
        'family.label': 'buijs.dev and its projects',
        'nav.work': 'Work',
        'nav.blog': 'Blog',
        'nav.about': 'About',
        'nav.contact': 'Contact',
        'crumb.home': 'Home',
        'crumb.label': 'You are here',
        'site.description': 'Gillian Buijs, software engineer. Building Rialto, Fabrio and Stratastax.',
        'hero.tagline':
            'Software engineer from the Netherlands. I build a stack from the ground up: an open specification, a framework on top and an app that proves it.',
        'home.writing': 'Writing',
        'home.allPosts': 'All posts',
        'home.noPosts': 'The first posts about Rialto, Fabrio and Stratastax are on their way.',
        'home.testimonials': 'What colleagues say',
        'home.contact': 'Let’s talk',
        'home.contactText': 'Freelance work, a question about Rialto or just a chat about board games.',
        'project.status': 'Status',
        'project.links': 'Links',
        'project.posts': 'Posts about',
        'project.noPosts': 'No posts yet.',
        'project.slices': 'On the way to 1.0.0',
        'project.inStack': 'In the stack',
        'project.below': 'Builds on',
        'project.above': 'Used by',
        'blog.title': 'Blog',
        'blog.intro': 'Notes from building Rialto, Fabrio and Stratastax.',
        'blog.all': 'All',
        'blog.more': 'More about',
        'blog.translation': 'Lees in het Nederlands',
        'about.title': 'About',
        'footer.rss': 'RSS',
        'notfound.title': 'This page doesn’t exist',
        'notfound.back': 'Back home',
    },
    nl: {
        'family.label': 'buijs.dev en de projecten',
        'nav.work': 'Werk',
        'nav.blog': 'Blog',
        'nav.about': 'Over',
        'nav.contact': 'Contact',
        'crumb.home': 'Home',
        'crumb.label': 'Je bent hier',
        'site.description': 'Gillian Buijs, software engineer. Bouwt aan Rialto, Fabrio en Stratastax.',
        'hero.tagline':
            'Software engineer uit Nederland. Ik bouw een stack van onderop: een open specificatie, een framework erop en een app die het bewijst.',
        'home.writing': 'Schrijfsels',
        'home.allPosts': 'Alle posts',
        'home.noPosts': 'De eerste posts over Rialto, Fabrio en Stratastax komen eraan.',
        'home.testimonials': 'Wat collega’s zeggen',
        'home.contact': 'Even praten?',
        'home.contactText': 'Freelance werk, een vraag over Rialto of gewoon een gesprek over bordspellen.',
        'project.status': 'Status',
        'project.links': 'Links',
        'project.posts': 'Posts over',
        'project.noPosts': 'Nog geen posts.',
        'project.slices': 'Op weg naar 1.0.0',
        'project.inStack': 'In de stack',
        'project.below': 'Bouwt op',
        'project.above': 'Gebruikt door',
        'blog.title': 'Blog',
        'blog.intro': 'Aantekeningen bij het bouwen van Rialto, Fabrio en Stratastax.',
        'blog.all': 'Alles',
        'blog.more': 'Meer over',
        'blog.translation': 'Read in English',
        'about.title': 'Over mij',
        'footer.rss': 'RSS',
        'notfound.title': 'Deze pagina bestaat niet',
        'notfound.back': 'Terug naar home',
    },
} as const;

export type UiKey = keyof (typeof ui)['en'];

export const t = (lang: Lang, key: UiKey): string => ui[lang][key];

/** Prefix a site path with the language: '/blog/' becomes '/nl/blog/' for Dutch. */
export const localePath = (lang: Lang, path: string): string => (lang === defaultLang ? path : `/${lang}${path}`);

/** The same path in the other language. */
export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'nl' : 'en');

export const formatDate = (lang: Lang, date: Date): string =>
    date.toLocaleDateString(lang === 'nl' ? 'nl-NL' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
