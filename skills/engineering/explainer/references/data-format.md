# Explainer data format

One JSON object. String values may hold inline HTML (`<code>`, `<b>`, `<i>`, `<dfn title>`, `<del>`, `<ins>`, `<span class="stamp">`); the template inserts them as-is. A complete example: `examples/team-invites.json` (a feature with a player, a before/after and a permissions matrix).

## Top level

| Field | Required | Content |
| :-- | :-- | :-- |
| `title` | yes | Page name, 2–4 words (`"Team Invites"`) |
| `brand` | | Short label in the sticky bar; defaults to `title` |
| `repo` | when refs use `n` | `owner/name` for PR and issue links on GitHub |
| `eyebrow` | | Small line above the headline |
| `headline` | yes | `[firstLine, cutWord]`; the cut word gets the animated slash |
| `lede` | yes | 2–3 sentences: what the subject adds up to |
| `facts` | | `[{ n, label }]`, 3–5 short counts |
| `notice` | | Amber banner for the one caveat the reader must not miss ("not merged yet", "fix not deployed") |
| `map` | | Where the work sits: milestone, area, system (below) |
| `layers` | | Row names of the slicer grid; default `Screen, API, Rules, Data, Integrations, Tests` |
| `slicerHeading`, `slicerIntro` | | Override the slicer section's text |
| `slices` | yes | One per feature or gap (below) |
| `also` | | `{ eyebrow, heading, items: [{ refs, title, body, l2? }] }`: things in scope that aren't slices; `l2` shows from level 2 |
| `order` | | `{ eyebrow, heading, intro, lanes: [{ title, items: [{ n?, label, note?, slice? }] }] }`: merge order, build order, or a dependency chain |
| `left`, `leftEyebrow`, `leftHeading`, `leftIntro` | | What's next / still open: `[{ chip: "ok"|"warn"|"bad"|"now", chipText, title, body }]` |
| `quiz` | | `[{ q, options: [..], answer: <index>, explain }]` |
| `glossary` | | `[{ term, def }]` |
| `footer` | | Sources and "all data is synthetic" |

## `map`

Where the subject sits. `{ eyebrow, heading, intro, stations: [{ code, title, status, statusText, focus? }], gapsLabel, gaps: [{ n, label, note?, slice? }], note? }`. A gap with `slice` set to a slice `id` lights up in that slice's colour. `note` shows from level 2.

## A slice

| Field | Required | Content |
| :-- | :-- | :-- |
| `id` | yes | Anchor and link key (`"g6"`) |
| `color` | | 1–6, picks `--s1`…`--s6`; defaults to position |
| `badge` | yes | 1–3 characters in the coloured tile |
| `short` | | Column header in the slicer grid |
| `kicker`, `heading` | `heading` yes | Small line, then the headline stating the outcome in user terms |
| `status` | | `[kind, text]`, kind `ok`, `warn`, `bad` or `now` (`["warn", "PR open"]`) |
| `refs` | | Links: `{ n, label, kind? }` for a PR (or `kind: "issue"`), `{ href, label }` for any URL (a file on GitHub, a doc), `{ label }` for a grey note |
| `columnNote` | | Small line under the slicer column header; defaults to the refs' numbers |
| `story` | yes | Array of paragraphs (level 1) |
| `why` | | One line tying it to a clause or requirement ID |
| `cells` | yes | Keyed by layer name: `{ short, long, none? }` |
| `demo` | | `beforeAfter` or `player` (below) |
| `timeline` | | `{ title, items: [{ n?, label, note }] }`: the slice's steps in order (PRs, phases, commits) |
| `matrix` | one of these three | Permissions explorer (below); level 2 |
| `decisions`, `decisionsHeading` | one of these three | `[{ q, a, r, src }]`; level 2 |
| `l2callouts` | one of these three | Level-2 boxes (how a bug was found, a flow note) |
| `moreLabel` | | Text of the "go deeper" button |
| `deep` | yes | `{ tables: [{ columns, rows }], panels: [{ title, items? , html? }], callouts: [] }`; level 3 |

### `demo`

- `{ "type": "beforeAfter", "labels": ["Before", "After"], "panes": [{ "boxes": [html…], "caption": "…" }] }`: one pane per label; flips on its own until clicked.
- `{ "type": "player", "title", "intro", "steps": [{ "title", "sub", "screen": { "who", "title", "cards": [html…] } }] }`: steps on the left, a phone mock on the right, auto-advancing. 3–6 steps; 1–3 cards per screen.

### `matrix`

`{ heading?, intro, actions: [[label, sub]], roles: [{ name, results: [...], note? }] }`. Each result is `"yes"`, `"na"`, `"no"`, or `[kind, text]` such as `["no", "404 not found"]`. `results` has one entry per action.
