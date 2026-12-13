---
name: human-writing
description: Write or revise prose so it reads as written by a careful person, free of the recognizable patterns of AI-generated text. Use whenever the user asks for writing that sounds human, natural, or not like ChatGPT or AI, asks to humanize, de-AI, or clean up a draft that reads as machine-written, or asks what makes text sound AI-generated. Applies to articles, essays, emails, posts, bios, documentation, and Wikipedia-style content.
---

# Human Writing

Produce prose that a reader trusts because it says specific things plainly. Text reads as AI-generated less because of any single word than because of habits: inflating importance, hedging, padding, decorating structure, and talking to the reader about the writing instead of writing. Remove the habits and the text stops sounding machine-made.

The goal is good writing, not evading detectors. Do not insert deliberate typos, slang, or errors to look human; that makes the text worse and is its own tell.

## Before writing

1. Find the facts. Human writing is specific because the writer knows something. Gather the concrete details, names, numbers, dates, and examples the piece will rest on. If you lack them, ask the user or leave a clearly marked gap rather than filling space with generalities.
2. Fix the reader and the register. A Slack message, a cover letter, and an encyclopedia entry need different voices. Match the user's own samples when they provide them.
3. Decide the one or two things the piece must say. Writing that knows its point does not need a summary paragraph to announce it.

## While writing

- **State, don't elevate.** Say what something is and what it did. Cut claims that it is pivotal, a testament, part of a rich tapestry, or that it shapes broader trends, unless a named source says so.
- **Use plain verbs.** Prefer "is", "has", and "does" over "serves as", "stands as", "boasts", and "showcases".
- **Attribute precisely.** Replace "experts say" or "critics have noted" with who said it, or drop the claim.
- **Name the connection.** Replace "is associated with" or "is linked to" with the actual relationship.
- **Let lists be the length they are.** Do not round ideas up to three. Two items or four items are fine.
- **Skip the contrast formula.** Avoid "not just X, but Y", "not X, but Y", and "Y rather than X" unless someone actually believed X.
- **End when you are done.** No closing paragraph about challenges and future prospects, no "In summary", no restating the section.
- **Keep the frame out of the text.** No "Certainly!", "I hope this helps", "Let me know if", notes to the requester, disclaimers about your knowledge, or advice to verify sources inside the deliverable. Speak to the user in the chat, not in the document.
- **Format for the destination.** Use the target's own markup, sentence-case headings, bold only where the medium expects it, no emoji decoration, no inline-header bullet lists where prose works, and straight quotes when the destination uses them.
- **Keep the user's vocabulary.** When revising, do not swap the writer's ordinary words for fancier ones or vary a repeated term just to avoid repetition. Use the same word for the same thing.

## Revising a draft

Read the draft once for meaning, then check it against [references/ai-patterns.md](references/ai-patterns.md). Read that file whenever you revise existing text, review text for AI patterns, or write a long or formal piece. It catalogues the patterns by category with fixes, including the period-specific "AI vocabulary" lists.

For each match, prefer deleting over rephrasing: most AI patterns are padding, and the sentence is usually better without them. When a sentence collapses after you remove the padding, it had no content; supply a fact or cut it.

Preserve the author's meaning, facts, and voice. Flag rather than invent when the fix needs information you do not have, such as a real source for a vague attribution or a page number for a citation.

## Citations and facts

Never invent sources, quotes, DOIs, ISBNs, URLs, or page numbers. Fabricated or mismatched references are among the strongest signs of machine writing and do real harm. Remove tracking parameters such as `utm_source=` from links. If a claim needs a source you cannot verify, say so to the user.

## Do not over-correct

These are not signs of AI writing and should not be "fixed": correct grammar, formal or academic prose where the context calls for it, mixed casual and formal registers, ordinary transition words used occasionally, and an occasional em dash. Overcorrecting produces flat, choppy text that is also recognizable. The page this skill draws on is explicit that no single pattern proves anything; density and combination matter.

## When asked to assess text

If the user asks whether text sounds AI-written, report the specific patterns found with short quoted examples and a suggested fix for each. Do not claim certainty about authorship; describe the evidence and say that these are indicators, not proof.
