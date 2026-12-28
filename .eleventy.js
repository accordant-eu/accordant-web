const fs = require("node:fs");
const path = require("node:path");
const { DateTime } = require("luxon");
const { isPublished, checkPosts, ymd, todayMadrid, showScheduled } = require("./lib/posts.js");

module.exports = function(eleventyConfig) {
  // Copy static assets
  eleventyConfig.addPassthroughCopy("style.css");
  eleventyConfig.addPassthroughCopy("robots.txt");
  eleventyConfig.addPassthroughCopy("og-image.png");

  // The starter kit: each template is a file in starter-kit/, copied for download and shown on /starter-kit/
  // by the kitFile shortcode, so the page and the download are always the same text.
  eleventyConfig.addPassthroughCopy({ "starter-kit/!(README).md": "starter-kit" });
  eleventyConfig.addPassthroughCopy({ "starter-kit/LICENSE": "starter-kit/LICENSE.txt" });
  eleventyConfig.addWatchTarget("starter-kit/");
  eleventyConfig.addShortcode("kitFile", (file, saveAs) => {
    const text = fs.readFileSync(path.join(__dirname, "starter-kit", file), "utf8")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    // The blank line before <pre> matters: Markdown would otherwise end the HTML block at the template's first empty line.
    return `<p class="kit-download"><a href="/starter-kit/${file}" download="${saveAs}">Download ${saveAs}</a></p>\n`
      + `<details class="kit-file"><summary>Show ${saveAs}</summary>\n\n<pre tabindex="0"><code>${text}</code></pre>\n\n</details>`;
  });

  // Date filter
  eleventyConfig.addFilter("readableDate", dateObj => {
    return DateTime.fromJSDate(dateObj, { zone: "utc" }).toFormat("dd LLL yyyy");
  });

  // First n items of an array (Nunjucks' built-in slice splits into groups instead)
  eleventyConfig.addFilter("head", (arr, n) => arr.slice(0, n));

  eleventyConfig.addFilter("isoDate", (d) => ymd(d));

  // Insights collection, newest first: only published posts (see lib/posts.js).
  // The post check runs here, so a bad post fails the build with a clear message.
  eleventyConfig.addCollection("insights", function(collectionApi) {
    const posts = collectionApi.getFilteredByGlob("src/insights/*.md");
    checkPosts(posts);
    const scheduled = posts.filter((p) => ymd(p.date) > todayMadrid());
    for (const p of scheduled) {
      console.log(`[insights] scheduled ${ymd(p.date)}: ${p.fileSlug}${showScheduled ? " (shown: SHOW_SCHEDULED=1)" : ""}`);
    }
    return posts.filter((p) => isPublished(p.date)).sort((a, b) => b.date - a.date);
  });

  return {
    dir: {
      input: "src",
      includes: "../_includes",
      output: "_site"
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk"
  };
};