# Booster replacement design

Goal and requirements: `master_prompt.txt`.

## Reference material

Read the wiki in `references_llm_wiki/`, not the documents in `references/`
(about 1,900 pages, many of them scans).

- `references_llm_wiki/requirements_checklist.md`: start here. Kinematics of
  the ring and what the references say on each requirement.
- `references_llm_wiki/index.md`: list of topic pages (one per concept,
  self-contained) and of source pages.
- `references_llm_wiki/sources/`: one extraction per reference, with PDF
  page numbers. Use it to trace a number, not for general reading.
- `references_llm_wiki/coverage.md`: what the wiki leaves out and how to
  look up a few pages of an original when a number is missing.

New reference in `references/`: add it with the `wiki-ingest` skill
(`.claude/skills/wiki-ingest/`).

## Tools

MAD-X binaries in the repository root: `madx-macosx64-gnu` (macOS),
`madx-linux64-gnu`, `madx-win64-gnu.exe`. How to write and read MAD-X input:
`references_llm_wiki/madx_reference.md`. `references/booster_simplified.madx`
is a driver script without a lattice; see
`references_llm_wiki/sources/booster_simplified_madx.md`.

## State of the work

`.claude/handoff.md`: current state, open decisions, next steps. Each user
keeps their own copy; it is not in git (see `.gitignore`) and may be absent.
