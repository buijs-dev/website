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

| What | Where |
|---|---|
| What buijs.dev tells about the projects: story, status, links, slices | `src/data/projects.ts` |
| Who the projects are: names, colours, sites, taglines | `@buijs-dev/fondamenta` (website-style) |
| Testimonials and contact details | `src/data/site.ts` |
| Interface texts in English and Dutch | `src/i18n/ui.ts` |
| Pages (one view per page type, shared by both languages) | `src/views/` |
| Routes | `src/pages/` and `src/pages/nl/` |
| Colours, type, the family bar and the stack | `@buijs-dev/fondamenta` (website-style) |
| Styles that belong to buijs.dev alone | `src/styles/global.css` |

When a slice is done, change `slices.current` (and `state`) of the project in `src/data/projects.ts`.

## Writing a post

Add a Markdown file to `src/content/blog/en/` and/or `src/content/blog/nl/`. A translation uses the same file name,
so the two versions link to each other.

```md
---
title: Why Rialto points into OpenAPI instead of repeating it
description: One sentence for lists, RSS and search engines.
date: 2026-12-01
project: rialto      # rialto | fabrio | stratastax, optional
draft: true          # visible only in npm run dev
---

Text…
```

## Deploy

`.github/workflows/pages.yml` builds and deploys to GitHub Pages on every push to `master`, with the shared
`buijs-dev/ci-templates` Astro workflow. In the repository settings, Pages must use **GitHub Actions** as its source.
`public/CNAME` keeps the domain on buijs.dev.
