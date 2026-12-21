const { DateTime } = require("luxon");
const { isPublished, checkPosts, ymd, todayMadrid, showScheduled } = require("./lib/posts.js");

module.exports = function(eleventyConfig) {
  // Copy static assets
  eleventyConfig.addPassthroughCopy("style.css");
  eleventyConfig.addPassthroughCopy("robots.txt");
  eleventyConfig.addPassthroughCopy("og-image.png");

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