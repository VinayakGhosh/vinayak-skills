# Subjects: where the evidence is and how it slices

Each subject cuts into **slices** differently and has different "decisions" and "what's next". Find the section for your subject. A mix (a plan and the PRs that built it) takes the slicing of the main subject and pulls evidence from both sections.

Paths below are the usual places; find the project's own equivalents from its README, directory tree and agent instructions.

## Concept ("what is X, and how do we use it?")

- **Evidence:** a short, general definition you can stand behind, then every place the codebase uses the idea (grep the term, its library, its typical identifiers), the docs or ADRs that chose it, and the tests that pin its behaviour.
- **Slices:** one per facet the reader must hold (the core idea, each place or way the project applies it, a common failure mode). Not one per file.
- **Layers:** pick ones that fit the concept, such as `Idea, Where we use it, Trade-off, Failure mode, Tests`.
- **Story:** an everyday analogy or a concrete run through the project, with synthetic values.
- **Demo:** `beforeAfter` for with/without the idea; `player` for a sequence (a request retried, a lock taken and released).
- **Decisions:** why the project uses it here and not an alternative; label general-knowledge reasons as general.
- **What's next:** misuses or gaps you found, open questions.

## Code ("explain this module / function / file")

- **Evidence:** the code itself, its callers and callees, its tests, `git log` and `git blame` for when and why it changed, linked PRs and issues.
- **Slices:** one per responsibility the code carries, or one per path through it (happy path, each error path).
- **Story:** the moment a user's action reaches this code, and what they notice when it does its job.
- **Demo:** `player` for a call chain; `beforeAfter` for input → output.
- **Deep:** signatures, data shapes, invariants, edge cases, where tests cover and don't.

## Feature or functionality ("how does X work?")

- **Evidence:** the code first. Trace one real request end to end: the screen or entry point, its client/API module, the route or controller, the service, the data access, the permission or role checks, the tests (unit, integration, BDD). Then the why: plan or design docs, ADRs, glossary or context docs, requirement IDs.
- **Slices:** one per user-visible capability (invite a teammate, send a reminder, export a report), not one per file.
- **Story:** a person doing it today, start to finish.
- **Demo:** `player` for the journey; `matrix` when roles change what happens.
- **Decisions:** from ADRs and plans; when none is written down, say so and name the code that embodies the choice.
- **Status:** `ok` "live" or `warn` "partial", per what the code and tracker show.
- **What's next:** open questions and known gaps that touch it.

## Bug or incident ("why did X break?")

- **Evidence:** incident or debugging notes (grep the symptom first), the issue, the fix PR and its diff, the test that now catches it, `git log -S` / `git blame` for when the cause arrived.
- **Slices:** one per distinct defect. One symptom often hides two bugs (a frontend check and a backend write).
- **Story:** the symptom as the person saw it, with concrete synthetic values.
- **Demo:** `player` for the causal chain (state → trigger → wrong step → effect → fix). `beforeAfter` for a value that was wrong and is now right.
- **Decisions:** why this fix and not another (migrate data vs guard the code; fix at the edge vs at the source). Use `l2callouts` for how it was found.
- **Status:** `bad` "open", `warn` "fix in open PR", `ok` "fixed on main".
- **What's next:** the regression test, the related risks the notes name, any fix still undeployed.

## Pull requests ("what do these PRs do?")

- **Evidence:** `gh pr view <n> --json title,body,state,baseRefName,headRefName,additions,deletions,files` and the diff, then the issue each closes, the decision tickets it lists, the plan doc, cited ADRs. Note stacked PRs (base is another PR's branch).
- **Slices:** one per feature or gap the PRs close; PRs that serve several slices go in each slice's `refs`. Test-data, fix and refactor PRs go in `also`.
- **Map:** the milestone or area, with these slices lit.
- **Order:** merge lanes whenever any PR is stacked, with every overlap the bodies mention.
- **Status:** `warn` "open", `ok` "merged".
- **What's next:** the rest of the milestone, manual steps after merge.

## Commits ("what changed between A and B?")

- **Evidence:** `git log --oneline A..B`, `git show --stat` per commit, the diffs that matter, linked PRs and issues in the messages.
- **Slices:** one per intent (a feature, a fix, a refactor), grouping commits that serve it; list the commits in the slice's `timeline`.
- **Order:** the commit sequence when later ones depend on earlier ones.
- **Demo:** `beforeAfter` for behaviour before and after the range.

## Plan or design doc ("explain this plan")

- **Evidence:** the doc, its current-state claims (check any `file:line` refs still hold), its locked decisions, the tickets it cites, the tracker for build status.
- **Slices:** one per goal or build step in the plan; label any slice not yet built as `now` "planned".
- **Story:** what a person will be able to do once it ships, then what they do today instead.
- **Decisions:** the plan's locked decisions, plus its non-goals as decisions ("not doing X, because…").
- **Deep:** data model and API changes, the checklist with what is ticked, regression risks.
- **What's next:** unticked checklist items and open questions.

## Milestone or roadmap ("where is M2?")

- **Evidence:** the milestone plan, any progress analysis or tracking sheet, then the PRs and plans per item.
- **Slices:** one per item or gap with real movement; the rest stay as stations on the map.
- **Order:** the dependency order between items when one blocks another.
