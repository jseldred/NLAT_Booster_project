# NLAT Booster Project

An agentic-design exercise from the National Lab Agentic Training (NLAT):
an AI coding agent designs a replacement for the Fermilab Booster, a proton
synchrotron. The new machine must reuse the existing Booster tunnel footprint
and have all-new components. The agent writes the lattice in MAD-X and runs it
to check that it meets the requirements.

## The task

The full task is in `master_prompt.txt`. In short, the ring must:

1. Have a circumference of 474.2 m (the present Booster's).
2. Use conventional magnets, with peak dipole field below 1.4 T.
3. Have a stable periodic TWISS solution in MAD-X.
4. Leave room between components for flanges and similar hardware.
5. Accelerate protons from 0.8 GeV to 8 GeV kinetic energy.
6. Not cross transition energy.
7. Have enough straight-section length for RF to ramp at 20 Hz or faster.
8. Have at least one straight section of 8 m or more for injection.
9. Fit in the 10 ft wide tunnel, with aisle space left to move components in and out.
10. All else being equal, keep the peak beta functions low.

## What is in the repository

| Path | Contents |
|---|---|
| `master_prompt.txt` | The design goal and the 10 requirements. |
| `CLAUDE.md`, `AGENTS.md` | Instructions for the agent (the two files are the same). |
| `references/` | About 2,500 pages of source documents: Booster design reports, the Main Injector Technical Design Handbook, PIP-II and Proton Driver studies, the J-PARC TDR, papers on rapid-cycling synchrotrons and transition-free lattices, and the MAD-X manuals. |
| `references_llm_wiki/` | A wiki the agent built from `references/`, so it can work without rereading the PDFs. |
| `references/booster_simplified.madx` | A MAD-X driver script with no lattice in it. |
| `madx-*` | MAD-X binaries for Windows, Linux and macOS. |
| `.claude/skills/wiki-ingest/` | The skill that adds a new reference to the wiki. |

### The reference wiki

- `requirements_checklist.md`: start here. It gives the ring's kinematics
  (Bρ from 4.88 to 29.65 T·m), what the references say about each
  requirement, where the requirements conflict, and the decisions left to
  the project owner.
- About 20 topic pages, one per concept: lattice design, transition-free
  lattices, the tunnel footprint, RF, injection, magnets, space charge and
  others. `index.md` lists them.
- `sources/`: one extraction per reference, with PDF page numbers, so any
  number can be traced back to its source.
- `coverage.md`: what the wiki leaves out. `log.md`: the ingest history.

## Current state

- **Done:** the reference library is collected, and every document in it has
  been put into the wiki (December 2026).
- **Not started:** the MAD-X lattice. The repository has no lattice file and
  no TWISS results yet.
- **Next steps:**
  - Run the MAD-X benchmarks in
    `references_llm_wiki/lattice_optimization_and_madx_validation.md`.
  - Make the open design decisions listed in the requirements checklist.
  - Build and check the lattice.

The checklist points out a few things for the designer:

- No reference design meets all 10 requirements.
- A ring of about 24 bending cells fits the tunnel; racetrack and triangular
  shapes do not.
- The 1.4 T dipole limit needs at least 133 m of dipole (28 % of the ring).
  Ramping to 1.4 T at 20 Hz means about 73.5 T/s, and no reference has built
  a magnet that fast. Proton Driver II, the closest reference design, used
  1.5 T dipoles but ramped at only 15 Hz.

## Accelerator physics primer

A short glossary for readers new to circular accelerators.

- **Synchrotron.** A ring accelerator. As the beam gains energy, the magnetic
  fields rise in step so that the beam stays on the same closed path. A
  *rapid-cycling synchrotron* (RCS), such as the Booster, repeats this
  acceleration cycle many times a second. The *ramp rate* is how many cycles
  it runs per second (here 20 Hz).
- **Lattice.** The ordered list of magnets and drift spaces around the ring,
  with their lengths and strengths. It is usually built from repeating
  *cells* or *periods*.
- **Dipole.** A bending magnet. Its field $B$ and the beam's *magnetic
  rigidity* $B\rho$ set the bend radius $\rho$. $B\rho$ grows with momentum
  (4.9 T·m at 0.8 GeV, 29.7 T·m at 8 GeV), so a lower field limit means
  longer dipoles.
- **Quadrupole.** A focusing magnet. Each one focuses the beam in one plane
  and defocuses it in the other. Alternating them (*FODO* cells, for example)
  focuses the beam in both planes overall.
- **Beta function ($\beta_x$, $\beta_y$).** A function along the ring that
  gives the local beam size: the beam width scales as
  $\sqrt{\beta\,\varepsilon}$, where $\varepsilon$ is the *emittance*, a
  measure of how spread out the beam is. Lower peak beta means a smaller
  beam, smaller magnet gaps and less beam loss (requirement 10).
- **Tune ($\nu_x$, $\nu_y$).** The number of transverse oscillations a
  particle makes in one turn. Tunes near simple fractions (integers, halves,
  thirds and so on) cause *resonances* that drive the beam unstable.
- **Dispersion ($D$).** How far a particle's orbit moves sideways per unit of
  momentum error. Dipoles create it. RF cavities and injection hardware are
  usually placed in *dispersion-free* straights.
- **TWISS.** The MAD-X command that finds the periodic beta functions,
  dispersion and tunes of a ring. If the focusing has no stable periodic
  solution, TWISS fails (requirement 3).
- **Momentum compaction ($\alpha_c$) and transition energy ($\gamma_t$).**
  $\alpha_c$ is the fractional change in orbit length per fractional change
  in momentum, and $\gamma_t = 1/\sqrt{\alpha_c}$. When the beam's Lorentz
  factor $\gamma$ passes through $\gamma_t$, the longitudinal motion briefly
  becomes unstable and beam is lost. To avoid crossing transition
  (requirement 6), either $\gamma_t$ stays above the top energy
  ($\gamma = 9.53$ at 8 GeV) or $\alpha_c \le 0$ (imaginary $\gamma_t$).
- **RF cavity.** A resonant cavity whose oscillating electric field gives the
  beam energy on each turn. A faster ramp needs more voltage per turn, and so
  more cavities and more straight-section length (requirement 7).
- **H⁻ injection.** Negative hydrogen ions from the linac are stripped of
  their electrons by a foil as they enter the ring. This lets many turns of
  beam be stacked in the same space. It needs a long straight section free of
  other magnets (requirement 8).
- **MAD-X.** CERN's standard program for designing lattices and computing
  optics. A `.madx` file defines the elements, puts them in a sequence and
  runs commands such as `TWISS` and `MATCH`.
