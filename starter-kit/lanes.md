# Lanes: who owns what

<!-- Starter kit, template 4 of 5: lanes. The brief for each agent is a file of its own. From accordant.eu/starter-kit, CC0: copy and change freely. Save it as docs/lanes.md, and link it from AGENTS.md. You need it from the second working agent on, not before. -->

| Lane | Owns (files and folders) | Does not own | Brief |
|---|---|---|---|
| <Lane A> | `<path/>`, its tests and its documents | <the nearest thing people will confuse with it> | `docs/briefs/<a>.md` |
| <Lane B> | `<path/>` | | `docs/briefs/<b>.md` |
| Coordinator | this file, `AGENTS.md`, the briefs, `docs/review.md`, `docs/releases.md`, `docs/decisions/` (a lane drafts the ones about its area), the order of work | any feature | `docs/briefs/coordinator.md` |

**Shared by everyone:** `<files that every lane has to touch>`. Change them as little as possible, and say so in the change.

With only two lanes, the owner can be the coordinator. Then no coordinator's brief is needed. Who releases is in `docs/releases.md`.

## Rules

1. **Stay in your lane.** Don't edit another lane's files, even when they block you. Ask the lane that owns them in <the place every agent reads, whatever branch it is on>, and take other work while you wait.
2. **You may use another lane's code without editing it.** Tell that lane what you rely on, so it can warn you before it changes.
3. **No answer by <time>?** Ask the coordinator. If you have to build your own version meanwhile, note the duplicate as work to remove. That is the price of this rule, and it is only cheap if someone pays it back.
4. **A change that needs two lanes** is made by the lane that owns the files, and reviewed by the one that needs it.
5. **Every other file has one owner.** If you find one without an owner, ask the coordinator. Don't adopt it.
6. **Say what you are working on before you start,** in <the same place>. Look for others' first. A note on your own branch is invisible to everyone else.

## When to add or fold a lane

Add one when an area has clear files of its own **and** a steady queue of work. Fold it back when the queue is empty. A lane costs coordination every day, busy or not.
