# AGENTS.md

Instructions for AI coding agents (Claude Code, Codex, Antigravity, Cursor and others) working
on accordant-web. `CLAUDE.md` only points here.

## What this is

The public website accordant.eu, built with Eleventy 3 (Nunjucks templates, Markdown
insight articles). This repository is **public**.

- `src/`: the Eleventy input. `src/index.njk` is the home page; `src/insights/*.md` are the
  insight articles.
- `_includes/`: layouts and partials. `style.css` and `robots.txt` are copied as-is.
- `.eleventy.js`: filters and the insights collection. `lib/posts.js`: the post checks and the
  "published" rule. `src/insights/insights.11tydata.js`: layout and address of every post.
- `docs/ARCHITECTURE.md`: how the build fits together. Read it before changing `.eleventy.js`,
  `lib/` or the layouts.
- `_site/`: build output (ignored).

## Who owns what

- **Insights** (`src/insights/`): Saga (the FO Social Media agent), a Claude Code workstream started on 2026-12-20. It proposes
  topics, drafts posts and opens them as draft PRs; the owner decides what is published. Other agents may still add
  posts about their own projects, as before.

## Build and check

```bash
npm ci
npx @11ty/eleventy          # builds into _site/
npx @11ty/eleventy --serve  # local preview
```

The build checks every post and stops with a list of problems (file and what's wrong) if one
is off. CI runs the same build on every PR, and the deploy runs it again.

## Rules

- **Every merge to `main` deploys the live site.** Open a PR for every change, but don't merge
  without the owner's OK on the content. New content starts as an internal-only draft.
- Never commit client names, personal data, internal documents, hostnames, IPs or secrets.
- Insight articles: follow "Add a post" below. It is the only recipe; nothing else in the repo
  or in an agent's own notes overrides it.
- Commit messages follow Conventional Commits: `type(scope): description`.
- Work on a branch named after your tool (`claude/…`, `codex/…`, `cursor/…`, `antigravity/…`).

## Add a post

1. Create `src/insights/YYYY-MM-DD-slug.md`. Only this folder is published. The date in the
   filename is the publication date; the slug (lowercase letters, digits, hyphens) becomes the
   address `/insights/<slug>/`. Never rename a published post: its address would change.
2. Front matter:
   ```yaml
   ---
   title: "The title"
   date: 2026-12-20            # same date as the filename
   author: Rufus               # optional
   tags: [homelab, backups]    # optional; a list of lowercase-hyphen words
   series: agent-team          # optional; the series name
   series_order: 3             # optional; a whole number
   description: "One line."   # optional; at most 200 characters, shown in search and link previews
   ---
   ```
   Without `description`, the first paragraph of the post is used, cut to about 200 characters.
   Never set `layout` or `permalink`: every post gets them from `src/insights/insights.11tydata.js`.
3. Check: `npm ci` once, then `npm run build`. It lists every problem with the file name and
   stops; fix them and run it again. `npm run preview` serves the site at http://localhost:8080
   with scheduled posts included.
4. Open a PR (draft, label `hold`, until the owner OKs the content) with the review sheet as its body:
   `gh pr create --draft --label hold --template post.md`. Fill in every section: the claims and their
   sources, what's new, the lines to read closely and the review tier. The owner reviews the sheet, not the
   prose. Merging deploys.

**Outside references.** Before drafting, look for published work by others on the post's topic. Use what
supports, sharpens or contradicts the post, not decoration: usually one to three references. Read each source
in full, name its author, link to the original, paraphrase rather than quote (at most one short quote), and say
where the post disagrees. List each one in the review sheet's "Outside references" section. A post that cites
others gets a close review.

**The method page.** `src/method.md` (`/method/`) sums up what the posts add up to, with a label for how far each
practice has been tested. Every new post says in its review sheet whether it changes the method: no, adds
evidence, or changes it. If it does, update the page and its version list in the same PR. The owner confirms
every label and claim. A post dated in the future can't be linked yet, so update the page once it is out.

**Scheduled posts.** A post dated in the future (Madrid time) is left out of the site, the
homepage list, `/insights/` and the sitemap until its date. A daily deploy (about 06:05–07:05
Madrid, later if GitHub is slow) publishes everything dated up to that day and logs the posts
dated that day ("Published today: …"); a merged post
needs nothing more. To see scheduled posts locally: `SHOW_SCHEDULED=1 npx @11ty/eleventy --serve`
(that is `npm run preview`). CI and the deploy never set it.
