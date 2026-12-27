---
title: 'Math, Tables and Quotes'
description: 'Inline and display math with MathJax, wide tables that scroll, footnotes, task lists and quotes.'
pubDate: 'March 20 2026'
tags: ['Math', 'Markdown']
category: 'Writing'
---

Technical writing is more than prose and code. This post shows the other building blocks Markdown gives you in Chapter.

## Math

Wrap TeX in single dollar signs for inline math: the time complexity of binary search is $O(\log n)$, and a hash map lookup averages $O(1)$.

Use double dollar signs on their own lines for display math:

$$
\text{softmax}(x_i) = \frac{e^{x_i}}{\sum_{j=1}^{n} e^{x_j}}
$$

Formulas are rendered to SVG at build time by MathJax, so readers download no math library. Long formulas scroll sideways on narrow screens instead of overflowing the page:

$$
P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B \mid A)\,P(A) + P(B \mid \neg A)\,P(\neg A)}
$$

## Tables

GitHub-flavoured tables are supported, including column alignment:

| Structure | Lookup | Insert | Ordered |
| :--- | :---: | :---: | ---: |
| Array | $O(n)$ | $O(1)$ | No |
| Sorted array | $O(\log n)$ | $O(n)$ | Yes |
| Hash map | $O(1)$ | $O(1)$ | No |
| Balanced tree | $O(\log n)$ | $O(\log n)$ | Yes |

Wide tables scroll inside their frame rather than stretching the page:

| Method | Path | Auth | Rate limit | Cache | Idempotent | Description |
| --- | --- | --- | --- | --- | --- | --- |
| `GET` | `/posts` | None | 600/min | 60 s | Yes | List published posts, newest first |
| `POST` | `/posts` | Token | 30/min | None | No | Create a draft post |
| `PATCH` | `/posts/{id}` | Token | 60/min | None | No | Update a post's title, body or tags |
| `DELETE` | `/posts/{id}` | Token | 30/min | None | Yes | Delete a post and its comments |

## Quotes and footnotes

> Programs must be written for people to read, and only incidentally for machines to execute.
>
> — Harold Abelson and Gerald Jay Sussman, *Structure and Interpretation of Computer Programs*

Footnotes keep asides out of the main text.[^1] They are collected at the end of the post with a link back to where they were referenced.[^2]

[^1]: Like this one.
[^2]: Footnotes are numbered in the order they are referenced, not the order they are defined.

## Lists

Task lists are handy for checklists in tutorials:

- [x] Install Node.js 22
- [x] Create the project from the template
- [ ] Set `url` in `src/config/site.ts`
- [ ] Write the first post

Ordered lists can hold code and nested lists:

1. Build the site:

   ```sh
   pnpm build
   ```

2. Check the output:
   - `dist/` holds the pages
   - `dist/rss.xml` is the feed
3. Deploy `dist/`.
