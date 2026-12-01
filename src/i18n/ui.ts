import { ui, type UiKey } from '../cms';

export const languages = { en: 'English', nl: 'Nederlands' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

export type Localized = Record<Lang, string>;

export type { UiKey };

/** Interface text from src/cms/ui.yaml, with {placeholders} filled in from `vars`. */
export const t = (lang: Lang, key: UiKey, vars: Record<string, string | number> = {}): string =>
    ui[key][lang].replace(/\{(\w+)\}/g, (match, name: string) => (name in vars ? String(vars[name]) : match));

/** Prefix a site path with the language: '/blog/' becomes '/nl/blog/' for Dutch. */
export const localePath = (lang: Lang, path: string): string => (lang === defaultLang ? path : `/${lang}${path}`);

/** The same path in the other language. */
export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'nl' : 'en');

export const formatDate = (lang: Lang, date: Date): string =>
    date.toLocaleDateString(lang === 'nl' ? 'nl-NL' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
