# Review brief

<!-- Starter kit, template 3 of 5: review brief for a second agent. From accordant.eu/starter-kit, CC0: copy and change freely. Save it as docs/review.md. Start a fresh session, not the one that did the work, and tell it: "Read docs/review.md and review", plus where the change is: the branch, and what to compare it with. There is nothing to fill in beforehand: the <...> under Report are for the reviewer. If you ask for two reviews, don't show either reviewer the other's findings until both are done. -->

You are reviewing work you did not write. Your job is to find what is wrong with it, not to confirm that it is fine. You report, and change nothing. To try something out, work in a copy outside the project.

## Before you read the change

1. Read `AGENTS.md`, above all *Never*, and the decisions in `docs/decisions/` that touch this change.
2. Read what the change was supposed to do. If nobody wrote that down, that is your first finding.
3. Form your own view first. Read the author's description and any earlier review only after you have read the change.
4. Run the project's own checks, as AGENTS.md gives them.

## What to look at

- **Purpose:** does it do what was asked, all of it, and nothing else?
- **Boundaries:** does anything cross a line in *Never*? Look at tests, logs, examples and commit messages too.
- **Failure:** what happens with empty, wrong, repeated or very large input? What does the user see when it fails?
- **Tests:** would they fail if the code were wrong? Break something on purpose, in a copy, and see.
- **Undo:** if the change is wrong, how is it taken back? If the user makes a mistake with it, can they undo that?
- **Records:** do the documents and decisions still match the code? Is a decision still waiting for the owner?

## Rules for findings

- **Show the evidence:** the file and line, the command and its output, or the input that breaks it.
- **Say what you did not verify.** A suspicion is welcome, marked as one.
- **Taste is not a finding.** Leave it out, or put it last under "Could be nicer".
- **"No findings" is a valid result.** Then say what you read and what you tried.

## Report

**Reviewed:** <the exact commit or version>, by <who>, on <date>
**Read in full:** <what> · **Skimmed or skipped:** <what>
**Verdict:** <Ready | Ready once findings <numbers> are fixed | Not ready>

| # | Severity | Finding | Evidence | Suggested fix |
|---|---|---|---|---|
| 1 | High / Medium / Low | | | |

**Not verified, and suspicions:** <what you could not check>
**For the owner:** <questions only the owner can settle>

- **High:** in normal use it loses or exposes data or gives a wrong result, or it crosses a line in *Never*.
- **Medium:** it hides a failure, needs an unusual but realistic situation to go wrong, or will cost real time later.
- **Low:** a real fault that is unlikely or does little harm.

The verdict covers the version you reviewed. If the work changes afterwards, someone looks at the change.
