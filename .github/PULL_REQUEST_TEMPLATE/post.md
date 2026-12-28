<!--
Review sheet for an insight post. Use it for every PR that adds or changes a post:
  gh pr create --draft --label hold --template post.md
It lets the owner review the post's claims and risks instead of rereading its prose.
This repo is public: describe sources by kind ("house rules, section 5", "the content method",
"the deploy incident review"), never by private path, session id or internal link.
-->

## Post

- **Title:**
- **Series and number:** <!-- Lab notes 12 / Concepts 3 / none -->
- **Date:** <!-- and whether it is backdated -->
- **Tags:**
- **Review tier:** light / close <!-- see "Review tier" below -->

## Who did what

| Layer | Who | For this post |
|---|---|---|
| Intent | Owner | <!-- the question or request the post answers, and who asked --> |
| Material | The lab's records | <!-- which kinds of record it draws on --> |
| Drafting | <!-- agent --> | <!-- structure and wording --> |
| Checking | Agent and owner | <!-- see "Checks" --> |
| Judgment | Owner | <!-- the owner's take: written / to write / not needed, and where it sits in the post --> |
| Accountability | Owner | Publishes it under the site's name |

## Claims

Every statement of fact or lesson a reader could check or disagree with, in the order they appear.

| # | Claim | Source | Status |
|---|---|---|---|
| 1 |  |  | checked / from memory: check / opinion |

<!-- "from memory: check" marks a claim the agent recalls but could not tie to a record. The owner reads those first. -->

## What's new

<!-- What this post says that no earlier post has said. If the answer is "little", say so. -->

## Does this change the method?

<!-- The method page is src/method.md (/method/). Answer with one of these, and name the practice:
- No: the post stands on its own.
- Adds evidence: a practice's label changes, for example from "in use" to "tested".
- Changes it: a practice is added, revised or dropped.
For the last two, update src/method.md in this PR: the practice, a link to this post, the version number and
date (title, heading and top line), and a line under "Versions". The owner confirms every label and claim. -->

## Lines to read closely

| Line (short quote) | Why |
|---|---|
|  | <!-- might be wrong / sensitive / tone / close to the attack surface / touches the owner's employment --> |

## Checks

- [ ] Household-term check passes on the post's text
- [ ] Read by eye for the content method's rules: no household data, no attack surface, honest dates, stand-alone
- [ ] `npm run build` passes (post checks included)
- [ ] Provenance note below, if the post is tagged `fintech`, `wealth-management` or `regulated-by-design`

## Outside references

<!-- Published work by others that the post cites: author, title, date, link, what the post takes from it, and
where it agrees or disagrees. Paraphrased, each source read in full. If none fitted, say what was looked for. -->

## Provenance note

<!-- Only for the tags above: where each idea comes from (public knowledge, the lab's own records, the owner's
long-standing public experience). Nothing non-public from the current employer; nothing from a former
employer's work. Otherwise write "Not needed". -->

## Owner's edits

<!-- Filled in after the owner's read: what the owner changed and why. These are the drafting lessons. -->

---

### Review tier

- **Light:** a lab note about the lab's own work, with no finance, no mention of the owner's employment, and
  nothing about health or property beyond naming them. The owner reads the claims marked "check" and the
  close-reading lines.
- **Close:** anything tagged `fintech`, `wealth-management` or `regulated-by-design`; any mention of the owner's
  employment or role; any claim about another person's or company's work, including outside references; the first post of a new format. The
  owner reads the provenance note first, then the whole post.
