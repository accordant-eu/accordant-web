// Insight posts: the single place for "is it published?" and for the post checks.
// Used by .eleventy.js (build) and by the deploy workflow (`node lib/posts.js today`).
// No dependencies beyond Node itself.

const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.join(__dirname, "..");
const POSTS_DIR = path.join(ROOT, "src", "insights");
const FILENAME = /^(\d{4}-\d{2}-\d{2})-([a-z0-9][a-z0-9.-]*)\.md$/;
const TAG = /^[a-z0-9]+(-[a-z0-9]+)*$/;

// Local preview only: SHOW_SCHEDULED=1 builds future-dated posts too. CI and deploy never set it.
const showScheduled = process.env.SHOW_SCHEDULED === "1";

// Today's date in Madrid, as YYYY-MM-DD.
function todayMadrid() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid" }).format(new Date());
}

function ymd(date) {
  return date instanceof Date ? date.toISOString().slice(0, 10) : String(date).slice(0, 10);
}

// A post is published when its date is today or earlier (Madrid). Everything that lists
// posts (homepage, /insights/, sitemap) goes through this, so a scheduled post can't leak.
function isPublished(date) {
  return showScheduled || ymd(date) <= todayMadrid();
}

function frontMatter(file) {
  const text = fs.readFileSync(file, "utf8");
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  return m ? m[1] : null;
}

// Markdown files in an `insights` folder anywhere except src/insights never get built.
function strayPosts(dir = ROOT, found = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", "_site", ".git"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) strayPosts(full, found);
    else if (entry.name.endsWith(".md") && path.basename(dir) === "insights" && dir !== POSTS_DIR) {
      found.push(path.relative(ROOT, full));
    }
  }
  return found;
}

// A post's summary for search results, link previews and the feed: its `description` if set,
// otherwise the first paragraph of text after the title, plain and cut to about 200 characters.
function summaryOf(file) {
  const text = fs.readFileSync(file, "utf8").replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "");
  const plain = (p) => p
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`]+/g, "")
    .replace(/\s+/g, " ")
    .trim();
  // The first real paragraph: skip headings, lists, tables, quotes, the "Home" link, date lines
  // and the older posts' "Written by agents" line.
  const para = text.split(/\r?\n\s*\r?\n/).map((p) => p.trim())
    .filter((p) => p && !/^(#|>|\||-{3}|\*{3}|<|```|- |\* |\d+\. )/.test(p))
    .map(plain)
    .find((p) => p.length >= 60 && !/^Written by agents/.test(p)) || "";
  if (para.length <= 200) return para;
  const cut = para.slice(0, 200);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.\s]+$/, "") + "…";
}

// Checks every post; throws one error listing every problem, file by file.
function checkPosts(items) {
  const problems = [];
  const bySlug = new Map();
  for (const file of strayPosts()) {
    problems.push(`${file}: posts must be in src/insights/, this file is never published`);
  }
  for (const item of items) {
    const file = path.relative(ROOT, item.inputPath);
    const name = path.basename(item.inputPath);
    const say = (msg) => problems.push(`${file}: ${msg}`);
    const fm = frontMatter(item.inputPath);
    const fn = name.match(FILENAME);
    if (!fn) say("filename must be YYYY-MM-DD-slug.md (lowercase letters, digits, hyphens)");
    if (fm === null) { say("missing front matter (--- block at the top)"); continue; }
    const date = fm.match(/^date:\s*["']?(\d{4}-\d{2}-\d{2})/m);
    if (!date) say("front matter needs date: YYYY-MM-DD");
    else if (fn && fn[1] !== date[1]) say(`filename date ${fn[1]} differs from front-matter date ${date[1]}`);
    if (/^layout:/m.test(fm)) say("remove layout: from the front matter (posts get article.njk automatically)");
    if (/^permalink:/m.test(fm)) say("remove permalink: from the front matter (posts get /insights/<slug>/ automatically)");
    const d = item.data;
    if (typeof d.title !== "string" || !d.title.trim()) say("front matter needs a title");
    if (/^tags:/m.test(fm)) {
      if (!/^tags:\s*\[|^tags:\s*\r?\n\s+-/m.test(fm)) say("tags must be a list, e.g. tags: [homelab, backups]");
      for (const t of [].concat(d.tags || [])) {
        if (!TAG.test(String(t))) say(`tag "${t}" must be lowercase words joined by hyphens`);
      }
    }
    if (d.description !== undefined && (typeof d.description !== "string" || !d.description.trim() || d.description.length > 200)) {
      say("description must be text of at most 200 characters");
    }
    if (d.series !== undefined && (typeof d.series !== "string" || !d.series.trim())) say("series must be a name (text)");
    if (d.series_order !== undefined && !Number.isInteger(d.series_order)) say("series_order must be a whole number");
    const slug = item.fileSlug;
    if (bySlug.has(slug)) say(`same address /insights/${slug}/ as ${bySlug.get(slug)}; rename one of them`);
    else bySlug.set(slug, file);
  }
  if (problems.length) {
    throw new Error(`Insight post check failed:\n  - ${problems.join("\n  - ")}\n`);
  }
}

// Posts dated exactly today (Madrid), as "slug<TAB>title"; used by the daily deploy.
function postsDatedToday() {
  const today = todayMadrid();
  return fs.readdirSync(POSTS_DIR)
    .map((name) => [name, name.match(FILENAME)])
    .filter(([, m]) => m && m[1] === today)
    .map(([name, m]) => {
      const title = (frontMatter(path.join(POSTS_DIR, name)) || "").match(/^title:\s*["']?(.*?)["']?\s*$/m);
      return `${m[2]}\t${title ? title[1] : ""}`;
    });
}

module.exports = { isPublished, checkPosts, todayMadrid, ymd, showScheduled, postsDatedToday, summaryOf };

if (require.main === module && process.argv[2] === "today") {
  for (const line of postsDatedToday()) console.log(line);
}
