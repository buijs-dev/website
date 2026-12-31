# Buijs.dev

[![](https://img.shields.io/badge/Buijs-Software-blue)](https://buijs.dev/)

Portfolio and blog of Gillian Buijs, built with [Astro](https://astro.build). English at `/`, Dutch at `/nl/`.

The site wears Fondamenta, the style it shares with the Rialto, Fabrio and Stratastax sites. Fondamenta lives in its
own repository, [website-style](https://github.com/buijs-dev/website-style), and is installed as the private package
`@buijs-dev/fondamenta` from GitHub Packages. To install it locally, npm needs a token that can read packages in
`~/.npmrc`: `//npm.pkg.github.com/:_authToken=<token with read:packages>`.

```sh
npm install
npm run dev      # http://localhost:4321, drafts visible
npm run build    # type check + static site in dist/
```

## Where things live

All text on the site lives in `src/cms/`, as YAML:

| What | Where |
|---|---|
| Headings, labels, buttons, navigation, page titles, 404 | `src/cms/ui.yaml` |
| The About page | `src/cms/about.yaml` |
| What buijs.dev tells about the projects: story, status, links, slices | `src/cms/projects.yaml` |
| Contact details and testimonials | `src/cms/site.yaml` |
| Blog posts | `src/content/blog/` (see below) |
| Who the projects are: names, roles, colours, sites, taglines | `@buijs-dev/fondamenta` (website-style) |
| Pages (one view per page type, shared by both languages) | `src/views/` |
| Routes | `src/pages/` and `src/pages/nl/` |
| Colours, type, the family bar and the stack | `@buijs-dev/fondamenta` (website-style) |
| Styles that belong to buijs.dev alone | `src/styles/global.css` |

Every translatable text has its English and Dutch version side by side:

```yaml
home.writing:
  en: Writing
  nl: Schrijfsels
```

`src/cms/index.ts` checks the files when the site builds: a missing `en` or `nl`, an unknown field or a broken URL
fails the build and names the key. A new key in `ui.yaml` also needs a line in `uiKeys` in `src/cms/index.ts`; the
code then uses it as `t(lang, 'the.key')`. Texts like `Posts about {project}` have placeholders the code fills in.
Testimonials are shown in their original English on both languages.

When a slice is done, change `slices.current` (and `state`) of the project in `src/cms/projects.yaml`.

## Writing a post

Add a Markdown file to `src/content/blog/en/` and/or `src/content/blog/nl/`. A translation uses the same file name,
so the two versions link to each other. A number in front of the name (`01-my-post.md`) only keeps the files in order;
the URL leaves it out (`/blog/my-post/`).

```md
---
title: Why Rialto points into OpenAPI instead of repeating it
description: One sentence for lists, RSS and search engines.
date: 2026-12-01
project: rialto      # rialto | fabrio | stratastax, optional
audience: [developers]  # developers | contributors | clients | gamers, optional; shown as "For …"
draft: true          # visible only in npm run dev
---

Text…
```

## Deploy

`.github/workflows/pages.yml` builds and deploys to GitHub Pages on every push to `develop`, with the shared
`buijs-dev/ci-templates` Astro workflow. In the repository settings, Pages must use **GitHub Actions** as its source.
`public/CNAME` keeps the domain on buijs.dev.
