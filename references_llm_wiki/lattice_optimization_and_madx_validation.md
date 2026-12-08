---
topic: lattice_optimization_and_madx_validation
scope: How to search for and check a lattice. The constrained-optimization formulation and workflow of the Eldred-Larson-Padidar-Stern-Wild paper, its mapping onto the 10 requirements and onto MAD-X MATCH or an external loop, the MAD-X script in the repository checked against the MAD-X User's Guide with its errors and corrections, and benchmark lattices with known optics results (and one with printed MAD-X output) for validating a MAD-X setup, with the MAD-X conventions needed to compare, including the Fermilab Main Injector MAD 8.17 printout and its 90 degree FODO cell.
sources: [padidar_lattice_optimization, booster_simplified_madx, madx_users_guide/01_contents_ch01-02_conventions_command_format, madx_users_guide/02_ch03-09_control_beam_seqedit, madx_users_guide/03_ch10-14_elements_beamlines_sequences, madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss, madx_users_guide/05_ch21_ch23_match_aperture, madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls, madx_primer, booster_1973/01_p001-053, teng_transition_design, nagaitsev_lebdev_rcs, protondriver2_2002/01_ch01-03_layout_optics, chou_rcs, eldred_valishev_rcs, gupta_transition_design, jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction, jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport, jparc_tdr/05_sec2.3.1-2.3.2_mr_optics, jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities, alpha_c_tutorial, wei_ring_design/01_p001-028, wei_ring_design/02_p026-050, booster_1973/03_p098-122, protondriver2_2002/04_ch06-12_loss_injection_civil, pip2_cdr/02_sec2.2-2.3_transport_booster_modifications, pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems, main_injector_1994/12_appendix_lattice_files, main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking, main_injector_1994/04_ch3.1a_magnets, main_injector_1994/05_ch3.1b_magnets, main_injector_1994/06_ch3.1c_magnets, main_injector_1994/02_sec2.4_beamlines_transfers, main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities, main_injector_1994/09_ch3.6_instrumentation]
updated: 2026-12-08
---

# Lattice optimization and MAD-X validation

## What this page covers

This page serves the instruction in `master_prompt.txt`: "Generate a MADX lattice, and run it to verify it meets basic requirements", and the agentic optimization that follows. It has three parts.

1. **Optimization.** The only reference that writes a ring lattice design as a formal optimization problem is Eldred, Larson, Padidar, Stern, Wild, "Derivative-Free Optimization of a Rapid-Cycling Synchrotron", arXiv:2108.04774v1 (source slug `padidar_lattice_optimization`). Its decision variables, every constraint with its bound, the objective, the optimizers and their settings, the staged workflow, the results, the active constraints and the lessons are given in full (Sections 1 to 3). Section 4 maps that formulation onto the 10 requirements of `master_prompt.txt` (Note, not in source) and then onto the MAD-X matching module (VARY, CONSTRAINT, GLOBAL, USE_MACRO, minimisers) or onto an external optimizer that calls MAD-X and reads its TFS tables (Section 4.1 to 4.6, built from the MAD-X User's Guide v5.08.01 and the MAD-X Primer).
2. **The MAD-X script in the repository** (`references/booster_simplified.madx`, slug `booster_simplified_madx`), reproduced in full, explained command by command, every statement checked against the syntax of the MAD-X User's Guide, with its errors (those found earlier, now confirmed or not by the manual, plus errors the manual reveals), the corrected statements, and an inventory of the MAD-X commands it uses (Sections 6 to 8).
3. **Benchmark cases** for validating a MAD-X (or any optics code) setup: the SPS example of the MAD-X Primer (the only case with printed MAD-X output), the present Booster period from the 1970 SYNCH listing, Teng's 1971 SYNCH printouts of a FODO cell and two pi-insertion superperiods, the Nagaitsev-Lebedev RCS cell (Table II), and the Proton Driver II cell, module and ring. For each: complete input, the numbers a correct code must reproduce, tolerances that reflect how the numbers were obtained, the typical wrong answers that reveal a modelling error, and how to compare MAD-X output with the published numbers given MAD-X conventions (row location at element ends, dispersion per $p_t$, chromaticity convention, ALFA and GAMMATR) (Sections 9 to 14). An independent transfer-matrix check of each benchmark was done for this page; its results are given as notes. Section 15 adds the Fermilab Main Injector (MI) MAD 8.17 printout of 1994 (slug prefix `main_injector_1994/`): a 90 degree FODO arc cell and a 90 degree transfer-line cell whose geometry and printed Twiss values are complete but whose quadrupole gradients are not printed, so they are matching benchmarks (match the phase advance, compare $\beta$ and $D$), plus the ring summary as an example of the output a MAD code prints and a worked case of the arc-versus-chord circumference difference.

MAD-X syntax, conventions and pitfalls in general are on `madx_reference.md`. This page states only what is needed to check the script, to run the benchmarks and to set up an optimization, and cites the manual pages.

Neighbouring topic pages (other agents write them; refer to them by file name):

- `transition_energy_and_momentum_compaction.md`: definitions of $\alpha_c$, $\gamma_t$, slip factor and transition crossing. This page only uses them.
- `transition_free_lattices.md`: Teng pi-insertions, missing-magnet modules, negative-$\alpha_c$ lattices as design methods. Here Teng's lattice appears only as a numerical benchmark.
- `reference_lattices.md`: element-by-element descriptions of PD2, Chou, Nagaitsev-Lebedev, Eldred-Valishev, Eldred-Padidar DBA, J-PARC RCS and main ring as design candidates. Here the same lattices appear only as validation cases.
- `existing_booster_lattice_and_magnets.md`: the present Booster as a machine; it also discusses `booster_simplified.madx`.
- `lattice_design_principles.md`: cell types, phase advance, chromaticity, dynamic aperture, closed-orbit correction.
- `magnets_rapid_cycling.md`, `vacuum_chambers_and_component_spacing.md`, `rf_acceleration_and_ramp.md`, `injection_straight_and_h_minus_injection.md`, `booster_tunnel_and_footprint.md`, `space_charge_apertures_and_beam_parameters.md`: the physical limits that become the bounds of an optimization (field, gradient, spacing, RF length, injection length, tunnel width, aperture).
- `requirements_checklist.md`: entry page with the kinematics and the per-requirement numbers.
- `madx_reference.md`: MAD-X syntax (elements, sequences, BEAM, TWISS, MATCH, SURVEY, APERTURE, MAKETHIN, errors, orbit correction), units, sign conventions and documented pitfalls. Look there for any command not explained here.
- `machine_parameter_survey.md`: the Main Injector as a machine (3319.419 m, 8.9 to 150 GeV/c, $\gamma_t$ = 21.8); `extraction_and_downstream_requirements.md`: the 8 GeV line and the MI as the customer of the Booster. Here the MI appears only as a MAD benchmark.

## Conventions and notation

- Energies are kinetic unless stated. Proton mass $m_pc^2 = 0.938272$ GeV.
- Magnetic rigidity $B\rho = p/(0.299792458\ \mathrm{GeV}/(\mathrm{T\,m}))$ with $p$ in GeV/c. Note (not in source), arithmetic for the energies used on this page:

| kinetic energy | $p$ (GeV/c) | $B\rho$ (T m) | $\gamma$ | $\beta\gamma$ | $\beta$ |
|---|---|---|---|---|---|
| 0.8 GeV | 1.463296 | 4.8810 | 1.85263 | 1.55956 | 0.841811 |
| 8 GeV | 8.888889 | 29.6501 | 9.52631 | 9.47368 | 0.994475 |
| 400 GeV (Teng example) | 400.9372 | 1337.38 | 427.316 | 427.314 | 0.999997 |

Further energies needed to convert MAD-X dispersion for older benchmarks and injection energies (Note (not in source), same formulas, $m_pc^2$ = 0.93827208816 GeV, the MAD-X constant PMASS [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 35]; $E = T + m_pc^2$, $pc = \sqrt{E^2 - m_p^2c^4}$, $\beta = pc/E$):

| kinetic energy | $E$ (GeV) | $pc$ (GeV) | $\gamma$ | $\beta$ | $1/\beta$ | $B\rho$ (T m) | where it occurs |
|---|---|---|---|---|---|---|---|
| 200 MeV | 1.138272 | 0.644445 | 1.213158 | 0.566160 | 1.766284 | 2.1496 | 1970 Booster injection [booster_1973/01_p001-053] |
| 400 MeV | 1.338272 | 0.954263 | 1.426316 | 0.713056 | 1.402414 | 3.1831 | present Booster injection |
| 600 MeV | 1.538272 | 1.218986 | 1.639473 | 0.792438 | 1.261928 | 4.0661 | PD2 injection [protondriver2_2002/01_ch01-03_layout_optics p. 23] |
| 0.8 GeV | 1.738272 | 1.463296 | 1.852631 | 0.841811 | 1.187916 | 4.8810 | replacement injection |
| 2 GeV | 2.938272 | 2.784437 | 3.131578 | 0.947644 | 1.055248 | 9.2879 | Nagaitsev-Lebedev injection [nagaitsev_lebdev_rcs p. 2-3] |
| 8 GeV | 8.938272 | 8.888889 | 9.526311 | 0.994475 | 1.005556 | 29.6501 | extraction |
| 400 GeV | 400.938272 | 400.937174 | 427.3156 | 0.9999973 | 1.0000027 | 1337.38 | Teng example |
| 450 GeV total energy | 450 | 449.999022 | 479.605 | 0.9999978 | 1.0000022 | 1501.04 | MAD-X Primer SPS example (BEAM ENERGY is total energy) [madx_primer p. 21-23] |

- Normalized quadrupole strength $K_1 = G/B\rho$ in m$^{-2}$, $G = \partial B_y/\partial x$ in T/m; $K_1 > 0$ focuses horizontally. Dipole curvature $h = 1/\rho = B/B\rho$ in m$^{-1}$, bend angle $\theta = hL$. Sextupole $K_2 = B''/B\rho$ with $B'' = \partial^2 B_y/\partial x^2$ (the PD2 source uses the full second derivative [protondriver2_2002/01_ch01-03_layout_optics p. 27, p. 39]).
- Old Fermilab listings (SYNCH) use kG, kG/m and kG m. 1 kG = 0.1 T; 296.5 kG m = 29.65 T m [booster_1973/01_p001-053 p. 14].
- The 1973 Booster report defines a different normalized gradient $k = (1/B_0)\,dB/dx$ (normalized to the dipole field, m$^{-1}$) [booster_1973/01_p001-053 p. 11]. Note (not in source): $K_1 = k\,h = k/\rho$.
- Dispersion $D_x$ is with respect to $\delta = \Delta p/p$, in m. This page quotes all reference dispersions per $\delta$. MAD-X is different: `DX` $= \partial x/\partial p_t$ with $p_t = \Delta E/(p_sc)$, and `DPX` $= (\partial p_x/\partial p_t)/p_s$ [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 22, p. 135]; the manual's pitfall list says that MAD-X dispersion is therefore "divided by the relativistic beta", "annoying for low energy machines" [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 269]. With $p_t \approx \beta_0\delta$ (Ch. 39, eq. 39.10, p. 273), $D_x(\delta) = \beta_0\,$`DX` and $D'_x(\delta) = \beta_0\,$`DPX`. Note (not in source): at 8 GeV `DX` is larger than $D_x$ by the factor $1/\beta_0 = 1.005556$ (0.56 %); at 0.8 GeV by $1/\beta_0 = 1.187916$ (18.8 %), i.e. $D_x$ is 15.8 % smaller than `DX` ($1 - 0.841811 = 0.158$). Earlier versions of this page wrote "16 % at 0.8 GeV"; that is the second form. The script defines exactly this correction (`etax := beta*table(twiss,dx)`) [booster_simplified_madx l. 14 to 16]. The MAD 8.17 printouts of the Main Injector carry the header `delta(p)/p` and do not state the normalization of `Dx`; they print the arc dispersion negative (sign set by the sign of the bend angles in the unprinted input) [main_injector_1994/12_appendix_lattice_files p. 507]. This page quotes their magnitudes.
- Position of a MAD-X TWISS row: the lattice functions are computed "at the end of the element" unless the TWISS attribute CENTRE is given, which computes them at the centre of the element instead [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 133]; S is the position of the end of the element unless CENTRE [same page, column list from Ch. 1]. SURVEY coordinates and SAVEBETA blocks are also at the end of the element (p. 130, p. 137). The SYNCH listings use other conventions (Section 9.2).
- Chromaticity: this page writes $\xi = dQ/d\delta$. MAD-X defines `DQ1` $= \partial Q_1/\partial p_t$ [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 23], which would make $\xi = \beta_0\,$`DQ1`; but for the CHROM option the manual says the chromaticity is the tune difference between DELTAP and DELTAP + $10^{-6}$ divided by $10^{-6}$ (p. 133), a derivative with respect to $\delta$. The manual does not settle which holds (Section 9.2).
- Slip factor: this page uses $\eta = \alpha_c - 1/\gamma^2$ (negative below transition). MAD-X writes $\eta = 1/\gamma^2 - 1/\gamma_t^2$ (eq. 7.3), positive below transition [madx_users_guide/02_ch03-09_control_beam_seqedit p. 60]. The two differ in sign only.
- MAD-X names in capitals (`DX`, `BETXMAX`, `ALFA`) are TWISS or SUMM table columns; MAD-X input is not case sensitive [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 26].
- Momentum compaction $\alpha_c = (\Delta C/C)/\delta = (1/C)\oint D_x/\rho\,ds$; $\gamma_t^2 = 1/\alpha_c$; $\gamma_t^2 < 0$ (imaginary $\gamma_t$) means $\alpha_c < 0$. Slip factor $\eta = \alpha_c - 1/\gamma^2$, negative below transition [alpha_c_tutorial p. 16-17]. SYNCH prints $\gamma_t^2$ ("GAMMA-T SQUARE"), which can be negative [teng_transition_design p. 12].
- Tunes $Q_x, Q_y$ (= $\nu_x, \nu_y$). Phase advances in units of $2\pi$ unless degrees are written.
- "Magnetic length": the length used in the optics model. Physical magnet length is longer (coil ends, end plates); gaps quoted between magnetic lengths are larger than the physical free space [protondriver2_2002/01_ch01-03_layout_optics p. 26].
- Source citations: `[slug p. N]` with the PDF page; for the MAD-X script `[booster_simplified_madx l. N]` with the line number of the 184-line file (line 1 is empty). The MAD-X User's Guide v5.08.01 pages are cited with their PDF page (PDF page = printed page + 2) under the slugs `madx_users_guide/01_...` to `06_...`; the MAD-X Primer (Herr and Sterbini, CERN, 2017) as `[madx_primer p. N]`.

## Short answers for the designer

1. **Optimization formulation that worked** [padidar_lattice_optimization p. 2, 6-9]: minimize the peak beta function $h_b = \max(\max_j\beta_{x,j}, \max_j\beta_{y,j})$ over the element positions, lengths and strengths of a half-cell (32 variables), subject to 55 linear constraints (bounds on lengths and strengths, minimum 0.2 m gaps, straight-section length windows, bend radius $\rho \ge 21.2$ m) and 23 constraints evaluated by the optics code (stability, $\alpha_c \le 5.5\times10^{-3}$, zero dispersion in straights, plus integrable-optics conditions). The ring was built by mirroring the half-cell and repeating the cell 12 times.
2. **Do not start from random lattices.** 0 of 67,810 random points satisfying the linear constraints were feasible, and about 90 % were unstable (no periodic Twiss solution) [padidar_lattice_optimization p. 10]. Start from an expert lattice near feasibility.
3. **Two-stage feasibility search** [padidar_lattice_optimization p. 10-11]: stage 1 minimizes the sum of squared violations of the linear constraints (COBYLA); stage 2 minimizes the sum of squared violations of the code-evaluated constraints (COBYLA), never letting a satisfied constraint become violated, with a cap $\beta_x, \beta_y \le 50$ m. Stage 2 took about 60,000 function evaluations. Starting points with large violations did not converge.
4. **Objective choice hardly matters** [padidar_lattice_optimization p. 15]: $\max\beta$, $\max\beta_x + \max\beta_y$ and $\max(\beta_x+\beta_y)$ gave similar lattices; $\max\beta$ was preferred for interpretability.
5. **Result** [padidar_lattice_optimization p. 16]: peak beta 29.91 m to 17.80 m (40 % lower) in a 53.09 m DBA cell at 8 GeV with $\rho \ge 21.2$ m and $|K_1| \le 1.2$ m$^{-2}$. Every optimum found was a constrained optimum (p. 17). Active at the optimum: one dispersion-matching constraint and two integrable-optics constraints; no bound or linear constraint was active (p. 18).
6. **Precision needed** [padidar_lattice_optimization p. 17-18]: positions, lengths and strengths to about $10^{-3}$ to $10^{-4}$ relative are enough for a physical design; the optics code output was smooth down to changes of about $10^{-10}$ in the variables (p. 10).
7. **Robustness check** [padidar_lattice_optimization p. 17]: random quadrupole errors uniform in $[-10^{-3}, 10^{-3}]$ in $K_1$; $\alpha_c$ and stability were insensitive; tune and phase-advance equalities were broken by almost any error and need tuning.
8. **Mapping to the Booster requirements** (Note (not in source), Section 4): circumference becomes an equality that eliminates one length; 1.4 T becomes $\rho\,\theta_i \le L_i$ with $\rho = 29.650/1.4 = 21.18$ m (same as the paper's 21.2 m); stability is $|\cos\mu| < 1$ in both planes; spacing is a minimum gap; no transition is an upper bound on $\alpha_c$ (0.0110 for $\gamma_t > 9.53$, 0.0055 with the paper's margin) or a requirement $\alpha_c < 0$; RF and injection become lower bounds on dispersion-free drift lengths; the 10 ft tunnel cannot be written in the paper's model; peak beta is the objective.
9. **The MAD-X script in the repository cannot run on its own** [booster_simplified_madx l. 19, 27-30]: it has no elements, no sequence and no `call`; it expects a sequence `booster` and four strength variables from a missing file. Checked against the MAD-X User's Guide (Section 7.9): (a) the line of `*` at l. 46 is not a comment (comments are only `!`, `//`, `/* */` [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 26]) and, since a statement runs to the next `;`, it swallows the `makethin` command of l. 54; (b) `tab;e(` (l. 74, 76) sets `ax0`, `ay0` to the undefined `tab`, which the manual says has value zero (p. 38); (c) undefined `x0, px0, y0, py0, pts` (l. 135-152) are zero for the same reason; (d) `k11dl` (l. 28) is probably a typo for `k1ldl`; (e) `twiss, table=..., file=...` (l. 22, 38, 60): with TABLE given the manual says SELECT column choices are ignored and the full table is written [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 133], so `etax`, `detax` may be missing from the files; (f) `write, table=trackloss` (l. 163) has no `select, flag=trackloss`, and WRITE then writes only the header [madx_users_guide/02_ch03-09_control_beam_seqedit p. 53]; (g) the tracking plot uses `table=track` with `onetable=true`, which per the manual reads files that ONETABLE does not create (p. 121); (h) `: =` written with a blank (14 lines) is not the manual's `:=`.
10. **What the script is good for**: the beam definition at 8 GeV (`ENERGY` is total energy, correct [madx_users_guide/02_ch03-09_control_beam_seqedit p. 59]), the dispersion correction `etax` (mechanism confirmed by the manual's own `sig1 := sqrt(beam->ex*table(twiss,betx))` column example, p. 49), a periodic `twiss` with selected columns, a periodic `match` of tunes and chromaticities with `global` targets and `lmdif` (syntax confirmed [madx_users_guide/05_ch21_ch23_match_aperture p. 144, 149-151]), `makethin`, and a tracking loop [booster_simplified_madx l. 2-183].
11. **Benchmark 1, present Booster period** [booster_1973/01_p001-053 p. 14]: 24 periods of 19.75845 m (474.203 m), combined-function F and D magnets with thin edge lenses. A correct code gives $Q_x = 6.6998$, $Q_y = 6.8000$, $\beta_x = 33.662$ m and $\beta_y = 5.273$ m at mid-F, $\beta_y^{max} = 20.46$ m, $D = 3.189$ m at mid-F and 1.841 m in the long straight, $\gamma_t = 5.4458$. Without the edge focusing one gets $Q_x = 6.939$, $Q_y = 6.665$, $\gamma_t = 5.61$ (Note (not in source), own check). MAD-X with BEAM at 8 GeV must print `DX` = 3.18908/0.994475 = 3.2068 m at mid-F and 1.8516 m in the long straight (at 0.8 GeV: 3.7884 and 2.1874 m) (Note (not in source), Section 10.2).
12. **Benchmark 2, Teng 400 GeV** [teng_transition_design p. 13-16]: FODO cell 59.4868 m with $Q_{cell} = (0.16413848, 0.16464660)$ and $\gamma_t^2 = 204.27$; ring of 6 superperiods with pi-insertions, $Q = (17.77246, 17.81819)$, $\gamma_t^2 = -1811$ (mid-D) or $-4778$ (mid-F). It tests negative $\alpha_c$. The dipoles must be modelled with parallel faces (edge angle $\theta/2$): with sector dipoles the cell tunes swap planes and $\gamma_t^2$ becomes $-578$ and $-768$ (Note (not in source), own check).
13. **Benchmark 3, Nagaitsev-Lebedev cell** [nagaitsev_lebdev_rcs p. 5]: 8.38232 m separated-function FODO cell at 8 GeV. The paper prints only 102 degrees per cell and figure readings ($\beta_{max} \approx 15$ m, $D_{max} \approx 0.6$ m) [nagaitsev_lebdev_rcs p. 4]. Own check: 103.0/101.9 degrees, $\beta_{max} = 14.90/14.92$ m, $D_{max} = 0.593$ m with sector bends. The ring $\gamma_t$ (15.17) cannot be checked from the cell alone.
14. **Benchmark 4, PD2** [protondriver2_2002/01_ch01-03_layout_optics p. 19, 25-29, 40]: 44 doublet cells of 10.777 m, published $Q = (11.747, 8.684)$, $\gamma_t = 13.758$, $\beta_{max} = (15.141, 20.332)$ m, $D_{max} = 2.523$ m. Element positions inside the cell are a reconstruction; own check of the reconstruction gives $Q = (11.751, 8.690)$, $\gamma_t = 13.770$, $\beta_{max} = (15.70, 20.69)$ m, $D_{max} = 2.553$ m. Dipoles must have parallel faces; with sector dipoles $Q = (11.94, 8.44)$.
15. **Three modelling errors the benchmarks reveal**: missing dipole edge focusing (Booster, Teng, PD2 and Chou all depend on it; in MAD-X give the SBEND `E1 = E2 = ANGLE/2`, which the manual states makes a parallel-face magnet [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 77]), the $p_t$ versus $\delta$ normalization of dispersion (MAD-X `DX` is $1/\beta_0$ times $D_x$: 1.0056 at 8 GeV, 1.1879 at 0.8 GeV, 1.7663 at 200 MeV), and comparing a continuous maximum of $\beta$ or $D$ with a maximum taken only at printed element ends (Teng mid-D: printed $D_{max} = 44.53$ m, true $D_{max} = 51.69$ m inside normal cells that were not printed).
16. **Row location when comparing tables** (Section 9.2): MAD-X TWISS rows are at the end of each element unless CENTRE [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 133]. Teng's SYNCH printouts are also at element ends [teng_transition_design p. 13]. The 1970 Booster SYNCH listing is not: its row labelled X holds the values at the entrance of X (Note (not in source): proved below by the edge kicks, e.g. $\alpha_x$ changes from -0.01782 (row "EF") to -0.04700 (row "F") $= -0.01782 - 33.67302\times0.00086636$). So SYNCH row $i$ corresponds to the MAD-X row of element $i-1$.
17. **ALFA and GAMMATR** are the SUMM-table momentum compaction and transition gamma [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 23]; read them with `table(summ,alfa)`, `table(summ,gammatr)` (p. 135; [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 32]). The manual gives no formula, no sign convention, and does not say what GAMMATR is when $\alpha_c < 0$ or whether ALFA is per $\delta$ or per $p_t$. In the Primer output ALFA = 1.6807003e-3 and GAMMATR = 24.3924182 = $1/\sqrt{\mathrm{ALFA}}$ [madx_primer p. 22-23]. Compare ALFA (with its sign), not GAMMATR, for the Teng benchmark ($\alpha_c < 0$); test ALFA at 0.8 and 8 GeV on the Booster benchmark to fix the convention (Section 9.2).
18. **Benchmark 0, MAD-X itself** [madx_primer p. 19-24]: the Primer's SPS example (6912 m, 108 FODO cells of 64 m, thin bends, 450 GeV total energy) has a complete input and printed MAD-X output: Q1 = 26.58, Q2 = 26.62, DQ1 = -33.5615573, DQ2 = -33.5984800, ALFA = 1.68070033e-3, GAMMATR = 24.3924182, BETXMAX = 107.544319 m, BETYMAX = 107.497305 m, DXMAX = 2.5680113 m, DXRMS = 1.93043783 m. Reproducing it checks the installation (the Windows binary in the repository has not been run for this wiki).
19. **MATCH can carry most of the Eldred-Padidar formulation** (Section 4.1 to 4.6): VARY with LOWER/UPPER for the variables and their bounds [madx_users_guide/05_ch21_ch23_match_aperture p. 147]; deferred expressions (`:=`) for the equality constraints that eliminate variables [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 38]; CONSTRAINT with `<`, `>` or `=` at a RANGE for dispersion-free straights and beta caps (p. 148); GLOBAL for tunes and chromaticities (p. 149); USE_MACRO with `CONSTRAINT, EXPR=` for anything computable from tables, such as `table(summ,alfa)`, gaps between elements, or $\beta_x = \beta_y$ at a marker (p. 153-155). MATCH minimises a weighted sum of squares (p. 150), so the peak-beta objective must enter as a constraint or a low-weight target, i.e. a penalty method; LMDIF, MIGRAD and JACOBIAN use numerical derivatives, SIMPLEX does not (p. 151-152). The nonsmooth max objective and COBYLA/manifold-sampling steps of the paper need an external loop that writes the variables, runs MAD-X and reads the TFS output.
20. **What the references still do not give**: the TRACK chapter of the manual (attributes `update`, `recloss`, `maxaper`, `ffile`, the `tr$macro` turn macro) is not in the wiki; the manual does not document what TWISS prints when no periodic solution exists [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss, Caveats], whether `BETXMAX` is a maximum over table rows or a continuous maximum, or whether `: =` with a blank is accepted.
21. **Benchmark 5, Main Injector 90 degree FODO arc cell** [main_injector_1994/12_appendix_lattice_files p. 509, 530-531]: half-cell 17.2886 m between quadrupole centres, two 6.096 m dipoles per half-cell bending 0.0208515 rad each (0.041703 rad per half-cell), placed symmetrically 2.369 m from each quadrupole centre with a 0.359 m gap. Quadrupole gradients are not printed: match $K_{1F}$, $K_{1D}$ to the printed arc phase advance per cell (0.2546 / 0.2439, or 0.256 / 0.241 in cell M_628 to M_630), then a correct model must give $\beta_x \approx 58$ m at F, $\beta_y \approx 60$ m at D, $\beta \approx 10$ m at the other quad, $|D| \approx 1.83$ m at F and 0.88 m at D within about 3 % (the arc is not exactly periodic). It is insensitive to the dipole edge model (edge lens $3.6\times10^{-5}$ m$^{-1}$ against $8\times10^{-2}$ m$^{-1}$ per quadrupole), so it isolates quadrupole and dispersion modelling. Thin-lens check at 90 degrees: 59.0 / 10.1 m, $D$ 1.95 / 0.93 m [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 14, Note].
22. **Benchmark 5b, 8 GeV line 90 degree cell** [main_injector_1994/12_appendix_lattice_files p. 536]: 30.022 m cell, two 6.071 m B2 dipoles of 0.03842 rad per half-cell with printed entrance and exit positions; printed $\beta$ = 50.70 / 8.78 m, $D$ = 3.114 to 3.126 / 1.511 m, phase advance 0.250 / 0.252 per cell; gradients not printed. Thin-lens 90 degree check: 51.25 / 8.79 m, 3.12 / 1.49 m.
23. **Circumference convention**: the MI Twiss "total length" 3319.390644 m and the survey arc 3319.418686 m differ by 0.028042 m, which equals the sum of arc minus chord, $\rho\theta^3/24$, over the 344 dipoles to the last digit (own arithmetic, Section 15.4). The design circumference (3319.419 m = 7 x 474.203 m) is the arc length [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9]. A code that sums chord lengths of rectangular bends under-reports the orbit length; for a Booster-size ring with 1.4 T dipoles the difference is of order 0.1 m (Section 15.4).
24. **Booster extraction optics in a 1994 MAD file**: the 8 GeV line starts at element BOOSTER with $\beta_x$ = 6.270 m, $\alpha_x$ = 0.174, $|D_x|$ = 1.841 m, $D_x'$ = 0.087, $\beta_y$ = 20.060 m, $\alpha_y$ = 0.050 [main_injector_1994/12_appendix_lattice_files p. 535]; the $|D|$ equals the 1970 SYNCH long-straight value 1.84140 m and the betas are those of a point about 1 m from the straight centre (Section 10.4).
25. **MAD 8.17 output (Main Injector, 1994).** The Main Injector handbook prints output of the older program MAD 8.17 (1994); its Twiss summary lists total length, `alfa` (= $1/\gamma_t^2$, checked), `gamma(tr)`, `Qx`, `Qy`, `Qx'`, `Qy'`, `betax(max)`, `betay(max)`, `Dx(max)`, `Dx(r.m.s.)` [main_injector_1994/12_appendix_lattice_files p. 529]; the MAD-X equivalents are ALFA and GAMMATR in the SUMM table (short answer 17, Section 8.3).

## Part A. Optimization

## 1. The Eldred-Padidar optimization problem

### 1.1 The ring that was optimized

Source: J. S. Eldred (Fermilab), J. Larson (Argonne), M. Padidar (Argonne, Cornell), E. Stern (Fermilab), S. M. Wild (Argonne), "Derivative-Free Optimization of a Rapid-Cycling Synchrotron", arXiv:2108.04774v1 [math.OC], 2021 [padidar_lattice_optimization p. 1].

- Purpose: one cell of a proposed 8 GeV Fermilab RCS with nonlinear integrable optics, for a 2.4 MW upgrade after PIP-II [padidar_lattice_optimization p. 1-2]. Energy about 1 to about 8 GeV (PIP-II linac 0.8 GeV in Fig. 1) [p. 3-4].
- Circumference fixed at $C = 637.0468718545753$ m (chosen to fill the Main Injector) [p. 3, 7]. 12 identical cells; going from fewer cells to 12 improved the integrable-optics performance with space charge by more than a factor of 2 [p. 3]. Note (not in source): cell length $C/12 = 53.087$ m, half-cell $C/24 = 26.544$ m.
- Each cell: two double-bend achromat (DBA) arcs separating two dispersion-free straights of unequal length [p. 4, Fig. 2]:
  - centre straight ("RF straight"): RF cavities, injection chicane, extraction septa, collimators; a quadrupole doublet carries the beam through it;
  - outer straight: nonlinear-optics insert (NL insert); at least a quadrupole triplet matches into it with equal beta functions, a fourth quadrupole gives freedom between phase advance, chromaticity and peak beta;
  - each arc: a quadrupole triplet between two dipoles.
- Engineering limits [p. 4]: dipole $\rho \ge 21.2$ m ("1.4 T at 8 GeV", comparable to Main Injector dipoles at 120 GeV); quadrupole $|K_1| \le 1.2$ m$^{-2}$ (pole radius and pole field comparable to the Main Injector at 120 GeV); minimum 0.2 m between magnetic elements for copper coil windings and vacuum flanges. Note (not in source): at 8 GeV, $B = 29.650/21.2 = 1.399$ T and $G = 1.2 \times 29.650 = 35.6$ T/m.
- Why peak beta is the objective [p. 4, citing Eldred-Lebedev-Valishev]: beam size scales as $\sqrt{\beta\varepsilon}$ (dispersion neglected), so peak $\beta$ sets the round beam-pipe aperture; magnet size scales as aperture squared (transversely, return flux) or cubed (longitudinally, same integrated field); at fixed aperture a smaller $\beta$ allows a proportionally larger emittance, which weakens space charge.
- Why $\alpha_c < 5.5\times10^{-3}$ [p. 3]: "necessary to avoid a loss of longitudinal focusing when accelerating the beam from ≈1 GeV to ≈8 GeV". Note (not in source): $1/\sqrt{5.5\times10^{-3}} = 13.5 > \gamma(8\ \mathrm{GeV}) = 9.53$; at 8 GeV $\eta = 5.5\times10^{-3} - 1/9.526^2 = -5.5\times10^{-3}$, so the bound keeps $|\eta| \ge 5.5\times10^{-3}$ at extraction.
- Why dispersion-free straights [p. 3]: removes transverse-longitudinal coupling from RF focusing; simplifies injection and extraction optics.
- Optics code: Synergia (C++ with Python bindings, MPI/OpenMP), single-particle linear optics only, collective effects switched off; optics functions from the one-turn map obtained by automatic differentiation of tracked coordinates (CHEF) [p. 5-6]. The optimizer passes a candidate to a Python script that builds the beamline, runs the optics and returns a dictionary of the needed quantities [p. 6].
- The RF insert and NL insert are not simulated; they are drifts that occupy space [p. 6].

### 1.2 Decision variables

The ring is a half-cell (1/24 of the ring) mirrored once into a cell, repeated 12 times [padidar_lattice_optimization p. 6]. Element order in the half-cell, fixed (eq. 2, p. 6):

$$(n, q, q, q, q, d, q, q, q, d, q, q, r)$$

$n$ = NL insert, $q$ = quadrupole (9: Q1 to Q9), $d$ = dipole (2: D1, D2), $r$ = RF insert. For element $i$ of type $e$: position $x_{e,p,i}$ (element centre, m), length $x_{e,l,i}$ (m), strength $x_{e,s,i}$ (quadrupole: "scaled focusing strength" in rad/m$^2$, i.e. $K_1$; dipole: bend angle in rad). Element start $x_{e,p,i} - 0.5x_{e,l,i}$, end $x_{e,p,i} + 0.5x_{e,l,i}$ [p. 6].

Decision vector, $n_x = 3n_q + 2n_d + 1 = 32$ (eq. 3, p. 6):

$$\left(x_{q,l,i},\,x_{q,p,i},\,x_{q,s,i}\right)_{i=1}^{9},\;\left(x_{d,l,i},\,x_{d,p,i}\right)_{i=1}^{2},\;x_{d,s,1}$$

i.e. 9 quadrupoles x (length, position, strength) = 27, 2 dipoles x (length, position) = 4, and the bend angle of the first dipole = 1.

### 1.3 Equality constraints used to eliminate variables

[padidar_lattice_optimization p. 6-7]

| eq. | condition | meaning |
|---|---|---|
| (4) | $x_{n,p} - 0.5x_{n,l} = 0$ | NL insert starts at the half-cell start |
| (5) | $x_{q,p,1} - 0.5x_{q,l,1} - (x_{n,p} + 0.5x_{n,l}) = 0$ | NL insert ends at the start of Q1 |
| (6) | $x_{r,p} + 0.5x_{r,l} = C/24$ | fixed circumference |
| (7) | $x_{d,s,1} + x_{d,s,2} = \pi/12$ | ring closure (total bend $2\pi$) |
| (8) | $x_{r,p} - 0.5x_{r,l} - (x_{q,p,9} + 0.5x_{q,l,9}) = 0$ | RF insert starts at the end of Q9 |

Recovered values (p. 7): $x_{n,l} = x_{q,p,1} - 0.5x_{q,l,1}$, $x_{n,p} = 0.5x_{n,l}$; $x_{r,l} = C/24 - x_{q,p,9} - 0.5x_{q,l,9}$, $x_{r,p} = C/24 - 0.5x_{r,l}$; $x_{d,s,2} = \pi/12 - x_{d,s,1}$.

### 1.4 Linear (algebraic) constraints

All lengths in m, quadrupole strengths in m$^{-2}$, angles in rad [padidar_lattice_optimization p. 7-8].

Bounds:
$$0 \le x_{q,l,i} \le 5\ (i = 1..9), \qquad x_{d,l,i} \le 5\ (i = 1, 2),$$
$$-1.2 \le x_{q,s,i} \le 1.2\ (i = 1..9), \qquad \pi/12 - 0.2 \le x_{d,s,1} \le 0.2.$$
The dipole-angle bound is tightened from eq. (7) so that both dipoles bend at most 0.2 rad (p. 7).

Ordering and spacing (p. 8):
$$x_{q,p,1} - 0.5x_{q,l,1} \ge 1 \quad \text{(NL insert at least 1 m per half-cell, i.e. 2 m full)}$$
$$\text{gap}(Q_{i-1}, Q_i) \ge 0.2,\ i = 2..4;\quad \text{gap}(Q4, D1) \ge 0.2;\quad \text{gap}(D1, Q5) \ge 0.2;$$
$$\text{gap}(Q_{i-1}, Q_i) \ge 0.2,\ i = 6, 7;\quad \text{gap}(Q7, D2) \ge 0.2;\quad \text{gap}(D2, Q8) \ge 0.2;\quad \text{gap}(Q8, Q9) \ge 0.2,$$
where gap(A, B) = (start of B) - (end of A).

RF insert length between 3 and 3.75 m per half-cell (full RF straight 6 to 7.5 m), combined with (6) and (8) (eqs. 9-10, p. 8):
$$x_{q,p,9} + 0.5x_{q,l,9} \le C/24 - 3, \qquad -x_{q,p,9} - 0.5x_{q,l,9} \le 3.75 - C/24.$$

Bend radius, $\rho\,\theta_i \le L_i$ with $\rho = 21.2$ m (eqs. 11-12, p. 8):
$$\rho\,x_{d,s,1} - x_{d,l,1} \le 0, \qquad -\rho\,x_{d,s,1} - x_{d,l,2} \le -\rho\pi/12.$$

Count: 19 two-sided bounds, 2 one-sided bounds and 15 other inequalities, $A$ is $55\times32$ (p. 8). Note (not in source): $19\times2 + 2 + 15 = 55$; the 15 are 11 spacing rows plus (9), (10), (11), (12). Variables were rescaled to the unit cube using the smallest box enclosing the polytope $\{Ax \le b\}$ (p. 8).

### 1.5 Constraints evaluated by the optics code

23 constraints, each needs a Synergia call; $c_i \le 0$ means satisfied [padidar_lattice_optimization p. 8-10].

| constraint | definition | tolerance | meaning | applies to a conventional Booster lattice? (Note (not in source)) |
|---|---|---|---|---|
| $c_1, c_2$ (13-14) | $\pm(\lvert\lambda(x)\rvert - 1) - \epsilon_\lambda \le 0$ | $\epsilon_\lambda = 10^{-10}$ | eigenvalue of the one-turn map has modulus 1 in x and y: periodic stable solution | yes (requirement 3) |
| $c_3$ (15) | $\alpha_c(x) - 5.5\times10^{-3} \le 0$ | | low momentum compaction | yes (requirement 6) |
| $c_4, c_5$ (16-17) | $\pm D_{x,\mathrm{rf}}(x) - 10^{-3} \le 0$ | $10^{-3}$ (m, units not printed) | dispersion-free RF straight | yes (RF, injection) |
| $c_6, c_7$ (18-19) | $\pm D_{x,\mathrm{nl1}}(x) - 10^{-5} \le 0$ | $10^{-5}$ | dispersion-free NL insert, start | as a second dispersion-free straight |
| $c_8, c_9$ (20-21) | $\pm D_{x,\mathrm{nl2}}(x) - 10^{-5} \le 0$ | $10^{-5}$ | dispersion-free NL insert, end | same |
| $c_{10}, c_{11}$ (22-23) | $\beta_{y,1} - (1+\epsilon_\beta)\beta_{x,1} \le 0$; $-\beta_{y,1} + (1-\epsilon_\beta)\beta_{x,1} \le 0$ | $\epsilon_\beta = 0.01$ | $\beta_x = \beta_y$ at NL-insert start | no (integrable optics) |
| $c_{12}, c_{13}$ (24-25) | same at NL-insert end | 0.01 | $\beta_x = \beta_y$ at NL-insert end | no |
| $c_{14}, c_{15}$ (26-27) | $(\pi/2 + \Phi_x) \bmod \pi - (\pi/2 + \epsilon_\Phi) \le 0$; $-(\pi/2 + \Phi_x) \bmod \pi + (\pi/2 - \epsilon_\Phi) \le 0$ | $\epsilon_\Phi = 10^{-4}$ rad | T-insert horizontal phase advance a multiple of $\pi$; the $\pi/2$ shift moves the test away from the discontinuity of mod $\pi$ | no |
| $c_{16}, c_{17}$ (28-29) | same with $\Phi_y$ | $10^{-4}$ | T-insert vertical phase advance a multiple of $\pi$ | no |
| $c_{18}, c_{19}$ (30-31) | $\pm(\nu_x - \nu_y) - 10^{-4} \le 0$ | $10^{-4}$ | equal ring tunes | no (a conventional ring wants $\nu_x \ne \nu_y$, see Booster [booster_1973/01_p001-053 p. 10]) |
| $c_{20}, c_{21}$ (32-33) | $-\Psi_{x,y} + 0.2\times2\pi \le 0$ | | NL-insert phase advance at least $0.2\times2\pi$ (IOTA uses $0.3\times2\pi$) | no |
| $c_{22}, c_{23}$ (34-35) | $\pm(C_x - C_y) - 0.1 \le 0$ | 0.1 | equal global chromaticities | no |

Symbols [p. 8-9]: $\lambda$ the relevant eigenvalue of the one-turn map; $D_{x,\cdot}$ horizontal dispersion (units not printed, presumably m); $\beta_{\cdot,1}$, $\beta_{\cdot,2}$ beta at start and end of the NL insert (m); $\Phi$ T-insert phase advance (rad; the T insert is everything outside the NL insert); $\nu$ ring tunes; $\Psi$ NL-insert phase advance (rad); $C_{x,y}$ chromaticities (normalization not stated). The stability constraint was always satisfied at points feasible for all other constraints (p. 9). The source gives no numerical values of the tunes or chromaticities.

The two-sided tolerances on $D$ are tight ($10^{-3}$ m in the RF straight, $10^{-5}$ m in the NL insert). Note (not in source): these tolerances are far below the uncertainty of any benchmark number on this page; they are numerical targets, not physical requirements.

### 1.6 Objectives

$\beta_{x,j}$, $\beta_{y,j}$ = beta values at element index $j$ of the Synergia beamline (eqs. 36-38, p. 12):

$$h_a = \max_j\beta_{x,j} + \max_j\beta_{y,j}, \qquad h_b = \max\{\max_j\beta_{x,j}, \max_j\beta_{y,j}\}, \qquad h_c = \max_j\{\beta_{x,j} + \beta_{y,j}\}.$$

For $\beta \ge 0$: $h_b \le h_c \le h_a$. Kept in nonsmooth form for interpretability [p. 12]. Experts named a low maximum beta as the leading criterion and symmetry of the beta peaks as a second one [p. 11]. All three gave similar beta profiles and similar positions, lengths and strengths; $h_b$ was chosen [p. 15-16].

Note (not in source): $\beta$ is sampled at element boundaries ("element index $j$"). The true maximum inside a quadrupole can be slightly higher; in the Teng benchmark (Section 11) the continuous maximum exceeds the maximum at element ends by up to 0.05 % for 1.07 m long quadrupole slices. A MAD-X objective should use a sliced or interpolated maximum if the quadrupoles are long.

Figure 5 [p. 13]: $h_b$ on a random 2D slice of the variable space near a feasible point, with four regions where different elements carry the maximum ($\beta_{x,48}$, $\beta_{x,180}$, $\beta_{y,111}$, $\beta_{y,158}$). Kinks in the contour lines at region boundaries show the nondifferentiability.

### 1.7 Optimizers and workflow

**Phase one: finding a feasible point** [padidar_lattice_optimization p. 10-11].

1. Random sampling of the linear polytope: convex combinations of polytope vertices (vertex enumeration is tractable because strengths appear only in bounds) and Markov chain Monte Carlo (hit-and-run, Vaidya walk). Result: 67,810 samples, none feasible; about 90 % failed in the simulation (stability $c_1, c_2$ violated); MCMC had an even higher failure fraction (p. 10). Of the 6,182 successfully simulated points (Fig. 3, p. 11, read from figure, approx.): $c_{22}, c_{23}$ satisfied by 6.5 %; dispersion constraints $c_4$ to $c_9$ by 0.52 %; beta matching $c_{10}$ to $c_{13}$ by 0.42 %; $\alpha_c$ ($c_3$) by 0.13 %; NL phase advance by 0.03 %; tune equality and T-insert phase advances never.
2. Start instead from an infeasible expert lattice $e_0$ (built earlier by hand with Nelder-Mead simplex [p. 3]). $e_0$ had 0.1 m instead of 0.2 m gaps at D2-Q7, D2-Q8, D1-Q4, D1-Q5, Q5-Q6, and violated $c_7, c_9, c_{14}, c_{16}, c_{19}$ (p. 10).
3. Stage 1 (COBYLA, Powell's derivative-free linear-approximation method): from $e_0$, minimize $\sum_{i=1}^{55}\max\{A_ix - b_i, 0\}^2$ while keeping satisfied constraints satisfied and not letting violated code constraints become worse than $c_i(e_0)$. Result: point $e_1$ inside the polytope (p. 10-11).
4. Stage 2 (COBYLA): from $e_1$, minimize $\sum_{i=1}^{23}\max\{c_i(x), 0\}^2$ with the same "do not worsen" rules plus all $\beta_x, \beta_y \le 50$ m (nominal, so as not to bias the objective). Found a feasible point in about 60,000 function evaluations (p. 11).
5. Starting points with large violations of the code constraints did not lead to feasible solutions (nonconvexity) (p. 11).
6. The code output is smooth: no visible noise for changes of $x$ larger than about $10^{-10}$ on the unit cube (Fig. 4, p. 10-12).

**Phase two: minimizing peak beta** [padidar_lattice_optimization p. 12-15].

- Quadratic penalty replaces the 78 constraints (eq. 39, p. 12), $[\cdot]_+ = \max\{\cdot, 0\}$, penalty parameter $\alpha$:
$$f(x) = h(\beta(x)) + \alpha\sum_{i=1}^{23}[c_i(x)]_+^2 + \alpha\sum_{i=1}^{55}[A_ix - b_i]_+^2.$$
As $\alpha \to \infty$ solutions converge to a KKT point (p. 12-13). The value of $\alpha$ is not given.
- Minimizer: manifold-sampling trust-region method (Khan, Larson, Wild 2018; Larson, Menickelly, Zhou 2021), which uses the known max-structure of $h$ and builds local interpolation models of each $\beta_j$ (no derivatives available) (p. 12-13).
- Active set of the max approximated by all $j$ with $\beta_j(y) \ge \max_i\beta_i(y) - 10^{-8}$ for past points $y$ within the trust-region radius $\Delta$; this union over past points was needed for performance (p. 13-14).

**Phase three: post-optimality analysis** [padidar_lattice_optimization p. 14-19].

- Nonsmooth KKT conditions with relaxed constraint set $\Omega_\varepsilon = \{x: Ax \le b, c_i(x) \le \varepsilon_i\}$ (eqs. 41-47, p. 14). The Lagrange multipliers $\lambda_i$ give the change of the objective when constraint $i$ is relaxed: $h_b(x) \approx h_b(x_b) - \sum_i\lambda_i^s d^T\nabla c_i(x_b)$ (eq. 53, p. 18).
- Multipliers computed from a least-squares problem over the active constraints and active beta indices (eqs. 48-52, p. 14). In practice: active beta indices are those within $10^{-8}$ of the maximum; active constraints are found by moving along the steepest-descent direction and collecting the constraints that become violated (p. 15).

**Phase four: validation** [padidar_lattice_optimization p. 16-17].

- Tracking of $10^6$ particles for 20,000 turns at the optimum, linear optics only: no loss, emittance stable within 0.1 % (p. 16-17). Beam (Table 1, p. 16): normalized emittance 24.0 mm mrad, $\beta_x = \beta_y = 2.15$ m at the start, rms size 2.34 mm, uniform $\Delta p/p$ width 2.5 %. Note (not in source) from that page: $(2.34\ \mathrm{mm})^2/2.15\ \mathrm{m} = 2.55$ mm mrad and $\times\beta\gamma(8\ \mathrm{GeV}) = 24.1$ mm mrad, so the table emittance is rms normalized and the tracking was at 8 GeV.
- Robustness: quadrupole strengths perturbed by $\xi \sim U([-10^{-3}, 10^{-3}]^{9})$ (about 0.08 % of the strength range); dipole errors not studied because they can be corrected more precisely (p. 17).

### 1.8 Results

**Optimum $x_b$** [padidar_lattice_optimization p. 16]: peak beta 17.80 m (from 29.91 m for the initial lattice, 40 % lower); $x_b$ satisfies all constraints, the initial lattice does not. No table of the optimum is printed; the half-cell below is a pixel digitization of Fig. 7 by the source-page author (read from figure, approx., about ±0.08 m in position and ±0.02 in strength; positive $K$ inferred to be horizontally focusing because $\beta_x$ peaks there):

| element | start (m) | end (m) | length (m) | strength |
|---|---|---|---|---|
| NL insert (half) | 0.00 | 2.15 | 2.15 | drift |
| Q1 | 2.15 | 2.90 | 0.75 | +0.57 m$^{-2}$ |
| Q2 | 3.05 | 4.03 | 0.98 | -0.68 |
| Q3 | 5.01 | 5.91 | 0.90 | +0.82 |
| Q4 | 6.14 | 6.89 | 0.75 | -0.72 |
| D1 | 7.79 | 10.73 | 2.94 | about 0.13-0.14 rad |
| Q5 | 11.78 | 12.84 | 1.05 | +0.70 |
| Q6 | 13.29 | 14.50 | 1.20 | -0.74 |
| Q7 | 15.40 | 16.45 | 1.05 | +0.66 |
| D2 | 17.28 | 20.22 | 2.94 | about 0.13-0.14 rad |
| Q8 | 20.97 | 21.95 | 0.98 | -0.72 |
| Q9 | 22.10 | 22.85 | 0.75 | +0.66 |
| RF insert (half) | 22.85 | 26.54 | 3.69 | drift |

The second half-cell is the mirror image about 26.54 m [padidar_lattice_optimization p. 16, Fig. 7]. Notes (not in source) from the source page: both dipoles about $\pi/24 = 0.1309$ rad, $\rho = 22.5$ m, $B = 1.32$ T at 8 GeV; total dipole length $48\times2.94 = 141$ m; peak $|K_1| \approx 0.82$ m$^{-2}$ = 24 T/m at 8 GeV; RF straight $2\times3.69 = 7.4$ m, NL straight $2\times2.15 = 4.3$ m. Compared with the unoptimized layout (Fig. 2, NL straight about 12.6 m) the optimizer shortened the NL straight to near its lower bound region and moved the arcs outward.

Beta functions at $x_b$ (read from figure, approx., m) [p. 16]: 2.15 at the NL-insert centre in both planes; $\beta_x$ peaks 17.8 at Q3 (s = 5.4 m) and at Q9 / RF start (22.85 m), 13.7 at Q7; $\beta_y$ peaks 11.9 between Q2 and Q3, 12.8 at Q4, 17.8 at Q6 (13.9 m) and at Q8 (21.4 m); $\beta_x$ in the RF straight 17.1 to 17.9. Dispersion (read from figure, approx.): 0 to 7.8 m; peaks 0.37 m and 0.34 m in the arc, minimum 0.24 m at Q6; zero (below about 0.002 m) through the RF straight; positive everywhere (no negative excursion).

Constraint values at $x_b$ (Fig. 8, p. 17, symmetric-log axis, read from figure, approx.): $c_{14} \approx -3\times10^{-9}$, $c_9 \approx -8\times10^{-6}$, $c_7 \approx -1.0\times10^{-5}$, $c_{18} \approx -9\times10^{-5}$, $c_3 \approx -4.9\times10^{-3}$. Note (not in source) from the source page: $\alpha_c \approx 5.5\times10^{-3} - 4.9\times10^{-3} \approx 0.6\times10^{-3}$ (one pixel changes this by about $0.3\times10^{-3}$), $\gamma_t \approx 40$; $D_{x,\mathrm{rf}} \approx 0.95\times10^{-3}$ m (close to its tolerance).

**Active constraints at $x_b$** [p. 18]: $c_9$ (NL-insert dispersion), $c_{14}$ (T-insert phase advance), $c_{18}$ (tune equality). Relaxing $c_9$ gives a small improvement, which "suggests that a redesign of the achromatic bend may allow for smaller peak beta functions". No bound or linear constraint is active. Many integrability constraints are inactive; relaxing all of $c_6$ to $c_{23}$ has a small effect.

**Active beta indices** [p. 18-19]: $\beta_{x,48}$ (outer matching section), $\beta_{x,180}$ (inner quadrupole doublet), $\beta_{y,112}$ (bending section), within $10^{-4}$ of $h_b$. Along the descent direction the three drop by about 0.015 m before $\beta_{y,159}$ (inner doublet) becomes the sole maximum: the optimum is set by a tradeoff between peak $\beta_y$ in the bending section and in the inner doublet (Fig. 12, p. 21: 17.805 to 17.775 m versus 17.789 to 17.793 m, crossing at 17.791 m, read from figure, approx.).

**Sensitivity** (Fig. 11, p. 20, read from figure, approx.): relaxing $c_9$ by $3.5\times10^{-5}$ lowers $h_b$ by about $2\times10^{-5}$ m; relaxing $c_{14}$ or $c_{18}$ by $8\times10^{-5}$ lowers it by about $10^{-3}$ and $6\times10^{-4}$ m. The linear prediction (eq. 53) is accurate to a few $10^{-8}$.

**Robustness** (Fig. 10, p. 17-19): under $10^{-3}$ quadrupole errors, chromaticity matching and NL-centre beta ratio vary most; dispersion constraints span their allowed range and are "easily restored under tuning"; tune equality and T-insert phase advances are violated by almost any error but can be measured and restored; $\alpha_c$ ($c_3$, median $-5\times10^{-3}$, no spread), beta matching at the NL edge, NL phase advance and stability are insensitive. Feasible points tend to be robust; infeasible points show unstable constraint values (p. 17).

**Design remarks** [p. 19]: peak beta could be allowed higher over a contiguous section (inner doublets and RF section) by enlarging the aperture there; the $\beta_x$ peaks in the bending section can rise if the $\beta_x$ peaks at the outer matching section and inner doublet are lowered.

### 1.9 Lessons stated by the source

1. Fix global parameters first: circumference, number of identical cells, bend per half-cell, the element sequence; mirror the half-cell [padidar_lattice_optimization p. 6-7].
2. Write engineering limits as linear constraints ($\rho\theta \le L$, $|K_1|$ bound, minimum gaps, straight-length windows) [p. 4, 7-8].
3. Write optics requirements as code-evaluated constraints with explicit tolerances [p. 8-9].
4. Feasible points are rare: do not sample randomly; start from an expert design and run a staged feasibility search with a beta cap [p. 10-11].
5. Use peak beta as objective [p. 12, 15].
6. After optimizing, find the active constraints and their multipliers to see which requirement limits peak beta [p. 18].
7. Test robustness with $10^{-3}$ quadrupole errors [p. 17].
8. The magnet sequence and the number of cells were fixed by hand ("splitting, merging, transposing and changing the number of cells"); pairing this optimization with an algorithm that chooses cell structures would give a general method; most candidate structures are unstable, incompatible with constraints or ineffective [p. 20].
9. Only linear optics was optimized; space charge, errors other than the quadrupole test, sextupoles and chromaticity correction were not included; a collective simulation is still needed [p. 5, 16, 20].

### 1.10 Inconsistencies in the source

Listed by the source-page author [padidar_lattice_optimization, Caveats]: (a) p. 7 defines code-evaluated constraints as those verifiable "without a Synergia call" (wording error, the opposite is meant); (b) p. 17 calls $c_8, c_9$ the "beam stability criterion" although stability is $c_1, c_2$; (c) Fig. 6 caption calls $h_b$ and $h_c$ minima nearly identical, while the plotted curves differ by up to about 1 m; (d) the NL phase advance implied by Fig. 8 ($c_{20} \approx -1$, $\Psi \approx 2.3$ rad) disagrees with a drift estimate from Fig. 7 ($\pi/2$); (e) Fig. 5 uses $\beta_{y,111}$, $\beta_{y,158}$ and p. 18-19 use $\beta_{y,112}$, $\beta_{y,159}$. No table of the optimum lattice, tunes, chromaticities or $\alpha_c$ is printed.

## 2. Other optimization statements in the references

- Earlier integrable RCS lattices were made with Nelder-Mead simplex plus manual changes [padidar_lattice_optimization p. 3]. Other accelerator optimization methods cited there: simplex, particle swarm, multiobjective genetic algorithms, ML-assisted genetic algorithms; online tuning by model-based, extremum-seeking and Gaussian-process methods [p. 1].
- The MAD-X script in the repository uses MAD-X `match` with `global` tune and chromaticity constraints and the `lmdif` minimizer [booster_simplified_madx l. 26-33] (Section 7).
- The MAD-X matching module: "The minimisers fulfil the constraints in the least-squares sense. The penalty function is the sum of squares of all errors, each multiplied by its weight" [madx_users_guide/05_ch21_ch23_match_aperture p. 150]. Four minimisers: LMDIF ("fast gradient", numerical derivatives, "the fastest minimisation method available in MAD-X"), MIGRAD (gradient), SIMPLEX, JACOBIAN (Newton step with QR or LQ decomposition for over- or under-determined systems) (p. 151-152). The mathematics is in the manual's reference [17], which is not in the wiki. Section 4.1 to 4.6 maps the Padidar formulation onto it.
- The MAD-X Primer matches tunes with two quadrupole families and chromaticities with two sextupole families (`GLOBAL`, `LMDIF, CALLS=10, TOLERANCE=1.0E-21`), a low-beta insertion with four quadrupoles and constraints at two points, and a closed orbit bump with three correctors [madx_primer p. 13-14]. None of these is a lattice optimization in the sense of Section 1.
- Wei's review table of codes lists lattice "Optimization" as available in MAD and MARYLIE only, among UAL, ORBIT, TEAPOT (printed "FTPOT"), MAD, MARYLIE, ACCSIM, SIMPSONS [wei_ring_design/02_p026-050 p. 40].
- PD2 chose module phase advances by hand so that arcs are transparent, and set quadrupole lengths so that only four main-bus magnet types exist [protondriver2_2002/01_ch01-03_layout_optics p. 25-27, 40-41]. Its informal bounds $\beta \le 20$ m, $D \le 2.5$ m [p. 23] are the kind of constraint that enters an optimization.
- The Main Injector design (1994) states its choices as a sequence, not as an optimization [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 13-14, 18]: the site boundary fixes the maximum ring size and so the minimum dipole field; the number and place of straights follow from the ring's functions; $\beta$ is kept small by a short quadrupole spacing (two dipoles per half-cell instead of the Main Ring's four) and 90 degrees per cell; dispersion is kept small by matching every straight so that the maximum anywhere is no larger than in the standard cell; straights are made by omitting dipoles at the regular quadrupole spacing, with dispersion-suppressor half-cells 3/4 as long bending 2/3 as much; the gradient differences between cell types are made by quadrupole length (2.13 / 2.54 / 2.95 m) so that all quadrupoles stay on two buses; each straight gets at least 135 degrees of phase advance for kicker and septum. Note (not in source): in an optimization these are fixed structural choices (the "sequence fixed by hand" of [padidar_lattice_optimization p. 20]) plus two equality constraints (equal gradients on each bus) that reduce the free variables to two quadrupole strengths and the dispersion-suppressor geometry.
- MI correction practice that a lattice search can reuse as a robustness test [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 30-31]: quadrupoles sorted into stronger and weaker halves on the F and D buses (strength-error sigma 24 to 7 units), pairs of strong or weak quadrupoles placed one FODO cell apart, half-integer stop-band correction with two families of 16 trim quadrupoles.
- No other source describes a numerical optimization of a ring lattice. The manual lists sample matching jobs (five-cell phase advance, RMATRIX, transfer line, global tunes and chromaticity, IR8 insertion with upper limits on all beta functions, JACOBIAN beta squeeze, USE_MACRO second-order chromaticity, matching s positions with VLENGTH and with USE_MACRO) in the madx-examples repository; the files are not in the references [madx_users_guide/05_ch21_ch23_match_aperture p. 155-156].

## 3. Constraint values from other references that can serve as bounds

Collected here so that an optimization can be set up from this page; details are on the neighbour pages named.

| quantity | value | source | neighbour page |
|---|---|---|---|
| min bend radius at 8 GeV for 1.4 T | 21.2 m | [padidar_lattice_optimization p. 4] | `magnets_rapid_cycling.md` |
| max $K_1$ | 1.2 m$^{-2}$ (35.6 T/m at 8 GeV) | [padidar_lattice_optimization p. 4] | same |
| max dipole field, max gradient (PD2) | 1.5 T, 10 T/m | [protondriver2_2002/01_ch01-03_layout_optics p. 24] | same |
| min gap between magnetic elements | 0.2 m | [padidar_lattice_optimization p. 4] | `vacuum_chambers_and_component_spacing.md` |
| min gap quad-quad in doublet, quad-dipole, trim-quad | 0.47 m, 0.85 m, 0.19 m | [protondriver2_2002/01_ch01-03_layout_optics p. 24-25] | same |
| F-D magnet gap in present Booster | 0.5 m (vacuum pump connections) | [booster_1973/01_p001-053 p. 10] | `existing_booster_lattice_and_magnets.md` |
| quad-corrector-dipole spacing (Nagaitsev-Lebedev) | 0.2 m quad to corrector, 0.2 m corrector, 0.3 m to dipole, 0.7 m dipole to quad | [nagaitsev_lebdev_rcs p. 5] | same |
| $\alpha_c$ upper bound | $5.5\times10^{-3}$ (paper); $0.011$ for $\gamma_t > 9.5$ (PD2) | [padidar_lattice_optimization p. 3]; [protondriver2_2002/01_ch01-03_layout_optics p. 23] | `transition_energy_and_momentum_compaction.md` |
| lattice-function bounds | $\beta \le 20$ m, $D \le 2.5$ m for 40$\pi$ mm mrad at 600 MeV, $\pm1$ % | [protondriver2_2002/01_ch01-03_layout_optics p. 23] | `space_charge_apertures_and_beam_parameters.md` |
| aperture formula | $A = \sqrt{3\varepsilon_N\beta_{max}/\beta\gamma} + D_{max}\,\Delta p/p + 10$ mm | [protondriver2_2002/01_ch01-03_layout_optics p. 18] | same |
| RF straight length (paper) | 3 to 3.75 m per half-cell | [padidar_lattice_optimization p. 8] | `rf_acceleration_and_ramp.md` |
| RF space for 21 reused Booster cavities (PD2) | 21 x 2.35 m = 49.35 m; 3 per cell if at least 7.05 m between quads | [protondriver2_2002/01_ch01-03_layout_optics p. 24] | same |
| dynamic aperture target | > 3 x 40$\pi$ mm mrad over $\pm1$ % | [protondriver2_2002/01_ch01-03_layout_optics p. 23] | `lattice_design_principles.md` |
| dispersion in RF straight | $\lvert D\rvert \le 10^{-3}$ m (numerical target) | [padidar_lattice_optimization p. 9] | |
| precision of a physical design | $10^{-3}$ to $10^{-4}$ relative | [padidar_lattice_optimization p. 17-18] | |

## 4. Mapping the formulation onto the 10 requirements of master_prompt.txt

Note (not in source): this whole section is an interpretation written for this page. It uses only the formulation of Section 1 and numbers from the sources; the arithmetic is shown.

The table says, for each requirement, which part of an optimization (variable bound, equality, linear inequality, code-evaluated constraint, objective) it becomes, with the number.

| # | requirement (master_prompt.txt) | becomes | number and arithmetic | paper analogue |
|---|---|---|---|---|
| 1 | circumference 474.2 m | equality that eliminates one length per period (like eq. 6) | $N$ identical periods: period length $474.2/N$; $N = 24$ gives 19.758 m (present Booster 19.75845 m [booster_1973/01_p001-053 p. 14]); half-period 9.879 m | eq. (6), $C/24$ |
| 1 | (closure) | equality on bend angles (like eq. 7) | sum of bend angles per period $= 2\pi/N$; $N = 24$: 0.261799 rad | eq. (7) |
| 2 | peak dipole field < 1.4 T | linear inequality $\rho_{min}\theta_i \le L_i$ for every dipole | $\rho_{min} = B\rho(8\ \mathrm{GeV})/1.4 = 29.6501/1.4 = 21.18$ m; total dipole length $\ge 2\pi\times21.18 = 133.1$ m (28 % of 474.2 m) | eqs. (11-12) with 21.2 m |
| 2 | realistic quadrupoles | bound on each $K_1$ | paper $\lvert K_1\rvert \le 1.2$ m$^{-2}$ = 35.6 T/m at 8 GeV; PD2 limit 10 T/m = 0.337 m$^{-2}$; pole-tip field = $G\times r_{pole}$ (see `magnets_rapid_cycling.md`) | bounds on $x_{q,s}$ |
| 3 | stable Twiss in MAD-X | code-evaluated constraint: periodic solution exists in both planes, $\lvert\cos\mu\rvert < 1$ (eigenvalue modulus 1) | MAD-X `twiss` without initial conditions finds the periodic solution [booster_simplified_madx l. 18-22]; expect most random layouts to fail (90 % in the paper) | $c_1, c_2$ |
| 4 | minimum spacing for flanges | linear inequalities: gap between consecutive magnetic elements $\ge g_{min}$ | paper 0.2 m; PD2 0.47 m (quad-quad), 0.85 m (quad-dipole); Booster 0.5 m F-D. Gaps are between magnetic lengths; physical ends need more (see `vacuum_chambers_and_component_spacing.md`) | spacing rows of $A$ |
| 5 | 0.8 to 8 GeV | not a constraint of the linear optics if all magnets ramp together: normalized strengths are energy independent. It enters through (a) the field limits, evaluated at 8 GeV ($B\rho$ = 29.650 T m); (b) apertures and beam size, evaluated at 0.8 GeV ($B\rho$ = 4.881 T m, $\beta\gamma = 1.560$); (c) the dispersion normalization in MAD-X ($\beta$ = 0.842 at 0.8 GeV) | field ratio over the cycle $29.650/4.881 = 6.07$ | paper evaluates at one energy |
| 6 | no transition crossing | code-evaluated upper bound on $\alpha_c$ (or the requirement $\alpha_c < 0$) | strict: $\alpha_c < 1/\gamma_{max}^2 = 1/9.5263^2 = 0.01102$ ($\gamma_t > 9.53$); with the paper's margin $\alpha_c \le 5.5\times10^{-3}$ ($\gamma_t \ge 13.5$); negative $\alpha_c$ also satisfies the requirement (Teng benchmark, Section 11; `transition_free_lattices.md`) | $c_3$ |
| 7 | RF real estate for 20 Hz | linear lower bound on total length of dispersion-free drifts reserved for RF, plus code constraints $\lvert D\rvert \le$ tolerance there | the length comes from the voltage needed at 20 Hz and the voltage per metre of cavity: see `rf_acceleration_and_ramp.md`. The paper's window was 6 to 7.5 m per cell for RF, injection, extraction and collimation together | eqs. (9-10), $c_4, c_5$ |
| 8 | injection straight of at least 8 m | linear lower bound on one drift length $\ge 8$ m (like the NL-insert $\ge 1$ m bound), plus $D = 0$ there | the paper's $x_b$ has a 7.4 m RF straight and a 4.3 m NL straight, so it would fail this bound; the RF window upper bound 3.75 m per half-cell would have to rise to at least 4 m | first spacing row ($\ge 1$ m), $c_6$ to $c_9$ |
| 9 | fits the 10 ft tunnel with aisle | not expressible in the paper's model (no geometry, no transverse magnet size). Needs (a) ring geometry from the bend sequence compared with the existing tunnel centreline, (b) magnet widths from aperture and field, compared with the tunnel width minus aisle (see `booster_tunnel_and_footprint.md`) | a layout with 24 identical periods of 19.758 m and the same bend per period follows the existing 24-sided polygon of survey monuments [booster_1973/01_p001-053 p. 27-28] | none |
| 10 | minimize peak beta | objective $h_b = \max(\max\beta_x, \max\beta_y)$ over all elements (sliced) | present Booster 33.66 m (x), 20.46 m (y) [booster_1973/01_p001-053 p. 14]; PD2 15.14 / 20.33 m [protondriver2_2002/01_ch01-03_layout_optics p. 19]; paper 17.80 m | $h_b$, eq. (37) |

Note (not in source): constraints of the paper that do not apply to the Booster replacement: $c_{10}$ to $c_{23}$ (integrable optics: $\beta_x = \beta_y$ in an insert, T-insert phase advance multiple of $\pi$, $\nu_x = \nu_y$, $C_x \approx C_y$, NL phase advance). The present Booster deliberately uses $\nu_x \ne \nu_y$ (6.7, 6.8) to avoid coupling [booster_1973/01_p001-053 p. 10]. Constraints a conventional ring would add instead: tunes away from low-order resonances (a window on $\nu_x, \nu_y$), aperture constraints from `space_charge_apertures_and_beam_parameters.md`, and possibly a bound on peak dispersion (PD2: 2.5 m).

Note (not in source): a staged agentic workflow that follows the paper:
1. Fix $N$ (number of periods), the element sequence per period and the symmetry (mirror half-period). Start from a lattice known to be stable, for example the present Booster period (Section 10) or the PD2 cell (Section 13), rescaled.
2. Stage 1: satisfy the linear constraints (lengths, gaps, $\rho_{min}$, straight lengths, closure) without calling the optics code.
3. Stage 2: satisfy stability, $\alpha_c$ and the zero-dispersion conditions with MAD-X `twiss`, never making a satisfied constraint worse, with a cap on $\beta$ (the paper used 50 m).
4. Stage 3: minimize peak beta with all constraints as penalties or as hard constraints.
5. Stage 4: report which constraints are active; these are the requirements that limit peak beta.
6. Stage 5: check robustness with $10^{-3}$ quadrupole errors, check off-momentum behaviour at $\Delta p/p = \pm1$ % (PD2 practice, Section 5.2), and re-evaluate at 0.8 GeV for apertures.

### 4.1 Two ways to run the formulation with MAD-X

The Padidar paper used Synergia inside a Python loop [padidar_lattice_optimization p. 5-6]. With MAD-X there are two routes. Statements with a manual citation are what the manual says; the combination into a recipe is Note (not in source).

- **Route A, inside MAD-X**: a `MATCH ... ENDMATCH` block. Variables are VARY statements, targets are CONSTRAINT, GLOBAL and (in `MATCH, USE_MACRO;` mode) `CONSTRAINT, EXPR=...` on any expression; one of four minimisers (LMDIF, MIGRAD, SIMPLEX, JACOBIAN) minimises the weighted sum of squared constraint errors [madx_users_guide/05_ch21_ch23_match_aperture p. 143-155]. Good for: periodic cells, tunes, chromaticities, dispersion-free straights, beta caps, $\alpha_c$ bounds through USE_MACRO. Limits: one least-squares penalty for everything (no hard constraints, no "never worsen a satisfied constraint" rule of Padidar stage 2), no derivative-free trust-region method for a nonsmooth max, no multiplier analysis.
- **Route B, external loop**: an optimizer outside MAD-X (for example COBYLA, as in the paper [padidar_lattice_optimization p. 10-11]) writes the variable values into a file, runs MAD-X in batch (`madx < inputfile` [madx_primer p. 18]), and reads the TFS tables MAD-X writes. Needed for the full Padidar workflow (staged feasibility with "do not worsen" rules, manifold sampling on $h_b$, active-set and multiplier analysis, random sampling), for geometry (SURVEY against the tunnel), and for any constraint that needs several MAD-X runs (two energies, off-momentum).

A practical split (Note (not in source)): use MATCH for local tasks inside one evaluation (rematch tunes after a change, close the dispersion in the straight with two quadrupole families) and the external loop for the global search.

### 4.2 Decision variables and bounds: VARY

| Padidar item [padidar_lattice_optimization p. 6-8] | MAD-X | manual |
|---|---|---|
| quadrupole strengths $x_{q,s,i}$, bounds $\lvert K_1\rvert \le 1.2$ m$^{-2}$ | element defined with a deferred strength `QF1: QUADRUPOLE, L:=lq1, K1:=kq1;`, then `VARY, NAME=kq1, STEP=1.e-6, LOWER=-1.2, UPPER=1.2;` | `:=` needed, `=` freezes the value at declaration [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 38]; VARY attributes NAME, STEP, LOWER, UPPER, SLOPE, OPT [madx_users_guide/05_ch21_ch23_match_aperture p. 147]; element attributes can also be varied directly, `VARY, NAME=QL11->K1` (p. 147) |
| dipole angle $x_{d,s,1}$, bound $\pi/12 - 0.2 \le x_{d,s,1} \le 0.2$ | `MB1: SBEND, L:=lb1, ANGLE:=ang1, E1:=ang1/2, E2:=ang1/2;` (parallel faces) and `VARY, NAME=ang1, LOWER=pi/12-0.2, UPPER=0.2;` | E1 = E2 = ANGLE/2 gives parallel faces [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 77] |
| lengths $x_{e,l,i}$ and positions $x_{e,p,i}$ | lengths: `L:=lq1` as above; positions: `AT:=pq1` in a sequence with REFER=centre (default), so AT is the element centre as in the paper | default REFER is centre [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 110]. That AT can hold an expression is implied by FLATTEN, which "discards the user expression" of AT, and by the option KEEP_EXP_MOVE [madx_users_guide/02_ch03-09_control_beam_seqedit p. 45, 64-65]. Whether a changed AT or L reaches the expanded sequence without a new USE is not stated; the manual's example list has "matching s positions using the VLENGTH flag, and using USE_MACRO" (p. 156), files not in the wiki. Note (not in source): put `USE` inside the USE_MACRO macro, or vary positions only in Route B, and check that the drift lengths in the TWISS table change |
| rescaling to the unit cube | STEP sets the initial step per variable; "if absent, MAD-X tries to find a step, but this may not always work" | p. 147 |

Rules for bounds [madx_users_guide/05_ch21_ch23_match_aperture p. 147, 152]: if a value leaves its limits it is reset inside and a message is printed; after more than 20 such rescalings the match stops and the variable must be removed or its limits changed. With JACOBIAN, STRATEGY=3 a variable that leaves its limits is excluded and a new solution is searched while keeping at least as many variables as constraints. SLOPE=+1 or -1 (JACOBIAN only) lets a variable only increase or only decrease. After matching all varied parameters keep the value from the last successful iteration (p. 147).

### 4.3 Equality constraints that eliminate variables (eqs. 4 to 8)

Write the eliminated quantities as deferred expressions of the free ones, so that they follow every VARY step (Note (not in source); `:=` semantics [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 38]):

```
lnl  := pq1 - 0.5*lq1;            ! eq. (4)-(5): NL insert fills the half-cell start up to Q1
lrf  := circ/24 - pq9 - 0.5*lq9;  ! eq. (6), (8): RF insert from the end of Q9 to C/24
ang2 := pi/12 - ang1;             ! eq. (7): total bend 2*pi over 24 half-cells
```

Circular deferred definitions are an error (`a := b + 2; b := a*b;`) [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 39]. For the Booster replacement replace `circ/24` and `pi/12` by $474.2/(2N)$ and $\pi/N$ for $N$ periods mirrored about their centre. Check the closure after each TWISS with `table(summ,length)` (LENGTH, m [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 23]) and, for the geometry, with SURVEY on the thick sequence (p. 130-131). The sequence editor command REFLECT inverts the order of the elements of a sequence [madx_users_guide/02_ch03-09_control_beam_seqedit p. 65]; it can produce the mirror image of a half-period (syntax on `madx_reference.md`). Note (not in source): with positions as variables it is simpler to write the second half-period with positions $L_{period} - $ AT of the first half.

### 4.4 Linear inequality constraints (gaps, straight lengths, bend radius)

Bounds on single variables go into VARY LOWER/UPPER. Inequalities between variables (gaps $\ge 0.2$ m, $\rho_{min}\theta \le L$, straight-length windows) need `MATCH, USE_MACRO;` and expression constraints [madx_users_guide/05_ch21_ch23_match_aperture p. 153-154]:

```
CONSTRAINT, EXPR= "(pq2 - 0.5*lq2) - (pq1 + 0.5*lq1) > 0.2";  ! gap Q1-Q2 >= 0.2 m
CONSTRAINT, EXPR= "21.18*ang1 < lb1";                        ! rho_min*theta <= L, 1.4 T at 8 GeV
CONSTRAINT, EXPR= "lrf > 4.0";                                ! injection half-straight >= 4 m (8 m full)
```

(Note (not in source): example statements built from the documented form `CONSTRAINT, expr= "lhs < | = | > rhs"`, not copied from the manual.) In MATCH these are penalties in the sum of squares, not hard constraints; give them a large `weight=` (the CONSTRAINT command accepts `weight=` in this mode, p. 153). The paper's Stage 1 (satisfy the 55 linear constraints) needs no optics call at all and is faster in the external driver.

### 4.5 Constraints evaluated by the optics code ($c_1$ to $c_{23}$) and the objective

| Padidar constraint [padidar_lattice_optimization p. 8-10] | MAD-X form | remarks |
|---|---|---|
| $c_1, c_2$ stability | a periodic TWISS (no initial values) or `MATCH, SEQUENCE=...;` without BETA0, which enforces periodic conditions [madx_users_guide/05_ch21_ch23_match_aperture p. 144; madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 135] | the manual does not say what TWISS prints when the one-turn map is unstable (04 page, "No stable solution"). Note (not in source): in Route B treat a run with no SUMM values as infeasible; with `TWISS, RMATRIX` the one-turn map is stored per element (p. 133), and $\lvert$RE11 + RE22$\rvert < 2$, $\lvert$RE33 + RE44$\rvert < 2$ (trace $= 2\cos\mu$ for an uncoupled period) gives a margin to the stability edge that can be constrained |
| $c_3$: $\alpha_c \le 5.5\times10^{-3}$ | USE_MACRO: `CONSTRAINT, EXPR= table(summ,alfa) < 5.5e-3;` after a macro that runs TWISS | GLOBAL has no $\gamma_t$ or $\alpha_c$ attribute (p. 149-150); whether ALFA is per $\delta$ or per $p_t$ is not documented (Section 9.2); for no transition crossing at 8 GeV the bound is $\alpha_c < 0.01102$ |
| $c_4$ to $c_9$: $D = 0$ in straights | `CONSTRAINT, SEQUENCE=seq, RANGE=mrf, DX=0, DPX=0;` at a marker `mrf` in the straight | p. 148-149. Zero is zero in both normalizations, but a tolerance on $D_\delta$ of $10^{-3}$ m is $10^{-3}/\beta_0$ m on `DX`. Default weights DX 10, DPX 100 (Table 21.1, p. 151) |
| $c_{10}$ to $c_{13}$: $\beta_x = \beta_y$ at NL insert ends | USE_MACRO: `CONSTRAINT, EXPR= table(twiss,mnl1,betx) = table(twiss,mnl1,bety);` or a user variable `MVAR1 := table(twiss,betx) - table(twiss,bety);` selected as a TWISS column and constrained `MVAR1=0` | MVAR1 to MVAR4 [madx_users_guide/05_ch21_ch23_match_aperture p. 149]; `table(twiss,element,column)` gives the value at the first row with that name; a name not found is a fatal error, unnamed drifts cannot be found [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 32-33] |
| $c_{14}$ to $c_{17}$: phase advance of a section a multiple of $\pi$ | USE_MACRO: `CONSTRAINT, EXPR= table(twiss,mend,mux) - table(twiss,mstart,mux) = 0.5*k;` | MUX is in units of $2\pi$ [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 22], so a multiple of $\pi$ is a multiple of 0.5 |
| $c_{18}, c_{19}$: $\nu_x = \nu_y$ (not wanted for the Booster) | `GLOBAL, SEQUENCE=seq, Q1=..., Q2=...;` with the chosen working point | GLOBAL attributes are targets (p. 149-150; LHC example `DQ1=QPRIME`, p. 154) |
| $c_{20}, c_{21}$: NL phase advance $\ge 0.2\times2\pi$ | `CONSTRAINT, EXPR= ... > 0.2` on a MUX difference | same units |
| $c_{22}, c_{23}$: chromaticities | `GLOBAL, DQ1=..., DQ2=...;` or `table(summ,dq1)` | DQ1 is $\partial Q/\partial p_t$ by the definition on p. 23, but see Section 9.2 |
| Stage-2 cap $\beta \le 50$ m | `CONSTRAINT, SEQUENCE=seq, RANGE=#s/#e, BETX<50, BETY<50;` | range constraints with `<` (p. 148); `#S`, `#E` are the start and end of the used sequence [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 104]; if an element has two constraints the last one wins, so give a range limit first and point targets after it (p. 148) |
| objective $h_b = \max(\max\beta_x, \max\beta_y)$ | Route A: `CONSTRAINT, EXPR= table(summ,betxmax) < bcap;` and the same for `betymax`, lowering `bcap` in steps until the match fails; or a low-weight target `CONSTRAINT, weight=0.01, EXPR= table(summ,betxmax) = 0;`. Route B: read BETXMAX, BETYMAX from the TFS header, or the maximum of the BETX, BETY columns | BETXMAX, BETYMAX are "largest $\beta_x$, $\beta_y$" in SUMM [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 23]; whether they include points inside elements is not stated. To sample inside long elements use `SELECT, FLAG=interpolate, SLICE=n` (p. 142) and take the maximum of the table columns |

Penalty form. The manual states in words that the penalty is "the sum of squares of all errors, each multiplied by its weight" (p. 150). The source page writes it as $F = \sum_i w_i(f_i - t_i)^2$ and notes that the exact form is not printed. The Padidar penalty is $f = h + \alpha\sum[c_i]_+^2 + \alpha\sum[A_ix - b_i]_+^2$ (eq. 39) [padidar_lattice_optimization p. 12]. Note (not in source): MATCH with a target $h \to 0$ minimises $w_0h^2 + \sum w_i r_i^2$ instead, where $r_i$ is the constraint error; the weights play the role of $\alpha$, and the objective enters squared. The manual does not say whether an inequality constraint contributes zero when satisfied; check in the MATCH printout. Default weights: BETX, BETY 1; ALFX, ALFY, MUX, MUY 10; DX, DY 10; DPX, DPY 100; Q1, Q2 10; DQ1, DQ2 1; MVARi 10 (Table 21.1, p. 151). Change them with WEIGHT and GWEIGHT (p. 150).

Choice of minimiser [madx_users_guide/05_ch21_ch23_match_aperture p. 151-153]:

| minimiser | defaults | what the manual says | fit to the Padidar problem (Note (not in source)) |
|---|---|---|---|
| LMDIF | CALLS 1000, TOLERANCE 1e-6 | fast gradient, numerical derivatives, fastest | tune, chromaticity, dispersion closure; poor on the nonsmooth max of $\beta$ |
| MIGRAD | CALLS 1000, TOLERANCE 1e-6, STRATEGY 1 | gradient, numerical derivatives of the sum of squares | same as LMDIF |
| SIMPLEX | CALLS 1000, TOLERANCE 1e-6 | simplex method | derivative-free; closest to the Nelder-Mead used for the paper's expert lattice [padidar_lattice_optimization p. 3]; slow with 30 variables |
| JACOBIAN | CALLS 30, TOLERANCE 1e-6, REPEAT 1, STRATEGY 3 | Newton step; QR or LQ decomposition for over- or under-determined systems; COOL, BALANCE, RANDOM transformations; BISEC (e.g. 6) lowers the chance of diverging but raises the chance of a local minimum | handles more variables than constraints (32 variables, few optics constraints) and drops variables that hit their limits |

The script's `lmdif, tolerance = 1.e-12` is within the documented attributes [booster_simplified_madx l. 32]. ENDMATCH "terminates the matching section and deletes all tables related to the matching run" (p. 144); run TWISS again afterwards (the script does, l. 36-38). The old SLOW procedure is needed for some parameters ("check with SLOW if in doubt about a matching result") [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 270].

### 4.6 Route B: running MAD-X from an external optimizer and reading TFS tables

Facts from the manual and the Primer:
- Input: `CALL, FILE="filename";` inserts a file at that point; files can CALL others to any depth [madx_users_guide/02_ch03-09_control_beam_seqedit p. 50]. A driver can write a file of `name = value;` lines and CALL it before the lattice file. Batch run: `madx < inputfile` [madx_primer p. 18].
- Output: all MAD-X tables are TFS text files. Descriptor lines start with `@`, column-name line with `*`, format line with `$`, data lines with two blanks, columns separated by one blank; floats are written `%le` as `%-18.10g`, i.e. 10 significant digits [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 115, example p. 139]. The TWISS file header carries the SUMM quantities as descriptors (`@ LENGTH`, `@ ALFA`, `@ GAMMATR`, `@ Q1`, `@ Q2`, `@ DQ1`, `@ DQ2`, `@ DXMAX`, `@ BETXMAX`, `@ BETYMAX`, `@ DXRMS`, ...) together with the BEAM data (`@ MASS`, `@ ENERGY`, `@ PC`, `@ GAMMA`) [madx_primer p. 23]. Output formats can be changed with `SET, FORMAT=...` (default "10d", "18.10g", "-18s"), which applies to SAVE, SHOW, VALUE and TABLE output [madx_users_guide/02_ch03-09_control_beam_seqedit p. 45].
- Select columns with `SELECT, FLAG=twiss, COLUMN=...;` and do not give TABLE= on the TWISS command if the selection matters (p. 133, see error E5 in Section 7.9). User-defined columns are written if listed in the SELECT [madx_users_guide/02_ch03-09_control_beam_seqedit p. 49].
- `TWISS, TOLERANCE` (default $10^{-6}$) is the closed-orbit tolerance, not an optics precision [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 133].
- Random numbers: `EOPTION, SEED=...` (default 123456789; the seed is shared with TRACK and COPTION) [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 182]. Pin it in every robustness study.
- Errors for the robustness test: `SELECT, FLAG=ERROR, CLASS=quadrupole; EFCOMP, ORDER=1, DKN={0, dk1l};` where DKN is the absolute integrated error $\int\Delta K\,ds$ in m$^{-i}$ (p. 180); any later USE destroys the assigned errors (p. 176). Note (not in source): the paper's errors were additive on $K_1$, uniform in $[-10^{-3}, 10^{-3}]$ m$^{-2}$ [padidar_lattice_optimization p. 17]; in MAD-X the simplest equivalent is to add `1e-3*(2*ranf()-1)` to each strength variable in the driver, or `DKN={0, L*1e-3*(2*ranf()-1)}` with the quadrupole length L.
- Energy: issue a second BEAM command with the new ENERGY to change energy; dependent quantities are recomputed [madx_users_guide/02_ch03-09_control_beam_seqedit p. 60]. Normalized strengths (K1, ANGLE) do not change, so the optics is the same except the $p_t$-normalized columns (`DX`, `DPX`, maybe `DQ1`, `ALFA`).

Notes (not in source) for the driver:
- Resolution: with 10 significant digits in the TFS files, finite differences of the output below about $10^{-9}$ relative are noise; the paper found the Synergia output smooth down to $10^{-10}$ on the unit cube [padidar_lattice_optimization p. 10]. Raise the output precision with SET, FORMAT if a derivative-based method is used.
- Failure: the manual does not say how MAD-X reports an unstable period. Treat a missing or empty TWISS file, or a missing `@ Q1` descriptor, as "unstable" ($c_1, c_2$ violated) and verify on a deliberately unstable cell (for example the Booster benchmark with both $K_1$ multiplied by 3) what the binary actually prints.
- Use `option, verify;`: it "issues a warning if an undefined variable is used" [madx_users_guide/02_ch03-09_control_beam_seqedit p. 45]; undefined variables are otherwise silently zero [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 38], which hides misspelt variable names (error E1 in Section 7.9).
- Read element ends (MAD-X rows are at element ends, Section 9.2); for the peak-$\beta$ objective add interpolation points inside long quadrupoles and dipoles.

## 5. Validation practice in the references

### 5.1 Codes named in the sources and what they were used for

| code | used for | source |
|---|---|---|
| SYNCH | linear lattice functions, tunes, $\gamma_t$ of the 1970 Booster design and of Teng's 400 GeV example; prints $\gamma_t^2$ (modified by J. MacLachlan to print $\gamma_t^2$) | [booster_1973/01_p001-053 p. 14]; [teng_transition_design p. 12-16] |
| Synergia (with CHEF one-turn maps) | linear optics inside the optimization loop; also space-charge simulation (switched off there) | [padidar_lattice_optimization p. 5-6]; PIP-II tune footprints [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 89] |
| OptiM | lattice functions of the Nagaitsev-Lebedev RCS (file RCS_withFoil_Inj.opt, 2009) | [nagaitsev_lebdev_rcs p. 4] |
| MAD (format) | PD2 and its alternatives; files were posted at http://www-bd.fnal.gov/pdriver/8GEV (not part of the references) | [protondriver2_2002/01_ch01-03_layout_optics p. 40] |
| MAD | J-PARC beam transport lines: optics, extraction-angle error, field non-uniformity tolerance ($5\times10^{-4}$ bends, $2\times10^{-3}$ quads) | [jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport p. 216] |
| MAD-X | the repository script; the User's Guide v5.08.01 (CERN, 2023) and the Primer (CERN, 2017) are in the references, the Primer with a worked SPS example and its printed output (Section 9.3) | [booster_simplified_madx]; [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 1]; [madx_primer p. 1, 19-24] |
| MAD (version 8.17) | Main Injector ring Twiss and survey (run 9 Sep 1994, beam line `MI_19`) and Booster-to-MI 8 GeV line (run 13 May 1994); the only printed MAD output in the references | [main_injector_1994/12_appendix_lattice_files p. 507, 529-530, 535] |
| MAD (Grote, Iselin, CERN/SL/90-13(AP)) | MI 120 GeV resonant slow-extraction tracking with second-order transfer matrices, orbit correction with MICADO | [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 107-108] |
| MAD | correction algorithms on an approximate ring (7 regular + 12 dispersion-suppressor cells) built to mimic the 8 GeV permanent-magnet line; field-error studies of beamlines | [main_injector_1994/02_sec2.4_beamlines_transfers p. 55-56] |
| TEAPOT (thin-element tracking, Schachinger and Talman 1987) | MI dynamic aperture, closed orbit and beta-beat studies with measured multipoles | [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 26, 46] |
| SAD | J-PARC main ring optics and closed-orbit correction | [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 240]; [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 257] |
| COSY INFINITY | fringe fields and dynamic aperture with an 8th-order map (J-PARC RCS and MR) | [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 130-131]; [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 247] |
| DIMAT | tracking check of an analytic $\gamma_t$ formula for missing-magnet lattices | [gupta_transition_design p. 2] |
| TRANSPORT | Booster 200 MeV transfer line; J-PARC transport lines | [booster_1973/03_p098-122 p. 105]; [jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport p. 216] |
| STRUCT, MARS | collimation tracking and radiation transport | [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 149-151]; [protondriver2_2002/04_ch06-12_loss_injection_civil] |
| ORBIT, SIMPSONS, ACCSIM, UAL | space-charge tracking | [nagaitsev_lebdev_rcs p. 20]; [wei_ring_design/02_p026-050 p. 40] |

Wei's code table [wei_ring_design/02_p026-050 p. 40] for MAD: accepts MAD elements, has errors, tracking by Lie algebra, third-order mapping, Twiss analysis, lattice optimization, orbit correction; no H- painting, no fringe-field maps, no space charge, no impedance, no collimator model.

### 5.2 Checks done in the references beyond a periodic Twiss

- **Off-momentum optics** (PD2) [protondriver2_2002/01_ch01-03_layout_optics p. 30]: chromaticity, $\gamma_t$, max beta and max dispersion as functions of $\Delta p/p$ from -2 % to +2 % after chromaticity correction (read from figure, approx.: $\gamma_t$ 13.64 to 14.42; $\beta_{x,max}$ 15.1 to 18.4 m; $D_{max}$ 2.42 to 3.23 m). Closed-orbit estimates based on $D(\Delta p/p = 0)$ should be increased by about 12 % at $\Delta p/p = 1$ %. In MAD-X: `TWISS, DELTAP=-0.02:0.02:0.005;` (range form) [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 132]; the output `DX` and the Ch. 37/38 off-momentum conventions are discussed in Section 9.2 c.
- **Off-momentum optics** (Chou) [chou_rcs p. 2]: at $\pm1$ %: $\Delta\nu < 0.005$, $\Delta\beta < 0.4$ m, $\Delta D < 0.14$ m, $\Delta\gamma_t < 0.4$.
- **Dynamic aperture by tracking** (PD2) [protondriver2_2002/01_ch01-03_layout_optics p. 31]: launch at $(x, y)$ with $x' = y' = 0$; if the particle does not survive $10^5$ turns (the figure legend says 10,000), reduce $y$; record $(x, y_{max})$; decrease $x$ and repeat to $x = 0$; convert to normalized emittances with the lattice functions at the launch point; scan the interior to exclude isolated stable islands. Model: dipoles, quadrupoles, chromaticity sextupoles only; result is an upper bound. Result at 600 MeV: about 10 x 40$\pi$ mm mrad on the diagonal.
- **Tune footprint from sextupoles** by second-order perturbation theory (PD2) [protondriver2_2002/01_ch01-03_layout_optics p. 30-31].
- **Closed-orbit and coupling estimates** from random misalignments (quad 0.2 mm, dipole roll 0.5 mrad, field $5\times10^{-4}$) (PD2) [protondriver2_2002/01_ch01-03_layout_optics p. 32-36]. Details in `lattice_design_principles.md`.
- **Fringe fields** [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 127-138]: hard-edge models do not satisfy Maxwell's equations; for large-aperture short magnets (large aperture-to-length ratio) the nonlinear fringe fields of quadrupoles matter first, with the ratio of fringe to body kick about $\varepsilon_\perp/L_{eff}$; J-PARC used COSY INFINITY with 8th-order maps and six-parameter Enge functions. MAD has no fringe-field maps in Wei's table [wei_ring_design/02_p026-050 p. 40]. Quadrupole fringe detuning formula: [wei_ring_design/02_p026-050 p. 27]. MAD-X dipoles take the linear (edge) fringe-field correction through FINT (fringe-field integral: 1/6 for a linear field drop-off, 0.4 clamped and 0.7 unclamped Rogowski, 0.45 square-edged non-saturating) and HGAP (half gap); the default FINT = HGAP = 0 is the hard edge [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 78]. That is a vertical-focusing correction, not the nonlinear fringe maps discussed by J-PARC.
- **Analytic formula versus tracking code** [gupta_transition_design p. 2]: the analytic $\gamma_t$ of a missing-magnet lattice (Eq. 9) agrees with DIMAT within about 1.5 units of $\gamma_t$ away from $\nu/S \approx 0.9$ to 1 (the dispersion resonance of the superperiod), and differs strongly near them (e.g. 18 versus 22 at $\nu/S = 0.88$, read from figure, approx.). Note (not in source): analytic estimates are usable to choose a starting point, not to verify $\gamma_t$ near a resonance of the superperiod.
- **Robustness to quadrupole errors and linear tracking** (Section 1.7, Padidar).
- **Error tracking of a complete ring** (Main Injector, TEAPOT) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 26-31, 44-46]: measured body and end multipoles of R&D dipoles and quadrupoles (units of $10^{-4}$ at 1 inch); 0.25 mm rms misalignment of all magnets and BPMs, 0.5 mrad rms dipole roll, cut at 3 sigma; 20 seeds. Results at 8.9 GeV/c: uncorrected rms orbit 5.0 mm H, 3.9 mm V (rms over seeds), corrector strength needed about 50 µrad against 2000 / 1300 µrad available; beta beating about 7 % average maximum (up to about 12 % in a seed), of which < 2 % from the length mismatch between short and long quadrupoles. Dynamic aperture: launch at $\beta_{max}$ taken as 70 m (error-free 57 to 63 m, with errors < 65 m), vertical amplitude 0.4 of horizontal, $\Delta p/p = 2\times10^{-3}$, chromaticity -5, 18 cavities on, survival for 35,000 turns (the injection storage time), five seeds; result 30.6 ± 0.5 mm, i.e. 127 ± 4 $\pi$ mm mrad normalized against a 40 $\pi$ mm mrad requirement. Note (not in source): this is the procedure a Booster replacement would follow with its own storage time (the present Booster cycle is about 20,000 turns [main_injector_1994/09_ch3.6_instrumentation p. 368-369]) and margin factor.
- **Model of a different magnet length**: MI dipole magnetic length is 0.3 mm longer at 8.9 GeV than at 120 GeV because of end saturation; the extra bend per end is $2\pi\,(\Delta L/2L_{ref})\,(904/3)^{-1}$ rad and is corrected by lowering the dipole excitation [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 26]. Note (not in source): $2\pi/(904/3) = 0.0208515$ rad is the bend of one 6.096 m dipole, the number used in Section 15.
- **Model versus measured magnet** [booster_1973/01_p001-053 p. 14-15]: the SYNCH design used 2.8896 m magnetic length; measured effective lengths are 2.917 m (dipole, F), 2.904 m (gradient, F), 2.942 m (gradient, D), and $\rho$ 41.211 m (F) versus 40.847 m in the model. Note (not in source): a benchmark against a design listing checks the code, not the machine; real magnets differ from the design model at the 1 % level.

## Part B. The MAD-X script in the repository

## 6. booster_simplified.madx in full

Source: `references/booster_simplified.madx`, 184 lines, no author, no date [booster_simplified_madx]. It is a driver script for the Fermilab Booster at 8 GeV kinetic energy. It contains no lattice. It was not run for the source page (the MAD-X binary in the repository is a Windows executable) [booster_simplified_madx, Relevance]. Line numbers below count from 1; line 1 is empty. The listing is reproduced exactly, errors included.

```madx

kinetic = 8.;

etotal    = pmass + kinetic ;
momentum  = sqrt( etotal^2-pmass^2 ) ;
beta      = momentum/etotal ;
betagamma = momentum/pmass ;

value, kinetic ;
value, etotal, momentum, beta, betagamma ;

Beam, particle = proton, energy = etotal ;

! Define dispersion correctly:
etax  :=beta*table(twiss,dx); 
detax :=beta*table(twiss,dpx); 

! unperturbed "base" lattice functions
use, sequence = booster;
select, flag=twiss, clear;
select, flag=twiss, column=name,s,betx,alfx,mux,etax,detax,bety,alfy,muy;
twiss , table=TWISS, file='booster.outx';

! adjusting tunes & chromaticity to some desired values
use, sequence = booster ;
match, sequence = booster ;
vary, name = k1Lfs, step = 1.e-4 ;
vary, name = k11dl, step = 1.e-4 ;
vary, name = k2lfs, step = 1.e-4 ;
vary, name = k2ldl, step = 1.e-4 ;
global, sequence = booster, q1 = 6.785, q2 = 6.810, dq1 = 0., dq2 = 0. ;
lmdif, tolerance = 1.e-12 ;
endmatch ;

! twiss functions after adjusting tunes & chromaticity
select, flag=twiss, clear;
select, flag=twiss, column=name,s,betx,alfx,mux,etax,detax,bety,alfy,muy;
twiss , table=TWISS, file='match.outx';

! plot a picture of the lattice functions
plot, haxis=s, hmin=0, hmax=475, vaxis1=rbetx, rbety, vaxis2=etax, vmin=0,-3.5, vmax=8, 0, noline=false, colour=100, 
style=1,interpolate=true,file="booster_twiss",title = "Booster Twiss",noversion=true;


!stop ;
****************************

! This next bit is selecting the line and turning it into thin elements for tracking

!select, flag = makethin, class = sbend, slice = 11 ;
!select, flag = makethin, class = quadrupole, slice = 3;
!select, flag = makethin, class = sbend, thick=true;
!select, flag = makethin, class = quadrupole, thick=true ;
makethin,  sequence = booster,style = teapot;
use, sequence = booster ; 

! lattice functions of the thin element lattice description
select, flag = twiss, clear ;
select, flag = twiss, column = name, s, betx,alfx, mux, etax, detax, bety, alfy, muy;
twiss, sequence=booster, table = twiss, file= 'booster_thin.tfs';


! These are just example values -- no true significance
e95n   : = 16.e-6 ;   !! 95% normalized emittance
e95    : = e95n * pmass/momentum ;  !! 95% geometric emittance
sigmap  : = 0.100/100 ;

! values of betas & alphas at start of line:
!bx0  : = 6.138 ;
!ax0  : = 0.000 ;
!by0  : = 20.082 ;
!ay0  : = 0.000 ;
bx0 : = table(twiss, BOOSTER$START, betx );
ax0 : = tab;e(twiss, BOOSTER$START, alfx );
by0 : = table(twiss, BOOSTER$START, bety );
ay0 : = tab;e(twiss, BOOSTER$START, alfy );
value, bx0, ax0, by0, ay0 ;

! sigma beam sizes in x & y
sigmax : = sqrt( bx0*e95/6. ) ;
sigmay : = sqrt( by0*e95/6. ) ;

value, sigmax, sigmay ;

!****************************************************************
! Invoking the tracking module
track, update  = true, onetable = true,  dump = true,  file = track, 
       recloss = true, onepass  = true , aperture = true ; 


!*******************************************************************
! this tr$macro module is very useful -- it's a way to change parameters as functions
! of the turn #  "tr$turni". (Don't know if we'll have any use for it in your case, though)

tr$macro(tr$turni) : macro = {

};

!end of macro definition

!********************************************************
! # of protons to track plus the total number of turns
nprotons : =10 ;
nturns   = 10 ;

!******************************************************
! this bit generates random Gaussian phase space distributions to launch
! truncate at 99% emittance

! choosing some seed for the random number generator -- pick your favorite number here.

eoption, seed = 32754 ; 

! going to truncate the transverse distributions at the 99% value of Gaussian
! distributions

sigx_max := 3.035 * sigmax ;
sigy_max := 3.035 * sigmay ;
value, sigx_max, sigy_max ;

n = 1 ;
while(n <= nprotons ) {


! these next bits generate Gaussian-distributed phase-space points in the transverse 
! horizontal x-x' & vertical y-y' planes:

! x-x'
 
radiusx   = sigmax * sqrt(-2*log(ranf())) ; 
anglex    = twopi * ranf() ;
xs      : = radiusx * cos(anglex) ;
pxs     : = radiusx * sin(anglex) ;
pxs       = (pxs - ax0*xs)/bx0 ;
xs        = xs + x0 ;
pxs       = pxs + px0 ;

! y-y'

if(radiusx <= sigx_max) {
radiusy   = sigmay * sqrt(-2*log(ranf())) ; 
angley    = twopi * ranf() ;
ys      : = radiusy * cos(angley) ;
pys     : = radiusy * sin(angley) ;
pys       = (pys - ay0*ys)/by0 ;
ys        = ys + y0 ;
pys       = pys + py0 ;

if(radiusy <= sigy_max) {
n          = n+1 ;

start, x=xs, px=pxs, y=ys, py=pys, pt=pts ;

}} ;

};


!******************************************************
! tracking
run, turns = nturns, ffile = 1 , maxaper = {0.5, 1,1,1,100000,1} ;

write, table= trackloss, file = "lost.tfs" ;

! I've commented this next bit out because the Gnuplot installed on my computer
! doesn't recognize it.

setplot, post = 1 ;

plot, haxis =  x, hmin = -.05 , hmax = +.05 ,
      vaxis = px, vmin = -.005, vmax = +.005,
      title = whatever,
      style = 0, colour = 1, symbol = 4,
      table = track,
      multiple = true, 
      file = "trackx" ;

endtrack ;


!*** that was end of tracking ***

stop ;

 
```

## 7. The script command by command

Line numbers refer to the listing above. Every command is checked against the MAD-X User's Guide v5.08.01 (slugs `madx_users_guide/01_...` to `06_...`, PDF pages) and the MAD-X Primer. A statement with a manual citation is what the manual says. "Note (not in source)" marks statements of this page or of the source-page author that neither the script nor the manual makes. The script has not been run for this wiki.

### 7.1 Beam definition (l. 2 to 12)

| line | command | what it does | manual check |
|---|---|---|---|
| 2 | `kinetic = 8.;` | kinetic energy 8 (GeV, MAD-X energy unit) | energies in GeV [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 25] |
| 4 | `etotal = pmass + kinetic ;` | total energy; `pmass` is the MAD-X built-in proton mass in GeV | PMASS = 0.93827208816 GeV in v5.08.01 [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 35]; older versions print 0.938272046 [madx_users_guide/02_ch03-09_control_beam_seqedit p. 44] and 0.938271998 [madx_primer p. 23]; the differences change nothing at the precision of this page |
| 5 | `momentum = sqrt( etotal^2-pmass^2 ) ;` | momentum, GeV/c | |
| 6 | `beta = momentum/etotal ;` | relativistic $\beta$ (a user variable named `beta`) | `=` is immediate: `beta` keeps the 8 GeV value if `kinetic` is changed later without re-executing l. 4-7 [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 38]. BETA is also a BEAM attribute, readable as `beam->beta` [madx_users_guide/02_ch03-09_control_beam_seqedit p. 59, 61-62] |
| 7 | `betagamma = momentum/pmass ;` | $\beta\gamma$ | |
| 9-10 | `value, ...` | print these numbers | VALUE prints the current value of expressions [madx_users_guide/02_ch03-09_control_beam_seqedit p. 43-44] |
| 12 | `Beam, particle = proton, energy = etotal ;` | proton beam, total energy `etotal`; no emittance, intensity or bunch length given | correct: ENERGY is the total energy per particle in GeV; precedence energy, pc, gamma, beta, brho (only the first given is used) [madx_users_guide/02_ch03-09_control_beam_seqedit p. 59]. PARTICLE must be given: the manual's default is POSITRON (p. 58, 61), the Primer says proton [madx_primer p. 9]. Default EX = EY = 1 m (p. 59, 61): irrelevant for TWISS and MATCH, wrong for APERTURE or any `beam->ex` expression. BEAM must come before USE, else fatal (p. 58); the script complies (l. 12 before l. 19) |

Numbers [booster_simplified_madx, Key numbers]: $E = 8.938272$ GeV, $p = 8.888889$ GeV/c, $\beta = 0.994475$, $\beta\gamma = 9.473680$, $B\rho = 29.650$ T m. For injection the same lines need `kinetic = 0.8;` (Note (not in source): $p = 1.463296$ GeV/c, $\beta = 0.841811$, $B\rho = 4.8810$ T m).

### 7.2 Dispersion definition (l. 14 to 16)

```
etax  :=beta*table(twiss,dx);
detax :=beta*table(twiss,dpx);
```

Comment in the file: "Define dispersion correctly" (l. 14). The manual confirms both the mechanism and the factor:
- Mechanism: a deferred variable built from `table(twiss,column)` and listed in `SELECT, FLAG=twiss, COLUMN=...` is evaluated for each new row and written as a column; manual examples `myvar := sqrt(table(twiss,betx))` [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 33], `sig1 := sqrt(beam->ex*table(twiss,betx))` "writes the current value of sig1 into the TWISS table each time a new line is added" [madx_users_guide/02_ch03-09_control_beam_seqedit p. 49], and `MVAR1 := table(twiss,dx)/sqrt(table(twiss,betx))` [madx_users_guide/05_ch21_ch23_match_aperture p. 149]. Outside a TWISS, the two-argument form `table(twiss,dx)` is `table(twiss,dx,1)`, the value in row 1 [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 32].
- Factor: `DX` $= \partial x/\partial p_t$, `DPX` $= (\partial p_x/\partial p_t)/p_s$ [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 22, 135]; "the functions printed by MAD-X must be multiplied by $\beta_0$ a number of times equal to the order of the derivative" (p. 22-24); pitfall "Dispersion for machines with small relativistic beta": the dispersion "is divided by the relativistic beta" [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 269]; $p_t \approx \beta_0\delta_p$ at leading order (eq. 39.10, p. 273). So `etax` $= D_x(\delta)$ and `detax` $= D'_x(\delta)$ at leading order. The manual calls $\beta_0$ "the relativistic Lorentz factor" on p. 22, but eq. 39.4-39.6 show it is $v/c$ [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss, Caveats].
- Exact relation (eq. 39.8): $1 + \delta_p = \sqrt{p_t^2 + 2p_t/\beta_0 + 1}$. Note (not in source): expanding eq. 39.8 with $p_t = \beta_0\delta + c\,\delta^2$ gives $(1+\delta)^2 = 1 + 2\delta + (\beta_0^2 + 2c/\beta_0)\delta^2$, so $c = \beta_0(1-\beta_0^2)/2 = \beta_0/(2\gamma_0^2)$ and $p_t = \beta_0\delta + \beta_0\delta^2/(2\gamma_0^2) + O(\delta^3)$. The second term relative to the first is $\delta/(2\gamma_0^2)$: $0.146\,\delta$ at 0.8 GeV ($\gamma_0^2 = 3.432$) and $0.0055\,\delta$ at 8 GeV ($\gamma_0^2 = 90.75$), negligible for linear optics. (An earlier version of the 06 source page had $\delta^2/(2\beta_0\gamma_0^2)$; corrected there.)
- The second-order columns DDX, DDPX are not true second derivatives: multiply by 2 (p. 269), and by $\beta_0^2$ for the $\delta$ convention (p. 22).
- PTC with `time=false` in PTC_CREATE_LAYOUT gives the dispersion with respect to $\Delta p/p$ directly (p. 269, sentence cut off in the manual).

Numbers: at mid-F of the 1970 Booster period the SYNCH dispersion is 3.18908 m per $\delta$ [booster_1973/01_p001-053 p. 14]; at 8 GeV MAD-X must give `DX` $= 3.18908/0.994475 = 3.2068$ m and `etax` = 3.1891 m (Section 10.2).

Note (not in source): writing `etax := beam->beta*table(twiss,dx);` makes the correction follow any later BEAM command (for example a run at 0.8 GeV), while the user variable `beta` does not.

### 7.3 Periodic Twiss of the base lattice (l. 18 to 22)

```
use, sequence = booster;
select, flag=twiss, clear;
select, flag=twiss, column=name,s,betx,alfx,mux,etax,detax,bety,alfy,muy;
twiss , table=TWISS, file='booster.outx';
```

`use` selects and expands the sequence `booster` (defined nowhere in the file) [madx_users_guide/02_ch03-09_control_beam_seqedit p. 46-47]. `select, flag=twiss, clear` resets the selection and the next `select` lists the columns name, s, $\beta_x$, $\alpha_x$, $\mu_x$, `etax`, `detax`, $\beta_y$, $\alpha_y$, $\mu_y$ (p. 47-48; the manual recommends clearing first, p. 48). `twiss` with no initial conditions computes the periodic solution of the last USEd sequence at DELTAP = 0 and fills the tables TWISS and SUMM [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 135] [booster_simplified_madx l. 18-22].

Manual check of `table=TWISS, file='booster.outx'`: "If TABLE is given, SELECT column selection is ignored; with both TABLE and FILE, the file holds the full twiss table (all elements as rows, all known Twiss parameters as columns)" [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 133]. So, by the manual, `booster.outx` holds all standard columns and the selection of l. 21 has no effect; the user columns `etax`, `detax` are not "known Twiss parameters" and are probably absent (error E5 in Section 7.9). The default table name is already `twiss` (p. 133), so `twiss, file='booster.outx';` loses nothing.

The script does not print momentum compaction, $\gamma_t$, tunes or peak $\beta$. The manual confirms what the source-page note supposed: the SUMM table holds LENGTH, ALFA (momentum compaction factor), GAMMATR (transition energy $\gamma_{tr}$), Q1, Q2, DQ1, DQ2, BETXMAX, BETYMAX, DXMAX, DXRMS, closed-orbit maxima and rms, DELTAP [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 23-24], readable as `table(summ,alfa)` etc. (p. 135; [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 32]) and written as `@` descriptors in the header of the TWISS file [madx_primer p. 23]. The MAD 8.17 printouts of the Main Injector show the corresponding summary block of the older program (`alfa`, `gamma(tr)`, see Section 8.3) [main_injector_1994/12_appendix_lattice_files p. 529].

### 7.4 Tune and chromaticity matching (l. 24 to 33)

```
use, sequence = booster ;
match, sequence = booster ;
vary, name = k1Lfs, step = 1.e-4 ;
vary, name = k11dl, step = 1.e-4 ;
vary, name = k2lfs, step = 1.e-4 ;
vary, name = k2ldl, step = 1.e-4 ;
global, sequence = booster, q1 = 6.785, q2 = 6.810, dq1 = 0., dq2 = 0. ;
lmdif, tolerance = 1.e-12 ;
endmatch ;
```

Four variables, four global targets: $Q_x = 6.785$, $Q_y = 6.810$, both chromaticities 0; minimiser `lmdif`, tolerance $10^{-12}$ [booster_simplified_madx l. 24-33]. Comment: "adjusting tunes & chromaticity to some desired values" (l. 24). The matched Twiss is written to `match.outx` (l. 36-38, same TABLE= issue as 7.3). The tune targets are the author's choice for the present Booster model; the 1973 design tunes were 6.7 / 6.8 [booster_1973/01_p001-053 p. 10].

Manual check:
- `match, sequence = booster;` without BETA0 or initial values is cell (periodic) matching: "the periodicity of the optics functions at the beginning and end of the selected range is enforced" [madx_users_guide/05_ch21_ch23_match_aperture p. 144].
- `vary, name=..., step=...` (p. 147); `global, sequence=..., q1=, q2=, dq1=, dq2=` with target values (p. 149-150, LHC example p. 154); `lmdif, tolerance=` with default CALLS = 1000 (p. 151); ENDMATCH deletes the matching tables (p. 144). All as in the script.
- Default weights: Q1, Q2 10; DQ1, DQ2 1 (Table 21.1, p. 151): in the sum of squares a tune error counts 10 times a chromaticity error of the same size.
- Names are case-insensitive (all input is converted to lower case outside quotes) [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 26, 28-29], so `k1Lfs` is `k1lfs`.
- The varied names must enter the element definitions of the missing lattice file through deferred expressions (`K1 := ...`); with `=` the value is frozen at declaration and VARY has no effect on the optics [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 38; madx_primer p. 13]. Note (not in source): the names suggest integrated strengths $k_1L$ and $k_2L$ of families "fs" and "dl"; a QUADRUPOLE takes K1 (m$^{-2}$, not integrated) [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 79-80], so the lattice file probably writes `K1 := k1lfs/l` or uses thin MULTIPOLEs with `KNL` (integrated strengths, p. 82); the file is not available.
- Without CHROM the chromaticities are computed from the first- and second-order matrices; with CHROM by a finite difference in DELTAP of $10^{-6}$ [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 132-133]. A target of zero is zero in the $p_t$ and $\delta$ conventions.
- The second `use` (l. 25) repeats l. 19. A USE discards errors and orbit corrections assigned to the sequence [madx_users_guide/02_ch03-09_control_beam_seqedit p. 47]; there are none here.

### 7.5 Plot (l. 41 to 42)

`plot, haxis=s, hmin=0, hmax=475, vaxis1=rbetx, rbety, vaxis2=etax, vmin=0,-3.5, vmax=8, 0, noline=false, colour=100, style=1, interpolate=true, file="booster_twiss", title="Booster Twiss", noversion=true;`

Manual check [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 119-122]: HMIN and HMAX must both be given (given); VAXIS1 to VAXIS4 hold variables for up to four axes, at most 10 variables in total; VMIN, VMAX take one number per axis and both must be given for an axis (here axis 1 from 0 to 8, axis 2 from -3.5 to 0); COLOUR=100 cycles through the five colours; STYLE=1 solid; NOLINE=false draws the beamline symbols above the plot when s is the horizontal variable; NOVERSION removes version and date from the title; plots are written through GNUPLOT as PostScript, by default all plots in one `.ps` file (SETPLOT POST=1). The column names `rbetx`, `rbety` are not in the manual pages of the wiki; the INTERPOLATE description lists "sqrt(beta)" among the interpolated quantities (p. 120). Note (not in source), from the source page: `rbetx`, `rbety` are $\sqrt{\beta}$ in m$^{1/2}$, so the axis 0 to 8 shows $\beta$ up to 64 m; the dispersion axis -3.5 to 0 m shows the author expected negative `etax`, which depends on the sign of the bend angles in the missing lattice file (a positive ANGLE bends towards negative $x$ [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 76]). The range 0 to 475 m is just above 474.2 m, consistent with one turn. `!stop ;` (l. 45) is commented out.

Two manual statements matter here:
- INTERPOLATE: on-momentum Twiss quantities are recomputed inside each element by calls to TWISS; other variables (such as `etax`) are joined by splines. Because TWISS is called with a range, the range of a previous USE is lost. "Caution: INTERPOLATE replaces expressions stored in element attributes by their value; not yet fixed" (p. 120). Note (not in source): after l. 41-42 every deferred strength in the lattice (for example `K1 := k1lfs/l`) is frozen to its current number; a rematch placed after the plot (as the manual recommends after MAKETHIN, Section 7.6) would vary variables that no element uses any more.
- FILE: "With several PLOT commands in one job only the first FILE sets the basename" (p. 122). The tracking plot of l. 170-176 asks for `file = "trackx"` but will be appended to `booster_twiss.ps` (error E8).

Note (not in source): the two Fermilab MAD files printed in the references also carry negative horizontal dispersion: MI arcs -0.88 to -1.97 m, and the Booster end of the 8 GeV line $D_x = -1.841$ m [main_injector_1994/12_appendix_lattice_files p. 509, 517, 535]. The range 0 to 475 m is just above 474.2 m, consistent with one turn. `!stop ;` (l. 45) is commented out.

### 7.6 Thin-lens conversion (l. 48 to 60)

The four `select, flag = makethin, ...` lines (l. 50-53, slicing sbends into 11 and quadrupoles into 3 slices, or keeping them thick) are all commented out. `makethin, sequence = booster, style = teapot;` (l. 54) is meant to convert the sequence to thin elements; then `use` (l. 55) and a Twiss of the thin lattice to `booster_thin.tfs` (l. 58-60).

Manual check [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 172-175]:
- The syntax of l. 50-54 is the documented one (`SELECT, FLAG=makethin, CLASS=..., SLICE=..., THICK=...;` and `MAKETHIN, SEQUENCE=..., STYLE=..., MAKEDIPEDGE=...;`). TEAPOT is the default style since 5.02.05; with no active selection every element becomes one thin slice at its centre (THICK=false), which confirms the source-page note. MAKEDIPEDGE defaults to true: the pole-face edge focusing is kept in DIPEDGE elements at the ends of each bend (Table 24.1 calls THICK=false with MAKEDIPEDGE=true the choice for "thin tracking").
- The sequence must be USEd before MAKETHIN and must use REFER=centre positioning; the sliced sequence replaces the original under the same name and needs a new USE (p. 172, 174); the script has the USE (l. 55).
- Hint 1: "Compare the main optics parameters, such as tunes, before and after slicing. Rematch tunes and chromaticity as needed after MAKETHIN" (p. 175). The script does not rematch. More than four slices "should rarely be required" (p. 175).
- MAKETHIN changes the circumference of a thick-lens machine; only the thick structure is to be used for geometry [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 130-131].
- EALIGN and EFCOMP do not work on a MAKETHIN sequence until it is saved and reloaded (p. 172, 271).

But the MAKETHIN of l. 54 is probably never executed: the row of `*` on l. 46 is not a comment, and a statement runs to the next semicolon, so l. 46 and l. 54 form one statement (error E3 below). Then `booster_thin.tfs` holds the thick optics and the tracking of l. 87-178 runs on the thick sequence, while "MAD-X tracking uses thin lenses: a thick lattice must first be converted with MAKETHIN" [madx_primer p. 16].

Note (not in source): one slice per combined-function magnet can change tunes and beta functions noticeably; compare `booster_thin.tfs` with `match.outx` before tracking, as hint 1 says.

### 7.7 Beam distribution parameters (l. 63 to 83)

Comment: "These are just example values -- no true significance" (l. 63).

| variable | definition | file comment | line |
|---|---|---|---|
| `e95n` | `16.e-6` | "95% normalized emittance" | 64 |
| `e95` | `e95n * pmass/momentum` | "95% geometric emittance" | 65 |
| `sigmap` | `0.100/100` | none; never used | 66 |
| `bx0`, `by0` | `table(twiss, BOOSTER$START, betx / bety)` | betas at start of line | 73, 75 |
| `ax0`, `ay0` | `tab;e(twiss, BOOSTER$START, alfx / alfy)` | alphas at start of line (broken) | 74, 76 |
| `sigmax`, `sigmay` | `sqrt( bx0*e95/6. )`, `sqrt( by0*e95/6. )` | "sigma beam sizes in x & y" | 80, 81 |

Commented-out fixed values: `bx0 = 6.138`, `ax0 = 0.000`, `by0 = 20.082`, `ay0 = 0.000` (l. 69-72). Note (not in source): these are close to the 1970 design values at the middle of the long straight, $\beta_x = 6.12177$ m and $\beta_y = 20.00664$ m with $\alpha = 0$ [booster_1973/01_p001-053 p. 14], so the missing sequence probably starts at the middle of a long straight. Note (not in source), from the source page: if `e95n` is in m rad, $\varepsilon_{95} = 16\times10^{-6}/9.47368 = 1.689\times10^{-6}$ m rad at 8 GeV; the factor 6 is $-2\ln(0.05) = 5.99$ for a 2D Gaussian; with the commented values $\sigma_x = 1.31$ mm and $\sigma_y = 2.38$ mm.

Manual check:
- `table(twiss, BOOSTER$START, betx)` is the documented three-argument form (value of column betx in the first row named `booster$start`); a name that is not in the table is a fatal error [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 32-33]. Rows named `<SEQUENCE>$START` appear in the manual's and the Primer's printed tables ("FIVECELL$START" [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 139], "CASSPS$START" [madx_primer p. 23]); the wiki pages do not describe how the marker is created.
- The emittance definition of the script (`e95n*pmass/momentum`, i.e. $\varepsilon_N/(\beta\gamma)$) matches the manual's normalized emittance $\varepsilon_N = \beta\gamma\,\varepsilon$ (one-sigma definition since 5.02.04; earlier MAD-X used $4\beta\gamma\varepsilon$) [madx_users_guide/02_ch03-09_control_beam_seqedit p. 59]. The script passes no emittance to BEAM, so this does not matter for MAD-X itself.
- The `: =` spelling (with a blank) on l. 64-66, 73-76, 80-81 is error E9.

### 7.8 Tracking (l. 85 to 183)

- `track, update = true, onetable = true, dump = true, file = track, recloss = true, onepass = true, aperture = true;` (l. 87-88): tracking module, one table for all particles, losses recorded, aperture checks on, `onepass` (no closed-orbit search).
- `tr$macro(tr$turni) : macro = { };` (l. 95-97): empty macro called each turn, can change parameters as a function of turn number `tr$turni` (comment l. 92-93).
- `nprotons : =10 ;` `nturns = 10 ;` (l. 103-104).
- `eoption, seed = 32754 ;` (l. 112): random seed.
- `sigx_max := 3.035 * sigmax ;` `sigy_max := 3.035 * sigmay ;` (l. 117-118): truncation "at the 99% value of Gaussian". Note (not in source), from the source page: $\sqrt{2\ln100} = 3.0349$.
- `while(n <= nprotons ) { ... }` (l. 122-156): for each plane $r = \sigma\sqrt{-2\ln u_1}$, $\phi = 2\pi u_2$, $x = r\cos\phi$, $p_x = (r\sin\phi - \alpha_0 x)/\beta_0$, then add offsets `x0`, `px0`; accept if $r_x \le$ `sigx_max` and $r_y \le$ `sigy_max`; then `start, x=xs, px=pxs, y=ys, py=pys, pt=pts ;` (l. 152). Produces 10 accepted particles.
- `run, turns = nturns, ffile = 1 , maxaper = {0.5, 1,1,1,100000,1} ;` (l. 161): 10 turns, output every turn; aperture limits on $(x, p_x, y, p_y, t, p_t)$ (Note (not in source): $\lvert x\rvert < 0.5$ m, $\lvert y\rvert < 1$ m, etc.).
- `write, table= trackloss, file = "lost.tfs" ;` (l. 163).
- `setplot, post = 1 ;` and `plot, haxis = x, ..., vaxis = px, ..., table = track, multiple = true, file = "trackx" ;` (l. 168-176): $x$-$p_x$ phase-space plot.
- `endtrack ;` (l. 178), `stop ;` (l. 183).

Manual check. The TRACK chapter of the manual is not in the wiki (Chapters 27 to 36 were not ingested [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls, front matter]), so `update`, `recloss`, `onepass`, `aperture` on TRACK, `ffile`, `maxaper` and the `tr$macro` convention cannot be checked here. What the wiki pages do say:
- The block structure `track, ...; start, ...; run, turns=...; endtrack;` with `file=`, `dump`, `onetable` is the manual's and the Primer's [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 123-124; madx_primer p. 16-17].
- WHILE and IF blocks with `{...}` and nesting are valid; MACRO or LINE inside IF or WHILE can break the block, but the script has none inside [madx_users_guide/02_ch03-09_control_beam_seqedit p. 40-41]. `ranf()` is uniform in [0,1] and `twopi`, `log`, `cos`, `sin`, `sqrt` are built in [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 30-36].
- The immediate reassignments `pxs = (pxs - ax0*xs)/bx0;` after the deferred `pxs := ...` are legal (an immediate assignment may use the variable on the right, p. 39).
- EOPTION SEED (default 123456789) seeds the generator shared with TRACK and COPTION [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 182].
- ONEPASS: "to obtain the proper physics in TRACK with BBORBIT set to false, the closed-orbit search must be enabled (do not use ONEPASS)" [madx_users_guide/02_ch03-09_control_beam_seqedit p. 44]; and the thin-lens tracking module needs the true 6D closed orbit [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 269]. Note (not in source): for this ideal lattice without errors or cavities the closed orbit is zero, so ONEPASS changes nothing; it matters as soon as errors are added.
- Apertures: particles are checked against element apertures defined with APERTYPE and APERTURE (not on drifts) and lost if outside [madx_users_guide/05_ch21_ch23_match_aperture p. 159]; the script defines none (they would be in the missing lattice file).
- Labels may contain letters, digits, `.` and `_` (p. 28 of the 01 page); `tr$macro` and `tr$turni` contain `$` and are a convention of the TRACK module that the wiki pages do not document.
- WRITE without a matching SELECT writes only the header (E6), and PLOT with `table=track` after ONETABLE tracking finds no files (E7).
- The manual's examples put PLOT of tracking data after ENDTRACK (p. 123-125); the script puts SETPLOT and PLOT inside the TRACK block. Whether that is accepted is not stated.

### 7.9 Errors in the script, checked against the manual, with corrected statements

The first eight rows are the errors listed by the source page [booster_simplified_madx, Caveats]; the rest are revealed by the manual. "Corrected statement" is Note (not in source) unless it copies the manual.

| id | line | problem | what the manual says | status | effect | corrected statement |
|---|---|---|---|---|---|---|
| E1 | 19, 25, 27-30, 55 | sequence `booster` and variables `k1Lfs`, `k11dl`, `k2lfs`, `k2ldl` are not defined; no `call` | `CALL, FILE="filename";` reads a file at that point [madx_users_guide/02_ch03-09_control_beam_seqedit p. 50]. "Parameters not yet defined at evaluation time have value zero" [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 38]; `option, verify` warns when an undefined variable is used [02 p. 45]. What USE does with an undefined sequence is not stated | confirmed (script cannot run alone) | the script cannot run on its own | before l. 19: `option, verify;` and `call, file="booster_lattice.madx";` (file name unknown; the file must define the sequence and the four variables, used in elements through `:=`) |
| E2 | 28 | `k11dl` (digit one, digit one) does not follow the pattern `k1ldl` of the other names | names are case-insensitive (p. 26, 28-29); an undefined name is zero (p. 38); VARY on a name that no element uses changes nothing in the optics | probable typo; the manual cannot tell which name the lattice file uses | if the lattice defines `k1ldl`, the match has one quadrupole family for two tunes and cannot meet both targets; LMDIF ends at a least-squares compromise | `vary, name = k1ldl, step = 1.e-4 ;` |
| E3 | 46 | a row of `*` characters with no `!` or `//` | comments are only `!` or `//` (rest of line) and `/* ... */`; a statement may span lines and ends with `;` [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 26] | confirmed: not a comment. New consequence: lines 46 to 54 are one statement, `****************************makethin, sequence = booster,style = teapot;` (l. 48-53 are comments and drop out) | MAKETHIN is not executed (MAD-X's reaction to the unknown statement is not documented); `booster_thin.tfs` is the thick optics; TRACK runs on a thick sequence, which the Primer says requires MAKETHIN first [madx_primer p. 16] | `!****************************` |
| E4 | 74, 76 | `tab;e(...)` instead of `table(...)` | `;` ends a statement (p. 26); `ax0 : = tab` assigns the undefined `tab`, value zero (p. 38); `e(twiss, BOOSTER$START, alfx );` does not have the form `label: keyword {,attribute};` (p. 26-27) | confirmed: $\alpha_0 = 0$ | $\alpha_x = \alpha_y = 0$ in the distribution, correct only at a symmetry point (the commented values l. 70, 72 are 0, so the author's start point may be one) | `ax0 := table(twiss, booster$start, alfx);` and `ay0 := table(twiss, booster$start, alfy);` |
| E5 | 22, 38, 60 | `twiss, table=..., file=...` together with a column SELECT | "If TABLE is given, SELECT column selection is ignored; with both TABLE and FILE, the file holds the full twiss table (all elements as rows, all known Twiss parameters as columns)" [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 133] | new | the files `booster.outx`, `match.outx`, `booster_thin.tfs` have all standard columns, and by the wording probably not `etax`, `detax`; whether the internal table still gets them (needed by the PLOT of l. 41) is not stated | `twiss, file='booster.outx';` (and the same for l. 38, 60); the table name defaults to `twiss` |
| E6 | 163 | `write, table= trackloss, file = "lost.tfs" ;` with no SELECT for `trackloss` | WRITE writes "only rows and columns selected by a preceding SELECT, FLAG=table"; "with no SELECT for the table only the header is written" [madx_users_guide/02_ch03-09_control_beam_seqedit p. 53]; FULL is the default for tables (p. 48) | new | `lost.tfs` holds only the header; lost particles are not listed | `select, flag=trackloss;` before the WRITE (move both after `endtrack;` if the table is filled at the end of tracking; not documented in the wiki) |
| E7 | 168-176 | tracking plot with `table = track` after `onetable = true` | "with TABLE=trackone the file is `basisone` (made with TRACK ONETABLE=true...); with TABLE=trackxxx (xxx not 'one') the files are `basis.obs0001.p00i` (ONETABLE=false)"; "if the file does not exist, no plot for that particle"; PARTICLE selects the particles to display, no default given [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 121-122] | new | no phase-space plot | after `endtrack;`: `plot, table=trackone, trackfile=track, particle=1,2,3,4,5,6,7,8,9,10, multiple, haxis=x, hmin=-.05, hmax=.05, vaxis=px, vmin=-.005, vmax=.005, style=0, symbol=4, colour=1;` |
| E8 | 176 | `file = "trackx"` on the second PLOT | "With several PLOT commands in one job only the first FILE sets the basename" (p. 122) | new, minor | the plot (if made) goes into `booster_twiss.ps` | drop `file=` or accept the common file |
| E9 | 64, 65, 66, 73, 74, 75, 76, 80, 81, 103, 132, 133, 143, 144 | deferred assignment written `: =` with a blank | the manual always writes `:=` (p. 28, 38); blanks may separate items outside `{...}` (p. 26), but `:` also ends a label (`label: keyword`, p. 26-27); the manual does not say whether `: =` is read as `:=` | not settled by the manual (the source page listed only l. 64 and 103) | if not accepted: `e95`, `sigmax`, `sigmay` and `nprotons` are undefined, hence zero (p. 38): all particles at the closed orbit, and `while(n <= nprotons)` with `nprotons = 0` never runs, so no particle is started | write `:=` on all 14 lines, e.g. `nprotons := 10;` |
| E10 | 135-136, 146-147, 152 | `x0`, `px0`, `y0`, `py0`, `pts` undefined | undefined parameters are zero (p. 38) | confirmed | beam centred on the reference orbit, $p_t = 0$ | `x0 = 0; px0 = 0; y0 = 0; py0 = 0; pts = 0;` before l. 122, or the intended offsets |
| E11 | 66 | `sigmap` defined, never used | | confirmed | no momentum spread | Note (not in source): if `sigmap` is an rms $\Delta p/p$, `pts = beta*sigmap*gauss();` inside the loop ($p_t \approx \beta_0\delta$, eq. 39.10 [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 273]); GAUSS() is the manual's Gaussian generator (examples p. 179) |
| E12 | 165-166 | comment says the plot below is commented out, but `setplot` and `plot` (l. 168-176) are active | | fact | plot is attempted (see E7, E8) | |
| E13 | all | emittance and plot axes carry no units | MAD-X units: lengths m, angles rad, energies GeV [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 25] | | | add unit comments |
| E14 | 41-42 | `interpolate=true` in PLOT | "INTERPOLATE replaces expressions stored in element attributes by their value; not yet fixed"; the range of a previous USE is lost [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 120] | new; harmless as the script stands | any later MATCH on `k1lfs` etc. (e.g. after MAKETHIN) has no effect on the elements | rematch before plotting, or plot without INTERPOLATE and use `select, flag=interpolate, slice=n;` before TWISS (p. 142) |
| E15 | 54-60 | no rematch after MAKETHIN | "Rematch tunes and chromaticity as needed after MAKETHIN" [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 175] | new (was an observation on the previous version of this page) | the thin lattice may have other tunes than the matched thick one | repeat the MATCH block (with E2 fixed) after `use, sequence = booster;` of l. 55 |
| E16 | 6, 15-16 | `etax` uses the immediate user variable `beta` | `=` evaluates once (p. 38); BEAM data are available as `beam->beta` [madx_users_guide/02_ch03-09_control_beam_seqedit p. 61-62] | recommendation, not an error at 8 GeV | if the energy is changed by a new BEAM command only, `etax` keeps the 8 GeV factor (0.5 % at 8 GeV, 18 % at 0.8 GeV) | `etax := beam->beta*table(twiss,dx);` `detax := beam->beta*table(twiss,dpx);` |

Further observations (Note (not in source)):
- The script never prints $\alpha_c$ or $\gamma_t$, peak $\beta$, or circumference, which requirements 1, 6 and 10 need. After each TWISS add `value, table(summ,length), table(summ,q1), table(summ,q2), table(summ,dq1), table(summ,dq2), table(summ,alfa), table(summ,gammatr), table(summ,betxmax), table(summ,betymax), table(summ,dxmax);` (SUMM names [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 23]).
- The beam is set only at 8 GeV; requirement 5 needs the injection energy too, at least for apertures and the `etax` correction. A second `beam, particle=proton, energy=pmass+0.8;` followed by TWISS gives the 0.8 GeV columns; normalized strengths are unchanged [madx_users_guide/02_ch03-09_control_beam_seqedit p. 60].
- The tune targets 6.785 / 6.810 and chromaticity 0 are for the present Booster; a replacement lattice needs its own targets.

Corrected optics part of the script (Note (not in source); assembled from the corrections above, not run):

```
option, verify;                              ! warn on undefined variables
kinetic   = 8.;                              ! GeV kinetic; 0.8 for injection
etotal    = pmass + kinetic;                 ! GeV total energy
momentum  = sqrt(etotal^2 - pmass^2);        ! GeV/c
beam, particle = proton, energy = etotal;    ! ENERGY is total energy
call, file = "booster_lattice.madx";         ! missing file: sequence booster, k1lfs, k1ldl, k2lfs, k2ldl
etax  := beam->beta*table(twiss,dx);         ! m, dispersion per dp/p
detax := beam->beta*table(twiss,dpx);        ! rad, per dp/p
use, sequence = booster;
select, flag=twiss, clear;
select, flag=twiss, column=name,s,betx,alfx,mux,etax,detax,bety,alfy,muy;
twiss, file='booster.outx';                  ! no TABLE=, so the SELECT applies
value, table(summ,length), table(summ,q1), table(summ,q2), table(summ,alfa), table(summ,gammatr),
       table(summ,betxmax), table(summ,betymax), table(summ,dxmax);
match, sequence = booster;                   ! periodic matching
vary, name = k1lfs, step = 1.e-4;
vary, name = k1ldl, step = 1.e-4;            ! was k11dl
vary, name = k2lfs, step = 1.e-4;
vary, name = k2ldl, step = 1.e-4;
global, sequence = booster, q1 = 6.785, q2 = 6.810, dq1 = 0., dq2 = 0.;
lmdif, tolerance = 1.e-12;
endmatch;
twiss, file='match.outx';
!****************************                 ! was an uncommented row of stars
makethin, sequence = booster, style = teapot;
use, sequence = booster;
! rematch here (same MATCH block) before the thin TWISS
twiss, file='booster_thin.tfs';
```

## 8. MAD-X commands in the script and where the manual documents them

### 8.1 Commands and syntax that appear in the script

| command / syntax | example in the script | line | manual (PDF page) |
|---|---|---|---|
| assignment, deferred assignment | `kinetic = 8.;` `etax := beta*table(twiss,dx);` | 2, 15 | [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 28, 38-39] |
| built-in constants and functions | `pmass`, `twopi`, `sqrt`, `log`, `cos`, `sin`, `ranf()` | 4, 130-131 | same page, p. 30-36 |
| `value` | `value, kinetic ;` | 9 | [madx_users_guide/02_ch03-09_control_beam_seqedit p. 43-44] |
| `beam` | `Beam, particle = proton, energy = etotal ;` | 12 | same page, p. 58-62 |
| `table(name, column)`, `table(name, element, column)` | `table(twiss,dx)`, `table(twiss, BOOSTER$START, betx)` | 15, 73 | [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 32-34] |
| sequence start marker | `BOOSTER$START` | 73 | appears in printed tables only [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 139; madx_primer p. 23] |
| `use` | `use, sequence = booster;` | 19 | [madx_users_guide/02_ch03-09_control_beam_seqedit p. 46-47] |
| `select, flag=twiss` | `select, flag=twiss, clear;` and `column=...` | 20-21 | same page, p. 47-49 |
| `twiss` | `twiss , table=TWISS, file='booster.outx';` and `twiss, sequence=booster, table = twiss, file= 'booster_thin.tfs';` | 22, 60 | [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 132-135] |
| `match` block | `match, sequence=...; vary, name=..., step=...; global, sequence=..., q1=, q2=, dq1=, dq2=; lmdif, tolerance=...; endmatch;` | 26-33 | [madx_users_guide/05_ch21_ch23_match_aperture p. 143-151] |
| `plot` | `plot, haxis=s, hmin=0, hmax=475, vaxis1=rbetx, rbety, vaxis2=etax, ...` | 41-42 | [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 119-122] |
| `select, flag = makethin` (commented) and `makethin` | `makethin, sequence = booster, style = teapot;` | 50-54 | [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 172-175] |
| `track` block | `track, ...; start, ...; run, turns=..., ffile=..., maxaper={...}; endtrack;` | 87, 152, 161, 178 | examples only [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 123-124; madx_primer p. 16-17]; TRACK chapter not in the wiki |
| macro | `tr$macro(tr$turni) : macro = { };` | 95 | MACRO syntax [madx_users_guide/02_ch03-09_control_beam_seqedit p. 41-42]; the `tr$` names are not in the wiki |
| `eoption` | `eoption, seed = 32754 ;` | 112 | [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 182] |
| control flow | `while(n <= nprotons ) { ... }`, `if(radiusx <= sigx_max) { ... }` | 122, 140 | [madx_users_guide/02_ch03-09_control_beam_seqedit p. 40-41] |
| `write` | `write, table= trackloss, file = "lost.tfs" ;` | 163 | same page, p. 53 |
| `setplot` | `setplot, post = 1 ;` | 168 | [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 122-123] |
| `stop` | `stop ;` | 183 | [madx_users_guide/02_ch03-09_control_beam_seqedit p. 43] |
| comments | `!` | throughout | [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 26] |

Element class names `sbend` and `quadrupole` appear only inside the commented `select, flag = makethin, class = ...` lines (l. 50-53).

### 8.2 What a design agent needs beyond the script

The earlier version of this page listed eight items that no source showed. The MAD-X User's Guide and Primer now cover all of them except tracking details; the syntax is on `madx_reference.md`. Pointers, with the facts this page relies on:

1. Elements [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 75-89]: SBEND (L = arc length) and RBEND (L = straight length, converted to the arc length when OPTION RBARC is true, the default [madx_users_guide/02_ch03-09_control_beam_seqedit p. 45]); ANGLE, K1 (enters the thick bend map, so combined-function magnets are SBENDs with K1), E1, E2 (E1 = E2 = ANGLE/2 gives parallel faces), FINT, HGAP (default 0 = hard edge); DIPEDGE (thin edge, H = 1/$\rho$, E1, FINT, HGAP); QUADRUPOLE (L, K1), SEXTUPOLE (L, K2), MARKER, RF cavity.
2. Sequences: `name: SEQUENCE, L=..., REFER=centre|entry|exit; elem, AT=..., FROM=...; ENDSEQUENCE;` with drifts generated by USE; overlaps more than 1 micrometre are a fatal "negative drift length" [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 110-113].
3. Global results: SUMM table (LENGTH, ALFA, GAMMATR, Q1, Q2, DQ1, DQ2, BETXMAX, BETYMAX, DXMAX) [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 23].
4. Local matching constraints, weights, minimisers, USE_MACRO (Section 4.1 to 4.6) [madx_users_guide/05_ch21_ch23_match_aperture].
5. Geometry: SURVEY gives X, Y, Z, THETA, PHI, PSI at the end of every element; only SBEND, RBEND and thin MULTIPOLE angles count; use the thick sequence [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 130-131].
6. Off-momentum optics: `TWISS, DELTAP=-0.01:0.01:0.005;` (list or range) and CHROM [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 132-133].
7. Errors (EALIGN, EFCOMP), orbit correction (CORRECT, MICADO, SVD), APERTURE with n1 (all defaults are LHC values and must be overridden) [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 176-190; madx_users_guide/05_ch21_ch23_match_aperture p. 159-171].
8. Saving the matched lattice: SAVE, SEQUENCE=..., FILE=... [madx_users_guide/02_ch03-09_control_beam_seqedit p. 67-69].

Still not covered by the wiki: the TRACK module chapter, dynamic-aperture tracking recipes in MAD-X, PTC commands beyond the Primer's example, EMIT. The printed labels of the older MAD 8.17 summary are in Section 8.3.

### 8.3 MAD output shown in the sources (MAD 8.17, 1994)

The Main Injector appendix reproduces raw MAD 8.17 output, not input [main_injector_1994/12_appendix_lattice_files p. 506-543]. MAD 8 is the predecessor of MAD-X; the format below is MAD 8's. It shows what a Twiss and survey of a complete ring contain, and serves as a model for the checks a design agent should print.

Twiss table header (p. 507): `"MAD" Version: 8.17`, run date and time, "Linear lattice functions for beam line: MI_19", `delta(p)/p = 0.000000`, `symm = F`, `Range: #S/#E`. Columns (p. 507): pos. no., element name, occurrence number, dist [m], betax [m], alfax [1], mux [2pi], x(co) [mm], px(co) [.001], Dx [m], Dpx [1], betay [m], alfay [1], muy [2pi], y(co) [mm], py(co) [.001], Dy [m], Dpy [1]. Values are at the exit of each listed element (MAD 8 convention; the table does not state it, the source page infers it). Markers `M_nnn` at quadrupole centres give the beta extrema (alfa crosses zero there).

Twiss summary of the ring (p. 529), as printed:

| label | value |
|---|---|
| total length | 3319.390644 m |
| delta(s) | 0.000000 mm |
| alfa | 0.214335E-02 |
| gamma(tr) | 21.599969 |
| Qx, Qy | 26.425002, 25.414999 |
| Qx', Qy' | -33.680129, -32.868866 |
| betax(max), betay(max) | 60.004873 m, 63.077526 m |
| Dx(max), Dx(r.m.s.) | 1.972394 m, 1.203958 m |
| Dy(max), Dy(r.m.s.) | 0, 0 |
| xco(max), xco(r.m.s.), yco(max), yco(r.m.s.) | 0 |

Checks (Note (not in source), from the source page): $1/21.599969^2 = 2.1434\times10^{-3}$ = `alfa`, so `alfa` is the momentum compaction $\alpha_c$ and `gamma(tr)` $= 1/\sqrt{\alpha_c}$; `Dx(max)` is printed as a positive magnitude although every arc row is negative. The printout does not show whether sextupoles were on; `Qx'`, `Qy'` agree with the natural chromaticities quoted elsewhere (-33.6 / -33.9 in Table 1-1 [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9]; -33.65 / -32.87 for sextupole sizing [main_injector_1994/05_ch3.1b_magnets p. 200]), so they are natural values.

Survey of the quadrupole-centre markers (p. 530-534): columns sum(L) [m], arc [m], x, y, z [m], theta, phi, psi [rad]; closure errors at the end: error(x) = $-0.583\times10^{-5}$ m, error(z) = $0.872\times10^{-5}$ m, error(theta) = $-0.224\times10^{-7}$ rad; theta advances by 6.283186 rad = $2\pi$; survey arc 3319.418686 m. Note (not in source): these are the closure numbers a MAD-X `survey` of a design ring should also give (micrometres and $10^{-8}$ rad); a large closure error means the bend angles do not sum to $2\pi$.

Note (not in source): MAD 8 prints the dispersion with respect to `delta(p)/p` according to the header; the MI file does not state the beam energy, so it cannot test the $p_t$ normalization of MAD-X (Section 7.2). At 8.9 GeV/c the $p_t$ factor would be 0.99447 (0.55 %), larger than the 3-digit precision of the printed `Dx`.

## Part C. Benchmark cases

## 9. How to use the benchmarks

### 9.1 Purpose and general rules

Purpose: before trusting MAD-X output for a new lattice, build each benchmark below in the same way the new lattice will be built (same element types, same edge treatment, same energy definition, same dispersion normalization) and compare with the expected numbers. Start with benchmark 0 (Section 9.3), whose expected numbers are MAD-X output: it checks the installation. Then benchmarks 10 and 11 check the physics model.

Note (not in source): the independent check quoted in every section ("own check") was done for this page with a linear transfer-matrix code written for the purpose: thick elements; combined-function and pure dipoles as sector bodies with horizontal focusing $K_1 + h^2$ and vertical $-K_1$; dipole edges as thin lenses with horizontal $M_{21} = +h\tan e$ and vertical $M_{21} = -h\tan e$ ($e$ = edge angle; for a dipole with parallel end faces $e = \theta/2$ at each end; no fringe-field correction); dispersion with respect to $\delta$; $\alpha_c = (1/C)\oint hD\,ds$ by integration over 50 slices per metre; maxima over the same slices. It is not MAD-X. Agreement of that code with the printed results is evidence that the inputs below are complete; MAD-X must reproduce the same numbers if its elements are defined to mean the same physics.

General rules (Note (not in source), from the checks below):
1. **Dipole edges.** Four of the five lattices (Booster, Teng, PD2, Chou) reproduce the published tunes only if the dipoles have edge focusing of a parallel-face magnet (edge angle $\theta/2$ at each end). With sector dipoles the errors are 0.24 in $Q_x$ (Booster), swapped cell tunes and $\gamma_t^2$ off by a factor 3 (Teng), 0.19 in $Q_x$ (PD2). The PD2 report requires it explicitly: dipoles are curved but their end faces are parallel, and "vertical edge focusing must be included in the lattice design" [protondriver2_2002/01_ch01-03_layout_optics p. 24]; the Booster laminations are parallel, giving "a small edge-angle focusing at each magnet end" [booster_1973/01_p001-053 p. 11]. In MAD-X: SBEND with E1 = E2 = ANGLE/2 (Section 9.2 f).
2. **Dispersion normalization.** Compare dispersion per $\delta$. MAD-X `DX` is per $p_t$: multiply by $\beta_0$ of the BEAM energy (0.994475 at 8 GeV, 0.841811 at 0.8 GeV) [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 22; madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 269]; table of expected `DX` values in Section 9.2 b.
3. **Maxima.** Printed maxima are maxima over printed rows (element ends or slice ends). A code that reports the continuous maximum can be higher by 0.05 % (Teng $\beta$) to 16 % (Teng mid-D dispersion, whose maximum lies in rows that were not printed).
4. **Energy.** Linear optics depends only on normalized strengths ($K_1$, $h$, $\theta$). Give the beam energy that the listing used to convert fields into normalized strengths, or enter normalized strengths directly. In MAD-X the BEAM energy then changes only the $p_t$-normalized output (`DX`, `DPX`, `DXMAX`, and possibly `DQ1`, `DQ2`, `ALFA`).
5. **What to compare.** Tunes (fractional and integer), $\beta$, $\alpha$, $D$, $D'$ at named points, the maxima, $\alpha_c$ (compare $\alpha_c$ rather than $\gamma_t^2$ when $\alpha_c$ is near zero: Teng $\gamma_t^2 = -1811$ is $\alpha_c = -5.52\times10^{-4}$).
6. **Row location.** Compare rows at the same physical point: MAD-X rows are at element ends, the 1970 Booster SYNCH rows at element entrances (Section 9.2 a).
7. **Weak bends.** Edge focusing scales as $h\tan e \approx h\theta/2$; the MI dipoles ($\rho$ = 292 m, $\theta$ = 0.021 rad) make the edge treatment irrelevant (Section 15), so the MI benchmark cannot detect a missing edge. Lattices with $\rho \approx 20$ to 50 m and bends of 0.06 to 0.28 rad (Booster, PD2, Chou, and any 1.4 T replacement) can.
8. **Matching benchmarks.** Where gradients are not printed (MI ring and 8 GeV line), the benchmark is: same geometry, gradients matched to the printed phase advances, then compare $\beta$ and $D$. This tests the geometry, the dipole and drift modelling and the dispersion integration, not the conversion of gradients.

### 9.2 Comparing MAD-X output with published numbers: MAD-X conventions

**(a) Where a row sits.**
- MAD-X: "compute the linear lattice functions at the centre of the element instead of at its end" is the meaning of the TWISS attribute CENTRE (default false), so without it every TWISS row holds the values at the end (exit) of its element, and S is the position of the element end [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 133, column list from Ch. 1]. Values inside elements: `SELECT, FLAG=interpolate, CLASS=..., SLICE=n` (or STEP=, AT=) writes rows inside the selected elements; "this may behave unexpectedly with CENTRE" (p. 142). SAVEBETA saves "the values at the end of the place" (p. 137); SURVEY gives coordinates at the end of each element (p. 130).
- Teng's SYNCH printouts (benchmark 11): s is at the end of the named element (row 0 at s = 0 is the start of the line) [teng_transition_design p. 13-16]. Row $i$ maps directly to the MAD-X row of the same element. Check: row 11 (QF, s = 29.74340, end of the first QF half) has $\alpha_x = 0$, the QF centre.
- The 1970 Booster SYNCH listing (benchmark 10): the source page states "values are listed at the exit of the named element" and adds that `existing_booster_lattice_and_magnets.md` found by an independent calculation that they sit at the start [booster_1973/01_p001-053 p. 14, source-page note]. Note (not in source), resolved here with the printed edge kicks: a thin edge lens with $M_{21} = +a$ (horizontal) and $-a$ (vertical) changes $\alpha_x$ by $-\beta_x a$, $\alpha_y$ by $+\beta_y a$ and $D'$ by $+aD$, and leaves $\beta$ and $D$ unchanged. With $a$ = 0.00086636 m$^{-1}$ (EF):

| quantity | row 3 "EF" (s = 0.6) | row 3 value + edge kick | row 4 "F" (s = 0.6), printed |
|---|---|---|---|
| $\alpha_x$ | -0.01782 | $-0.01782 - 33.67302\times0.00086636 = -0.04699$ | -0.04700 |
| $\alpha_y$ | -0.11378 | $-0.11378 + 5.34173\times0.00086636 = -0.10915$ | -0.10915 |
| $D'$ | 0.00000 | $0 + 3.18908\times0.00086636 = 0.00276$ | 0.00276 |

and at the exit edge: row 8 "EF" (s = 3.48961) $\alpha_x$ = 3.77677, row 9 "O" $\alpha_x$ = 3.75868 = $3.77677 - 20.88146\times0.00086636$; $\alpha_y$: $-2.06544 + 10.82230\times0.00086636 = -2.05606$ (printed -2.05606). The row labelled EF holds the values before that edge acts, and the row of the next element holds the values after it. Also row 1 is labelled OO at S = 0.0, the start of the first OO (length 0.3 m). So each row of the 1970 listing holds the values at the entrance of the named element, its S is the entrance position, and row 37 (S = 19.75845, labelled OO again) is the end of the period. The "exit" wording of the source page is wrong; the "start" finding of `existing_booster_lattice_and_magnets.md` agrees with this check. Period totals (tunes, $\gamma_t$) and the values at the symmetry points (s = 0, 9.87922, 19.75845, where $\alpha = D' = 0$) do not depend on it.
- Consequence for the comparison: SYNCH row $i$ (element $i$) = MAD-X row of element $i-1$; SYNCH row 37 = MAD-X row of the last element. With the edges inside the SBEND (E1, E2), MAD-X has no row between edge and body: the MAD-X row at the end of the drift before F equals SYNCH row 3 (before the edge), and the row at the end of the F SBEND equals SYNCH row 9 (after the exit edge). SYNCH rows 4 and 8 (between edge and body) have MAD-X counterparts only if the edges are separate DIPEDGE elements (H = $h$, E1 = $\theta/2$, with E1 = E2 = 0 on the SBEND) [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 78-79]; the DIPEDGE row then holds the value after the kick, i.e. SYNCH row 4 (entrance edge) and row 9 (exit edge). Rows 5 to 7 inside F: split each magnet into four SBENDs of 0.722403 m with ANGLE/4 and the same K1, edge angle only on the outer faces, or use `SELECT, FLAG=interpolate, CLASS=sbend, SLICE=4`.
- MAD-X Primer example (benchmark 0): it uses `twiss, centre`; the S column of some rows (sextupoles 0.4 m before their AT, drifts) does not match element centres and the Primer does not explain it [madx_primer p. 23-24, Caveats]. Compare that table by element name, not by S.

**(b) Dispersion: `DX` = $D_\delta/\beta_0$.** The published dispersions of all benchmarks are per $\delta$ (SYNCH XEQ, Teng XEQ, PD2, Nagaitsev-Lebedev figure, Chou). MAD-X prints `DX` $\approx D_\delta/\beta_0$ and `DPX` $\approx D'_\delta/\beta_0$, where $\beta_0$ belongs to the energy in the MAD-X BEAM command, not to the energy of the listing (the normalized lattice is the same at every energy) [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 22, 135; madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 269, 273]. `DXMAX` in SUMM is the maximum of $\lvert$`DX`$\rvert$ (p. 23) and needs the same factor. Expected MAD-X values (Note (not in source); $\beta_0$ from the table in the Conventions section; arithmetic $D_\delta/\beta_0$):

| benchmark, point | $D_\delta$ published (m) | BEAM kinetic energy | $\beta_0$ | expected `DX` (m) |
|---|---|---|---|---|
| Booster 1970, mid-F (s = 0) | 3.18908 [booster_1973/01_p001-053 p. 14] | 8 GeV | 0.994475 | 3.18908/0.994475 = 3.20680 |
| same | same | 0.8 GeV | 0.841811 | 3.18908/0.841811 = 3.78836 |
| same | same | 400 MeV (present injection) | 0.713056 | 3.18908/0.713056 = 4.47241 |
| same | same | 200 MeV (1970 injection) | 0.566160 | 3.18908/0.566160 = 5.63282 |
| Booster 1970, mid long straight | 1.84140 | 8 GeV / 0.8 GeV / 400 MeV / 200 MeV | as above | 1.85163 / 2.18743 / 2.58241 / 3.25244 |
| Teng normal cell, QF centre | 5.31289 [teng_transition_design p. 13] | 400 GeV | 0.9999973 | 5.31290 (factor $1 + 2.7\times10^{-6}$, invisible) |
| Nagaitsev-Lebedev cell, $D^{max}$ | 0.5999 (own check, parallel faces; figure about 0.60) [nagaitsev_lebdev_rcs p. 4] | 8 GeV / 2 GeV | 0.994475 / 0.947644 | 0.6032 / 0.6330 |
| PD2 ring, $D^{max}$ | 2.523 [protondriver2_2002/01_ch01-03_layout_optics p. 40] | 8 GeV / 0.8 GeV / 600 MeV | 0.994475 / 0.841811 / 0.792438 | 2.5370 / 2.9971 / 3.1838 |
| Chou ring, $D^{max}$ | 2.4 [chou_rcs p. 2] | 8 GeV | 0.994475 | 2.413 |
| MAD-X Primer SPS, QF centre | `DX` printed by MAD-X = 2.568011301 [madx_primer p. 23] | 450 GeV total | 0.9999978 | $D_\delta$ = 2.568006 |

Note (not in source): the Teng and SPS cases cannot test the normalization ($1/\beta_0 - 1 \le 3\times10^{-6}$). The Booster benchmark at 8 GeV tests it at 0.56 % (3.2068 against 3.1891 m, ten times the 0.002 m tolerance); a run of the same lattice with BEAM at 200 MeV changes `DX` by the factor 1.7663 and is the clearest test that the installed MAD-X follows the manual.

**(c) Chromaticity.** The manual is not consistent. Ch. 1 defines DQ1 $= \partial Q_1/\partial p_t$ and says functions printed by MAD-X "must be multiplied by $\beta_0$ a number of times equal to the order of the derivative" [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 22-23; madx_users_guide/01_contents_ch01-02_conventions_command_format p. 24]; that would give $\xi = dQ/d\delta = \beta_0\,$DQ1. The CHROM description says the tunes are computed at DELTAP and DELTAP + $10^{-6}$ and the difference divided by $10^{-6}$ "gives the chromaticity" [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 132-133], which is a derivative with respect to DELTAP; DELTAP is $\Delta p/p_0 = \delta$ by the definition in Ch. 1 [madx_users_guide/01_contents_ch01-02_conventions_command_format p. 20-21], although the TWISS attribute list calls it "relative energy error" [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 132]. The manual does not say whether the CHROM result is converted to $p_t$. Without CHROM the chromaticities come from the first- and second-order matrices (same page). The pitfall list adds that with coupling MAD-X seems to ignore the coupling in the chromaticity [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 269]. Test (Note (not in source)): on the Booster benchmark with BEAM at 0.8 GeV, compute $\xi = [Q(\delta = +10^{-4}) - Q(\delta = -10^{-4})]/(2\times10^{-4})$ from `TWISS, DELTAP=-1.e-4:1.e-4:2.e-4;` (two values; DELTAP syntax p. 132), which is $dQ/d\delta$ by construction, and compare with DQ1 from a TWISS without and with CHROM: agreement means DQ1 is per $\delta$; a ratio of 0.8418 means per $p_t$. At 8 GeV the two differ by only 0.55 %. Published chromaticities are per $\delta$: PD2 natural -13.61 / -11.88 [protondriver2_2002/01_ch01-03_layout_optics p. 29]; Chou -15.1 / -15.5 [chou_rcs p. 2]; MAD-X's own Primer output DQ1 = -33.5615573, DQ2 = -33.5984800 at 450 GeV, where the two conventions agree to $2\times10^{-6}$ [madx_primer p. 22].

Off-momentum lattice functions: Ch. 37 relates MAD-X and Courant-Snyder functions by $\beta_{xM} = \beta_{xC}(1+\delta)$, $\alpha_{xM} = \alpha_{xC}$, $\gamma_{xM} = \gamma_{xC}/(1+\delta)$ [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 268], while Ch. 38 says the Twiss module actually uses $(x, x')$ and not the canonical $(x, p_x)$ (p. 269). The manual does not reconcile the two. Note (not in source): for off-momentum comparisons at $\delta = \pm2$ % (PD2 Fig., Section 5.2) this leaves a possible 2 % ambiguity in $\beta$; at $\delta = 0$ there is none.

**(d) ALFA and GAMMATR.** SUMM lists ALFA "momentum compaction factor $\alpha_c$" and GAMMATR "transition energy $\gamma_{tr}$" [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 23]; the BEAM block also stores ALFA and DTBYDS (phase slip factor), computed by "some modules" [madx_users_guide/02_ch03-09_control_beam_seqedit p. 60-61]. The manual gives no formula, no sign convention, and says nothing about GAMMATR when $\alpha_c < 0$ [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss, Caveats]. MAD-X's slip factor is $\eta = 1/\gamma^2 - 1/\gamma_t^2$ (eq. 7.3) [madx_users_guide/02_ch03-09_control_beam_seqedit p. 60]. In the Primer output ALFA = 1.68070033e-3 and GAMMATR = 24.3924182; Note (not in source): $1/\sqrt{1.68070033\times10^{-3}} = 24.3924$, so there GAMMATR $= 1/\sqrt{\mathrm{ALFA}}$ [madx_primer p. 22-23]. Tests (Note (not in source)):
- Booster benchmark: the per-$\delta$ value is $\alpha_c = 1/5.445831^2 = 0.033719$ ($\gamma_t$ = 5.4458) [booster_1973/01_p001-053 p. 14]. If ALFA is the per-$\delta$ momentum compaction it is the same for BEAM at 8 GeV and at 0.8 GeV. If MAD-X computed it from the per-$p_t$ dispersion it would be $\alpha_c/\beta_0$: 0.033905 ($\gamma_t$ 5.4308) at 8 GeV and 0.040054 ($\gamma_t$ 4.9966) at 0.8 GeV. Either way, run both energies and calibrate against 0.033719 before using ALFA for requirement 6.
- Teng ring: ALFA must be negative, $-5.5215\times10^{-4}$ (mid-D) and $-2.0929\times10^{-4}$ (mid-F) (own check, equal to the printed $\gamma_t^2$ = -1811.0997 and -4778.1238) [teng_transition_design p. 14, 16]. Compare ALFA and its sign; do not use GAMMATR, whose value for $\alpha_c < 0$ is not documented (SYNCH printed $\gamma_t^2 < 0$; MAD-X may print something else).
- For requirement 6 use ALFA: no transition crossing up to 8 GeV needs $\alpha_c < 1/\gamma^2 = 1/9.526311^2 = 0.011019$, or $\alpha_c < 0$.

**(e) Maxima: BETXMAX, BETYMAX, DXMAX.** The manual defines them as "largest $\beta_x$", "largest $\beta_y$" and "maximum of $\lvert D_x\rvert$" [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 23] and does not say whether the maximum is over the table rows or continuous. In the Primer example (with CENTRE) BETXMAX = 107.544319159 m equals the QF-centre row 107.5443192 m [madx_primer p. 23]; in a symmetric FODO cell that is also the continuous maximum, so it does not decide the question. Test (Note (not in source)): in benchmark 10 with each magnet as one SBEND, the largest $\beta_y$ at an element end is 20.45649 m (D ends at the long straight), the continuous maximum 20.473 m (own check, inside D); BETYMAX tells which. In Teng's ring the printed XEQ maximum (44.53 m, mid-D) is over printed rows only, while MAD-X rows include every normal-cell QF centre if the quadrupoles are entered as two halves (as in the printout), so MAD-X should give $D^{max}$ = 51.69 m there (`DXMAX` = 51.69 m, $\beta_0 \approx 1$).

**(f) Element modelling for the benchmarks in MAD-X.** Note (not in source) unless cited.
- Parallel-face dipole: SBEND with E1 = E2 = ANGLE/2; "to get an SBEND with parallel faces (an RBEND) set E1 = E2 = half the bend angle"; E1, E2 with the same sign as ANGLE reduce the outer length [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 77]. With FINT = 0 (default, hard edge, p. 78) this is the model of the own check. K1 of an SBEND enters the thick map, so a combined-function magnet is one SBEND with ANGLE and K1 (p. 77).
- RBEND: L is the straight length and is converted to the arc length when OPTION RBARC is true (default) [madx_users_guide/02_ch03-09_control_beam_seqedit p. 45; madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 76]; `option, -rbarc;` makes L the arc length (p. 76). The SYNCH and PD2 lengths are arc lengths of the body. Entering them as RBEND L with RBARC true adds $L\theta^2/24$ per magnet: Booster F $2.889612\times0.0707424^2/24 = 0.60$ mm, D 0.44 mm, $48\times(0.60 + 0.44)$ mm = 49.8 mm on the ring, i.e. LENGTH = 474.253 m instead of 474.203 m. A LENGTH off by 0.05 m in benchmark 10 is this error.
- Element statements for the benchmarks (normalized values from Sections 10 to 14):
  - Booster F: `F: SBEND, L=2.889612, ANGLE=0.0707424, K1=0.0542196, E1=0.0353712, E2=0.0353712;` D: `D: SBEND, L=2.889612, ANGLE=0.0601571, K1=-0.0577065, E1=0.0300786, E2=0.0300786;` (or 4 SBENDs per magnet, Section 9.2 a).
  - Teng: `B: SBEND, L=6.0706, ANGLE=0.00872665, E1=0.00436332, E2=0.00436332;` `QF: QUADRUPOLE, L=1.0668, K1=0.0159266;` `QD: QUADRUPOLE, L=1.0668, K1=-0.0159266;` (half quadrupoles as in the printout).
  - Nagaitsev-Lebedev: `bD: SBEND, L=2.13216, ANGLE=0.0628319;` run with and without `E1=E2=0.03141595`, since the edge type is not stated; `qF: QUADRUPOLE, L=0.659, K1=0.596119;` `qD: QUADRUPOLE, L=0.659, K1=-0.594736;`.
  - PD2: `B1: SBEND, L=5.646, ANGLE=0.284254, E1=0.142127, E2=0.142127;` `B2: SBEND, L=1.188, ANGLE=0.059811, E1=0.029906, E2=0.029906;` `QF: QUADRUPOLE, L=1.262, K1=0.337941;` `QD: QUADRUPOLE, L=1.126, K1=-0.337941;`.
  - Chou: `B: SBEND, L=5.2, ANGLE=0.261799, E1=0.130900, E2=0.130900;` quadrupoles L = 1.238 m, K1 = $\pm$0.34604.
- Sign of the edge: in the 1970 listing the edge has horizontal $M_{21} > 0$ (defocusing) and vertical $M_{21} < 0$ (focusing). A positive E1 for a positive ANGLE (outer length reduced, towards parallel faces) gives this sign. Check it on benchmark 10: wrong sign gives tunes further from 6.70 / 6.80 than the sector-magnet values 6.939 / 6.665.
- Sequence: REFER=centre is the default, AT is then the element centre; drifts are generated by USE; overlapping elements (gap below -1 micrometre) are a fatal error [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 110-112]. The benchmarks start at a symmetry point (mid-F, mid-D, QF or QD centre); the sequence editor CYCLE makes a sequence start at a marker [madx_users_guide/02_ch03-09_control_beam_seqedit p. 65].
- BEAM: give `particle=proton` and the total energy; strengths are entered normalized, so the energy only changes the $p_t$-normalized columns.
- TWISS output: do not give TABLE= if a column SELECT is used (Section 7.9, E5).

### 9.3 Benchmark 0: the MAD-X Primer SPS example (printed MAD-X output)

Source: W. Herr, G. Sterbini, "A MAD-X Primer", CERN BE Department note, July 2017, Appendix 1, example 1 [madx_primer p. 19-24]. It is the only case in the references with a complete MAD-X input and the MAD-X output printed. It tests the installation, BEAM with total energy, a sequence with REFER=centre, thin multipole bends, thick quadrupoles and sextupoles, TWISS with CENTRE and the SUMM table. It does not test the $p_t$ normalization ($\beta_0 = 0.9999978$), dipole edges or thick bends. It is an SPS model (6912 m, 450 GeV), not a Booster-like ring.

Input [madx_primer p. 19-22] (example 1 lists all 108 cells explicitly with "..." in the middle; example 2 generates the same sequence with a WHILE loop and gives identical output [madx_primer p. 9, 25-26]):
- Parameters: `circum = 6912.00; ncell = 108; lcell = circum/ncell;` (64 m) `lquad = 3.085; lsex = 1.0;`
- Elements: `mbsps: multipole, lrad=dummy, knl={2.0*pi/(8*ncell)};` (thin bend, $2\pi/864 = 7.2722\times10^{-3}$ rad; `dummy` is undefined and therefore zero [madx_primer, Caveats]); `qsps: quadrupole, l=lquad; qf: qsps, k1:=kqf; qd: qsps, k1:=kqd; kqf = 1.4631475E-02; kqd = -1.4643443E-02;` `lsf: sextupole, l=lsex, k2:=ksf; lsd: sextupole, l=lsex, k2:=ksd; ksf = 2.0284442E-02; ksd = -3.8394267E-02;` `bpm: monitor, l=0.1; ch: hkicker, l=0.1; cv: vkicker, l=0.1;`
- Sequence: `cassps: sequence, refer=centre, l = circum;` marker `start_machine` at 0, `end_machine` at 6912.00; in cell $n$ ($n$ = 1..108) the centres are at $(n-1)\times64$ m plus: qf 1.5425, lsf 4.0425, ch 4.6425, bpm 4.7425, mbsps 5.0425, 11.4425, 23.6425, 30.0425, qd 33.5425, lsd 36.0425, cv 36.6425, bpm 36.7425, mbsps 37.0425, 43.4425, 55.6425, 62.0425 (the loop of example 2 writes these as `lquad2 + 0, 2.5, 3.1, 3.2, 3.5, 9.9, 22.1, 28.5, 32.0, 34.5, 35.1, 35.2, 35.5, 41.9, 54.1, 60.5` with `lquad2 = lquad/2`).
- Commands: `Beam, particle = proton, sequence=cassps, energy = 450.0;` `use, period=cassps;` `select, flag=twiss, column=name,s,x,y,mux,betx,muy,bety,dx,dy;` `twiss, centre, file=twiss.out;`

Expected output (printed by MAD-X 1.11, 2003) [madx_primer p. 10-11, 22-24]:

| quantity | MAD-X output |
|---|---|
| LENGTH | 6912 m |
| Q1, Q2 | 26.58, 26.62 |
| DQ1, DQ2 | -33.5615573373, -33.5984799903 |
| ALFA | 0.00168070032886 |
| GAMMATR | 24.3924182122 |
| BETXMAX, BETYMAX | 107.544319159 m, 107.497305443 m |
| DXMAX, DXRMS | 2.5680113011 m, 1.93043782638 m |
| DYMAX, orbit maxima and rms | 0 |
| header MASS, PC, GAMMA | 0.938271998 GeV, 449.999021827 GeV, 479.605062241 |
| row QF (centre, S = 1.5425) | BETX 107.5443192 m, DX 2.568011301 m |
| row MBSPS (S = 5.0425) | BETX 94.87888064 m, DX 2.410646213 m |
| row QD (centre, S = 33.5425) | BETX 19.51348873 m, DX 1.255914454 m |
| row CASSPS$START (S = 0) | BETX 103.8655173 m, DX 2.523441048 m |

Tolerances and caveats (Note (not in source)): the numbers come from the same code, so a working installation should agree to about $10^{-6}$ relative in tunes, ALFA and betas. Differences larger than that point to the MAD-X version or to options: a non-zero LRAD of a MULTIPOLE with `OPTION, THIN_FOC=true` adds the weak focusing of the bend [madx_users_guide/03_ch10-14_elements_beamlines_sequences p. 82] (in the Primer input LRAD = `dummy` = 0, so no weak focusing; Note (not in source): set LRAD to a non-zero value and the tunes change); the proton mass differs between versions (0.938271998 GeV in this output, 0.93827208816 GeV in v5.08.01), which changes PC and GAMMA in the 7th digit but not the normalized optics; the chromaticity includes the sextupoles at the listed strengths, and the Primer's example 3 shows DQ near zero for a reason the note does not give [madx_primer, Caveats]. Compare rows by name (the S column of some rows is unexplained, Section 9.2 a).

### 9.4 Summary of the benchmarks

| # | lattice | energy, $B\rho$ | length | what it tests | quality of the reference numbers |
|---|---|---|---|---|---|
| 9.3 | MAD-X Primer SPS example | 450 GeV total energy, 1501 T m | 64 m x 108 = 6912 m | the MAD-X installation; thin bends, SUMM readout | MAD-X output printed to 9-12 digits; complete input |
| 10 | present Booster period, 1970 SYNCH | 8 GeV, 29.65 T m | 19.75845 m x 24 = 474.203 m | combined-function sector magnets, thin edge lenses, positive $\alpha_c$ ($\gamma_t = 5.446$); the $p_t$ normalization of `DX` | printed to 5-6 digits, full input; own check agrees to $\le 10^{-4}$ |
| 11 | Teng FODO cell and pi-insertion superperiods, SYNCH | 400 GeV, 1337.38 T m | 59.4868 m cell; 1034.63862 m x 6 = 6207.83 m | separated function, parallel-face dipoles, pi-insertion, negative $\alpha_c$ | printed to 5-8 digits, full input; own check agrees to $10^{-5}$ in tunes and to 0.01 in $\gamma_t^2$ |
| 12 | Nagaitsev-Lebedev RCS cell (Table II) | 8 GeV, 29.65 T m | 8.38232 m | separated-function FODO, small $D$ | full cell input; published optics only as "102 deg" and figure readings; dipole edge type not stated |
| 13 | PD2 cell, arc module, ring | 8 GeV, 29.65 T m (source uses 29.7) | 10.777 m x 44 = 474.188 m | doublet cells, achromatic modules, transparent arcs, parallel-face dipoles, $\gamma_t = 13.758$ | magnet table and published optics exact; positions inside the cell reconstructed; own check within about 4 % |
| 14.1 | Chou ring | 8 GeV, 29.65 T m | 10.52696 m x 48 = 505.294 m | doublet missing-dipole modules, $\gamma_t = 18.6$ | magnet table and published optics; cell layout reconstructed; own check reproduces tunes to 0.01 |
| 15.1-15.2 | Main Injector 90 degree FODO arc cell, MAD 8.17 | any (normalized); ring 8.9 to 150 GeV/c | 34.5772 m cell; ring 3319.39 m | separated-function FODO, weak bends, dispersion; matching of two quad families to phase advance | Twiss printed to 3 decimals at every element exit; dipole and quad-centre positions derived from the printout; dipole and quad lengths from the magnet chapters; gradients not printed; arc not exactly periodic (about ±3 %); own thin-lens check only |
| 15.5 | Booster-to-MI 8 GeV line, regular 90 degree cell, MAD 8.17 | 8 GeV, 29.65 T m | 30.022 m cell | FODO with two bends per half-cell, periodic $\beta$ and $D$ | Twiss at quads and at both ends of each dipole, read from page images; gradients and quad length not printed; own thin-lens check only |
| 15.4 | Main Injector ring summary and survey | | 3319.390644 m (Twiss) / 3319.418686 m (survey arc) | circumference convention (arc versus chord), survey closure, summary format | complete printed numbers; not reproducible without the full input |

## 10. Benchmark: present Booster period (1970 SYNCH listing)

Source: Table B-I of NAL TM-405 (January 1973), a SYNCH run "BOOSTER LATTICE TUNE INCLUDING EDGE FUCUSING 2/16/70" [booster_1973/01_p001-053 p. 14]. The listing is a faint line-printer scan; a few digits were fixed by the source-page author using the mirror symmetry of the period and transfer relations between rows, and the author rebuilt the period and reproduced the printed results.

### 10.1 Input

Beam: 8 GeV kinetic protons; the listing uses $B\rho = 296.500$ kG m (F) and 296.502 kG m (D), i.e. 29.65 T m [booster_1973/01_p001-053 p. 14].

Element definitions as printed (units kG/m, kG m, kG inferred by the source-page author from $B\rho$; the last parameter "200." is unexplained) [booster_1973/01_p001-053 p. 14]:

| name | type | length (m) | parameters as printed |
|---|---|---|---|
| OO | drift | 0.3 | |
| O | drift | 0.25 | |
| OOO | drift | 1.5 | |
| F | combined-function magnet slice | 0.722403 | $B'$ = 16.0761 kG/m, $B\rho$ = 296.500 kG m, $B$ = 7.2588 kG |
| D | combined-function magnet slice | 0.722403 | $B'$ = -17.1101 kG/m, $B\rho$ = 296.502 kG m, $B$ = 6.1727 kG |
| EF | thin matrix (edge of F) | 0 | x: $M_{21}$ = +0.00086636 m$^{-1}$; y: $M_{21}$ = -0.00086636 m$^{-1}$ |
| ED | thin matrix (edge of D) | 0 | x: $M_{21}$ = +0.00062639 m$^{-1}$; y: $M_{21}$ = -0.00062639 m$^{-1}$ |

Period (36 elements, start at the middle of the 1.2 m mid-F straight), repeated 24 times [booster_1973/01_p001-053 p. 14]:

```
OO OO EF F F F F EF O O ED D D D D ED OOO OOO OOO OOO ED D D D D ED O O EF F F F F EF OO OO
```

i.e. half mid-F straight 0.6 m, F magnet 2.889612 m (4 slices), F-D gap 0.5 m, D magnet 2.889612 m, long straight 6.0 m, D magnet, F-D gap 0.5 m, F magnet, half mid-F straight 0.6 m. Period 19.75845 m; ring 474.203 m.

Normalized values for a code that takes $K_1$, angle and edge angle (Note (not in source), arithmetic from the listing):

| magnet | length (m) | $h = B/B\rho$ (m$^{-1}$) | $\rho$ (m) | $\theta$ per magnet (rad) | $K_1 = B'/B\rho$ (m$^{-2}$) | edge thin-lens $a$ (m$^{-1}$) | equivalent edge angle $\theta/2$ (rad) |
|---|---|---|---|---|---|---|---|
| F | 2.889612 | 0.0244816 | 40.8470 | 0.0707424 | +0.0542196 | 0.00086636 (listing); $\tan(\theta/2)/\rho$ = 0.00086631 | 0.0353712 |
| D | 2.889612 | 0.0208184 | 48.0344 | 0.0601571 | -0.0577065 | 0.00062639 (listing); $\tan(\theta/2)/\rho$ = 0.00062638 | 0.0300786 |

Checks: $48(\theta_F + \theta_D) = 48\times0.1308995 = 6.28318 = 2\pi$ (the handwritten "DESIGN CASE" note on the page states $48\times2.8896(B_F + B_D) = 2\pi\times296.5$) [booster_1973/01_p001-053 p. 14]. The edge lens has horizontal $M_{21} > 0$ (defocusing) and vertical $M_{21} < 0$ (focusing), the edge of a curved magnet built from parallel laminations [booster_1973/01_p001-053 p. 11, p. 14]. The magnet bodies are sector-type with horizontal focusing $K_1 + h^2$ (Note (not in source): needed to reproduce the printed tunes).

### 10.2 Expected results

| quantity | printed [booster_1973/01_p001-053 p. 14] | own check (Note (not in source)) | tolerance |
|---|---|---|---|
| $Q_x$ | "6.65976051" as scanned; $24\times0.27916 = 6.69984$; text 6.7 [p. 10] | 6.69981 | $\pm 0.001$; treat 6.6598 as a misprint |
| $Q_y$ | 6.80000680 | 6.79993 | $\pm 0.001$ |
| $\gamma_t$ | 5.445831 | 5.4459 ($\alpha_c$ = 0.033718) | $\pm 0.002$ |
| $\beta_x$, $\beta_y$ at mid-F (s = 0) | 33.66233, 5.27346 m | 33.6622, 5.2736 m | $\pm 0.02$ m |
| $D$, $D'$ at mid-F | 3.18908 m, 0 | 3.18903 m, 0 | $\pm 0.002$ m |
| $\beta_x$, $\beta_y$, $D$ at mid long straight (s = 9.87922) | 6.12177, 20.00664, 1.84140 m | 6.1217, 20.007, 1.84137 m | $\pm 0.02$ m, $\pm 0.002$ m |
| $\beta_x^{max}$ | 33.67302 m (F entrance edge, rows 3 and 34) | 33.674 m (inside F) | $\pm 0.02$ m |
| $\beta_y^{max}$ | 20.45649 m (D ends at the long straight, rows 16-22) | 20.473 m (continuous, inside D near the long-straight end) | $\pm 0.03$ m |
| $D^{max}$, $D^{min}$ | 3.18908, 1.84140 m | 3.18905, 1.84137 m | $\pm 0.002$ m |
| phase advance per period | 0.27916 (x), 0.28333 (y) | 0.279159, 0.283330 | $\pm 4\times10^{-5}$ |
| "XRMS" | 2.55919215 (not defined in the source) | - | not usable |

Tolerances (Note (not in source)): the printed numbers have 5 to 6 significant digits and the own check agrees to $\le 10^{-4}$ relative, so a correct MAD-X model should agree to about $10^{-4}$; the tolerances above leave room for different slicing of the maxima and for the 5th-digit difference between the listed edge strength and $\tan(\theta/2)/\rho$.

Diagnostic wrong answers (Note (not in source), own check):
- Edges omitted (sector magnets only): $Q_x = 6.939$, $Q_y = 6.665$, $\beta_x(0) = 33.70$ m, $\beta_y(0) = 5.417$ m, $D(0) = 3.008$ m, $D_{min} = 1.734$ m, $\gamma_t = 5.610$.
- Raw MAD-X `DX` compared directly with the listing: `DX` is per $p_t$ [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 22], so with BEAM at 8 GeV MAD-X prints 3.2068 m at mid-F and 1.8516 m in the long straight; these are correct MAD-X output and equal the listing after multiplication by $\beta_0 = 0.994475$. With BEAM at 0.8 GeV: 3.7884 and 2.1874 m; at 200 MeV: 5.6328 and 3.2524 m (Section 9.2 b).
- ALFA: 0.033719 if it is the per-$\delta$ momentum compaction; 0.033905 (8 GeV) or 0.040054 (0.8 GeV) if it were computed from the per-$p_t$ dispersion (Section 9.2 d).
- LENGTH = 474.253 m instead of 474.203 m: the magnets were entered as RBEND with the arc length as L while OPTION RBARC is true (Section 9.2 f).
- Row-by-row mismatch by one element: SYNCH rows are at element entrances, MAD-X rows at element exits (Section 9.2 a).
- Using the measured effective lengths of Table B-II (2.917 m dipole, 2.904/2.942 m gradient) instead of 2.889612 m changes the model; Table B-I is the design case [booster_1973/01_p001-053 p. 15].

### 10.3 Printed lattice functions through one period

Values at the entrance of the named element, S = entrance position (Note (not in source): established in Section 9.2 a from the printed edge kicks; the source page says "exit", which the edge kicks contradict); row 37 is the end of the period. MAD-X rows (element ends) correspond to the row of the next element. $\psi$ in units of $2\pi$; $\beta$, $D$ in m; $\sqrt\beta$ in m$^{1/2}$; vertical dispersion 0 everywhere [booster_1973/01_p001-053 p. 14]. Transcription notes from the source page: row 2 $\psi_x$ (scan 0.00162, 0.00142 from rows 1 and 3), row 16 $\alpha_x$ (scan 0.45481, 0.49481 from row 22 and the ED kick), rows 26/27 $s$, rows 6/32 $\beta_y$, rows 7/31 $D'$ were fixed by symmetry and transfer relations.

| row | S | name | $\psi_x/2\pi$ | $\beta_x$ | $\alpha_x$ | $D_x$ | $D_x'$ | $\sqrt{\beta_x}$ | $\psi_y/2\pi$ | $\beta_y$ | $\alpha_y$ | $\sqrt{\beta_y}$ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 0.0 | OO | 0.0 | 33.66233 | 0.00000 | 3.18908 | 0.00000 | 5.80192 | 0.0 | 5.27346 | 0.00000 | 2.29643 |
| 2 | 0.30000 | OO | 0.00142 | 33.66590 | -0.00891 | 3.18908 | 0.00000 | 5.80215 | 0.00904 | 5.29053 | -0.05689 | 2.30012 |
| 3 | 0.60000 | EF | 0.00284 | 33.67302 | -0.01782 | 3.18908 | 0.00000 | 5.80285 | 0.01803 | 5.34173 | -0.11378 | 2.31122 |
| 4 | 0.60000 | F | 0.00284 | 33.67302 | -0.04700 | 3.18908 | 0.00276 | 5.80285 | 0.01803 | 5.34173 | -0.10915 | 2.31122 |
| 5 | 1.32240 | F | 0.00628 | 32.80085 | 1.24278 | 3.15193 | -0.10537 | 5.72720 | 0.03893 | 5.75479 | -0.46803 | 2.39892 |
| 6 | 2.04481 | F | 0.00992 | 30.14996 | 2.39172 | 3.03757 | -0.21049 | 5.49090 | 0.05754 | 6.7198 | -0.88038 | 2.59226 |
| 7 | 2.76721 | F | 0.01400 | 26.02082 | 3.26953 | 2.84927 | -0.3095 | 5.10106 | 0.07299 | 8.34702 | -1.39331 | 2.88912 |
| 8 | 3.48961 | EF | 0.01891 | 20.88146 | 3.77677 | 2.59239 | -0.39988 | 4.56962 | 0.08516 | 10.82230 | -2.06544 | 3.28973 |
| 9 | 3.48961 | O | 0.01891 | 20.88146 | 3.75868 | 2.59239 | -0.39763 | 4.56962 | 0.08516 | 10.82230 | -2.05606 | 3.28973 |
| 10 | 3.73961 | O | 0.02091 | 19.04740 | 3.57756 | 2.49298 | -0.39763 | 4.36433 | 0.08867 | 11.88052 | -2.17681 | 3.44681 |
| 11 | 3.98961 | ED | 0.02310 | 17.30389 | 3.39645 | 2.39357 | -0.39763 | 4.15979 | 0.09187 | 12.99912 | -2.29757 | 3.60543 |
| 12 | 3.98961 | D | 0.02310 | 17.30389 | 3.38561 | 2.39357 | -0.39613 | 4.15979 | 0.09187 | 12.99912 | -2.28943 | 3.60543 |
| 13 | 4.71202 | D | 0.03074 | 13.21627 | 2.32902 | 2.14720 | -0.28743 | 3.63542 | 0.09978 | 16.10139 | -1.96176 | 4.01265 |
| 14 | 5.43442 | D | 0.04059 | 10.43932 | 1.55367 | 1.97622 | -0.18733 | 3.23095 | 0.10640 | 18.55471 | -1.40014 | 4.30752 |
| 15 | 6.15682 | D | 0.05277 | 8.63678 | 0.96592 | 1.87527 | -0.09285 | 2.93884 | 0.11233 | 20.06651 | -0.67155 | 4.47957 |
| 16 | 6.87922 | ED | 0.06706 | 7.59194 | 0.49481 | 1.84140 | -0.00115 | 2.75535 | 0.11798 | 20.45649 | 0.13714 | 4.52289 |
| 17 | 6.87922 | OOO | 0.06706 | 7.59194 | 0.49005 | 1.84140 | 0.00000 | 2.75535 | 0.11798 | 20.45649 | 0.14995 | 4.52289 |
| 18 | 8.37922 | OOO | 0.10133 | 6.48931 | 0.24503 | 1.84140 | 0.00000 | 2.54741 | 0.12976 | 20.11911 | 0.07498 | 4.48543 |
| 19 | 9.87922 | OOO | 0.13958 | 6.12177 | -0.00000 | 1.84140 | 0.00000 | 2.47422 | 0.14167 | 20.00664 | -0.00000 | 4.47288 |
| 20 | 11.37922 | OOO | 0.17782 | 6.48931 | -0.24503 | 1.84140 | 0.00000 | 2.54741 | 0.15358 | 20.11911 | -0.07498 | 4.48543 |
| 21 | 12.87922 | ED | 0.21210 | 7.59194 | -0.49005 | 1.84140 | 0.00000 | 2.75535 | 0.16536 | 20.45649 | -0.14995 | 4.52289 |
| 22 | 12.87922 | D | 0.21210 | 7.59194 | -0.49481 | 1.84140 | 0.00115 | 2.75535 | 0.16536 | 20.45649 | -0.13714 | 4.52289 |
| 23 | 13.60163 | D | 0.22639 | 8.63678 | -0.96592 | 1.87527 | 0.09285 | 2.93884 | 0.17100 | 20.06651 | 0.67155 | 4.47957 |
| 24 | 14.32403 | D | 0.23857 | 10.43932 | -1.55367 | 1.97622 | 0.18733 | 3.23095 | 0.17693 | 18.55471 | 1.40014 | 4.30752 |
| 25 | 15.04643 | D | 0.24842 | 13.21627 | -2.32902 | 2.14720 | 0.28743 | 3.63542 | 0.18355 | 16.10139 | 1.96176 | 4.01265 |
| 26 | 15.76884 | ED | 0.25606 | 17.30389 | -3.38561 | 2.39357 | 0.39613 | 4.15979 | 0.19146 | 12.99912 | 2.28943 | 3.60543 |
| 27 | 15.76884 | O | 0.25606 | 17.30389 | -3.39645 | 2.39357 | 0.39763 | 4.15979 | 0.19146 | 12.99912 | 2.29757 | 3.60543 |
| 28 | 16.01884 | O | 0.25825 | 19.04740 | -3.57756 | 2.49298 | 0.39763 | 4.36433 | 0.19467 | 11.88052 | 2.17681 | 3.44681 |
| 29 | 16.26884 | EF | 0.26024 | 20.88146 | -3.75868 | 2.59239 | 0.39763 | 4.56962 | 0.19818 | 10.82230 | 2.05606 | 3.28973 |
| 30 | 16.26884 | F | 0.26024 | 20.88146 | -3.77677 | 2.59239 | 0.39988 | 4.56962 | 0.19818 | 10.82230 | 2.06544 | 3.28973 |
| 31 | 16.99124 | F | 0.26515 | 26.02082 | -3.26953 | 2.84927 | 0.3095 | 5.10106 | 0.21034 | 8.34702 | 1.39331 | 2.88912 |
| 32 | 17.71364 | F | 0.26924 | 30.14996 | -2.39172 | 3.03757 | 0.21049 | 5.49090 | 0.22579 | 6.7198 | 0.88038 | 2.59226 |
| 33 | 18.43605 | F | 0.27288 | 32.80085 | -1.24278 | 3.15193 | 0.10537 | 5.72720 | 0.24441 | 5.75479 | 0.46803 | 2.39892 |
| 34 | 19.15845 | EF | 0.27632 | 33.67302 | 0.04700 | 3.18908 | -0.00276 | 5.80285 | 0.26530 | 5.34173 | 0.10915 | 2.31122 |
| 35 | 19.15845 | OO | 0.27632 | 33.67302 | 0.01782 | 3.18908 | 0.00000 | 5.80285 | 0.26530 | 5.34173 | 0.11378 | 2.31122 |
| 36 | 19.45845 | OO | 0.27774 | 33.66590 | 0.00891 | 3.18908 | 0.00000 | 5.80215 | 0.27429 | 5.29053 | 0.05689 | 2.30012 |
| 37 | 19.75845 | OO | 0.27916 | 33.66233 | -0.00000 | 3.18908 | 0.00000 | 5.80192 | 0.28333 | 5.27346 | -0.00000 | 2.29643 |

Footer as printed: "QX = 6.65976051" (as the scan reads), "XRMS = 2.55919215", "QY = 6.80000680", "YRMS = 0.0", "TRANSITION GAMMA = 5.445831" [booster_1973/01_p001-053 p. 14].

### 10.4 Cross-check with the Booster optics in the 1994 MAD file of the 8 GeV line

The MAD 8.17 Twiss of the Booster-to-MI line starts at element BOOSTER (s = 0) with the Booster optics at the extraction point [main_injector_1994/12_appendix_lattice_files p. 535]. Three Booster models in the references give the long-straight optics:

| model | $\beta_x$ (m) | $\alpha_x$ | $\beta_y$ (m) | $\alpha_y$ | $D_x$ (m) | $D_x'$ | location |
|---|---|---|---|---|---|---|---|
| 1970 SYNCH, Table B-I | 6.12177 | 0 | 20.00664 | 0 | 1.84140 | 0 | middle of the 6 m long straight [booster_1973/01_p001-053 p. 14] |
| repository script, commented values | 6.138 | 0.000 | 20.082 | 0.000 | not given | | start of sequence `booster` [booster_simplified_madx l. 69-72] |
| 1994 MAD, 8 GeV line | 6.270 | 0.174 | 20.060 | 0.050 | -1.841 | 0.087 | element BOOSTER, extraction point (vertical extraction from long straight L3 [main_injector_1994/02_sec2.4_beamlines_transfers p. 50]) |

Note (not in source): in a drift $\beta(s) = \beta_0 + s^2/\beta_0$ and $\alpha = -s/\beta_0$ from a waist. With the 1970 values, $\beta_x = 6.270$ m needs $s = \sqrt{0.148\times6.122} = 0.95$ m ($\alpha_x = 0.156$, printed 0.174) and $\beta_y = 20.060$ m needs $s = \sqrt{0.053\times20.007} = 1.03$ m ($\alpha_y = 0.051$, printed 0.050); positive $\alpha$ means the point is about 1 m upstream of the straight centre. The 0.087 dispersion slope cannot come from a drift of the 1970 period (where $D' = 0$ throughout the straight), so the 1994 file used a Booster model that differs from the 1970 listing at the few-percent level. Use this only as a plausibility check of a present-Booster model (agreement of $\beta$ to about 2 % and $|D|$ to 0.1 %), not as a benchmark. A replacement ring that feeds the existing line must deliver these values at the extraction point or the line must be rematched with Q800 to Q809 (see `extraction_and_downstream_requirements.md`).

## 11. Benchmark: Teng FODO cell and pi-insertion ring (SYNCH, 400 GeV)

Source: L. C. Teng, "Infinite Transition-Energy Lattice Using π-Straight Sections", NAL FN-232, July 16, 1971, SYNCH printouts pp. 13-16, "SYNCH RUN MR01 / MAIN RING WITH NEW L S INSERTION FOR HIGH GAMMA-T" [teng_transition_design p. 13-16]. The method is treated in `transition_free_lattices.md`; here it is a code benchmark. It is the only benchmark with negative momentum compaction. Numbers were read from 300 dpi images of rotated printouts and checked by the source-page author with a transport calculation; digits marked † in the tables were unclear in the scan.

### 11.1 Input

Beam: $B\rho$ = 13373.8188 kG m = 1337.38 T m (400 GeV kinetic protons; Note (not in source): $p$ = 400.937 GeV/c) [teng_transition_design p. 13].

| SYNCH name | type | length (m) | strength as printed | normalized (Note (not in source)) |
|---|---|---|---|---|
| B | dipole | 6.0706 | field BO = 19.225214 kG, gradient 0 | $h$ = 0.00143753 m$^{-1}$, $\rho$ = 695.640 m, $\theta$ = 0.00872665 rad = $2\pi/720$ |
| QF | quadrupole (half of a cell quad) | 1.0668 | GF = 213. kG/m | $K_1$ = +0.0159266 m$^{-2}$ |
| QD | quadrupole (half of a cell quad) | 1.0668 (header scan reads 1.0558 or 1.0568; the s column and the transport check give 1.0668) | GD = -213. kG/m | $K_1$ = -0.0159266 m$^{-2}$ |
| O | drift | 0.3048 | | |
| OO | drift | 2.1082 | | |
| OOO | drift | 4.2672 | | |
| OOOO | drift | 29.183356 | | |

Sequences [teng_transition_design p. 13-16]:
- Normal cell C, mid-D start (22 elements, 59.4868 m): `QD OO B O B O B O B O QF QF OO B O B O B O B O QD`.
- Normal cell, mid-F start: `QF OO B O B O B O B O QD QD OO B O B O B O B O QF`.
- Pi-insertion CSTR (22 elements, 142.33662 m): `OOOO QF QF QF QF OOO QD QD QD QD OOOO OOOO QF QF QF QF OOO QD QD QD QD OOOO`.
- Superperiod = CSTR + 15 normal cells (1034.63862 m); ring = 6 superperiods (6207.83 m). In the mid-D case the superperiod starts at a QD centre of the normal lattice and the normal cells are the mid-D version; in the mid-F case it starts at a QF centre and the cells are the mid-F version. In both cases the first quadrupole block after the first 29.18 m drift is a QF block.

Dipole edges: the printouts list no edge elements. Note (not in source), own check: the printed results are reproduced only if each dipole has the edge focusing of a parallel-face magnet, edge angle $\theta/2 = 0.00436332$ rad at each end; with sector dipoles the results are wrong (below).

### 11.2 Expected results

| quantity | printed | own check, parallel-face dipoles (Note (not in source)) | own check, sector dipoles (Note (not in source)) |
|---|---|---|---|
| normal cell $Q_x$, $Q_y$ | 0.16413848, 0.16464660 [p. 13, 15] | 0.164138, 0.164647 | 0.164645, 0.164140 (planes swapped) |
| normal cell $\gamma_t^2$ | 204.27 (20.42716E+01 / 20.427163E+01) [p. 13, 15] | 204.272 ($\alpha_c$ = 4.8954e-3) | 205.52 |
| normal cell $\beta_x$ at QF centre, $\beta_y$ at QD centre | 102.908, 102.626 m | 102.9083, 102.6260 | 102.6253, 102.9090 |
| normal cell $\beta_x$ at QD, $\beta_y$ at QF | 35.3506, 35.2307 m | 35.3506, 35.2307 | 35.231, 35.350 |
| normal cell $D$ at QF, at QD | 5.31289, 3.23260 m | 5.31290, 3.23259 | 5.2807, 3.2129 |
| bend per cell (THETA) | 0.06981317 rad [p. 15] | $8\theta$ = 0.0698132 | |
| ring $Q_x$, $Q_y$ (mid-D and mid-F) | 17.77246329, 17.81819445 [p. 14, 16] | 17.77246, 17.81819 | 17.81802, 17.77264 |
| ring $\gamma_t^2$, mid-D | -1811.0997 (-18.110997E+02) [p. 14] | -1811.09 ($\alpha_c$ = -5.5215e-4) | -577.9 |
| ring $\gamma_t^2$, mid-F | -4778.1238 (-47.781238E+02) [p. 16] | -4778.13 ($\alpha_c$ = -2.0929e-4) | -768.0 |
| $(D, D')$ at superperiod start, mid-D | (-0.30970 m, 0.76391) | (-0.30970, 0.76391) | (-0.38661, 0.95418) |
| $(D, D')$ at superperiod start, mid-F | (-0.91806 m, 0.43129) | (-0.91806, 0.43129) | (-1.14677, 0.53840) |
| insertion phase advance | 0.50000 in x and y | 0.5 (by construction of the check, see table rows 0 and 22) | |
| mid-D maxima | BETAX(13) = 179.86062717, BETAY(9) = 281.45094544, XEQ(13) = 44.53301928 (maxima over printed rows) | $\beta_x$ 179.89 (s = 101.32), $\beta_y$ 281.60 (s = 40.74), $D_{max}$ 51.69 m at s = 410.01 (QF centre of the 5th normal cell, a row that is not printed), $D_{min}$ -41.09 m | |
| mid-F maxima | BETAX(13) = 282.07573930, BETAY(9) = 179.88027938, XEQ(33) = 45.62359546 | $\beta_x$ 282.22 (s = 101.60), $\beta_y$ 179.91, $D_{max}$ 45.65, $D_{min}$ -35.90 m | |
| total bend | THETA = 6.28318522 | $2\pi$ | |

Tolerances (Note (not in source)): tunes $\pm 10^{-4}$ (printed to 8 digits, reproduced to $10^{-5}$); $\beta$ at printed rows $\pm 0.01$ % (the source page reports transport agreement to 5 digits in x and about 0.01 % in y); $D$ $\pm 10^{-4}$ m; $\alpha_c$ $\pm 0.5$ % (i.e. $\gamma_t^2 = -1811 \pm 9$ and $-4778 \pm 24$). $\gamma_t^2$ is the inverse of a small difference and amplifies small modelling differences; compare $\alpha_c$. The sign of $\alpha_c$ (negative in both ring cases, positive for the normal cell) is the first thing to check.

MAD-X specifics (Note (not in source), from Section 9.2): at 400 GeV `DX` = $D_\delta/\beta_0$ differs from XEQ by the factor $1 + 2.7\times10^{-6}$ (5.31289 becomes 5.31290, 44.53302 becomes 44.53314), below the printed digits. Compare ALFA (expected $-5.5215\times10^{-4}$ mid-D, $-2.0929\times10^{-4}$ mid-F) and its sign; what GAMMATR prints for $\alpha_c < 0$ is not documented [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 23]. If the half quadrupoles are separate elements, `DXMAX` should be the continuous-row value 51.69 m (mid-D), not the printed 44.53 m.

### 11.3 Printed lattice functions

Columns: s (m) at the end of the element (so row $i$ corresponds to the MAD-X row of the same element, which is also at the element end [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 133]); $\psi$ in units of $2\pi$; $\beta$ (m); $\alpha$; $D$ = XEQ (m); $D'$ = DXEQ [teng_transition_design p. 13-16].

Normal cell, mid-D start [teng_transition_design p. 13]:

| pos | s (m) | elem | ψx | βx | αx | D | D′ | ψy | βy | αy |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | 0.00000 | - | 0.00000 | 35.3506 | −.000 | 3.23260 | .00105 | 0.00000 | 102.6260 | .000 |
| 1 | 1.06680 | QD | .00477 | 36.0276 | −.638 | 3.26306 | .05615 | .00166 | 100.7878 | 1.713 |
| 2 | 3.17500 | OO | .01374 | 38.8932 | −.721 | 3.38143 | .05615 | .00512 | 93.7404 | 1.630 |
| 3 | 9.24560 | B | .03593 | 49.0846 | −.958 | 3.74877 | .06487 | .01662 | 75.3782 | 1.394 |
| 4 | 9.55040 | O | .03691† | 49.6722 | −.970 | 3.76854 | .06487 | .01727 | 74.5319 | 1.382 |
| 5 | 15.62100 | B | .05423 | 62.8877 | −1.207 | 4.18885 | .07360 | .03184 | 59.1817 | 1.146 |
| 6 | 15.92580 | O | .05500 | 63.6272 | −1.219 | 4.21128 | .07360 | .03266 | 58.4867 | 1.134 |
| 7 | 21.99640 | B | .06856 | 79.8659 | −1.456 | 4.68457 | .08233 | .05130 | 46.1534 | .897 |
| 8 | 22.30120 | O | .06917 | 80.7582 | −1.468 | 4.70966 | .08233 | .05236 | 45.6100 | .885 |
| 9 | 28.37180 | B | .07993 | 100.0221 | −1.705 | 5.23593 | .09105 | .07619 | 36.2975 | .648 |
| 10 | 28.67660 | O | .08041 | 101.0653 | −1.717 | 5.26368 | .09105 | .07753 | 35.9058 | .637 |
| 11 | 29.74340 | QF | .08207 | 102.9083 | −.000 | 5.31289 | .00107 | .08232 | 35.2307 | .000 |
| 12 | 30.81020 | QF | .08373 | 101.0653 | 1.717 | 5.26595 | −.08894 | .08711 | 35.9055 | −.636 |
| 13 | 32.91840 | OO | .08717 | 93.9986 | 1.635 | 5.07845 | −.08894 | .09611 | 38.7630 | −.719 |
| 14 | 38.98900 | B | .09864 | 75.5902 | 1.398 | 4.56504 | −.08021 | .11837 | 48.9306 | −.956 |
| 15 | 39.29380 | O | .09929 | 74.7418 | 1.386 | 4.54059 | −.08021 | .11935 | 49.5169 | −.968 |
| 16 | 45.36440 | B | .11391 | 59.3576 | 1.149 | 4.08015 | −.07148 | .13673 | 62.7044 | −1.204 |
| 17 | 45.66920 | O | .11464 | 58.6611 | 1.137 | 4.05836 | −.07148 | .13750 | 63.4423 | −1.216 |
| 18 | 51.73980 | B | .13322† | 46.3013 | .899 | 3.65090 | −.06276 | .15110 | 79.6455 | −1.453 |
| 19 | 52.04460 | O | .13427 | 45.7563 | .888 | 3.63177 | −.06276 | .15171 | 80.5346 | −1.465 |
| 20 | 58.11520 | B | .15803 | 36.4204 | .650 | 3.27729 | −.05403 | .16250 | 99.7483 | −1.700 |
| 21 | 58.42000 | O | .15937 | 36.0276 | .638 | 3.26082 | −.05403 | .16298 | 100.7885 | −1.712 |
| 22 | 59.48680 | QD | .16414 | 35.3506 | .000 | 3.23260 | .00105 | .16465 | 102.6260 | .000 |

Superperiod with pi-insertion at mid-D, rows 0 to 22 = the insertion [teng_transition_design p. 14]:

| pos | s (m) | elem | ψx | βx | αx | D | D′ | ψy | βy | αy |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | 0.00000 | - | 0.00000 | 35.3506 | .000 | −.30970 | .76391 | 0.00000 | 102.6260 | .000 |
| 1 | 29.18336 | OOOO | .10984 | 59.4426 | −.826 | 21.98382 | .76391 | .04410 | 110.9155 | −.284 |
| 2 | 30.25016 | QF | .11267 | 60.1439 | .172 | 22.59737 | .38461 | .04561 | 113.5630 | −2.212 |
| 3 | 31.31696 | QF | .11552 | 58.7167 | 1.158 | 22.80195 | −.00165 | .04707 | 120.4710 | −4.302 |
| 4 | 32.38376 | QF | .11849 | 55.2640 | 2.059 | 22.59385 | −.38789 | .04842 | 132.1435 | −6.706 |
| 5 | 33.45056 | QF | .12171 | 50.0345 | 2.813 | 21.97685 | −.76710 | .04963 | 149.4319 | −9.598 |
| 6 | 37.71776 | OOO | .13949 | 29.2714 | 2.053 | 18.70348 | −.76710 | .05320 | 242.6932 | −12.257 |
| 7 | 38.78456 | QD | .14572 | 25.5761 | 1.432 | 18.05243 | −.45532 | .05387 | 264.8631 | −8.399 |
| 8 | 39.85136 | QD | .15273 | 23.0868† | .916 | 17.72908 | −.15180 | .05449 | 278.1003 | −3.935 |
| 9 | 40.91816 | QD | .16035 | 21.6217 | .466 | 17.72756 | .14896 | .05509 | 281.4509 | .813 |
| 10 | 41.98496 | QD | .16833 | 21.0741 | .050 | 18.04785 | .45242 | .05570 | 274.6736 | 5.502 |
| 11 | 71.16831 | OOOO | .32419 | 58.6482 | −1.338 | 31.25098 | .45242 | .09555 | 50.5097 | 2.179 |
| 12 | 100.35167 | OOOO | .37039 | 177.2536† | −2.726 | 44.45410 | .45242 | .41268 | 20.2563 | −1.143 |
| 13 | 101.41847 | QF | .37134 | 179.8606 | .297 | 44.53302 | −.30469 | .42053 | 23.2239 | −1.656 |
| 14 | 102.48527 | QF | .37229 | 176.0005 | 3.299 | 43.80597 | −1.05629 | .42729 | 27.4074 | −2.289 |
| 15 | 103.55207 | QF | .37328 | 165.9514 | 6.064 | 42.28611 | −1.78878 | .43294 | 33.1119 | −3.090 |
| 16 | 104.61887 | QF | .37436 | 150.4376 | 8.391 | 40.00096 | −2.48888 | .43758 | 40.7536 | −4.116 |
| 17 | 108.88607 | OOO | .38028 | 87.4695 | 6.365 | 29.38039 | −2.48888 | .44920 | 83.9007 | −5.995 |
| 18 | 109.95287 | QD | .38237 | 75.8621 | 4.581 | 26.98389 | −2.01078 | .45109 | 95.5243 | −4.835 |
| 19 | 111.01967 | QD | .38474 | 67.6849 | 3.130 | 25.07723 | −1.56917 | .45279 | 104.2832 | −3.326 |
| 20 | 112.08647 | QD | .38737 | 62.3417 | 1.908 | 23.62579 | −1.15605 | .45437 | 109.5462 | −1.578 |
| 21 | 113.15327 | QD | .39016 | 59.4425 | .826 | 22.60323 | −.76391 | .45591 | 110.9341 | .285 |
| 22 | 142.33662 | OOOO | .50000 | 35.3506 | .000 | .30970 | −.76391 | .50000 | 102.6261 | .000 |

Rows 23 to 37 (ends of the 15 normal cells, QD centres): $\beta_x$ = 35.3506, $\alpha_x$ = 0, $\beta_y$ = 102.6260, $\alpha_y$ = 0 on all rows [teng_transition_design p. 14].

| pos | s (m) | ψx | D | D′ | ψy |
|---|---|---|---|---|---|
| 23 | 201.82342 | .66414 | −21.47005 | −.32097 | .66465 |
| 24 | 261.31022 | .82828 | −19.22367 | .43518 | .82929 |
| 25 | 320.79702 | .99242 | 4.86398 | .76908 | .99394 |
| 26 | 380.28382 | 1.15655 | 27.36492 | .35599 | 1.15859 |
| 27 | 439.77062 | 1.32069 | 26.39444 | −.40232 | 1.32323 |
| 28 | 499.25742 | 1.48483 | 2.89643 | −.76831 | 1.48788 |
| 29 | 558.74422 | 1.64897 | −20.27461 | −.38601 | 1.65253 |
| 30 | 618.23102 | 1.81311 | −20.58223 | .37275 | 1.81717 |
| 31 | 677.71782 | 1.97725 | 2.27278 | .76939 | 1.98182 |
| 32 | 737.20462 | 2.14138 | 26.06132 | .41934 | 2.14647 |
| 33 | 796.69142 | 2.30552 | 27.64633 | −.33814 | 2.31111 |
| 34 | 856.17822 | 2.46966 | 5.48622 | −.76572 | 2.47576 |
| 35 | 915.66502 | 2.63380 | −18.86580 | −.44753 | 2.64041 |
| 36 | 975.15182 | 2.79794 | −21.72462 | .30695 | 2.80505 |
| 37 | 1034.63862 | 2.96208 | −.30970 | .76391 | 2.96970 |

Superperiod with pi-insertion at mid-F [teng_transition_design p. 16]:

| pos | s (m) | elem | ψx | βx | αx | D | D′ | ψy | βy | αy |
|---|---|---|---|---|---|---|---|---|---|---|
| 0 | 0.00000 | - | 0.00000 | 102.9083 | .000 | −.91806 | .43129 | 0.00000 | 35.2307 | .000 |
| 1 | 29.18336 | OOOO | .04398† | 111.1843 | −.284 | 11.66841 | .43129 | .11011 | 59.4017 | −.828 |
| 2 | 30.25016 | QF | .04551 | 109.7900 | 1.583 | 12.02153 | .22973 | .11290 | 62.3561 | −1.911 |
| 3 | 31.31696 | QF | .04709 | 104.5118 | 3.335 | 12.15709 | .02402 | .11553 | 67.6537 | −3.132 |
| 4 | 32.38376 | QF | .04878 | 95.7303 | 4.847 | 12.07262† | −.18213 | .11791 | 75.8347 | −4.583 |
| 5 | 33.45056 | QF | .05067 | 84.0781 | 6.010 | 11.76966† | −.38498 | .12030 | 87.4457 | −6.367 |
| 6 | 37.71776 | OOO | .06227 | 40.8284 | 4.126 | 10.12686 | −.38498 | .12592 | 150.4347 | −8.394 |
| 7 | 38.78456 | QD | .06690† | 33.1686 | 3.098 | 9.80683 | −.21590 | .12699 | 165.9558 | −6.067 |
| 8 | 39.85136 | QD | .07255 | 27.4500 | 2.295 | 9.66482 | −.05073 | .12798 | 176.0126 | −3.303 |
| 9 | 40.91816 | QD | .07929 | 23.2554 | 1.660 | 9.69826 | .11352 | .12893 | 179.8803 | −.301 |
| 10 | 41.98496 | QD | .08713 | 20.2789 | 1.147 | 9.90775† | .27982 | .12988 | 177.2801 | 2.723 |
| 11 | 71.16831 | OOOO | .40465 | 50.5675 | −2.184 | 18.07394 | .27982 | .17603 | 58.7649 | 1.338 |
| 12 | 100.35167 | OOOO | .44444 | 275.2799 | −5.516 | 26.24012 | .27982 | .33144 | 21.1123 | −.048 |
| 13 | 101.41847 | QF | .44505 | 282.0757 | −.816 | 26.30029 | −.16720 | .33941 | 21.6544 | −.464 |
| 14 | 102.48527 | QF | .44565 | 278.7211 | 3.942 | 25.88447 | −.61119 | .34703 | 23.1148 | −.914 |
| 15 | 103.55207 | QF | .44627† | 265.4577 | 8.416 | 25.00319 | −1.04412 | .35403 | 25.5999 | −1.430 |
| 16 | 104.61887 | QF | .44694† | 243.2413 | 12.283 | 23.66345 | −1.45816 | .36025 | 29.2911 | −2.051 |
| 17 | 108.88607 | OOO | .45058 | 149.7796 | 9.619 | 17.44118 | −1.45816 | .37803 | 50.0304 | −2.809† |
| 18 | 109.95287 | QD | .45171 | 132.4539 | 6.720 | 16.03922 | −1.17416 | .38125 | 55.2519 | −2.056 |
| 19 | 111.01967 | QD | .45305 | 120.7569 | 4.311 | 14.92841 | −.91148 | .38422 | 58.6964 | −1.154 |
| 20 | 112.08647 | QD | .45451 | 113.8353 | 2.216 | 14.08860† | −.66535 | .38707 | 60.1158 | −.169 |
| 21 | 113.15327 | QD | .45602 | 111.1843 | .284 | 13.50454 | −.43129 | .38990 | 59.4078 | .828 |
| 22 | 142.33662 | OOOO | .50000 | 102.9083 | .000 | .91806 | −.43129 | .50000 | 35.2307 | .000 |

Rows 23 to 37 (QF centres of the normal cells): $\beta_x$ = 102.9083, $\alpha_x$ = 0, $\beta_y$ = 35.2307, $\alpha_y$ = 0 on all rows [teng_transition_design p. 16].

| pos | s (m) | ψx | D | D′ | ψy |
|---|---|---|---|---|---|
| 23 | 201.82342 | .66414 | −35.11868 | −.18439 | .66465 |
| 24 | 261.31022 | .82828 | −31.83113 | .24289 | .82929 |
| 25 | 320.79702 | .99242 | 7.58321 | .43497 | .99394 |
| 26 | 380.28382 | 1.15655 | 44.78940 | .20503 | 1.15859 |
| 27 | 439.77062 | 1.32069 | 43.60021 | −.22328 | 1.32323 |
| 28 | 499.25742 | 1.48483 | 5.17225 | −.43339 | 1.48788 |
| 29 | 558.74422 | 1.64897 | −33.11891 | −.22094 | 1.65253 |
| 30 | 618.23102 | 1.81311 | −34.03078 | .20744 | 1.81717 |
| 31 | 677.71782 | 1.97725 | 3.32354 | .43510 | 1.98182 |
| 32 | 737.20462 | 2.14138 | 42.61274 | .24061 | 2.14647 |
| 33 | 796.69142 | 2.30552 | 45.62360 | −.18686 | 2.31111 |
| 34 | 856.17822 | 2.46966 | 9.42772 | −.43155 | 2.47576 |
| 35 | 915.66502 | 2.63380 | −30.77030 | −.25547 | 2.64041 |
| 36 | 975.15182 | 2.79794 | −35.87331 | .17012 | 2.80505 |
| 37 | 1034.63862 | 2.96208 | −.91806 | .43129 | 2.96970 |

Normal cell, mid-F start: rows 0 to 11 equal rows 11 to 22 of the mid-D cell and vice versa, within one unit of the last digit; phases differ (ψx at the cell end 0.16414, ψy 0.16465) [teng_transition_design p. 15].

## 12. Benchmark: Nagaitsev-Lebedev RCS cell

Source: S. Nagaitsev, V. Lebedev, "A Cost-Effective Rapid-Cycling Synchrotron", FERMILAB-PUB-18-546-AD-DI, Table II "The structure of a periodicity element for the RCS at 8-GeV kinetic energy" [nagaitsev_lebdev_rcs p. 5]. Ring: 553.2 m = 66 such cells (Note (not in source), $66\times8.38232 = 553.23$ m), 2 to 8 GeV, 10 Hz [nagaitsev_lebdev_rcs p. 3]. Optics computed with OptiM [nagaitsev_lebdev_rcs p. 4].

### 12.1 Input

Beam: 8 GeV kinetic ($B\rho$ = 29.6501 T m, Note (not in source)). Table II as printed (S = position of the element exit, L = length; B dipole field; G gradient; S sextupole strength) [nagaitsev_lebdev_rcs p. 5]:

| Name | S [cm] | L [cm] | B [kG] | G [kG/cm] | S [kG/cm/cm] |
|---|---|---|---|---|---|
| qF | 65.9 | 65.9 | 0 | 1.7675 | 0 |
| o2 | 85.9 | 20 | | | |
| sF | 105.9 | 20 | 0 | 0 | 0.185 |
| o1 | 135.9 | 30 | | | |
| bD | 349.116 | 213.216 | 8.7375 | 0 | 0 |
| o | 419.116 | 70 | | | |
| qD | 485.016 | 65.9 | 0 | -1.7634 | 0 |
| o2 | 505.016 | 20 | | | |
| sD | 525.016 | 20 | 0 | 0 | -0.324 |
| o1 | 555.016 | 30 | | | |
| bD | 768.232 | 213.216 | 8.7375 | 0 | 0 |
| o | 838.232 | 70 | | | |

Both dipoles are named "bD". Separated function. sF and sD are corrector packages with sextupole coils; they do not affect the on-momentum linear optics and can be drifts for the benchmark.

Normalized values (Note (not in source)): qF $K_1 = 17.675/29.6501 = +0.596119$ m$^{-2}$; qD $K_1 = -17.634/29.6501 = -0.594736$ m$^{-2}$; dipole $\theta = 0.87375\times2.13216/29.6501 = 0.0628319$ rad $= 2\pi/100$ to $10^{-6}$, $\rho = 33.934$ m. The dipole edge type (sector or parallel faces) is not stated; the vacuum chamber in the dipoles is bent to follow the 33.9 m radius (sagitta 1.7 cm) [nagaitsev_lebdev_rcs p. 10].

Inconsistency in the source: Table V gives the quadrupole as 17.43 T/m over 0.612 m effective length (10.67 T integrated) versus 17.675 T/m x 0.659 m (11.65 T) in Table II [nagaitsev_lebdev_rcs p. 5, p. 29]. Use Table II for the benchmark; it is the lattice table.

### 12.2 Expected results

| quantity | published | own check, sector dipoles (Note (not in source)) | own check, parallel-face dipoles (Note (not in source)) |
|---|---|---|---|
| phase advance per cell | 102 deg [p. 4] | 103.00 deg (x), 101.89 deg (y) | 102.27 deg (x), 102.61 deg (y) |
| $\beta_x^{max}$ (qF centre), $\beta_y^{max}$ (qD centre) | about 14.5-15 m (read from Fig. 2, approx.) [p. 4]; 15.2 m thin-lens (source-page note) | 14.896, 14.921 m | 14.916, 14.899 m |
| $\beta_x^{min}$, $\beta_y^{min}$ | about 1.8-2 m (Fig. 2) | 1.916, 1.950 m | 1.939, 1.928 m |
| $D^{max}$ (qF), $D^{min}$ (qD) | about 0.60, 0.27 m (Fig. 2); 0.61, 0.27 m thin-lens | 0.5925, 0.2677 m | 0.5999, 0.2712 m |
| $\alpha_c$ of the periodic cell | not published | 5.879e-3 ($\gamma_t$ = 13.04) | 5.956e-3 ($\gamma_t$ = 12.96) |
| ring tunes | 18.42 / 18.44 (whole ring with injection insertion) [p. 3] | 66 x 0.2861 = 18.88 / 18.68 (66 identical cells, not the real ring) | 18.75 / 18.81 |
| ring transition energy | 13.3 GeV kinetic, $\gamma_t$ = 15.17, $\alpha_c$ = 4.34e-3 [p. 3] | not checkable from the cell | |

Note (not in source): the ring $\alpha_c$ is smaller than the periodic-cell value because the two 7-cell straights have no dipoles and four dipole slots are empty (100 dipoles instead of 132): $5.879\times10^{-3}\times100/132 = 4.45\times10^{-3}$, $\gamma_t \approx 15.0$, against the published 15.17. The full ring sequence (injection insertion with Q3-Q6 doublets, missing dipoles) is not tabulated [nagaitsev_lebdev_rcs p. 4, p. 15], so only the cell is a benchmark.

Tolerances (Note (not in source)): the published numbers are a rounded phase advance and figure readings, so a correct model should give 102 ± 1.5 deg per cell, $\beta^{max}$ = 15 ± 0.5 m, $D^{max}$ = 0.60 ± 0.02 m. The cell tests a code less sharply than benchmarks 10 and 11; it tests the conversion of kG and kG/cm to normalized strengths and a short separated-function cell close to the Booster replacement's parameters.

MAD-X `DX` (Note (not in source)): the dispersions above are per $\delta$; MAD-X prints $D_\delta/\beta_0$: $0.5999/0.994475 = 0.6032$ m at qF with BEAM at 8 GeV, $0.5999/0.947644 = 0.6330$ m at 2 GeV [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 269].

## 13. Benchmark: Proton Driver II cell, arc module and ring

Source: Proton Driver Study II, FERMILAB-TM-2169 (May 2002), Chapter 3 [protondriver2_2002/01_ch01-03_layout_optics p. 22-42]. 474.2 m racetrack, 600 MeV to 8 GeV, 15 Hz; the closest reference design to the Booster replacement. The full lattice description is in `reference_lattices.md`.

### 13.1 Input

Beam: 8 GeV kinetic. The source uses $B\rho$ = 29.7 T m in its estimates [p. 29]; 29.65 T m from the proton mass (Note (not in source)); own check below used 29.6501 T m (with 29.7 T m the tunes drop by about 0.02, see 13.2).

Magnets, Table 3.2.1 (magnetic lengths) [protondriver2_2002/01_ch01-03_layout_optics p. 27]:

| element | name | number | length (m) | field |
|---|---|---|---|---|
| dipole | B1 | 2x5x2 = 20 | 5.646 | B = 1.49 T |
| dipole | B2 | 5x2 = 10 | 1.188 | 1.49 T |
| quadrupole | QF | (3x5+7)x2 = 44 | 1.262 | B' = +10.02 T/m |
| quadrupole | QD | (3x5+7)x2 = 44 | 1.126 | B' = -10.02 T/m |
| trim quad | QDT, QFT | 24 + 24 | 0.200 | 0 T/m in the base configuration |
| sextupole | SF, SD | 20 + 20 | 0.300 | B'' = 49.10, -71.05 T/m$^2$ (zero for the linear benchmark) |
| free space | | | 222.728 total | |

Layout rules from the text [p. 24-26]: 44 cells of 10.777 m (15 per arc, 7 per straight); each cell a QD-QF doublet with 0.47 m between them, trim quads just outside the doublet 0.19 m from the main quads, about 7.1 m free; arcs of 5 three-cell modules; the outer cells of a module hold B1, the central cell B2; sextupoles replace the four trim quads nearest B2 in each module; dipoles curved with parallel end faces, vertical edge focusing included. Ring order: arc P10 (5 modules), straight P20 (7 cells), arc P30, straight P40 [p. 27].

Element positions inside the cell are not printed. Reconstruction by the source-page author (Note (not in source)), consistent with Fig. 3.2.1 [protondriver2_2002/01_ch01-03_layout_optics p. 26]:

| from | to | element | length (m) | strength (source) |
|---|---|---|---|---|
| 0.000 | 0.110 | drift | 0.110 | |
| 0.110 | 0.310 | QDT (trim; or SD in cells 2 and 3 of an arc module) | 0.200 (SD 0.300) | 0 T/m (SD -71.05 T/m^2) |
| 0.310 | 0.500 | drift | 0.190 | |
| 0.500 | 1.626 | QD | 1.126 | -10.02 T/m |
| 1.626 | 2.096 | drift | 0.470 | |
| 2.096 | 3.358 | QF | 1.262 | +10.02 T/m |
| 3.358 | 3.548 | drift | 0.190 | |
| 3.548 | 3.748 | QFT (trim; or SF in cells 2 and 3 of an arc module) | 0.200 (SF 0.300) | 0 T/m (SF +49.10 T/m^2) |
| 3.748 | 10.777 | free drift (7.029 m in this cell; 7.139 m from QFT exit to next QDT entry) | | |

Dipole placement in the free drift (arc cells only): B1 from s = 4.4945 to 10.1405 (cells 1 and 3 of a module); B2 from s = 6.7235 to 7.9115 (cell 2). Arc module = [cell 1 with QDT, QFT, B1] [cell 2 with SD, SF, B2] [cell 3 with SD, SF, B1]. Straight cell = standard cell with QDT and QFT and no dipole. Ring = (P10 arc: 5 modules) (P20: 7 straight cells) (P30 arc: 5 modules) (P40: 7 straight cells).

Normalized values (Note (not in source)): total dipole length $20\times5.646 + 10\times1.188 = 124.80$ m bends $2\pi$, so $\rho = 19.8625$ m and $B = 1.4928$ T at 29.6501 T m (the source prints 1.49 T, 1.5 T, and $\rho$ = 19.77 m in Table 2.2; see the caveats on the source page); $\theta_{B1} = 0.284254$ rad (16.287 deg), $\theta_{B2} = 0.059811$ rad (3.427 deg) (source prints 16.2 and 3.4 deg [p. 25]); parallel-face edge angle $\theta/2$ = 0.142127 and 0.029906 rad; $K_1 = \pm10.02/29.6501 = \pm0.337941$ m$^{-2}$. Ring length $44\times10.777 = 474.188$ m (the source rounds to 474.2 m).

### 13.2 Expected results

| quantity | published | own check of the reconstruction, parallel-face dipoles (Note (not in source)) | tolerance (Note (not in source)) |
|---|---|---|---|
| straight-cell phase advance | $(8\pi/15, 0.96\cdot2\pi/5)$ = (96 deg, 69.1 deg) [p. 26] | 96.39, 69.06 deg | $\pm 1$ deg |
| straight-cell $\beta_x$, $\beta_y$ at cell start | 4.2, 16 m (read from Fig. 3.2.1b, approx.) [p. 26] | 4.187, 15.976 m | $\pm 0.3$ m |
| arc-module phase advance | $(8\pi/5, 6\pi/5)$ = (288, 216) deg [p. 25] | 288.08, 216.15 deg | $\pm 1$ deg |
| module dispersion transfer ($R_{16}$, $R_{26}$) | 0 (first-order achromat) [p. 25] | 0.0089 m, 0.0023 | near 0 |
| ring tunes (base) | 11.747, 8.684 [p. 19, 28] | 11.7506, 8.6898 (with $B\rho$ = 29.7: 11.7275, 8.6706) | $\pm 0.01$ |
| tunes if cell phase advance were repeated exactly | 11.73, 8.80 [p. 25] | | |
| $\alpha_c$, $\gamma_t$ | 0.00528, 13.758 [p. 29, 40] | 0.005274, 13.770 | $\gamma_t \pm 0.05$ |
| $\beta_x^{max}$, $\beta_y^{max}$ | 15.141, 20.332 m [p. 40] | 15.70, 20.69 m | $\pm 4$ % |
| $\beta_x^{min}$, $\beta_y^{min}$ | 4.105, 4.570 m [p. 40] | 3.95, 4.45 m | $\pm 4$ % |
| $D^{max}$ (arcs) | 2.523 m [p. 40] | 2.553 m (module alone, periodic: 2.533 m) | $\pm 2$ % |
| $D$ in straights | 0 [p. 19] | below $10^{-4}$ m | |
| natural chromaticity | -13.61, -11.88 [p. 29] | not computed | |
| $\beta_y$ in arcs | peaks vary between about 17 and 20 m (vertical beta wave from edge focusing; read from Fig. 3.3.2, approx.) [p. 28] | 18.2 m (periodic module), 20.69 m (ring) | |

Diagnostic wrong answer (Note (not in source), own check): with sector dipoles (no edge focusing) the same reconstruction gives $Q = (11.942, 8.441)$, $\gamma_t = 14.28$, $\beta_x^{max} = 20.26$ m, $D^{max} = 2.88$ m and $D$ in the straights up to 0.48 m in magnitude (arcs no longer transparent).

MAD-X specifics (Note (not in source)): $D^{max}$ = 2.523 m per $\delta$ is `DXMAX` = $2.523/0.994475 = 2.5370$ m with BEAM at 8 GeV, $2.523/0.841811 = 2.9971$ m at 0.8 GeV and $2.523/0.792438 = 3.1838$ m at 600 MeV (PD2 injection energy). The natural chromaticities -13.61, -11.88 are per $\delta$; compare them with $\beta_0\,$DQ1 or with DQ1 depending on the outcome of the test in Section 9.2 c (0.55 % difference at 8 GeV). The ALFA expected is 0.00528 ($\gamma_t$ 13.758).

Why the tolerance is wider than for benchmarks 10 and 11: the cell positions are reconstructed, the source mixes 29.7 and 29.65 T m, and the source gives three different bend radii (19.77, 19.93, 19.86 m) [protondriver2_2002/01_ch01-03_layout_optics p. 19, 29, Caveats]. The MAD files of PD2 were posted at http://www-bd.fnal.gov/pdriver/8GEV [p. 40] but are not in the references.

## 14. Partial benchmarks and analytic checks

### 14.1 Chou 505 m transition-free ring (reconstructed layout)

Source: W. Chou, "A Simple Transition-Free Lattice of an 8 GeV Proton Synchrotron" [chou_rcs p. 1-2]. Magnets: 24 dipoles of 5.2 m (1.5 T), 96 quadrupoles of 1.238 m (10.26 T/m, QF and QD identical); free spaces 0.50 m x 48, 1.17548 m x 48, 7.55096 m x 24; 48 doublet cells of 10.527 m at 90/90 deg; module = bend cell, no-bend cell, bend cell; arc = 4 modules; straight = 4 no-bend cells; ring = 3 x (arc + straight), 505.294 m [chou_rcs p. 2]. Published: $Q = 11.98/12.21$, $\beta^{max} = 15.6/16.2$ m, $D^{max} = 2.4$ m, $\gamma_t = 18.6$, $\xi = -15.1/-15.5$ [chou_rcs p. 2].

Cell reconstruction by the source-page author (Note (not in source)): bend cell = Q (1.238) + 0.50 + Q (1.238) + 1.17548 + B (5.2) + 1.17548; no-bend cell = Q + 0.50 + Q + 7.55096; total 10.52696 m; all counts match Table 1 [chou_rcs, Reconstructed cell layout].

Own check (Note (not in source)), 8 GeV, $K_1 = \pm10.26/29.6501 = \pm0.34604$ m$^{-2}$, $\theta = 2\pi/24$:

| quantity | published | parallel-face dipoles | sector dipoles |
|---|---|---|---|
| $Q_x$, $Q_y$ | 11.98, 12.21 | 11.981, 12.210 | 12.181, 12.008 |
| $\gamma_t$ | 18.6 | 18.62 | 19.10 |
| $D^{max}$ | 2.4 m | 2.436 m | 2.405 m |
| $\beta_x^{max}$, $\beta_y^{max}$ | 15.6, 16.2 m | 16.18, 16.67 m | 16.87, 15.96 m |

The tunes and $\gamma_t$ are reproduced with parallel-face dipoles; the order QF-QD or QD-QF inside the doublet does not change them. The peak betas are 3 % above the published values (whether the published values are maxima over element ends or continuous maxima is not stated). Tolerance: tunes $\pm 0.01$, $\gamma_t \pm 0.1$, $\beta^{max} \pm 4$ %.

MAD-X `DXMAX` (Note (not in source)): $2.4/0.994475 = 2.413$ m with BEAM at 8 GeV; at this precision (published value to 2 digits) the factor is below the tolerance.

### 14.2 Other lattices that are not complete benchmarks

| lattice | what is given | why not a full benchmark | source |
|---|---|---|---|
| Eldred-Padidar optimum $x_b$ | half-cell positions, lengths, strengths digitized from Fig. 7 (±0.08 m, ±0.02 m$^{-2}$); peak $\beta$ 17.80 m; $\beta$ = 2.15 m at the NL centre | no printed table; dipole angles only approx. | [padidar_lattice_optimization p. 16] |
| PD2 alternatives MM and IG | magnet tables (Table 3.4.3) and optics (Table 3.4.2): MM $Q$ = (9.048, 8.784), $\beta^{max}$ = (19.225, 20.695), $D$ 4.334 / -0.061 m, $\gamma_t$ 12.349; IG $Q$ = (8.366, 7.805), $\beta^{max}$ = (41.363, 36.120), $D$ 2.809 / -3.819 m, $\alpha$ = -0.006 | no cell layout; text and table disagree for MM | [protondriver2_2002/01_ch01-03_layout_optics p. 40-42] |
| J-PARC RCS | lattice-function figure, element positions read from a schematic (±0.3 m), tunes (6.68, 6.27), chromaticity -8.5/-8.8 | no magnet strengths in this part | [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119-122] |
| J-PARC MR | module, insertion and superperiod figures (SAD), $\alpha_c$ tunable from -0.0022 to +0.0022 | element labels illegible, no strengths | [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 236-240] |
| Eldred-Valishev 600 m RCS | Table 5 (tunes 16.8/17.9, chromaticity -24.5, max $\beta$ 13 m arc / 30 m straight, $D^{max}$ 1.2 m), layout read from Fig. 10 | drifts and strengths only approximate | [eldred_valishev_rcs p. 19] |
| SNS accumulator ring | lattice-function plot, working point (6.40, 6.30) | no lengths or strengths | [alpha_c_tutorial p. 15] |

### 14.3 Analytic checks

Thin-lens FODO (half-cell length $L$, half-quadrupole focal length $f$, $\kappa = f/L$, bend radius $\rho$) [alpha_c_tutorial p. 10, p. 24]:

$$\sin(\mu/2) = 1/\kappa \ \text{(Note on the source page)}, \qquad \eta^{\pm} = \frac{L^2}{2\rho}\kappa(2\kappa \pm 1), \qquad \xi_{cell} = -\frac{1}{\pi}\tan\frac{\mu}{2}$$

with $\eta^+$ at the focusing and $\eta^-$ at the defocusing quadrupole; $\xi_{cell} = -1/\pi$ for 90 deg. Note (not in source): for the Nagaitsev-Lebedev cell the thin-lens estimate (source-page note: $\beta^{max}$ 15.2 m, $\beta^{min}$ 1.91 m, $D$ 0.61 / 0.27 m [nagaitsev_lebdev_rcs p. 4, Note]) differs from the thick-lens result (14.90 m, 1.92 m, 0.593 / 0.268 m) by about 2 to 3 %. Thin-lens formulas are a sanity check to a few percent, not a benchmark.

Periodic dispersion with the 3x3 matrix formalism (sector bend, drift, thin quadrupole matrices; the printed drift matrix has 1 instead of $l$ in the (1,2) element) [alpha_c_tutorial p. 7-9]; Teng's $(M|D)$ formalism and the pi-insertion dispersion change, Eqs. (1)-(13) [teng_transition_design p. 4-9]; full treatment in `transition_free_lattices.md`.

Missing-magnet $\gamma_t$, Gupta Eq. (9) versus DIMAT tracking [gupta_transition_design p. 2] (read from figure, approx.):

| $\nu/S$ | $\gamma_t$ Eq. (9) | $\gamma_t$ DIMAT | $\hat\eta_x$ Eq. (9) (m) | $\hat\eta_x$ DIMAT (m) |
|---|---|---|---|---|
| 0.70 | 9.3 | 9.3 | 3.8 | 4.0 |
| 0.80 | 11.5 | 11.5 | 4.0 | 4.3 |
| 0.85 | 14 | 15 | 4.5 | 4.8 |
| 0.88 | 18 | 22 | 5 | 5.3 |
| 1.10 | 9.7 | 9 | 5.3 | 6.5 |
| 1.20 | 12 | 10.7 | 3.4 | 4.3 |
| 1.30 | 13.2 | 11.7 | 2.8 | 3.6 |

Note (not in source): analytic estimates of $\gamma_t$ are within about 1.5 units of the tracking code except near $\nu/S \approx 0.9$ to 1, where both diverge; they cannot replace a code check.

## 15. Benchmark: Main Injector MAD 8.17 printouts (ring arc cell, ring summary, 8 GeV line cell)

Source: The Fermilab Main Injector Technical Design Handbook, Appendix "Lattice Files", MAD 8.17 output: ring file `mi19_mad.twiss_425_415_elements.out` (run 9 Sep 1994), survey `mi19_mad.survey_markers.out`, and the 8 GeV line Twiss and survey (run 13 May 1994) [main_injector_1994/12_appendix_lattice_files p. 506-543]. Ring: 3319.419 m, 8.9 to 150 GeV/c, cycle 1.5 to 2.4 s, $\gamma_t$ = 21.8 (Table 1-1) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9]. The appendix prints output only: no element definitions, lengths, gradients or bend angles [main_injector_1994/12_appendix_lattice_files, Caveats]. Bend angles follow from the survey; dipole and quadrupole lengths come from the design and magnet chapters; the quadrupole gradients are not recoverable. So the cells below are matching benchmarks (Section 9, rule 7).

### 15.1 Arc FODO cell: input

Ring lattice (for orientation) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, 14, 18; main_injector_1994/12_appendix_lattice_files p. 530-534]: two-fold symmetric; 90 degree FODO arc cells of 2 x 17.2886 m with two 6.096 m dipoles per half-cell; dispersion-suppressor (DS) half-cells of 12.9664 m (3/4 of the arc half-cell) with two 4.064 m dipoles bending 0.027802 rad per half-cell (2/3 of the arc); dispersion-free straights of 3, 4 and 8 arc-length half-cells without dipoles; 216 arc dipoles, 128 DS dipoles, 208 quadrupoles (128 of 2.13 m in normal cells, 32 of 2.54 m at the boundary, 48 of 2.95 m in the DS), all quadrupoles on two buses (F, D).

Element positions in the arc cell M_628 (F quad centre, s = 345.771 m) to M_630 (s = 380.348 m), local $s$ from M_628. Exit positions are printed [main_injector_1994/12_appendix_lattice_files p. 509]; entrances and the quadrupole extent are derived (Note (not in source)) from the dipole magnetic length 6.096 m [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, 26] and the BQB quadrupole effective length 2.1136 m (physical 2.1336 m, effective end 28 mm per end from the last lamination) [main_injector_1994/05_ch3.1b_magnets p. 188]. The length the MAD model used for either magnet is not printed.

| local s from (m) | to (m) | element | length (m) | linear-optics role |
|---|---|---|---|---|
| -1.0568 | +1.0568 | F quadrupole (marker M_628 at 0) | 2.1136 | $K_{1F}$, to be matched |
| 1.0568 | 2.369 | drift containing S628 (exit 1.668), O628 (exit 1.910) | 1.312 | sextupole and octupole off for the linear benchmark |
| 2.369 | 8.465 | DIPOLE_A (exit printed at 8.465) | 6.096 | $\theta$ = 0.0208515 rad |
| 8.465 | 8.824 | drift | 0.359 | gap between dipole ends (magnet chapter: about 0.355 m, 14.000 in, at the non-lead ends [main_injector_1994/04_ch3.1a_magnets p. 139, 160, 163]) |
| 8.824 | 14.920 | DIPOLE_B (exit printed at 14.920) | 6.096 | $\theta$ = 0.0208515 rad |
| 14.920 | 16.232 | drift containing VC629 (exit 16.057) | 1.312 | corrector off |
| 16.232 | 18.345 | D quadrupole (marker M_629 at 17.2886) | 2.1136 | $K_{1D}$, to be matched |
| 18.345 | 19.657 | drift containing S629 (exit 18.956) | 1.312 | |
| 19.657 | 25.753 | DIPOLE_A (exit printed at 25.753) | 6.096 | 0.0208515 rad |
| 25.753 | 26.112 | drift | 0.359 | |
| 26.112 | 32.208 | DIPOLE_B (exit printed at 32.208) | 6.096 | 0.0208515 rad |
| 32.208 | 33.520 | drift containing trim quad QC630 (exit 32.929) and HC630 (exit 33.345) | 1.312 | trim and corrector off |
| 33.520 | 34.5772 | half F quadrupole (marker M_630 at 34.5772) | 1.0568 | $K_{1F}$ |

Derivation (Note (not in source)): quad centre to DIPOLE_A exit 8.465 m minus 6.096 m gives 2.369 m from the quad centre to the dipole entrance; DIPOLE_B exit to the next quad centre is also 2.369 m (363.060 - 360.691), so the half-cell is symmetric: $2.369 + 6.096 + 0.359 + 6.096 + 2.369 = 17.289$ m. The second half-cell repeats the spacings within 1 mm. Half-cells without trim or skew quads have the same 17.2886 m quad spacing [main_injector_1994/12_appendix_lattice_files p. 509].

Bend angle: survey theta at M_628, M_629, M_630 is 3.096928, 3.138631, 3.180333 rad, i.e. 0.041703 rad per half-cell [main_injector_1994/12_appendix_lattice_files p. 531]; split equally, 0.0208515 rad per dipole, which equals $2\pi/(904/3)$, the bend of one 6.096 m dipole when a 4.064 m dipole counts as 2/3 [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 26]. Note (not in source): $\rho = 6.096/0.0208515 = 292.35$ m, $h = 3.4205\times10^{-3}$ m$^{-1}$; 1.72 T at 150 GeV/c and 0.10 T at 8.9 GeV/c [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9].

Dipole model: the MI dipoles are built curved (sagitta 16 mm) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 14]; the MAD element type and edge angles are not printed. Note (not in source): an edge angle $\theta/2$ gives a thin lens $h\tan(\theta/2) = 3.4205\times10^{-3}\times0.010426 = 3.57\times10^{-5}$ m$^{-1}$, and the body weak focusing is $h^2 = 1.17\times10^{-5}$ m$^{-2}$; a 90 degree quadrupole has $1/f \approx 0.082$ m$^{-1}$. Sector or parallel-face modelling changes the results by well under 0.1 %. Use sector bends.

Energy: normalized strengths only; any energy. If MAD-X gives `DX` per $p_t$, use a high energy or apply the $\beta$ factor (Section 7.2).

### 15.2 Arc FODO cell: what to match and what to compare

Matching variables: $K_{1F}$ (all F quads) and $K_{1D}$ (all D quads), as the two-bus design implies [main_injector_1994/05_ch3.1b_magnets p. 185-187]. Targets, either:
- (a) the arc mean phase advance per cell 0.2546 (x) / 0.2439 (y), derived on the source page from the printed mux, muy over the 11 cells M_108 to M_130 [main_injector_1994/12_appendix_lattice_files p. 511, 514]; or
- (b) the phase advance of the printed cell M_628 to M_630, 0.256 / 0.241 (mux 2.922 to 3.178, muy 2.811 to 3.052) [p. 509].

Use a periodic Twiss of the cell. Then compare:

| quantity | printed, cell M_628 to M_630 [p. 509] | printed range elsewhere in the arcs | thin-lens, matched to (a) (Note (not in source)) | thin-lens, 90/90 deg [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 14, Note] | tolerance (Note (not in source)) |
|---|---|---|---|---|---|
| $\beta_x$ at F centre | 58.329, 57.353 m | 55.86 to 60.00 m (max 60.005 at M_216, M_516) [p. 511-517, 527] | 58.70 m | 59.0 m | ±3 % |
| $\beta_y$ at F centre | 10.403, 10.767 m | | 10.48 m | 10.1 m | ±4 % |
| $\beta_x$ at D centre | 9.916 m | | 9.90 m | 10.1 m | ±4 % |
| $\beta_y$ at D centre | 59.616 m | 60.674 to 63.078 m along the 38 half-cell arc (max 63.078 at M_113, M_413) [p. 511-517] | 59.31 m | 59.0 m | ±3 % |
| $\alpha_x$, $\alpha_y$ at quad centres | -0.022 to 0.021 | | 0 | 0 | ±0.03 |
| $\lvert D_x\rvert$ at F centre | 1.850, 1.809 m | up to 1.972 m (M_216, next to a DS) [p. 517] | about 1.90 m | 1.95 m | ±3 % |
| $\lvert D_x\rvert$ at D centre | 0.883 m | about 0.88 m (DS end M_613: 0.877) [p. 507] | about 0.90 m | 0.93 m | ±3 % |
| $\lvert D_x\rvert$ at dipole exits | 1.275 (A), 0.954 (B) in the F-to-D half-cell; 1.233 (A), 1.665 (B) in the D-to-F half-cell | | | | ±3 % |
| $\beta_x$, $\beta_y$ at DIPOLE_A exit | 26.509, 26.475 m; next half-cell 25.048, 27.945 m | | | | ±4 % |
| $K_{1F}$, $K_{1D}$ | not printed | | 0.0391, 0.0382 m$^{-2}$ thin lens (about 3 % more for thick quads) | 0.0387 m$^{-2}$ | consistency only |

Full printed rows of this cell (values at element exits; Dpx dimensionless; closed orbit and Dy zero) [main_injector_1994/12_appendix_lattice_files p. 509]:

| element | s (m) | betax (m) | alfax | mux (2pi) | Dx (m) | Dpx | betay (m) | alfay | muy (2pi) |
|---|---|---|---|---|---|---|---|---|---|
| M_628 (F quad centre) | 345.771 | 58.329 | 0.014 | 2.922 | -1.850 | 0.001 | 10.403 | -0.022 | 2.811 |
| S628 | 347.439 | 52.804 | 2.356 | 2.927 | -1.758 | 0.080 | 11.802 | -0.665 | 2.835 |
| O628 | 347.681 | 51.671 | 2.326 | 2.927 | -1.738 | 0.080 | 12.131 | -0.694 | 2.838 |
| DIPOLE_A 5 | 354.236 | 26.509 | 1.513 | 2.956 | -1.275 | 0.060 | 26.475 | -1.493 | 2.898 |
| DIPOLE_B 5 | 360.691 | 12.147 | 0.712 | 3.014 | -0.954 | 0.039 | 50.824 | -2.278 | 2.926 |
| VC629 | 361.828 | 10.689 | 0.571 | 3.030 | -0.910 | 0.039 | 56.158 | -2.416 | 2.929 |
| M_629 (D quad centre) | 363.060 | 9.916 | 0.008 | 3.050 | -0.883 | 0.001 | 59.616 | -0.017 | 2.933 |
| S629 | 364.727 | 11.151 | -0.606 | 3.075 | -0.923 | -0.036 | 54.184 | 2.333 | 2.937 |
| DIPOLE_A 6 | 371.524 | 25.048 | -1.439 | 3.142 | -1.233 | -0.057 | 27.945 | 1.527 | 2.965 |
| DIPOLE_B 6 | 377.979 | 48.734 | -2.230 | 3.171 | -1.665 | -0.078 | 13.193 | 0.758 | 3.020 |
| QC630 | 378.700 | 52.013 | -2.319 | 3.174 | -1.721 | -0.078 | 12.162 | 0.672 | 3.029 |
| HC630 | 379.116 | 53.963 | -2.370 | 3.175 | -1.754 | -0.078 | 11.624 | 0.622 | 3.034 |
| M_630 (F quad centre) | 380.348 | 57.353 | -0.014 | 3.178 | -1.809 | -0.001 | 10.767 | 0.021 | 3.052 |

Thin-lens arithmetic (Note (not in source)): half-cell drift $L$ = 17.2886 m, full-quad focal lengths $f_1$ (F), $f_2$ (D), $u = L/f_1$, $v = L/f_2$. For a thin-lens FODO cell, $\cos\mu_x = 1 - u + v - uv/2$, $\cos\mu_y = 1 + u - v - uv/2$, and at the F centre $\beta_x = L(2+v)/\sin\mu_x$, $\beta_y = L(2-v)/\sin\mu_y$ (at the D centre exchange $u$ and $v$). With $\mu_x = 0.2546\times360 = 91.66$ deg ($\cos = -0.028968$) and $\mu_y = 0.2439\times360 = 87.80$ deg ($\cos = 0.038388$): $uv = 2 - (\cos\mu_x + \cos\mu_y) = 1.99058$, $u - v = (\cos\mu_y - \cos\mu_x)/2 = 0.033678$, so $u = 1.427819$, $v = 1.394140$; $f_1 = 12.108$ m, $f_2 = 12.401$ m; $\beta_x(F) = 17.2886\times3.394140/0.999580 = 58.70$ m, $\beta_y(F) = 17.2886\times0.605860/0.999263 = 10.48$ m, $\beta_y(D) = 17.2886\times3.427819/0.999263 = 59.31$ m, $\beta_x(D) = 17.2886\times0.572181/0.999580 = 9.90$ m. Dispersion with the equal-quad formula $D^\pm = L\theta(1 \pm \tfrac12\sin(\mu/2))/\sin^2(\mu/2)$, $L\theta = 17.2886\times0.041703 = 0.72099$ m: at 90 deg 1.952 / 0.932 m; at $\mu = 91.66$ deg ($\sin(\mu/2) = 0.71735$) 1.904 / 0.899 m. $K_1 = 1/(f\,l_q)$ with $l_q$ = 2.1136 m: 0.03908 (F), 0.03815 (D) m$^{-2}$; a thick quadrupole has $1/f \approx K_1 l_q(1 - K_1 l_q^2/6)$ with $K_1 l_q^2/6 = 0.029$, so the thick-lens $K_1$ is about 3 % larger, about 0.040 / 0.039 m$^{-2}$.

Gradient consistency (Note (not in source)): at 150 GeV/c, $B\rho = 3.3356\times150 = 500.3$ T m; the MI quadrupoles reach 19.6 T/m at 3630 A peak [main_injector_1994/05_ch3.1b_magnets p. 187] and Table 1-1 gives 200 kG/m = 20 T/m at 150 GeV [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9], i.e. $K_1$ = 0.0392 to 0.0400 m$^{-2}$, the value the matched cell needs. At 8.9 GeV/c ($B\rho$ = 29.69 T m) the same $K_1$ is about 1.17 T/m. A matched $K_1$ far from 0.04 m$^{-2}$ means a geometry error (wrong quad spacing or length).

Diagnostic remarks (Note (not in source)): thin lenses at exactly 90 degrees overestimate $\beta$ at the quads by about 1 % and $D$ by about 5 %; the thin-lens dispersion formula also spreads the bend over the whole half-cell instead of the 12.19 m occupied by dipoles. This benchmark is not sensitive to the edge model (above) and only weakly to the quadrupole length at fixed integrated strength (expected, not computed). The thick-lens own check done for benchmarks 10 to 14 was not done for this benchmark; the tolerances above are set by the non-periodicity of the printed arc (F-quad $\beta_x$ spans 55.86 to 60.00 m, D-quad $\beta_y$ 59.6 to 63.1 m).

### 15.3 Dispersion suppressor and straight as further checks

The DS and straight sections cannot be benchmarked from the appendix: their quadrupoles (2.54 and 2.95 m) are individually matched in the MAD file ($\alpha_x$ = 0.243 at M_610 and -0.241 at M_612, not zero) and their strengths are not printed [main_injector_1994/12_appendix_lattice_files p. 507]; the MI quadrupoles have ±1 % trim coils for matching arcs to straights [main_injector_1994/05_ch3.1b_magnets p. 185, 187]. Printed results that a designer can use as targets for a similar matching problem (Note (not in source): to test a matching procedure, not a code):
- DS M_609 to M_613 (four 12.9664 m half-cells, dipole pairs C/D of 4.064 m, quad centre to DIPOLE_C exit 6.303 m, DIPOLE_C exit to DIPOLE_D exit 4.423 m): $|D_x|$ goes from 0.054 m (straight) to 0.877 m (arc value at a D quad, compare 0.883 at M_629); phase advance 0.505 / 0.492; at the listed elements $\beta_x$ 6.03 to 45.73 m, $\beta_y$ 8.49 to 62.62 m [p. 507].
- RF straight M_605 to M_609 (17.2886 m half-cells, no dipoles): at the quads about 10 m in one plane and 54.7 to 62.6 m in the other, as in the arc; $|D_x| \le 0.098$ m [p. 507].
- Short straight M_619 to M_622 (3 half-cells): $|D_x| \le 0.082$ m, $\beta$ 9.66 to 62.51 m at the quads [p. 508].
- Lowest $\beta$ in the ring: 5.623 m ($\beta_x$, M_617, M_317) and 5.754 m ($\beta_y$, M_218, M_518), inside DSs [p. 508, 517].
- The design requires $\beta$ in straights and adjacent dipoles to be no larger than in the normal cells and $D_{max}$ anywhere no larger than in the cells [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 14]; in the MAD file the ring maxima of $\beta$ (60.00 / 63.08 m) are in arc cells, and the maximum dispersion 1.972 m sits at M_216, an arc quad next to a DS, against 1.81 to 1.85 m at F quads of the arc cell printed above.

### 15.4 Ring summary, survey and the circumference convention

The ring summary (Section 8.3) cannot be reproduced without the DS and straight quadrupole strengths and the trims. Two of its checks can be repeated by any design agent on its own lattice:

1. $\alpha_c = 1/\gamma_t^2$: $1/21.599969^2 = 2.1434\times10^{-3}$ = printed `alfa` [p. 529].
2. Total bend $2\pi$ and survey closure: per half ring $54\times0.041703 + 32\times0.027802 = 3.1416$ rad; survey theta advances by 6.283186 rad; closure errors $\le 10^{-5}$ m and $2\times10^{-8}$ rad [p. 530-534]. Note (not in source): per arc dipole 0.0208515 rad, per DS dipole 0.013901 rad; $216\times0.0208515 + 128\times0.013901 = 6.2832$ rad.

Circumference convention (Note (not in source), own arithmetic): the Twiss "total length" 3319.390644 m [p. 529] and the survey arc length 3319.418686 m [p. 534] differ by 0.028042 m. For a dipole of radius $\rho$ and angle $\theta$, arc minus chord is $\rho\theta - 2\rho\sin(\theta/2) = \rho\theta^3/24$ to leading order. Arc dipoles: $292.35\times0.0208515^3/24 = 292.35\times9.0659\times10^{-6}/24 = 1.1043\times10^{-4}$ m, times 216 = 0.023854 m. DS dipoles ($\rho = 4.064/0.013901 = 292.35$ m): $292.35\times2.6862\times10^{-6}/24 = 3.2721\times10^{-5}$ m, times 128 = 0.004188 m. Sum 0.028042 m, equal to the difference to the last printed digit. So the Twiss total sums the chord (straight) lengths of the dipoles and the survey arc sums their arc lengths; which MAD element type and length convention produced this is not printed. The design circumference 3319.419 m (Table 1-1) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9] is the arc value, and $3319.419/7 = 474.203$ m is the Booster circumference [p. 8-9]. ($3319.390644/7 = 474.1987$ m.)

Consequence for a MAD-X check of requirement 1 (Note (not in source)): read the circumference from both the Twiss summary and a survey, and know whether rectangular bends are entered with arc or chord length. For $N$ equal dipoles of radius $\rho$ bending $2\pi$ in total, arc minus chord summed is $\rho(2\pi)^3/(24N^2)$. With $\rho = 21.18$ m (1.4 T at 8 GeV): $N = 24$: 0.380 m; $N = 48$: 0.095 m; $N = 96$: 0.024 m. For the PD2 B1 dipoles ($\rho$ = 19.86 m, $\theta$ = 0.284 rad, 20 magnets) it is $20\times19.86\times0.284254^3/24 = 0.380$ m, about 0.08 % of 474.2 m. The MI-Booster ratio of 7 and the RF harmonic relation fix the orbit (arc) length, not the sum of chords [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 8-9].

### 15.5 8 GeV line regular cell: input and expected results

Source: MAD 8.17 Twiss and survey of the Booster-to-MI line, run 13 May 1994 [main_injector_1994/12_appendix_lattice_files p. 535-542]. The text layer is unusable; all values were read from page images by the source-page author. This is the 1994 electromagnet design with reused Main Ring B2 dipoles and 3Q52 quadrupoles; the line built in 1997 uses permanent magnets with a different layout [main_injector_1994/06_ch3.1c_magnets p. 228; main_injector_1994/12_appendix_lattice_files, Caveats].

Cell Q818 to Q820, local $s$ from Q818 (s = 230.653 m); quadrupole rows have $\alpha = 0.000$ and are read as quadrupole centres; B2 rows are printed at the upstream (us) and downstream (ds) ends [p. 536]:

| element | s (m) | local s (m) | betax (m) | alfax | mux | Dx (m) | Dpx | betay (m) | alfay | muy |
|---|---|---|---|---|---|---|---|---|---|---|
| Q818 (3Q52) | 230.653 | 0 | 50.703 | 0.000 | 2.488 | 3.114 | 0.002 | 8.784 | 0.000 | 2.350 |
| B2 us | 232.170 | 1.517 | 45.093 | 2.279 | 2.493 | 2.938 | -0.149 | 10.101 | -0.632 | 2.376 |
| B2 ds | 238.241 | 7.588 | 22.487 | 1.445 | 2.523 | 2.151 | -0.110 | 22.852 | -1.467 | 2.442 |
| B2 us | 238.628 | 7.975 | 21.388 | 1.392 | 2.526 | 2.109 | -0.110 | 24.009 | -1.521 | 2.444 |
| B2 ds | 244.699 | 14.046 | 9.549 | 0.558 | 2.596 | 1.556 | -0.072 | 47.509 | -2.347 | 2.473 |
| Q819 (3Q52) | 245.664 | 15.011 | 8.883 | 0.000 | 2.613 | 1.511 | 0.002 | 50.549 | 0.000 | 2.476 |
| B2 us | 247.182 | 16.529 | 10.208 | -0.634 | 2.638 | 1.601 | 0.076 | 44.955 | 2.273 | 2.481 |
| B2 ds | 253.252 | 22.599 | 22.969 | -1.468 | 2.703 | 2.176 | 0.114 | 22.370 | 1.445 | 2.512 |
| B2 us | 253.640 | 22.987 | 24.127 | -1.521 | 2.706 | 2.220 | 0.114 | 21.272 | 1.391 | 2.515 |
| B2 ds | 259.710 | 29.057 | 47.656 | -2.355 | 2.734 | 3.029 | 0.152 | 9.445 | 0.555 | 2.585 |
| Q820 (3Q52) | 260.675 | 30.022 | 50.706 | 0.000 | 2.738 | 3.126 | 0.001 | 8.784 | 0.000 | 2.602 |

Input (from the table and the survey): half-cell 15.011 m between quad centres; in each half-cell, quad centre to B2 entrance 1.517 m, B2 6.071 m (survey length 19.917 ft), gap 0.387 to 0.388 m, B2 6.071 m, B2 exit to next quad centre 0.965 m; each B2 bends 0.03842 rad (horizontal, same sign throughout this cell) [p. 536, 539]. Note (not in source): $\rho = 6.071/0.03842 = 158.0$ m, $B = 29.65\times0.03842/6.071 = 0.188$ T at 8 GeV (magnet chapter: 0.20 T at 463 A [main_injector_1994/06_ch3.1c_magnets p. 212]). The 3Q52 length and the gradients are not printed; the dipole edge type is not printed (edge lens $h\tan(\theta/2) = 1.2\times10^{-4}$ m$^{-1}$, negligible against $1/f \approx 0.094$ m$^{-1}$).

Match the two quad strengths to 0.250 (x) / 0.252 (y) per cell [p. 536, mux and muy differences]; the beta functions are periodic ($\beta_x$ 50.703 and 50.706 m at Q818, Q820) and the dispersion is close to periodic (3.114 and 3.126 m; the cell follows a section with one B2 per half-cell). Expected (printed) and thin-lens check at 90 degrees (Note (not in source): $\beta^\pm = 2L(1\pm\sin45^\circ)$ with $L$ = 15.011 m; $D^\pm$ with $L\theta = 15.011\times0.07684 = 1.15345$ m):

| quantity | printed | thin lens 90 deg | tolerance (Note (not in source)) |
|---|---|---|---|
| $\beta_x$ at F, $\beta_y$ at D | 50.703 / 50.706, 50.549 m | 51.25 m | ±1.5 % |
| $\beta_y$ at F, $\beta_x$ at D | 8.784, 8.883 m | 8.79 m | ±1.5 % |
| $D$ at F, at D | 3.114 to 3.126, 1.511 m | 3.122, 1.491 m | ±1 % (±0.03 m) |
| $D'$ at quads | 0.001 to 0.002 (asymmetric dipole placement) | 0 | |
| line regular cells, range | $\beta$ 50.70 to 50.72 m max, 8.78 to 8.89 m min; $D$ 3.11 to 3.13 / 1.50 to 1.51 m [p. 535-538] | | |

Note (not in source): thin-lens integrated quad strength $1/f = 2\sin45^\circ/L = 0.0942$ m$^{-1}$, i.e. about 2.79 T integrated gradient at 8 GeV. If MAD-X gives `DX` per $p_t$ at 8 GeV, the raw value at F is about $3.12/0.994475 = 3.14$ m, a 0.017 m shift that this benchmark barely resolves (benchmark 10, printed to 5 digits, resolves it); use `etax` from the repository script (Section 7.2).

Other line summary numbers (not benchmarks, the matching sections are not reconstructible): length 756.327823 m, mux 6.785014, muy 6.646503, $\beta_{max}$ 67.648 / 68.181 m (at SQA matching quads Q802, Q801), $D_{x,max}$ 3.127 m, $D_{y,max}$ 1.204 m (vertical bends B3), end optics at P8_GEV $\beta$ = 10.000 / 59.997 m, $\alpha = 0$, $D$ = 0.005 m [p. 538]. The Booster end is compared with the Booster models in Section 10.4.

## Consequences for the Booster replacement

Requirement by requirement (numbers of `master_prompt.txt`), what this topic implies for generating the MAD-X lattice, verifying it, and optimizing it. Lines without a citation are Notes (not in source) built from the sections above.

1. **Circumference 474.2 m.** Read the total length from the MAD-X Twiss output and compare with 474.2 m. The present Booster is $24\times19.75845 = 474.203$ m [booster_1973/01_p001-053 p. 14]; PD2 is $44\times10.777 = 474.188$ m, printed as 474.2 m [protondriver2_2002/01_ch01-03_layout_optics p. 19, 25]. In an optimization the circumference is an equality that removes one length per period (Padidar eq. 6) [padidar_lattice_optimization p. 7]. Ring closure (sum of bend angles $2\pi$) is a second equality (eq. 7). The 474.2 m is one seventh of the Main Injector, $3319.419/7 = 474.203$ m, and the MI harmonic number 588 is $7\times84$ [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 8-9]; it is an orbit (arc) length. Check it with a survey as well as the Twiss total: in the MI MAD file the two differ by 28 mm, exactly the arc-minus-chord sum of the dipoles; for a 1.4 T replacement with 24 to 96 dipoles the difference is 0.38 to 0.024 m (Section 15.4). Survey closure in the MI file is $10^{-5}$ m and $2\times10^{-8}$ rad [main_injector_1994/12_appendix_lattice_files p. 534].
2. **Peak dipole field below 1.4 T; realistic quadrupoles.** For every dipole compute $B = B\rho\,\theta/L$ at 8 GeV ($B\rho = 29.650$ T m); the bound is $\rho \ge 21.18$ m, the paper's $\rho \ge 21.2$ m [padidar_lattice_optimization p. 4, 8], and total dipole length $\ge 133.1$ m. Benchmark values at 8 GeV: present Booster 0.726 T (F) and 0.617 T (D) [booster_1973/01_p001-053 p. 14]; Nagaitsev-Lebedev 0.874 T [nagaitsev_lebdev_rcs p. 5]; Padidar optimum about 1.32 T (digitized); PD2 1.49 T and Chou 1.5 T (printed values), both above 1.4 T [protondriver2_2002/01_ch01-03_layout_optics p. 27; chou_rcs p. 2]. Quadrupole bound: $\lvert K_1\rvert \le 1.2$ m$^{-2}$ (35.6 T/m) in the paper, 10 T/m in PD2; gradients of the benchmarks: Booster 1.6/1.7 T/m (combined function), NL 17.7 T/m, PD2 10.02 T/m, Chou 10.26 T/m. Main Injector: 19.6 T/m peak in a 41.74 mm pole radius (pole tip about 0.82 T), a DC-to-1 Hz magnet, not a 20 Hz one [main_injector_1994/05_ch3.1b_magnets p. 187].
3. **Stable Twiss in MAD-X.** Build and pass benchmarks 10 and 11 first (they test edge focusing, combined-function bodies, negative $\alpha_c$), then 13 for a 474.2 m doublet lattice. Benchmark 0 (Section 9.3) checks the installation itself. A periodic `twiss` without initial conditions is the stability test [booster_simplified_madx l. 18-22]; in MAD-X it computes the periodic solution of the USEd sequence [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 135] (what MAD-X prints when no periodic solution exists is not described in the wiki pages; detect it in an external loop, Section 4.6); in an optimization it is the constraint $\lvert\lambda\rvert = 1$ [padidar_lattice_optimization p. 8-9]. Expect most arbitrary layouts to be unstable (90 % in the paper [p. 10]), so start from a stable layout. The MI arc cell and 8 GeV line cell (Section 15) test the matching of two quadrupole families to a phase advance and the dispersion integration with weak bends; use them to validate a `match` setup before using it on a new lattice.
4. **Minimum spacing between components.** Write each gap between consecutive magnetic elements as a linear constraint. Numbers from the references: 0.2 m [padidar_lattice_optimization p. 4]; 0.47 m quad-quad and 0.85 m quad-dipole [protondriver2_2002/01_ch01-03_layout_optics p. 24]; 0.5 m F-D in the present Booster [booster_1973/01_p001-053 p. 10]. Gaps are between magnetic lengths; the present Booster's measured effective lengths (2.904 to 2.942 m) sit between the model length 2.890 m and the physical 3.048 m [booster_1973/01_p001-053 p. 15], so the physical gap is shorter than the model gap. The physical allowances are in `vacuum_chambers_and_component_spacing.md`.
5. **0.8 to 8 GeV.** The repository script sets 8 GeV only [booster_simplified_madx l. 2]. Run the verification at both energies: 8 GeV for fields (step 2), 0.8 GeV for apertures and beam sizes. MAD-X `DX` is per $p_t$ [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 22; madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 269]: $D_\delta = \beta_0\,$`DX` with $\beta_0$ = 0.841811 at 0.8 GeV (`DX` 18.8 % above $D_\delta$) and 0.994475 at 8 GeV (0.56 %); use `beam->beta`, not a user variable, so the factor follows the BEAM command (Section 7.9, E16). Normalized linear optics does not change with energy if all magnets track; field tracking between dipoles and quadrupoles is a magnet issue (`magnets_rapid_cycling.md`).
6. **No transition crossing.** Print $\alpha_c$ and $\gamma_t$ from the code (the script does not): `table(summ,alfa)`, `table(summ,gammatr)` [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 23]; use ALFA and its sign, since GAMMATR for $\alpha_c < 0$ is undocumented, and calibrate ALFA on benchmark 10 at two energies (Section 9.2 d) and require $\alpha_c < 1/9.5263^2 = 0.01102$ ($\gamma_t > 9.53$, the PD2 criterion $\gamma_t > 9.5$ [protondriver2_2002/01_ch01-03_layout_optics p. 23]), or $\alpha_c < 0$. The Padidar paper used the tighter $\alpha_c \le 5.5\times10^{-3}$ to keep longitudinal focusing from about 1 to 8 GeV [padidar_lattice_optimization p. 3]. Validation: the present Booster model must give $\gamma_t = 5.446$ (crosses transition at about 4.2 GeV) [booster_1973/01_p001-053 p. 11, 14]; Teng's ring must give $\alpha_c = -5.52\times10^{-4}$ and $-2.09\times10^{-4}$ [teng_transition_design p. 14, 16]; PD2 must give 13.76 [protondriver2_2002/01_ch01-03_layout_optics p. 29]. Note (not in source): a plain 90 degree FODO ring has $\gamma_t \approx 0.8\,Q_x$ (MI: 21.60 / 26.43 = 0.82 [main_injector_1994/12_appendix_lattice_files p. 529]); a 474.2 m FODO ring with $Q_x \approx 7$ would have $\gamma_t \approx 6$ and cross transition, so a conventional FODO arc cannot meet requirement 6 at Booster tunes.
7. **RF real estate for at least 20 Hz.** In the optimization: a lower bound on the summed length of dispersion-free drifts reserved for RF, with $\lvert D\rvert \le 10^{-3}$ m there (Padidar tolerance [padidar_lattice_optimization p. 9]). The length needed comes from `rf_acceleration_and_ramp.md`. PD2 reserved 49.35 m for 21 reused Booster cavities of 2.35 m, three per 10.777 m straight cell [protondriver2_2002/01_ch01-03_layout_optics p. 24].
8. **Injection straight of at least 8 m.** A lower bound of 8 m on one dispersion-free drift. Benchmarks for comparison: present Booster long straight 6 m [booster_1973/01_p001-053 p. 10] (fails); PD2 free drift 7.03 to 7.14 m per cell [protondriver2_2002/01_ch01-03_layout_optics p. 25] (fails in a single drift); Padidar optimum 7.4 m RF straight (fails); Nagaitsev-Lebedev injection drift 10.43 m between doublets [nagaitsev_lebdev_rcs p. 16]; Chou long free space 7.55 m [chou_rcs p. 2] (fails). Details in `injection_straight_and_h_minus_injection.md`.
9. **Fit in the 10 ft tunnel with aisle space.** Not testable with the commands shown in the sources. Needs ring coordinates from the lattice (a survey) compared with the existing ring (24 periods, 24-sided polygon of survey monuments at the long-straight centres [booster_1973/01_p001-053 p. 27-28]), and transverse magnet sizes compared with the tunnel width (`booster_tunnel_and_footprint.md`, `magnets_rapid_cycling.md`). A lattice with 24 identical periods of 19.758 m and the same bend per period as the present Booster keeps the same polygon.
10. **Minimize peak beta.** Use $h_b = \max(\max\beta_x, \max\beta_y)$ over sliced elements [padidar_lattice_optimization p. 12]. In MAD-X: BETXMAX, BETYMAX from SUMM, whose definition (rows or continuous) the manual does not give; for a maximum over slices use `SELECT, FLAG=interpolate, SLICE=n` and the TWISS table, or a CONSTRAINT `betx < bmax` over RANGE=#S/#E [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 23, 142; madx_users_guide/05_ch21_ch23_match_aperture p. 148] (Section 4.5). Values to beat: present Booster 33.66 m (x) / 20.46 m (y) [booster_1973/01_p001-053 p. 14]; PD2 15.14 / 20.33 m [protondriver2_2002/01_ch01-03_layout_optics p. 19]; Chou 15.6 / 16.2 m [chou_rcs p. 2]; Nagaitsev-Lebedev regular cells about 15 m [nagaitsev_lebdev_rcs p. 4]; Padidar 17.80 m in 53 m DBA cells [padidar_lattice_optimization p. 16]. After optimizing, report which constraints are active (the paper found dispersion matching and phase-advance constraints active, no bounds) [padidar_lattice_optimization p. 18], and check robustness to $10^{-3}$ quadrupole errors [p. 17]. Scaling reference (Note (not in source)): 90 degree FODO gives $\beta_{max} \approx 3.4L_{half}$ (MI 58 to 63 m with $L_{half}$ = 17.29 m; 8 GeV line 50.7 m with 15.01 m [main_injector_1994/12_appendix_lattice_files p. 509, 529, 536]), so a FODO half-cell of about 5 m would be needed for 17 m peak beta.

## Open points and gaps in the references

**MAD-X.**
- The MAD-X User's Guide (Chapters 1 to 26 and 37 to 39) and the Primer are now in the wiki; Chapters 27 to 36 (TRACK, PTC, EMIT, DYNAP and others) are not. So the TRACK attributes of the script (`update`, `recloss`, `onepass`, `aperture`, `ffile`, `maxaper`, the `tr$macro` convention) are unchecked [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls, front matter]. Nothing on this page has been verified by running MAD-X.
- Convention of ALFA and GAMMATR: no formula, no statement whether ALFA is per $\delta$ or per $p_t$, nothing on GAMMATR for $\alpha_c < 0$ [madx_users_guide/04_ch15_ch18-20_tfs_plot_survey_twiss p. 23]. Test in Section 9.2 d.
- Chromaticity: DQ1 is defined per $p_t$ (p. 22-23) but CHROM is described as a finite difference in DELTAP (p. 132-133). Test in Section 9.2 c.
- BETXMAX, BETYMAX, DXMAX: maximum over table rows or continuous is not stated (p. 23). Test in Section 9.2 e.
- Twiss conventions off momentum: MAD-X $\beta_M = \beta_C(1+\delta)$ (Ch. 37) versus "Twiss uses $(x, x')$" (Ch. 38) [madx_users_guide/06_ch24-26_ch37-39_makethin_errors_correction_pitfalls p. 268-269].
- Output when TWISS finds no periodic solution, and the reaction to an unknown statement (the row of stars, E3) or to an undefined sequence in USE, are not described.
- Whether `: =` (with a blank) is read as `:=` is not stated (E9); 14 lines of the script depend on it.
- Default particle: the manual says POSITRON [madx_users_guide/02_ch03-09_control_beam_seqedit p. 58, 61], the Primer says proton [madx_primer p. 9]. Always give PARTICLE.
- Whether the TWISS table (not the file) keeps user columns such as `etax` when TABLE= is given (E5).
- The lattice file that defines the sequence `booster` and the variables `k1Lfs`, `k11dl`, `k2lfs`, `k2ldl` is not in the repository. The tune targets 6.785 / 6.810 are not explained.
- PD2's MAD files (http://www-bd.fnal.gov/pdriver/8GEV) are cited but not included [protondriver2_2002/01_ch01-03_layout_optics p. 40].
- The Main Injector appendix prints MAD 8.17 output but no input: no element lengths, gradients, bend angles, element types (SBEND or RBEND) or edge angles; the 150 GeV and 120 GeV line files were "to be distributed at a later date" [main_injector_1994/12_appendix_lattice_files p. 543]. The meaning of the element names (HC, VC, S, O, QC, SQ, M_) is the source-page author's reading.

**Benchmarks.**
- Only two benchmarks (Booster 1970, Teng) have printed element-by-element optics with a complete input; PD2 and Chou need reconstructed positions; Nagaitsev-Lebedev has a complete cell but only rounded or figure-read results; the Main Injector arc cell and 8 GeV line cell have complete printed optics and geometry but no gradients (matching benchmarks), and only a thin-lens check was done for them on this page.
- The MI quadrupole length used in the MAD model is not printed (effective 2.1136 m and physical 2.1336 m are given [main_injector_1994/05_ch3.1b_magnets p. 188]); the 3Q52 quadrupole of the 8 GeV line has no printed length in the appendix.
- No benchmark is at 0.8 GeV or tests the $p_t$ dispersion correction directly against a printed number at low energy; the test of Section 9.2 b (benchmark 10 run with BEAM at 200 MeV or 0.8 GeV) is the substitute. Benchmark 0 (Primer SPS) is MAD-X output but at 450 GeV, where $\beta_0 = 1$ to $2\times10^{-6}$.
- Row location of the 1970 Booster listing: the source page says values are at the exit of the named element [booster_1973/01_p001-053 p. 14, source-page note]; the printed edge kicks show they are at the entrance (Section 9.2 a), in agreement with `existing_booster_lattice_and_magnets.md`. The source page should be corrected.
- No benchmark gives printed chromaticities together with a complete input. Published chromaticities: PD2 natural -13.61 / -11.88 [protondriver2_2002/01_ch01-03_layout_optics p. 29]; Chou -15.1 / -15.5 (natural or corrected not stated) [chou_rcs p. 2]; Nagaitsev-Lebedev about -25 natural [nagaitsev_lebdev_rcs p. 5]; J-PARC RCS -8.253 / -8.359 [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 133]; Main Injector -33.680 / -32.869 from MAD (input not printed) [main_injector_1994/12_appendix_lattice_files p. 529]. Note (not in source): the thin-lens FODO value $\xi_{cell} = -\tan(\mu/2)/\pi = -0.318$ per 90 degree cell [alpha_c_tutorial p. 24] times the 104 cells of the MI (72 normal including straights, 32 DS, all near 90 degrees; $104\times0.254 \approx 26.4$ = $Q_x$) gives -33.1, within 2 % of the MAD values; it is a sanity check of a ring chromaticity, not a benchmark.
- No source gives dipole fringe-field integrals; the benchmarks are hard-edge. The Booster listing gives the edge as an explicit thin lens; Teng's printouts list no edges although parallel-face edges are needed to reproduce them (own check); the Nagaitsev-Lebedev edge type is not stated.
- No benchmark contains RF cavities, sextupoles at non-zero strength with a printed result, or a tracking result that can be reproduced (PD2 DA procedure is described, but with sextupole positions reconstructed).

**Optimization.**
- The Padidar paper does not give the penalty parameter $\alpha$, the COBYLA or manifold-sampling settings (initial trust radius, stopping tolerances), the Synergia version, or a table of the optimum; tunes, chromaticities and $\alpha_c$ at the optimum are only readable from symmetric-log figures [padidar_lattice_optimization, Caveats].
- No reference optimizes with space charge, errors, sextupoles, apertures or geometry (tunnel footprint) in the loop; the paper lists space charge as future work [padidar_lattice_optimization p. 20].
- No reference describes an automatic choice of the cell structure (number of cells, magnet sequence); the paper says it was done by hand [padidar_lattice_optimization p. 20].

**Conflicts between or within sources.**
- Booster 1970: printed QX 6.65976 versus phase advance $24\times0.27916 = 6.6998$ and text 6.7 [booster_1973/01_p001-053 p. 10, 14]; Table B-I model lengths (2.8896 m) versus measured effective lengths (2.904 to 2.942 m) [p. 14-15].
- Teng: QD header length reads 1.0558/1.0568 versus 1.0668 from the s column [teng_transition_design p. 13, 15]; printed mid-D XEQ maximum 44.53 m is a maximum over printed rows, the true maximum is 51.69 m (own check).
- Nagaitsev-Lebedev: Table II quadrupole 0.659 m x 17.675 T/m versus Table V 0.612 m x 17.43 T/m; 130 versus 132 quadrupoles [nagaitsev_lebdev_rcs p. 4-5, 26, 29].
- PD2: bend radius 19.77 m (Table 2.2), 19.93 m (text), 19.86 m (from lengths); $B\rho$ 29.7 versus 29.65 T m; QF 1.261 versus 1.262 m; peak field 1.5 versus 1.49 T; MM lattice text versus Table 3.4.2 [protondriver2_2002/01_ch01-03_layout_optics p. 19, 27, 29, 40-42].
- $\alpha_c$ limit for "no transition": $5.5\times10^{-3}$ (Padidar, longitudinal-focusing margin) versus 0.011 (PD2, $\gamma_t > 9.5$). Both are given; the requirement in `master_prompt.txt` is satisfied by the second, the first adds margin.
- Padidar paper internal inconsistencies listed in Section 1.10.
- Main Injector, text versus MAD file: $\gamma_t$ 21.8 (Table 1-1) versus 21.599969 (MAD); $\beta_{max}$ 57 m (Table 1-1) and 58 m (p. 14) versus 60.005 / 63.078 m (MAD); natural chromaticity -33.6 / -33.9 (Table 1-1) versus -33.680 / -32.869 (MAD) and -33.65 / -32.87 (magnet chapter); circumference 3319.419 m (Table 1-1) and 3319.418686 m (survey arc) versus 3319.390644 m (Twiss total, explained by arc versus chord, Section 15.4); DS half-cell 12.9665 m (text) versus 12.9664 m (survey) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, 14; main_injector_1994/05_ch3.1b_magnets p. 200; main_injector_1994/12_appendix_lattice_files p. 529-534]. The text values predate or round the September 1994 MAD run; use the MAD values as benchmark numbers.
- Main Injector quadrupoles: the stated IQC / IQD effective lengths (2.5313 / 2.9390 m) cannot be reproduced from the stated ratio, and the gradient from the transfer-function figure (16.5 T/m at 2900 A) differs from the text (15.7 T/m) [main_injector_1994/05_ch3.1b_magnets p. 188-192, Notes on that page].
- Booster extraction optics: the 1994 MAD file of the 8 GeV line ($\beta_x$ 6.270 m, $\alpha_x$ 0.174, $D'$ 0.087) is not a drift of the 1970 SYNCH long-straight solution ($D' = 0$) and differs from the script's commented values (6.138 / 20.082 m) (Section 10.4).
