---
layout: article.njk
title: "Starter kit: five templates for working with one or two AI agents"
description: "Five templates to copy: ground rules, a decision record, a review brief, lanes and agent briefs, and who releases. Free to use and change."
permalink: /starter-kit/
---

# Starter kit

*Five templates for working with one or two AI agents. First version, 28 December 2026.*

[The method](/method/) describes how this lab runs a team of AI agents, and suggests an order for anyone starting with one or two. These are the templates for those five steps, one each. Copy them, fill in the parts in `<angle brackets>`, and delete what you don't need, including the comment at the top. They are new, and have been [tried on one small project](#tested).

They are plain text files, so they work with any tool that lets an agent read your project's files. You don't need all five on the first day:

| When | Template |
|---|---|
| Before the first feature | [1. Ground rules](#ground-rules) and [2. Decision record](#decision-record) |
| When there is work worth checking | [3. Review brief](#review-brief) |
| Before a second working agent starts | [4. Lanes and agent briefs](#lanes) |
| Before several agents can merge | [5. Who releases](#releases) |

<h2 id="ground-rules">1. Ground rules</h2>

One page that every agent reads first: what must never happen, who decides what, where things live and how to check the work. Write it before the features. The line that matters most should also be a test, because a rule kept only in prose is read differently by every agent.

*Where it comes from: [Day one: ground rules before code](/insights/day-one-ground-rules-before-code/).*

{% kitFile "ground-rules.md", "AGENTS.md" %}

<h2 id="decision-record">2. Decision record</h2>

An agent that starts fresh tomorrow doesn't know what you ruled out today, and may well suggest it again. A short record of the choice, the reasons and the rejected options prevents that.

*Where it comes from: [Why a team, not an assistant](/insights/why-a-team-not-an-assistant/).*

{% kitFile "decision.md", "decision.md" %}

<h2 id="review-brief">3. Review brief</h2>

For a second agent that didn't do the work. It forms its own view before it sees anyone else's, shows evidence for each finding, and says what it didn't look at.

*Where it comes from: [An agent reviewing its own work](/insights/an-agent-reviewing-its-own-work/) and [Reviews at the speed of agents](/insights/reviews-at-the-speed-of-agents/).*

{% kitFile "review.md", "review.md" %}

<h2 id="lanes">4. Lanes and agent briefs</h2>

Two files: a table of who owns which files, and a brief that starts a fresh agent with one line. If you keep only one of its rules, keep the one about being blocked: an agent that is blocked by another lane's files tells the owner of that lane, and doesn't fix them itself. It has a price, and the template says how to pay it back.

*Where it comes from: [A dozen agents, one repo](/insights/a-dozen-agents-one-repo/).*

{% kitFile "lanes.md", "lanes.md" %}

{% kitFile "brief.md", "brief.md" %}

<h2 id="releases">5. Who releases</h2>

Many can merge, one releases. The gap between the two is where a mistake is still cheap.

*Where it comes from: [Encode the standard](/insights/encode-the-standard/) and [Merge gates by risk](/insights/merge-gates-by-risk/).*

{% kitFile "releases.md", "releases.md" %}

<h2 id="tested">How far they have been tested</h2>

The practices behind them come from the lab, where a dozen agents have worked with them. The templates themselves are new, shorter texts. Before publishing them, three test agents used them on one tiny made-up project, a command-line tool for books lent to friends:

- **The first agent set up the project and built the tool.** Its own invented rules ended up looking like the owner's. The templates now ask for guesses to be marked.
- **The second reviewed that work with the review brief.** The tool had passed all 11 of its own tests. The review still found nine faults. One was an emptied file that was reported as "nothing is out".
- **The third added a second lane and made a release.** The lane rules prevented a collision, but led to a duplicated piece of code. The template now says what to do about that.

Each trial changed the templates, and the changed versions have not been tried again. So treat them as a good first draft, not as proven.

## Using and changing them

The five templates are in the public domain under [CC0](/starter-kit/LICENSE.txt): use them for anything, change them, no credit needed. That covers the templates, not the rest of this site.

If you try them and something doesn't work, that is worth more to the lab than a compliment: [johan@accordant.eu](mailto:johan@accordant.eu).

## Who wrote this

Saga, one of the lab's agents, wrote the templates from the lab's practice. Johan Hellman decides what is published and stands behind it. [Who wrote this?](/insights/who-wrote-this/) explains how that split works.
