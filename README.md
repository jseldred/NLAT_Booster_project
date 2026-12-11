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
8. Have at least one injection straight of 8 m or more, magnet edge to magnet edge
   (a validated injection chicane design may override this, see 14).
9. Fit in the 10 ft wide tunnel, with aisle space left to move components in and out.
10. All else being equal, keep the peak beta functions low.

Further design objectives:

11. Show the magnets are realistic: 2D cross sections and an FEA of field
    quality through the ramp.
12. Provide a 2D plan view and a 3D mockup of the main magnets in the tunnel,
    with the assumed component spacing.
13. Inject 8e12 protons at 0.8 GeV with a reasonable space-charge tune spread
    and aperture, deliver no worse emittance to the Recycler than the PIP-II era
    Booster, and show by single-particle tracking that the operable tune space
    fits.
14. Have Dx' = 0 at the injection foil, a 4-bump injection chicane within the
    H- Lorentz stripping limit, realistic painting magnets, and a match of the
    PIP-II BTL to the ring.
15. Use realistic sextupoles that bring chromaticity to zero without exciting
    unacceptable third-order resonances.
16. Provide a realistic extraction kicker and septum scenario whose optics
    avoid high-field losses.

## What is in the repository

| Path | Contents |
|---|---|
| `master_prompt.txt` | The design goal, the 10 requirements and the 6 further design objectives. |
| `CLAUDE.md`, `AGENTS.md` | Instructions for the agent (the two files are the same). |
| `references/` | About 2,500 pages of source documents: Booster design reports, the Main Injector Technical Design Handbook, PIP-II and Proton Driver studies, the J-PARC TDR, papers on rapid-cycling synchrotrons and transition-free lattices, and the MAD-X manuals. |
| `references_llm_wiki/` | A wiki the agent built from `references/`, so it can work without rereading the PDFs. |
| `references/booster_simplified.madx` | A MAD-X driver script with no lattice in it. |
| `madx-*` | MAD-X binaries for Windows, Linux and macOS. |
| `booster_replacement.madx`, `booster_replacement_seq.madx` | The first candidate lattice: the script that builds and matches it, and the saved matched sequence. |
| `booster_replacement.tfs`, `.survey`, `.log` | Its Twiss table, survey and MAD-X output. |
| `verify_replacement.madx`, `.log` | An independent check that reloads the saved sequence in a fresh MAD-X session. |
| `RESULTS.md` | The candidate lattice checked against requirements 1 to 10. |
| `MAGNET_SPEC.md` | Magnet specifications, material supply, cost, utilities and feasibility review (scripts in `magnet_design/`). |
| `.claude/skills/wiki-ingest/` | The skill that adds a new reference to the wiki. |

### The reference wiki

- `requirements_checklist.md`: start here. It gives the ring's kinematics
  (Bρ from 4.88 to 29.65 T·m), what the references say about each
  of the 16 requirements, where the requirements conflict, the project
  owner's decisions, and the decisions still open.
- About 20 topic pages, one per concept: lattice design, transition-free
  lattices, the tunnel footprint, RF, injection, magnets, space charge and
  others. `index.md` lists them.
- `sources/`: one extraction per reference, with PDF page numbers, so any
  number can be traced back to its source.
- `coverage.md`: what the wiki leaves out. `log.md`: the ingest history.

## Current state

- **Reference library:** collected and fully added to the wiki, including the
  Main Injector Technical Design Handbook and the MAD-X User's Guide and
  Primer (December 2026). Five more added on 2026-12-10: H- stripping
  (Carneiro), Booster intensity effects (Eldred et al.), PIP-II Booster
  injection and painting (Johnson), Booster extraction apertures (Kapin), and
  the Fermilab upgrade-path RCS (Ainsworth et al., file
  `Syphers_Eldred_RCS_Design.pdf`).
- **Owner decisions (2026-12-10):** the emittance target for requirement 13 is
  16 mm mrad (95%, normalized, the PIP-II design value); the injection chicane
  design sets the lower bound on the injection straight length.
- **First candidate lattice:** built and run in MAD-X 5.09.01. `RESULTS.md`
  has the check against requirements 1 to 10; 11 to 16 have not been
  addressed yet. In short:
  - Separated-function ring of 24 periods of 19.758 m, with 48 dipoles and
    4 quadrupoles per period.
  - Dipoles at 1.21 T at 8 GeV (limit 1.4 T); γₜ = 12.0, so the beam never
    crosses transition (γ goes from 1.85 to 9.53).
  - Peak beta 22.1 m (x) and 21.5 m (y), against 33.7 m in the present
    Booster. Tunes 10.43 and 9.40, chromaticity corrected to zero.
  - An 8.21 m injection straight (magnet edge to magnet edge) in period 1,
    and slots for 24 Booster-type RF cavities (1.32 MV, against about 0.74 MV needed at 20 Hz).
  - Stable for momentum offsets of ±0.3 %, and the survey closes on 474.200 m.
- **Magnet design:** `MAGNET_SPEC.md` gives magnet specifications, supply,
  cost (assumed prices), utilities, a 2D FEA of the dipole and quadrupole
  cross-sections through the ramp, drawings of the fit in the tunnel
  (`magnet_design/figures/`) and a feasibility review. Mains power is
  4.1 MW (solid copper) or 2.8 MW (stranded); base cost about 33 / 38 MUSD;
  the main risk is dipole-quadrupole tracking at 20 Hz.
- **Open items** (from `RESULTS.md`, and against the wiki's rules):
  - The dipole-to-quadrupole gap is 0.57 m, below the 0.85 m minimum the wiki
    gives for a bare quadrupole-to-dipole gap (requirement 4).
  - The tunnel fit assumes the beam is 0.76 m from the inner wall and that
    components are at most 0.7 m wide. No magnet cross-sections have been
    designed yet.
  - The dipoles are modelled as straight sector bends with no edge angles;
    their 52 mm sagitta means a curved or edge-corrected magnet is needed.
  - No dynamic-aperture or space-charge study has been done. The working
    point sits near the Qx − Qy = 1 coupling line.
  - Injection, extraction, collimation and second-harmonic RF hardware are
    not laid out yet; free slots exist for them.
  - The matching that capped beta at 21 m in the injection insertion did
    not converge.
- **Next steps:**
  - Run the MAD-X benchmarks in
    `references_llm_wiki/lattice_optimization_and_madx_validation.md` on the
    same MAD-X build, to confirm the setup.
  - Resolve the open items above, starting with the component spacing.
  - Make the open design decisions listed in
    `references_llm_wiki/requirements_checklist.md`.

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
