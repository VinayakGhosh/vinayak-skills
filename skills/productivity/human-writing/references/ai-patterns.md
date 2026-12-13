# AI writing patterns

A checklist for revising or reviewing prose. Each pattern lists what it looks like and how to fix it. Patterns are summarized from Wikipedia's editor guide "Wikipedia:Signs of AI writing" (WikiProject AI Cleanup), generalized beyond Wikipedia where that helps.

One pattern is weak evidence. Several together are strong. Fix what makes the writing worse; do not chase every match.

## Contents

1. Content
2. Language and grammar
3. AI vocabulary by period
4. Style and formatting
5. Text addressed to the requester
6. Markup leaks
7. Citations
8. Comments, replies, and change notes
9. Patterns that have faded but still read as AI
10. Not indicators: leave these alone

## 1. Content

| Pattern | Looks like | Fix |
| --- | --- | --- |
| Inflated significance | "a pivotal moment", "left a lasting legacy", "reflects broader trends", "has influenced discussions about" | State what happened and its concrete effect, or cut. |
| Notability padding | "has been featured in major outlets", "is listed in several directories", "maintains an active online presence" | Report what a source said, not that sources exist. |
| Shallow analysis | Sentences that interpret without adding information: "highlighting its importance", "demonstrating its commitment" | Delete the participle clause. |
| Vague connection | "is associated with", "is closely linked to", "plays a role in" | Name the relationship. |
| Vague attribution | "experts argue", "critics have noted", "is widely regarded as" | Name who, or remove the claim. |
| Challenges-and-future ending | "Despite facing challenges, X continues to…", "The future of X looks…" | End on the last real fact. |
| Unneeded honors section | An "Awards and recognition" section for minor or invented honors | Include only notable, sourced honors, in context. |

## 2. Language and grammar

| Pattern | Looks like | Fix |
| --- | --- | --- |
| Dense AI vocabulary | Several words from section 3 in one paragraph | Use the plain word or nothing. |
| Avoiding "is/are" | "serves as", "stands as", "functions as", "boasts", "features" | "is", "has". |
| Negative parallelism | "not just X, but also Y"; "not X, but Y"; "Y rather than X" | State Y directly. |
| Rule of three | Triplets of adjectives, nouns, or clauses, again and again | Keep only the items that carry meaning. |
| Titles as proper nouns | "The List of rivers in Spain is a…", treating a topic heading as a named thing | Write about the subject, not the page. |
| Elegant variation | Calling the same thing "the city", "the metropolis", "the urban center" in turn | Repeat the same noun. |

## 3. AI vocabulary by period

Words LLMs overuse, grouped by when they peaked. Take them literally: synonyms are not suspect, and literal uses (an underscore character) are fine. Clusters matter more than single words.

- **2023 to mid-2024:** additionally, boasts, bolstered, crucial, delve, emphasizing, enduring, garner, intricate/intricacies, interplay, key, landscape, meticulously, pivotal, underscore, tapestry, testament, valuable, vibrant.
- **Mid-2024 to mid-2025:** align with, bolstered, crucial, emphasizing, enhance, enduring, fostering, highlighting, pivotal, showcasing, underscore, vibrant.
- **Mid-2025 to mid-2026:** emphasizing, enhance, highlighting, showcasing, plus notability padding (section 1).
- **Mid-2026 on:** challenge, clearer, dependable, echoed, foster, leverage, matters, multifaceted, practical, prioritize, quietly, steady, universally; often with uniformly short sentences of about 8 to 20 words and heavy period and comma use.
- **Grok-style:** causal, empirical, correlate, underscore.

Also vary sentence length naturally. A run of sentences all the same length is a pattern too.

## 4. Style and formatting

- Title Case Headings instead of sentence case.
- Bold scattered through prose, or literal `**asterisks**`.
- Vertical lists whose items start with a bolded inline header and a colon, used where a paragraph would read better.
- Wrong heading levels, such as a top-level heading repeating the title or several top-level headings.
- Emoji at the start of headings or list items.
- Curly quotes and apostrophes where the destination uses straight ones.
- A summary sentence closing every section.

## 5. Text addressed to the requester

None of this belongs in the deliverable:

- Chat phrases: "Certainly!", "Here is…", "I hope this helps", "Let me know if you'd like…", "Feel free to…".
- Hidden notes to the requester, such as comments explaining what was written.
- Hedges about sources or knowledge: "as of my last update", "information is limited", "readers should consult official sources".
- Refusals or partial refusals left in the text.
- Unfilled templates: "[Name]", "[insert date]", "2025-XX-XX", "example.com", placeholder URLs.

## 6. Markup leaks

- Markdown in a destination that uses other markup: `**bold**`, `#` headings, `---` dividers, `[text](url)` links, or content wrapped in triple-backtick code blocks.
- Exposed chatbot internals, such as `contentReference[oaicite:1]`, `turn0search0`, or citation tokens. These are unambiguous.
- References to categories, templates, or styles that do not exist in the destination.

## 7. Citations

- Dead or invented URLs.
- Invalid DOIs or ISBNs, or DOIs that resolve to unrelated papers.
- Book citations with no page numbers.
- References used oddly: citations stacked on uncontroversial facts, or citations that do not support the sentence.
- Tracking parameters such as `utm_source=chatgpt.com`, and links to search-result pages instead of sources.
- References defined but never cited in the text.

Never repair these by inventing replacements. Verify, or tell the user what needs a source.

## 8. Comments, replies, and change notes

When writing a reply, review comment, commit message, or edit summary:

- Customer-service tone: "I have carefully reviewed", "I apologize for any inconvenience", "please point out any specific issues".
- Long replies split into headed sections.
- Citing rules or policies that do not exist, or misquoting real ones.
- Assurances of compliance: "this edit follows all guidelines".
- Procedural narration: "preserved all existing information", "retained the original structure", "avoided introducing errors".
- Stressing that citations or parameters are present rather than saying what changed.
- Deflecting questions about AI use as "speculation", or asking critics to focus on content instead.

Say what changed and why, in a sentence.

## 9. Patterns that have faded but still read as AI

Older models did these more; many readers still notice them:

- Promotional, ad-like tone ("nestled in the heart of", "a must-visit destination").
- Statements about a knowledge cutoff.
- A summary paragraph at the end of every section.
- Heavy em dash use. Occasional use is fine; several per paragraph reads as AI.
- Text that stops abruptly mid-thought.

## 10. Not indicators: leave these alone

- Correct grammar and spelling.
- Formal, academic, or technical prose where the context fits.
- Mixed casual and formal registers.
- Ordinary transitions ("however", "additionally") used occasionally.
- Unsourced content on its own.
- Unusual or perfectly correct markup on its own.

Signs that point toward human writing include text that predates late 2022, a writer who can explain their own choices, and idiosyncratic but consistent syntax.
