# Handoff

## Current state

- Branch `main`. No tests; no code yet. The repository holds the references, the LLM wiki built from them, and the skill that maintains the wiki.
- `references_llm_wiki/` is complete for the 17 files in `references/`: 18 topic pages (read by design agents), 40 extraction pages under `sources/`, `index.md`, `coverage.md`, `log.md`. Entry page: `references_llm_wiki/requirements_checklist.md`.
- `AGENTS.md` is the entry point for agents; `CLAUDE.md` imports it.
- Skill `wiki-ingest` (`.claude/skills/wiki-ingest/`) adds new files from `references/` to the wiki. Subagents run on Opus.
- MAD-X has not been run. `madx-win64-gnu.exe` is a Windows build and this machine is macOS. `references/booster_simplified.madx` is a driver script with syntax errors and no lattice; it expects a sequence `booster` from a file that is not in the repository.
- The wiki content was checked structurally (reachability, citations resolve, page ranges join) and by independent recalculation of the ring kinematics and the tunnel geometry. It was not reviewed line by line.

## Open decisions for the project owner

Listed with numbers and sources in `references_llm_wiki/requirements_checklist.md`.

- Tunnel width: 10 ft (master prompt, Rookie Book, 1973 report) or 12 ft clear (civil drawings in `BAR_RF_Booster_Tunnel.pptx`).
- Dipole field limit at 20 Hz: the references give about 1 T to 1.5 T; the master prompt says 1.4 T.
- Ring shape: only layouts close to the present 24-fold one stay near the present beam line; the racetrack and triangle reference designs do not fit the tunnel.

## Next steps

1. Get a MAD-X that runs on this machine (macOS build or another route), and a MAD-X user guide or a working Booster lattice file. Put documents in `references/` and run `wiki-ingest`.
2. Run the benchmark cases in `references_llm_wiki/lattice_optimization_and_madx_validation.md` (present Booster period first). The MAD-X `LINE` translation in `existing_booster_lattice_and_magnets.md` is untested. Two pages disagree on whether the 1970 SYNCH table rows are at the start or the exit of each element; a TWISS run settles it.
3. Start the lattice design following `master_prompt.txt` and the starting recipe in `requirements_checklist.md`.
4. Optional: ingest the pages left out of the J-PARC TDR and PIP-II CDR (`references_llm_wiki/coverage.md`).

## Prompt for the next session

```
Read .claude/handoff.md, then AGENTS.md and references_llm_wiki/requirements_checklist.md. The LLM wiki of the references is complete. Next step: set up a MAD-X that runs on this machine (the binary in the repo is a Windows build), run the present-Booster benchmark from references_llm_wiki/lattice_optimization_and_madx_validation.md to validate the setup, and report the result. Before designing a lattice, ask me for my decisions on the open points in the handoff (tunnel width, dipole field limit at 20 Hz, ring shape). The user wants the design agents to work from the wiki and not from the original PDFs.
```
