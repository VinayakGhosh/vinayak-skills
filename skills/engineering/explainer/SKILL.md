---
name: explainer
description: Explain a concept, piece of code, feature, bug, pull request, plan, commit range, or milestone as an animated single-page HTML explainer with three depth levels (the story, how it works, under the hood) that a junior developer can learn from. Use when someone asks to explain, walk through, visualize, or help them understand how something works, why something broke, or what some work did, especially when they want a visual, animated, shareable, or layered explanation rather than a chat answer.
---

# Explainer

Turn one subject into one page that teaches it. The page cuts the subject into **slices** (one capability, defect, idea, change or plan step each), shows each slice through the same **layers** (for an app: screen to tests), and explains every slice at three **levels**:

1. **The story:** what a person sees or experiences. Plain language, one worked example, every term defined.
2. **How it works:** the flow, who may do what, and the decisions or causes behind it, each with its source.
3. **Under the hood:** routes, fields, files, edge cases, places where the code departs from the plan, tests, gotchas.

A reader picks their depth with a sticky dial, so one page serves a newcomer and a reviewer. You write a JSON data file; `scripts/build.mjs` checks it and inlines it into `assets/template.html`, which supplies the design, the depth dial, the animations (slicer beam, step player, before/after flips) and the interactions; then you hand over the page.

## Ground rules

- **Synthetic people only.** Every name, email and phone number on the page is invented and obviously so: `Test User One`, `@example.com`, `+1555…`. Rewrite anything realistic you find in code, tests, logs, issues or PRs, because the page is made to be shared. `build.mjs` refuses emails off reserved domains and numbers outside `+1555`.
- **Claims come from evidence.** Every "live", "fixed", "merged", count, cause and decision about the project is something you read this run: code, a PR, an issue, a commit, a plan, an ADR, an incident report. Unknown stays unknown on the page ("no decision is written down; the code does X"). Attribute numbers you did not produce yourself to their source. General knowledge (what a concept means in the industry) is fine, but label it as general, separate from what this codebase does.
- **The repository stays untouched.** The data file and the built page live outside it: the session scratchpad if you have one, otherwise the OS temp directory.

## Steps

### 1. Name the subject

Decide what kind of subject it is (concept, code, feature, bug, PRs, commits, plan, milestone, or a mix) and the question the page answers, in one sentence: "How does a user get invited to a team?", "Why did the save warning show on a phone-only edit?", "What is optimistic locking and where do we use it?". Ask only when the subject could mean two different things.

### 2. Gather the evidence

Read [references/subjects.md](references/subjects.md) and follow your subject's section: where its evidence lives and how it cuts into slices. Learn the project's layout and vocabulary first (README, agent instructions, glossary or context docs, the directory tree) so the page uses the names the code uses.

Done when every slice is named, every slice has its sources (files, PRs, issues, commits, docs), and every decision or cause on your list has the place it is written down, or a note that it isn't.

### 3. Write the data file

Read [references/data-format.md](references/data-format.md), then write `<out-dir>/<slug>.json` in that shape. `examples/team-invites.json` is a complete example with all three demo types.

Per slice:

- **Story** opens with a worked example the reader can picture ("a team admin types Test User Two's email and presses Invite…"), then what's different, or what goes wrong. Each technical term gets a `<dfn title="…">` or a glossary entry.
- **Why it matters** ties the slice to a person's experience, a requirement or a cost.
- **Cells** fill every layer: what this slice does on that layer, or `none: true`. `short` is two words for level 1; `long` is one line for level 2. Choose `layers` that fit the subject: the default (`Screen, API, Rules, Data, Integrations, Tests`) suits a typical web app; a CLI, library, data pipeline or concept needs its own (`Input, Parser, Core, Output, Tests`; `Idea, Where we use it, Trade-off, Failure mode`).
- **Demo:** `player` for a journey or a causal chain across screens, people or steps; `beforeAfter` for a difference you can set side by side (a value, a diff, a design); `matrix` for who may do what. Skip it when none fits; a forced animation teaches less than none.
- **Level 2** gets decisions (question → answer → reason → source), a matrix, or callouts. **Level 3** gets tables, "where the code lives", departures from the plan, open points and tests.

Page-wide, use what the subject has: a `map` of where it sits (milestone, area of the app, part of a system), `also` for in-scope things that aren't slices, `order` when sequence matters (merge order, build order, a dependency chain), `left` for what is still open, a quiz of 4–6 questions whose wrong options are plausible mistakes, and a glossary.

Write in short, plain sentences, from the reader's side: what a user sees, what the server refuses. Set `repo` (`owner/name`) whenever refs use PR or issue numbers.

### 4. Build

Run the script from this skill's directory:

```bash
node <skill-dir>/scripts/build.mjs <out-dir>/<slug>.json <out-dir>/<slug>.html
```

It lists every shape problem and every non-synthetic email or number. Fix the data and rebuild until it prints `Built`.

### 5. Optional: one bespoke widget

When one slice has a rule worth playing with (a picker that filters a list, a check that fails when two copies drift, an id diagram), add one hand-written widget to the built HTML. Read [references/bespoke-widget.md](references/bespoke-widget.md) for the pattern. A rebuild overwrites it, so do this last.

### 6. Hand over the page

The page is one self-contained HTML file (it loads Google Fonts and falls back to system fonts offline).

- If your environment can publish or render an HTML page (an artifact or page-publishing tool, a preview pane), publish it there with a one-sentence description naming the subject. Republishing to the same artifact keeps the URL.
- Otherwise give the full path to the `.html` file and tell the person to open it in a browser.

In the reply: the link or path, one line per slice, the caveat from `notice`, what is still open, and which facts came from sources you didn't verify yourself.
