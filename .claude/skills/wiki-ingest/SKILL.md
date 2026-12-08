---
name: wiki-ingest
description: Add references to the LLM wiki in references_llm_wiki/. Spawns agents that read each new document in references/ (PDF, PPTX, MAD-X) and write a complete extraction page, then agents that update the topic pages the design agents read. Use when the user says "wiki ingest", "add this paper to the wiki", "update the wiki", "ingest the new references", or drops new files into references/.
---

# wiki-ingest

The wiki in `references_llm_wiki/` replaces the documents in `references/`
for the agents that design the Booster replacement lattice. Those agents
read the topic pages only. Nobody is expected to open the original
documents again, so the wiki has to be complete.

Layout:

```
references_llm_wiki/
  index.md            topic pages and source pages
  coverage.md         what was left out or shortened, with PDF pages, and
                      how to look up a value in an original
  log.md              one line per ingest run (date, source, pages written)
  <topic>.md          one page per topic or concept, self-contained
  sources/<slug>.md   one extraction page per reference
  sources/<slug>/     several pages for a large reference
```

Two instruction files next to this one hold the procedures. Do not repeat
them in agent prompts; point the agents to them.

- `SOURCE_INSTRUCTIONS.md`: one source document to one extraction page.
- `TOPIC_INSTRUCTIONS.md`: source pages to one topic page.

## Step 1: find what is new

`<REPO_ROOT>` is `git rev-parse --show-toplevel`. Compare the files in
`references/` with the `source_file:` lines of the pages under
`references_llm_wiki/sources/`. A file with no source page is new. If the
user named specific files, use those. If nothing is new, say so and stop.

For each new PDF get the page count (`pdfinfo`) and check the text layer
(`pdftotext`, characters per page). Tell the agent when a file is a scan.

## Step 2: extraction pages (one agent per source, in parallel)

- Up to about 50 pages: one agent, output `sources/<slug>.md`.
- Longer: split by chapter into parts of 25 to 50 pages, one agent per
  part, output `sources/<slug>/<nn>_<chapter>.md`. Get the chapter page
  ranges from the table of contents. Tell each agent which pages or
  chapters are its own and which belong to the neighbouring agents.
- For a large report with chapters that have nothing to do with ring design
  (linac hardware, cryogenics, controls, buildings), skip those chapters
  and list them in `coverage.md` (PDF pages, section, content), together
  with any section you tell an agent to shorten. Ask the user if unsure.

Spawn `general-purpose` agents, `model: opus`, all in one message. Prompt:

> Read and follow exactly the instructions in
> `<REPO_ROOT>/.claude/skills/wiki-ingest/SOURCE_INSTRUCTIONS.md`. The
> repository root is `<REPO_ROOT>`. Source: `<path>` (`<N>` pages, `<what it
> is>`, `<your pages or chapters>`). Write the page to `<output path>`. Work
> autonomously, do not ask questions, do not commit to git.

Substitute real absolute paths. More than about 20 agents: launch in waves.

When the agents return, check that every expected file exists, that the
page ranges of the parts of a large document join without a gap (read the
`pages:` front matter; agents shift their boundaries to section headings),
and that no page is thin: compare `wc -w` of the wiki page with
`pdftotext -f <first> -l <last> <file> - | wc -w`. A complete page has
about as many words as the text layer of its pages, or more for short
papers and scans. Re-run an agent whose page is far below that.

## Step 3: topic pages (one agent per topic, in parallel)

Read `index.md` for the list of topic pages and their scopes. From the
`topics:` front matter and the summaries of the new source pages, decide
which topic pages are affected, and whether the new material needs a topic
page that does not exist yet (one page per concept; do not grow a page into
a catch-all).

For each affected or new topic spawn a `general-purpose` agent,
`model: opus`, all in one message. Prompt:

> Read and follow exactly the instructions in
> `<REPO_ROOT>/.claude/skills/wiki-ingest/TOPIC_INSTRUCTIONS.md`. The
> repository root is `<REPO_ROOT>`. Topic file: `<topic>.md`. Scope:
> `<scope>`. `<For an update: "The page exists. New source pages since the
> last update: <list>. Merge them in.">` Primary source pages: `<list>`.
> Secondary: `<list>`. Work autonomously, do not ask questions, do not
> commit to git.

Name as primary the source pages whose `topics:` and summary are mainly
about the topic (keep the list under about 80,000 words, see the word counts
in `index.md`), and as secondary the pages that hold a relevant table or
section. Say in the prompt what a design agent must be able to do from the
page alone, and which neighbouring page owns the adjacent material.

`requirements_checklist.md` is the entry page. It is written from the other
topic pages, so update it last, after the other topic agents have returned,
with an agent that reads all topic pages instead of the source pages.

## Step 4: index and log

Update `references_llm_wiki/index.md` (topic pages with scope, source pages
with title and page ranges), `references_llm_wiki/coverage.md` (pages read
per document, sections left out or shortened, unreadable material), and the
repository `AGENTS.md` if the entry points changed. Append one line per
source to `references_llm_wiki/log.md`. Report to the user in a few lines:
sources added, topic pages changed, anything an agent could not read. Do not
commit unless asked.
