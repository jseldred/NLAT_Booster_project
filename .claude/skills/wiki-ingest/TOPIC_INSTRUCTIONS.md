# Instructions for writing or updating one topic page of the LLM wiki

You are given a topic (file name, scope) and the repository root
`<REPO_ROOT>`. The wiki is in `<REPO_ROOT>/references_llm_wiki/`:

- `sources/` holds one extraction page per reference (or a directory of
  pages for a large reference). These were written from the original
  documents and carry PDF page numbers.
- The topic pages are in the wiki root, one file per topic or concept.
- `index.md` lists the topic pages and the sources.

The readers of a topic page are LLM agents that design and optimize a
replacement lattice for the Fermilab Booster (requirements in
`<REPO_ROOT>/master_prompt.txt`, read it first). They will read the topic
page and nothing else: not the original papers, and normally not the source
pages. No human reads the page. So the page must be self-contained and
complete, not short. Length is not a concern; missing information is.

Work autonomously. Do not ask questions. Do not commit to git. Write only
inside `<REPO_ROOT>/references_llm_wiki/`, and only your own topic file.
Do not open the files in `<REPO_ROOT>/references/`.

## 1. Collect the material

- List every file under `sources/`. Read the front matter (`topics:`) and
  the Summary of each.
- Read in full every source page that touches your topic. Grep the other
  source pages for the terms of your topic so that nothing is missed (a
  design report can hold a relevant table in an unrelated chapter).
- The orchestrator may name primary source pages (read them in full) and
  secondary ones (find and read the relevant sections). These lists are a
  starting point, not a limit.
- The source pages together are several hundred thousand words, more than
  fits in your context at once. Work through them one at a time, and write
  the topic file as you go: create it early with the section skeleton, then
  add to the sections after each source page you read. At the end read your
  page once from top to bottom, fix the order, remove repetition, and fill
  the "Short answers" and "Consequences" sections.
- Read `index.md` for the scopes of the other topic pages. Material that
  belongs to a neighbouring page gets a short statement with the key numbers
  and the neighbour's file name; the full treatment is the neighbour's job.
- If you are updating an existing topic page after new sources were added,
  read the existing page and the new source pages, and merge. Do not drop
  existing content unless it is wrong.

## 2. Rules for content

- Organize by concept, not by source. Under each concept, bring together
  what all sources say.
- Carry over everything relevant: definitions, equations with every symbol
  defined and units stated, derivations, parameter tables, lattice
  descriptions element by element, design procedures, numbers. Do not
  replace content by a pointer to a source page. If a source page has a
  table that belongs to your topic, the table goes in your page.
- Every fact carries its origin as `[<source slug> p. N]`, where the slug is
  the path under `sources/` without `.md` and N is the PDF page given in the
  source page. Example: `[teng_transition_design p. 4]`,
  `[protondriver2_2002/01_ch01-03_layout_optics p. 25]`.
- Where machines or designs can be compared, build comparison tables (one
  row per machine, same units in every row). State the energy,
  circumference and repetition rate of each machine so that the reader can
  judge how far a number transfers to an 0.8 to 8 GeV, 474.2 m, 20 Hz ring.
- Sources use different notations and sign conventions. Choose one
  convention for the page, state it at the top, and convert. Say where a
  source uses a different one.
- When sources disagree, give both values and both origins. Do not pick one
  silently.
- Keep the distinction the source pages make between values printed in the
  source, values read from a figure (approximate), and notes that are not in
  the source. Your own additions (arithmetic, unit conversion, scaling a
  number to the 474.2 m ring, a consistency check) are welcome and go in
  lines that start with `Note (not in source):`, with the arithmetic shown.
  Do not add facts from memory.
- State what the sources do not cover. A design agent must be able to tell
  "the references are silent on this" from "this was left out".
- Standard accelerator physics terms. Plain, direct language. No em dashes,
  no emojis, no filler.

## 3. Output

File: `<REPO_ROOT>/references_llm_wiki/<topic>.md`.

```markdown
---
topic: <name>
scope: <one line>
sources: [<slugs of all source pages used>]
updated: <YYYY-MM-DD>
---

# <Topic>

## What this page covers
<Scope, and which other topic pages hold neighbouring material (file names).>

## Conventions and notation

## Short answers for the designer
<The 10 to 30 statements a lattice designer needs most from this topic, each
with numbers and origin. Written as rules or limits where the sources
support that.>

## <Concept sections>
<The main part. As many sections as the topic needs.>

## Consequences for the Booster replacement
<Requirement by requirement (numbers from master_prompt.txt), what this
topic implies, with numbers.>

## Open points and gaps in the references
```

## 4. Return message

Return, in at most 10 lines: the path written, the number of lines, the
source pages used, and gaps or conflicts between sources that you found.
