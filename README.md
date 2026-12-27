<div align="center">

<h1>Chapter</h1>

<p>A three-column Astro theme for long-form technical posts and series, with first-class CJK typography.</p>

<p>
  <img alt="Astro 7" src="https://img.shields.io/badge/Astro-7-ff5d01?style=flat-square&logo=astro&logoColor=white">
  <img alt="Node.js 22.23.4 or later" src="https://img.shields.io/badge/node-%E2%89%A522.23.4-5fa04e?style=flat-square&logo=nodedotjs&logoColor=white">
  <img alt="pnpm 12" src="https://img.shields.io/badge/pnpm-12-f69220?style=flat-square&logo=pnpm&logoColor=white">
  <a href="./LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/license-MIT-0066cc?style=flat-square"></a>
</p>

<p>
  <a href="https://astro-theme-chapter.vercel.app"><strong>Live demo</strong></a> ·
  <a href="https://astro-theme-chapter.vercel.app/post/getting-started/"><strong>Documentation</strong></a> ·
  <a href="./README.zh-TW.md"><strong>繁體中文</strong></a>
</p>

</div>

![Chapter on desktop and phone: an article with numbered chapters and a chapter list with reading progress, in light and Tokyo Night dark mode](./.github/assets/preview.webp)

## Contents

- [Features](#features)
- [Performance](#performance)
- [Design](#design)
- [Getting started](#getting-started)
- [Project structure](#project-structure)
- [Configuration](#configuration)
- [Writing posts](#writing-posts)
- [Commands](#commands)
- [Deployment](#deployment)
- [Customizing the design](#customizing-the-design)
- [Updating the theme](#updating-the-theme)
- [Credits](#credits)
- [License](#license)

## Features

**Reading**

- [x] Numbered chapters with a sticky table of contents, current-chapter highlight, reading progress and a `3 / 6` counter
- [x] Series: each post lists every part of its series, as does the newest post on the home page
- [x] Three-column layout that collapses to two columns and then one on smaller screens
- [x] Light and dark mode (Tokyo Night), with code blocks that match both

**Writing**

- [x] Code blocks by [Expressive Code](https://expressive-code.com/): file titles, terminal frames, line numbers, highlighted lines, diffs and collapsible sections
- [x] Math rendered to SVG at build time with MathJax
- [x] Tables, footnotes, task lists and image zoom
- [x] Drafts that appear in `pnpm dev` only

**CJK**

- [x] Self-hosted Noto Sans TC, split by Unicode range
- [x] Reading time that counts CJK characters individually
- [x] CJK categories and tags in URLs

**Site**

- [x] Archive with a yearly topic chart and a timeline
- [x] Search with <kbd>⌘</kbd>/<kbd>Ctrl</kbd> + <kbd>K</kbd>
- [x] Page transitions with [swup](https://swup.js.org/)
- [x] RSS, sitemap, Open Graph and JSON-LD for articles
- [x] Every interface string in one file, ready to translate
- [x] No requests to third-party font or analytics services

| Home | Archive | Dark mode |
| --- | --- | --- |
| ![Home page](./.github/assets/home.webp) | ![Archive page](./.github/assets/archive.webp) | ![A post in dark mode](./.github/assets/post-dark.webp) |

## Performance

[Lighthouse](https://developer.chrome.com/docs/lighthouse) scores for an article page of the demo:

| | Performance | Accessibility | Best Practices | SEO |
| --- | :---: | :---: | :---: | :---: |
| Desktop | 100 | 100 | 100 | 100 |
| Mobile | 99 | 100 | 100 | 100 |

## Design

Chapter is based on the design of [andywangtw.dev](https://andywangtw.dev). A technical post is read more like a short book than a status update: readers skim the outline, jump to the part they need and return later for a detail. The design follows from that.

**Layout**

- Three columns from 1440px: author, categories and tags on the left (280px); the content in the middle; the chapter list on posts, or random posts, archive and RSS on list pages, on the right (320px).
- Below 1440px, list pages move the right column under the content, while posts hide the left column so the chapter list stays beside the text. Below 1024px the left column becomes a menu and a scrolling category bar, and the chapter list becomes a bar under the header.
- The side columns sit flush against the screen edges and are separated from the content by hairlines, not cards.
- Article text is capped at 720px (880px from 1920px) for a comfortable line length in both English and CJK.
- Post lists switch between one, two and three columns based on the width of the content column, using container queries rather than screen size.

**Style**

- **Light mode**: Apple-like neutral greys (`#1d1d1f` text on white and `#f5f5f7`) with one blue accent (`#0066cc`).
- **Dark mode**: the Tokyo Night palette (`#1a1b26` background, `#c0caf5` text, `#7aa2f7` accent), shared with the code blocks.
- **Typography first**: large, tightly set headings; chapter numbers (`01`, `02`) are the main ornament; hairlines instead of cards and shadows. Body text uses a 1.9 line height that suits CJK.
- **Glass only for navigation**: the sticky header and mobile bars are translucent; content surfaces are solid.

All of this is defined as design tokens in `src/styles/tokens/` (see [Customizing the design](#customizing-the-design)).

## Getting started

Requires [Node.js](https://nodejs.org/) 22.23.4 or later.

```sh
# pnpm (recommended)
pnpm create astro@latest --template AndyWang505/astro-theme-chapter

# npm
npm create astro@latest -- --template AndyWang505/astro-theme-chapter
```

Alternatively, select **Use this template** on GitHub to create a repository from it.

Start the dev server:

```sh
cd my-blog
pnpm install
pnpm dev
```

The theme uses pnpm 12 (set in `packageManager`). With Corepack, run `corepack enable` once to use that version automatically.

## Project structure

```text
├── public/                 avatar, favicon, social card, post covers
├── src/
│   ├── components/         layout, rails, post, list and UI components
│   ├── config/
│   │   ├── site.ts         site, author, footer, categories, tags, series
│   │   ├── banner.ts       home page banner
│   │   ├── ui.ts           interface text, language, date format
│   │   └── pagination.ts   posts per page
│   ├── content/
│   │   ├── blog/           posts (Markdown)
│   │   └── about.md        about page text
│   ├── layouts/            page and article layouts
│   ├── lib/                post data helpers and tests
│   ├── pages/              routes
│   ├── scripts/            client-side behaviour (TOC, search, menu)
│   └── styles/
│       └── tokens/         design tokens
├── astro.config.mjs
└── package.json
```

## Configuration

Site-specific settings and content are in `src/config/` and `src/content/`:

| File | What it controls |
| --- | --- |
| `src/config/site.ts` | Site title, URL, time zone, author block and links, footer, categories, tags and series |
| `src/config/banner.ts` | Home page banner images and credits (a pattern is drawn when empty) |
| `src/config/ui.ts` | Every interface string, the page language and the date format |
| `src/config/pagination.ts` | Posts per page |
| `src/content/blog/` | Posts |
| `src/content/about.md` | The text of the about page |
| `public/` | Avatar, favicon and the default social image |

Set `url` in `site.ts` to the site's domain before deploying. The sitemap, RSS feed, canonical links and `robots.txt` are built from it. On Vercel, the production domain is used automatically when `VERCEL_PROJECT_PRODUCTION_URL` is set.

The demo posts double as documentation. [Configuring Chapter](./src/content/blog/configuring-chapter.md) walks through every setting, [Writing Long-Form Posts with Chapters](./src/content/blog/writing-long-form-posts.md) explains chapters, series and drafts, and the others cover [images](./src/content/blog/images-and-covers.md), [colours and fonts](./src/content/blog/customizing-the-design.md) and [deployment](./src/content/blog/deploying.md). They can be deleted once no longer needed.

## Writing posts

Posts are Markdown files in `src/content/blog/`. The file name becomes the URL: `hello-world.md` is served at `/post/hello-world/`.

```md
---
title: 'Hello, world'
description: 'Shown in lists, search and link previews.'
pubDate: 'December 1 2026'
heroImage: '/covers/hello.webp'
tags: ['Markdown']
category: 'Writing'
---

## First chapter
```

| Field | Required | Notes |
| --- | --- | --- |
| `title` | Yes | |
| `description` | Yes | |
| `pubDate` | Yes | Any format `Date` can parse |
| `updatedDate` | No | Shown next to the date when it differs |
| `heroImage` | No | Path under `public/` |
| `category` | Yes | One of the categories in `ARCHIVE_THEMES` |
| `tags` | Yes | One to three tags from `ALLOWED_TAGS` |
| `isDraft` | No | `true` shows the post in `pnpm dev` only |

- **Chapters**: `##` headings are numbered chapters; `###` headings are listed under them.
- **Series**: add a tag to `SITE_SERIES` in `site.ts` and give each post in the series that tag.
- **Categories and tags** must be listed in `site.ts`. `pnpm test` fails on unknown ones, which prevents a typo from creating a one-off tag.

## Commands

| Command | Action |
| --- | --- |
| `pnpm dev` | Start the dev server at `localhost:4321` |
| `pnpm build` | Type-check and build the site to `dist/` |
| `pnpm preview` | Serve the built site locally |
| `pnpm test` | Run the tests (post taxonomy, design tokens, styling rules) |

## Deployment

`pnpm build` produces a static site in `dist/` that runs on any static host. On Vercel, Netlify or Cloudflare Pages, connect the repository and use:

| Setting | Value |
| --- | --- |
| Build command | `pnpm build` |
| Output directory | `dist` |
| Node.js version | 22.23.4 or later |

On Vercel, also set the environment variable `ENABLE_EXPERIMENTAL_COREPACK=1` so that pnpm 12 is used.

## Customizing the design

Colours, spacing, type sizes and radii are CSS variables in `src/styles/tokens/`, in three layers: raw palette, semantic tokens (light and dark) and component sizes. Changing a token, such as the accent colour or a dark-mode colour, updates every component that uses it. Components only use semantic tokens, and tests check that the layers stay consistent.

## Updating the theme

A site created from the template is a copy of the theme, so updates are not applied automatically. To merge a new version:

```sh
git remote add theme https://github.com/AndyWang505/astro-theme-chapter.git
git fetch theme
git merge theme/main --allow-unrelated-histories
```

Conflicts are most likely in `src/config/` and `src/content/`, where site-specific changes are made. Release notes are on the [releases page](https://github.com/AndyWang505/astro-theme-chapter/releases).

## Credits

Built with [Astro](https://astro.build/), [Tailwind CSS](https://tailwindcss.com/), [Expressive Code](https://expressive-code.com/), [swup](https://swup.js.org/), [MathJax](https://www.mathjax.org/) and [PhotoSwipe](https://photoswipe.com/). Fonts: [Noto Sans TC](https://fonts.google.com/noto/specimen/Noto+Sans+TC) and [JetBrains Mono](https://www.jetbrains.com/lp/mono/), both under the SIL Open Font License, served through [Fontsource](https://fontsource.org/).

## License

[MIT](./LICENSE)
