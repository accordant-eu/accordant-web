# Architecture & Development Rules — accordant.eu

This document captures the critical architectural decisions and gotchas for the Eleventy-based site.

## 1. Insight articles (src/insights/*.md)

How to add one: the "Add a post" section in `AGENTS.md` (the only recipe).

How it works:

- `src/insights/insights.11tydata.js` gives every post `layout: article.njk` and the address
  `/insights/<slug>/` (Eleventy's `fileSlug` drops the date prefix). A post dated in the future
  gets `permalink: false`, so it is not written to `_site` at all.
- `lib/posts.js` holds the one "published" rule (date on or before today, Europe/Madrid) and the
  post checks. The `insights` collection in `.eleventy.js` runs the checks and keeps only
  published posts, so the homepage list, `/insights/`, `src/sitemap.njk` and `src/feed.njk` can't
  show a scheduled post.
- Every post gets a `description` (front matter, or `summaryOf` in `lib/posts.js`: the first real
  paragraph, cut to about 200 characters). `base.njk` uses it for the meta description and the
  link-preview tags (Open Graph, X card); the feed uses it as each entry's summary.
- The checks fail the build on: Markdown in an `insights/` folder outside `src/insights/`, a
  filename not `YYYY-MM-DD-slug.md`, a missing title or date, filename date ≠ front-matter date,
  `layout`/`permalink` in a post, tags not a list of lowercase-hyphen words, a non-text `series`,
  a non-integer `series_order`, a `description` that isn't text of at most 200 characters, and two posts with the same address.
- `SHOW_SCHEDULED=1` includes scheduled posts (local preview only).

## 2. Layouts

- `base.njk` — full site wrapper (`<!DOCTYPE>`, `<head>`, nav, footer). Used by the homepage and most pages.
- `article.njk` — article-specific wrapper. Used automatically for everything in `src/insights/`.

## 3. Directory structure

```
src/
├── index.njk                 # Homepage
├── insights.njk              # /insights/
├── method.md                 # /method/, the versioned summary of what the posts add up to
├── starter-kit.md            # /starter-kit/, shows the templates in starter-kit/ (kitFile shortcode)
├── sitemap.njk               # /sitemap.xml, generated from the insights collection
├── feed.njk                  # /feed.xml, Atom feed of the latest 30 posts (summaries)
└── insights/
    ├── insights.11tydata.js  # layout + address for every post
    └── YYYY-MM-DD-slug.md    # posts
_includes/                    # base.njk, article.njk
starter-kit/                  # the templates themselves, CC0; copied to /starter-kit/ for download
lib/posts.js                  # "published" rule, post checks, post summaries
og-image.png                  # link-preview image (1200x630), drawn by scripts/og_image.py
.eleventy.js                  # filters, insights collection
robots.txt, style.css         # copied as-is
```

## 4. Deployment

- Built on a GitHub-hosted runner (`ubuntu-latest`) on every push to `main`; `_site` is copied to `/srv/accordant-web/_site` on `srv1055555` over SSH (rsync to `_site.new`, then swapped in). No self-hosted runner since 2026-12-20 (PR #22): a public repo must not reach a runner on the production server.
- Every merge to `main` deploys accordant.eu. Content PRs wait as drafts with the `hold` label until the owner OKs the content; `hold-gate` is a required check and only admins update `main`.
- Workflow: `.github/workflows/deploy.yml`
- It also runs daily at 05:05 UTC (and by hand) and always deploys, so a dropped scheduled run can't leave a post unpublished; it logs the posts dated that day.
- Verification: the build itself (post checks), then `_site/index.html` starts with `<!DOCTYPE html>`, and `/insights/`, `sitemap.xml` and `robots.txt` exist. Copy text on the homepage is not checked, so it can change freely.
- Never manually overwrite `_site/`. All changes must come through a successful workflow run.

## 5. When changing .eleventy.js, lib/ or the layouts

- Build before and after and compare: `find _site -type f | sort` must list the same addresses
  (published posts are already shared), and `diff -r` shows what changed in the pages.
- Keep to plain Eleventy features (directory data files, collections, filters); no global
  computed data.
