// The kinds of Insights post, in the order the Insights page shows them.
// A post's `series` front matter picks one; `numbered` series show the post's series_order.
module.exports = {
  "lab-notes": {
    name: "Lab notes",
    numbered: true,
    blurb: "Week by week from late October 2026: what the agent team did, and what it taught.",
  },
  concepts: {
    name: "Concepts",
    numbered: true,
    blurb: "One idea per post, taken from the lab and useful beyond it.",
  },
  "earlier-lab-notes": {
    name: "Earlier lab notes",
    numbered: false,
    blurb: "The lab's first phase, April to October 2026, when the agents ran on Hermes. Written mostly by Rufus, one of those agents.",
  },
  "build-log": {
    name: "Build log",
    numbered: false,
    blurb: "The infrastructure under the lab: servers, mail, networks and backups.",
  },
};
