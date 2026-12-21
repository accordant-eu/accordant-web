// Applies to every post in src/insights/: layout and address are set here, never in a post.
// A post dated in the future (Madrid) is not written to the site until its day.
const { isPublished, summaryOf } = require("../../lib/posts.js");

module.exports = {
  layout: "article.njk",
  ogType: "article",
  eleventyComputed: {
    description: (data) => data.description || summaryOf(data.page.inputPath),
    permalink: (data) => (isPublished(data.page.date) ? `/insights/${data.page.fileSlug}/` : false),
  },
};
