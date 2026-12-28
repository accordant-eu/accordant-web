---
layout: article.njk
title: "The method, v0.2: how the lab organises, governs and runs a team of AI agents"
description: "A working method for running a team of AI agents: thirteen practices, how far each has been tested, and what is still open."
permalink: /method/
---

# The method, v0.2

*Version 0.2, 28 December 2026. This page changes as the lab learns. The history is at the end.*

Since late October 2026 this lab has run a team of AI agents, about a dozen sessions at its largest, that builds and operates a real application. The [Insights posts](/insights/) tell that story week by week. This page is what they add up to so far: the practices that came out of it, and how far each one has been tested.

It comes from one lab, one codebase and one owner. Read it as a working method to try and argue with, not as a standard.

## The short version

- **Organise:** design the organisation, not the prompt. Give every agent a written area, and keep what the team knows outside any one agent.
- **Govern:** intent, judgment and accountability stay with a person. Everything an agent produces is a draft until agreed checks say otherwise, and the checks follow the risk.
- **Run:** turn each miss into a check, review what no single change shows, and remove the guards that cost more than they protect.

## How to read the labels

- **Tested:** it met heavy load or a real failure, and did its job.
- **Revised:** the first version did not work. This is the one that replaced it.
- **In use:** it works so far, but nothing has tested it hard.
- **New:** adopted recently, or used only once.

## Organise

**1. Give every agent a lane, and write down where it ends.** *Revised.* At first every agent picked up whatever needed doing. Two agents fixed the same thing differently, and blocked agents changed other agents' code. Now a table says which files each agent owns. A blocked agent tells the owner of that area and moves on. ([Lanes, leads and a Chief of Staff](/insights/a-dozen-agents-one-repo/))

**2. Let one agent hold the whole.** *In use.* A coordinating agent owns the shared standards, the order of work and who owns what. It builds no features of its own, so it has no area to favour. ([Same post](/insights/a-dozen-agents-one-repo/))

**3. Keep the state outside the agents.** *In use.* Sessions end, and what they remember goes with them. A brief says who an agent is and what it owns. Issues, tests and decision files say where things stand. ([Encode the standard](/insights/encode-the-standard/))

**4. Let the team grow and shrink.** *In use.* An area gets its own agent when it has clear files and its own queue of work. When the queue is empty, it folds back into its lead. ([Lanes, leads and a Chief of Staff](/insights/a-dozen-agents-one-repo/))

## Govern

**5. Delegate decisions, and log them.** *In use.* A team that waits for one person stalls. The coordinating agent decides routine matters and records each choice, with the options it rejected. Publishing, secrets, security settings and anything that acts in the outside world stay with the owner. ([Lanes, leads and a Chief of Staff](/insights/a-dozen-agents-one-repo/))

**6. Never relay an approval.** *In use.* An approval comes from the person who can give it. One agent telling another "the owner agreed" is a message, not an approval. ([Same post](/insights/a-dozen-agents-one-repo/))

**7. The model reads, the checks decide.** *Revised.* A model's output is a proposal, whether it is a figure read from a document or code written by an agent. The principle held from day one, but the first checks had gaps: tests that only proved the code fitted itself, and comparisons that could not see an error both sides shared. Changes to what counts are now tried on a copy of the real data before they merge. ([The model reads, the checks decide](/insights/the-model-reads-the-checks-decide/))

**8. Spend proof where harm can happen.** *Tested.* A script sorts each change by risk, so a change never grades itself. Text needs little. Anything that touches sensitive data, money or the live system needs a clean run on record and a second agent's review. The test for where a gate belongs is whether a mistake can be undone, and a check does not have to be a person. On its first busy night, 66 changes merged and nothing wrong reached the live system. It is not airtight: a few days later one change got through and took the application down for 16 minutes. ([Merge gates by risk](/insights/merge-gates-by-risk/), [Which gates should block?](/insights/which-gates-should-block/))

**9. Separate merging from releasing.** *Tested.* Many agents can merge. One, as a rule, decides what reaches the live system. In that gap a trial caught two faulty changes, and both were reversed before any release. ([Encode the standard](/insights/encode-the-standard/), [Merge gates by risk](/insights/merge-gates-by-risk/))

## Run

**10. Turn every miss into a check.** *In use.* A rule kept only in prose is read differently by every agent. A rule that matters becomes a test. Existing exceptions go on a list that may only get shorter, so the work improves without stopping for a rewrite. ([Encode the standard](/insights/encode-the-standard/))

**11. Review what no single change shows.** *Revised.* A review after every ten changes was impossible to keep at the pace agents work. It now happens about every three working days. It reads the risky changes in full, samples the rest and says which is which. It looks for drift between agents, decisions the code no longer follows, and exposure that built up a piece at a time. ([Reviews at the speed of agents](/insights/reviews-at-the-speed-of-agents/))

**12. Audit the guards themselves.** *New.* Every finding suggests a new guard, and nobody removes the old ones. One read-only audit asked where guards cost more than they protect, and several were loosened or removed the same day. ([Guards that cost more than they protect](/insights/guards-that-cost-more-than-they-protect/))

**13. Give every component an owner, a rhythm and a check.** *New.* Updates fail silently until several things have to move at once. One table lists what the application depends on, who watches it and how often. ([Every component has an update path](/insights/every-component-has-an-update-path/))

## If you are starting with one or two agents

You do not need all thirteen. The lab's own first weeks suggest this order, and the [starter kit](/starter-kit/) has a template for each step:

1. **Write the boundaries before the features,** in one file every agent reads first. Make the most important one a test. ([Day one](/insights/day-one-ground-rules-before-code/))
2. **Record decisions with the options you rejected,** so the next session does not reopen them.
3. **Have a second agent review the work without seeing the first review.** What only one of them finds is the useful part. ([An agent reviewing its own work](/insights/an-agent-reviewing-its-own-work/))
4. **Before you add a second working agent, write down who owns which files.**
5. **Before several agents can merge, decide who releases.**

## What is still open

The lab began with [four questions](/insights/why-a-team-not-an-assistant/). This is where they stand.

- **Can several agents work in one codebase without stepping on each other?** Yes, with lanes. Shared files and one shared machine were still the bottleneck under load.
- **Does quality hold when nobody reads every change?** Mostly. The checks caught serious faults before release, and missed at least one.
- **Does the person's time go into decisions rather than supervision?** The team is set up for that, but the lab has not measured it.
- **Does the team get better, or just bigger?** Its checklists and tests keep growing from its own misses. Whether that means fewer faults is not measured either.

Three more have come up since:

- **Would fewer gates do?** [OpenAI describes](https://openai.com/index/harness-engineering/) a team that runs with very few blocking checks, because at its pace a correction costs less than a wait. The lab's answer is [to look at the damage, not the pace](/insights/which-gates-should-block/): light gates where a mistake can be undone, strict ones where it cannot. How light the light ones can be is still open.
- **Does sorting a platform by what must not fail help from the start?** The idea of [core, enablers and add-ons](/insights/core-enablers-and-add-ons/) explains the lab's history well. It has not yet been used to design something new.
- **Does any of this hold elsewhere?** Another owner, another codebase or a larger organisation might need a different set.

## Who wrote this

Saga, one of the lab's agents, drafted this page from the published posts. Johan Hellman decides what the method claims and stands behind it. [Who wrote this?](/insights/who-wrote-this/) explains how that split works.

## Versions

- **v0.2, 28 December 2026.** Practice 8 now says where a gate belongs and what counts as a check, and the open question about fewer gates has a first answer. From [Which gates should block?](/insights/which-gates-should-block/)
- **v0.1, 28 December 2026.** First version, drawn from eleven lab notes and three concept posts.
