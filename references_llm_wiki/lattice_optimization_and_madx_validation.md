---
topic: lattice_optimization_and_madx_validation
scope: How to search for and check a lattice. The constrained-optimization formulation and workflow of the Eldred-Larson-Padidar-Stern-Wild paper, its mapping onto the 10 requirements, the MAD-X script in the repository explained with its errors, and benchmark lattices with known optics results for validating a MAD-X setup.
sources: [padidar_lattice_optimization, booster_simplified_madx, booster_1973/01_p001-053, teng_transition_design, nagaitsev_lebdev_rcs, protondriver2_2002/01_ch01-03_layout_optics, chou_rcs, eldred_valishev_rcs, gupta_transition_design, jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction, jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport, jparc_tdr/05_sec2.3.1-2.3.2_mr_optics, jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities, alpha_c_tutorial, wei_ring_design/01_p001-028, wei_ring_design/02_p026-050, booster_1973/03_p098-122, protondriver2_2002/04_ch06-12_loss_injection_civil, pip2_cdr/02_sec2.2-2.3_transport_booster_modifications, pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems]
updated: 2026-12-08
---

# Lattice optimization and MAD-X validation

## What this page covers

This page serves the instruction in `master_prompt.txt`: "Generate a MADX lattice, and run it to verify it meets basic requirements", and the agentic optimization that follows. It has three parts.

1. **Optimization.** The only reference that writes a ring lattice design as a formal optimization problem is Eldred, Larson, Padidar, Stern, Wild, "Derivative-Free Optimization of a Rapid-Cycling Synchrotron", arXiv:2108.04774v1 (source slug `padidar_lattice_optimization`). Its decision variables, every constraint with its bound, the objective, the optimizers and their settings, the staged workflow, the results, the active constraints and the lessons are given in full (Sections 1 to 3). Section 4 maps that formulation onto the 10 requirements of `master_prompt.txt`; this mapping is not in any source and every line of it is marked `Note (not in source):`.
2. **The MAD-X script in the repository** (`references/booster_simplified.madx`, slug `booster_simplified_madx`), reproduced in full, explained command by command, with its errors, what it needs that is missing, and an inventory of which MAD-X commands the sources show and which a design agent will need but the sources do not show (Sections 6 to 8).
3. **Benchmark cases** for validating a MAD-X (or any optics code) setup: the present Booster period from the 1970 SYNCH listing, Teng's 1971 SYNCH printouts of a FODO cell and two pi-insertion superperiods, the Nagaitsev-Lebedev RCS cell (Table II), and the Proton Driver II cell, module and ring. For each: complete input, the numbers a correct code must reproduce, tolerances that reflect how the numbers were obtained, and the typical wrong answers that reveal a modelling error (Sections 9 to 14). An independent transfer-matrix check of each benchmark was done for this page; its results are given as notes.

Neighbouring topic pages (other agents write them; refer to them by file name):

- `transition_energy_and_momentum_compaction.md`: definitions of $\alpha_c$, $\gamma_t$, slip factor and transition crossing. This page only uses them.
- `transition_free_lattices.md`: Teng pi-insertions, missing-magnet modules, negative-$\alpha_c$ lattices as design methods. Here Teng's lattice appears only as a numerical benchmark.
- `reference_lattices.md`: element-by-element descriptions of PD2, Chou, Nagaitsev-Lebedev, Eldred-Valishev, Eldred-Padidar DBA, J-PARC RCS and main ring as design candidates. Here the same lattices appear only as validation cases.
- `existing_booster_lattice_and_magnets.md`: the present Booster as a machine; it also discusses `booster_simplified.madx`.
- `lattice_design_principles.md`: cell types, phase advance, chromaticity, dynamic aperture, closed-orbit correction.
- `magnets_rapid_cycling.md`, `vacuum_chambers_and_component_spacing.md`, `rf_acceleration_and_ramp.md`, `injection_straight_and_h_minus_injection.md`, `booster_tunnel_and_footprint.md`, `space_charge_apertures_and_beam_parameters.md`: the physical limits that become the bounds of an optimization (field, gradient, spacing, RF length, injection length, tunnel width, aperture).
- `requirements_checklist.md`: entry page with the kinematics and the per-requirement numbers.

## Conventions and notation

- Energies are kinetic unless stated. Proton mass $m_pc^2 = 0.938272$ GeV.
- Magnetic rigidity $B\rho = p/(0.299792458\ \mathrm{GeV}/(\mathrm{T\,m}))$ with $p$ in GeV/c. Note (not in source), arithmetic for the energies used on this page:

| kinetic energy | $p$ (GeV/c) | $B\rho$ (T m) | $\gamma$ | $\beta\gamma$ | $\beta$ |
|---|---|---|---|---|---|
| 0.8 GeV | 1.463296 | 4.8810 | 1.85263 | 1.55956 | 0.841811 |
| 8 GeV | 8.888889 | 29.6501 | 9.52631 | 9.47368 | 0.994475 |
| 400 GeV (Teng example) | 400.9372 | 1337.38 | 427.316 | 427.314 | 0.999997 |

- Normalized quadrupole strength $K_1 = G/B\rho$ in m$^{-2}$, $G = \partial B_y/\partial x$ in T/m; $K_1 > 0$ focuses horizontally. Dipole curvature $h = 1/\rho = B/B\rho$ in m$^{-1}$, bend angle $\theta = hL$. Sextupole $K_2 = B''/B\rho$ with $B'' = \partial^2 B_y/\partial x^2$ (the PD2 source uses the full second derivative [protondriver2_2002/01_ch01-03_layout_optics p. 27, p. 39]).
- Old Fermilab listings (SYNCH) use kG, kG/m and kG m. 1 kG = 0.1 T; 296.5 kG m = 29.65 T m [booster_1973/01_p001-053 p. 14].
- The 1973 Booster report defines a different normalized gradient $k = (1/B_0)\,dB/dx$ (normalized to the dipole field, m$^{-1}$) [booster_1973/01_p001-053 p. 11]. Note (not in source): $K_1 = k\,h = k/\rho$.
- Dispersion $D_x$ is with respect to $\delta = \Delta p/p$, in m. MAD-X writes `DX` as a derivative with respect to $p_t = \Delta E/(p_0c)$, according to a note on the script's source page; then $D_x = \beta\,$`DX` (relativistic $\beta$), a 0.55 % correction at 8 GeV and 16 % at 0.8 GeV [booster_simplified_madx l. 14 to 16, and Note on that page]. The script defines exactly this correction (`etax := beta*table(twiss,dx)`). This page quotes all reference dispersions per $\delta$.
- Momentum compaction $\alpha_c = (\Delta C/C)/\delta = (1/C)\oint D_x/\rho\,ds$; $\gamma_t^2 = 1/\alpha_c$; $\gamma_t^2 < 0$ (imaginary $\gamma_t$) means $\alpha_c < 0$. Slip factor $\eta = \alpha_c - 1/\gamma^2$, negative below transition [alpha_c_tutorial p. 16-17]. SYNCH prints $\gamma_t^2$ ("GAMMA-T SQUARE"), which can be negative [teng_transition_design p. 12].
- Tunes $Q_x, Q_y$ (= $\nu_x, \nu_y$). Phase advances in units of $2\pi$ unless degrees are written.
- "Magnetic length": the length used in the optics model. Physical magnet length is longer (coil ends, end plates); gaps quoted between magnetic lengths are larger than the physical free space [protondriver2_2002/01_ch01-03_layout_optics p. 26].
- Source citations: `[slug p. N]` with the PDF page; for the MAD-X script `[booster_simplified_madx l. N]` with the line number of the 184-line file (line 1 is empty).

## Short answers for the designer

1. **Optimization formulation that worked** [padidar_lattice_optimization p. 2, 6-9]: minimize the peak beta function $h_b = \max(\max_j\beta_{x,j}, \max_j\beta_{y,j})$ over the element positions, lengths and strengths of a half-cell (32 variables), subject to 55 linear constraints (bounds on lengths and strengths, minimum 0.2 m gaps, straight-section length windows, bend radius $\rho \ge 21.2$ m) and 23 constraints evaluated by the optics code (stability, $\alpha_c \le 5.5\times10^{-3}$, zero dispersion in straights, plus integrable-optics conditions). The ring was built by mirroring the half-cell and repeating the cell 12 times.
2. **Do not start from random lattices.** 0 of 67,810 random points satisfying the linear constraints were feasible, and about 90 % were unstable (no periodic Twiss solution) [padidar_lattice_optimization p. 10]. Start from an expert lattice near feasibility.
3. **Two-stage feasibility search** [padidar_lattice_optimization p. 10-11]: stage 1 minimizes the sum of squared violations of the linear constraints (COBYLA); stage 2 minimizes the sum of squared violations of the code-evaluated constraints (COBYLA), never letting a satisfied constraint become violated, with a cap $\beta_x, \beta_y \le 50$ m. Stage 2 took about 60,000 function evaluations. Starting points with large violations did not converge.
4. **Objective choice hardly matters** [padidar_lattice_optimization p. 15]: $\max\beta$, $\max\beta_x + \max\beta_y$ and $\max(\beta_x+\beta_y)$ gave similar lattices; $\max\beta$ was preferred for interpretability.
5. **Result** [padidar_lattice_optimization p. 16]: peak beta 29.91 m to 17.80 m (40 % lower) in a 53.09 m DBA cell at 8 GeV with $\rho \ge 21.2$ m and $|K_1| \le 1.2$ m$^{-2}$. Every optimum found was a constrained optimum (p. 17). Active at the optimum: one dispersion-matching constraint and two integrable-optics constraints; no bound or linear constraint was active (p. 18).
6. **Precision needed** [padidar_lattice_optimization p. 17-18]: positions, lengths and strengths to about $10^{-3}$ to $10^{-4}$ relative are enough for a physical design; the optics code output was smooth down to changes of about $10^{-10}$ in the variables (p. 10).
7. **Robustness check** [padidar_lattice_optimization p. 17]: random quadrupole errors uniform in $[-10^{-3}, 10^{-3}]$ in $K_1$; $\alpha_c$ and stability were insensitive; tune and phase-advance equalities were broken by almost any error and need tuning.
8. **Mapping to the Booster requirements** (Note (not in source), Section 4): circumference becomes an equality that eliminates one length; 1.4 T becomes $\rho\,\theta_i \le L_i$ with $\rho = 29.650/1.4 = 21.18$ m (same as the paper's 21.2 m); stability is $|\cos\mu| < 1$ in both planes; spacing is a minimum gap; no transition is an upper bound on $\alpha_c$ (0.0110 for $\gamma_t > 9.53$, 0.0055 with the paper's margin) or a requirement $\alpha_c < 0$; RF and injection become lower bounds on dispersion-free drift lengths; the 10 ft tunnel cannot be written in the paper's model; peak beta is the objective.
9. **The MAD-X script in the repository cannot run on its own** [booster_simplified_madx l. 19, 27-30]: it has no elements, no sequence and no `call`; it expects a sequence `booster` and four strength variables from a missing file. It has at least four errors: `k11dl` (probably `k1ldl`, l. 28), `tab;e(` instead of `table(` (l. 74, 76), a line of `*` without a comment mark (l. 46), undefined `x0, px0, y0, py0, pts` (l. 135-152).
10. **What the script is good for**: the beam definition at 8 GeV, the dispersion correction `etax`, a periodic `twiss` with selected columns, a `match` of tunes and chromaticities with `global` constraints and `lmdif`, `makethin`, and a tracking loop [booster_simplified_madx l. 2-183].
11. **Benchmark 1, present Booster period** [booster_1973/01_p001-053 p. 14]: 24 periods of 19.75845 m (474.203 m), combined-function F and D magnets with thin edge lenses. A correct code gives $Q_x = 6.6998$, $Q_y = 6.8000$, $\beta_x = 33.662$ m and $\beta_y = 5.273$ m at mid-F, $\beta_y^{max} = 20.46$ m, $D = 3.189$ m at mid-F and 1.841 m in the long straight, $\gamma_t = 5.4458$. Without the edge focusing one gets $Q_x = 6.939$, $Q_y = 6.665$, $\gamma_t = 5.61$ (Note (not in source), own check).
12. **Benchmark 2, Teng 400 GeV** [teng_transition_design p. 13-16]: FODO cell 59.4868 m with $Q_{cell} = (0.16413848, 0.16464660)$ and $\gamma_t^2 = 204.27$; ring of 6 superperiods with pi-insertions, $Q = (17.77246, 17.81819)$, $\gamma_t^2 = -1811$ (mid-D) or $-4778$ (mid-F). It tests negative $\alpha_c$. The dipoles must be modelled with parallel faces (edge angle $\theta/2$): with sector dipoles the cell tunes swap planes and $\gamma_t^2$ becomes $-578$ and $-768$ (Note (not in source), own check).
13. **Benchmark 3, Nagaitsev-Lebedev cell** [nagaitsev_lebdev_rcs p. 5]: 8.38232 m separated-function FODO cell at 8 GeV. The paper prints only 102 degrees per cell and figure readings ($\beta_{max} \approx 15$ m, $D_{max} \approx 0.6$ m) [nagaitsev_lebdev_rcs p. 4]. Own check: 103.0/101.9 degrees, $\beta_{max} = 14.90/14.92$ m, $D_{max} = 0.593$ m with sector bends. The ring $\gamma_t$ (15.17) cannot be checked from the cell alone.
14. **Benchmark 4, PD2** [protondriver2_2002/01_ch01-03_layout_optics p. 19, 25-29, 40]: 44 doublet cells of 10.777 m, published $Q = (11.747, 8.684)$, $\gamma_t = 13.758$, $\beta_{max} = (15.141, 20.332)$ m, $D_{max} = 2.523$ m. Element positions inside the cell are a reconstruction; own check of the reconstruction gives $Q = (11.751, 8.690)$, $\gamma_t = 13.770$, $\beta_{max} = (15.70, 20.69)$ m, $D_{max} = 2.553$ m. Dipoles must have parallel faces; with sector dipoles $Q = (11.94, 8.44)$.
15. **Three modelling errors the benchmarks reveal**: missing dipole edge focusing (Booster, Teng, PD2 and Chou all depend on it), the $p_t$ versus $\delta$ normalization of dispersion (0.55 % at 8 GeV, 16 % at 0.8 GeV), and comparing a continuous maximum of $\beta$ or $D$ with a maximum taken only at printed element ends (Teng mid-D: printed $D_{max} = 44.53$ m, true $D_{max} = 51.69$ m inside normal cells that were not printed).
16. **What the sources do not give**: MAD-X element and sequence syntax, the names of MAD-X summary variables (`alfa`, `gammatr` are mentioned only in a note), `survey`, aperture and RF cavity commands. These are listed in Section 8.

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
- Wei's review table of codes lists lattice "Optimization" as available in MAD and MARYLIE only, among UAL, ORBIT, TEAPOT (printed "FTPOT"), MAD, MARYLIE, ACCSIM, SIMPSONS [wei_ring_design/02_p026-050 p. 40].
- PD2 chose module phase advances by hand so that arcs are transparent, and set quadrupole lengths so that only four main-bus magnet types exist [protondriver2_2002/01_ch01-03_layout_optics p. 25-27, 40-41]. Its informal bounds $\beta \le 20$ m, $D \le 2.5$ m [p. 23] are the kind of constraint that enters an optimization.
- No other source describes a numerical optimization of a ring lattice.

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

## 5. Validation practice in the references

### 5.1 Codes named in the sources and what they were used for

| code | used for | source |
|---|---|---|
| SYNCH | linear lattice functions, tunes, $\gamma_t$ of the 1970 Booster design and of Teng's 400 GeV example; prints $\gamma_t^2$ (modified by J. MacLachlan to print $\gamma_t^2$) | [booster_1973/01_p001-053 p. 14]; [teng_transition_design p. 12-16] |
| Synergia (with CHEF one-turn maps) | linear optics inside the optimization loop; also space-charge simulation (switched off there) | [padidar_lattice_optimization p. 5-6]; PIP-II tune footprints [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 89] |
| OptiM | lattice functions of the Nagaitsev-Lebedev RCS (file RCS_withFoil_Inj.opt, 2009) | [nagaitsev_lebdev_rcs p. 4] |
| MAD (format) | PD2 and its alternatives; files were posted at http://www-bd.fnal.gov/pdriver/8GEV (not part of the references) | [protondriver2_2002/01_ch01-03_layout_optics p. 40] |
| MAD | J-PARC beam transport lines: optics, extraction-angle error, field non-uniformity tolerance ($5\times10^{-4}$ bends, $2\times10^{-3}$ quads) | [jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport p. 216] |
| MAD-X | the repository script | [booster_simplified_madx] |
| SAD | J-PARC main ring optics and closed-orbit correction | [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 240]; [jparc_tdr/06_sec2.3.3-2.3.8_mr_injection_rf_instabilities p. 257] |
| COSY INFINITY | fringe fields and dynamic aperture with an 8th-order map (J-PARC RCS and MR) | [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 130-131]; [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 247] |
| DIMAT | tracking check of an analytic $\gamma_t$ formula for missing-magnet lattices | [gupta_transition_design p. 2] |
| TRANSPORT | Booster 200 MeV transfer line; J-PARC transport lines | [booster_1973/03_p098-122 p. 105]; [jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport p. 216] |
| STRUCT, MARS | collimation tracking and radiation transport | [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 149-151]; [protondriver2_2002/04_ch06-12_loss_injection_civil] |
| ORBIT, SIMPSONS, ACCSIM, UAL | space-charge tracking | [nagaitsev_lebdev_rcs p. 20]; [wei_ring_design/02_p026-050 p. 40] |

Wei's code table [wei_ring_design/02_p026-050 p. 40] for MAD: accepts MAD elements, has errors, tracking by Lie algebra, third-order mapping, Twiss analysis, lattice optimization, orbit correction; no H- painting, no fringe-field maps, no space charge, no impedance, no collimator model.

### 5.2 Checks done in the references beyond a periodic Twiss

- **Off-momentum optics** (PD2) [protondriver2_2002/01_ch01-03_layout_optics p. 30]: chromaticity, $\gamma_t$, max beta and max dispersion as functions of $\Delta p/p$ from -2 % to +2 % after chromaticity correction (read from figure, approx.: $\gamma_t$ 13.64 to 14.42; $\beta_{x,max}$ 15.1 to 18.4 m; $D_{max}$ 2.42 to 3.23 m). Closed-orbit estimates based on $D(\Delta p/p = 0)$ should be increased by about 12 % at $\Delta p/p = 1$ %.
- **Off-momentum optics** (Chou) [chou_rcs p. 2]: at $\pm1$ %: $\Delta\nu < 0.005$, $\Delta\beta < 0.4$ m, $\Delta D < 0.14$ m, $\Delta\gamma_t < 0.4$.
- **Dynamic aperture by tracking** (PD2) [protondriver2_2002/01_ch01-03_layout_optics p. 31]: launch at $(x, y)$ with $x' = y' = 0$; if the particle does not survive $10^5$ turns (the figure legend says 10,000), reduce $y$; record $(x, y_{max})$; decrease $x$ and repeat to $x = 0$; convert to normalized emittances with the lattice functions at the launch point; scan the interior to exclude isolated stable islands. Model: dipoles, quadrupoles, chromaticity sextupoles only; result is an upper bound. Result at 600 MeV: about 10 x 40$\pi$ mm mrad on the diagonal.
- **Tune footprint from sextupoles** by second-order perturbation theory (PD2) [protondriver2_2002/01_ch01-03_layout_optics p. 30-31].
- **Closed-orbit and coupling estimates** from random misalignments (quad 0.2 mm, dipole roll 0.5 mrad, field $5\times10^{-4}$) (PD2) [protondriver2_2002/01_ch01-03_layout_optics p. 32-36]. Details in `lattice_design_principles.md`.
- **Fringe fields** [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 127-138]: hard-edge models do not satisfy Maxwell's equations; for large-aperture short magnets (large aperture-to-length ratio) the nonlinear fringe fields of quadrupoles matter first, with the ratio of fringe to body kick about $\varepsilon_\perp/L_{eff}$; J-PARC used COSY INFINITY with 8th-order maps and six-parameter Enge functions. MAD has no fringe-field maps in Wei's table [wei_ring_design/02_p026-050 p. 40]. Quadrupole fringe detuning formula: [wei_ring_design/02_p026-050 p. 27].
- **Analytic formula versus tracking code** [gupta_transition_design p. 2]: the analytic $\gamma_t$ of a missing-magnet lattice (Eq. 9) agrees with DIMAT within about 1.5 units of $\gamma_t$ away from $\nu/S \approx 0.9$ to 1 (the dispersion resonance of the superperiod), and differs strongly near them (e.g. 18 versus 22 at $\nu/S = 0.88$, read from figure, approx.). Note (not in source): analytic estimates are usable to choose a starting point, not to verify $\gamma_t$ near a resonance of the superperiod.
- **Robustness to quadrupole errors and linear tracking** (Section 1.7, Padidar).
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

Line numbers refer to the listing above. "Note (not in source)" marks statements about MAD-X behaviour made by the source-page author or by this page; they are not in the script and have not been verified by running MAD-X.

### 7.1 Beam definition (l. 2 to 12)

| line | command | what it does |
|---|---|---|
| 2 | `kinetic = 8.;` | kinetic energy 8 (GeV, MAD-X energy unit) |
| 4 | `etotal = pmass + kinetic ;` | total energy; `pmass` is the MAD-X built-in proton mass in GeV |
| 5 | `momentum = sqrt( etotal^2-pmass^2 ) ;` | momentum, GeV/c |
| 6 | `beta = momentum/etotal ;` | relativistic $\beta$ (a user variable named `beta`) |
| 7 | `betagamma = momentum/pmass ;` | $\beta\gamma$ |
| 9-10 | `value, ...` | print these numbers |
| 12 | `Beam, particle = proton, energy = etotal ;` | proton beam, total energy `etotal`; no emittance, intensity or bunch length given |

Numbers [booster_simplified_madx, Key numbers]: $E = 8.938272$ GeV, $p = 8.888889$ GeV/c, $\beta = 0.994475$, $\beta\gamma = 9.473680$, $B\rho = 29.650$ T m. For injection the same lines need `kinetic = 0.8;` (Note (not in source): $p = 1.463296$ GeV/c, $\beta = 0.841811$, $B\rho = 4.8810$ T m).

### 7.2 Dispersion definition (l. 14 to 16)

```
etax  :=beta*table(twiss,dx);
detax :=beta*table(twiss,dpx);
```

Comment in the file: "Define dispersion correctly" (l. 14). Deferred expressions (`:=`) evaluated row by row when listed as Twiss columns (l. 21, 37, 59). Note (not in source), from the source page: MAD-X `DX` is the derivative of $x$ with respect to $p_t = \Delta E/(p_0c)$; since $p_t \approx \beta\delta$ to first order, $D_x(\delta) = \beta\,$`DX`. The correction is 0.55 % at 8 GeV and 16 % at 0.8 GeV. Benchmark 10 below tests this: the SYNCH dispersion at mid-F is 3.18908 m per $\delta$ [booster_1973/01_p001-053 p. 14]; if the note is right, raw `DX` there is $3.18908/0.994475 = 3.2068$ m and `etax` is 3.1891 m.

### 7.3 Periodic Twiss of the base lattice (l. 18 to 22)

```
use, sequence = booster;
select, flag=twiss, clear;
select, flag=twiss, column=name,s,betx,alfx,mux,etax,detax,bety,alfy,muy;
twiss , table=TWISS, file='booster.outx';
```

`use` selects the sequence `booster` (defined nowhere in the file). `select, flag=twiss, clear` resets the column selection; the next `select` lists the columns name, s, $\beta_x$, $\alpha_x$, $\mu_x$, `etax`, `detax`, $\beta_y$, $\alpha_y$, $\mu_y$. `twiss` with no initial conditions computes the periodic solution and writes table `TWISS` to file `booster.outx` [booster_simplified_madx l. 18-22]. The script does not print momentum compaction or $\gamma_t$ (Note (not in source), from the source page: MAD-X writes `alfa` and `gammatr` to the Twiss summary table; to be verified).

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

Four variables, four global constraints: $Q_x = 6.785$, $Q_y = 6.810$, both chromaticities 0; minimizer `lmdif`, tolerance $10^{-12}$ [booster_simplified_madx l. 24-33]. Comment: "adjusting tunes & chromaticity to some desired values" (l. 24). Note (not in source), from the source page: the names suggest integrated quadrupole strengths ($k_1L$) and integrated sextupole strengths ($k_2L$) of families "fs" and "dl"; MAD-X names are case-insensitive. The matched Twiss is written to `match.outx` (l. 36-38). The tune targets are the author's choice for the present Booster model; the 1973 design tunes were 6.7 / 6.8 [booster_1973/01_p001-053 p. 10].

### 7.5 Plot (l. 41 to 42)

`plot, haxis=s, hmin=0, hmax=475, vaxis1=rbetx, rbety, vaxis2=etax, vmin=0,-3.5, vmax=8, 0, ...` with output file `booster_twiss`, title "Booster Twiss". Note (not in source), from the source page: `rbetx`, `rbety` are $\sqrt{\beta}$ in m$^{1/2}$, axis 0 to 8 (i.e. $\beta$ up to 64 m); the dispersion axis -3.5 to 0 m shows the author expected negative `etax`, which depends on the sign of the bend angles in the missing lattice file. The range 0 to 475 m is just above 474.2 m, consistent with one turn. `!stop ;` (l. 45) is commented out.

### 7.6 Thin-lens conversion (l. 48 to 60)

The four `select, flag = makethin, ...` lines (l. 50-53, slicing sbends into 11 and quadrupoles into 3 slices, or keeping them thick) are all commented out. `makethin, sequence = booster, style = teapot;` (l. 54) converts the sequence to thin elements; then `use` (l. 55) and a Twiss of the thin lattice to `booster_thin.tfs` (l. 58-60). Note (not in source), from the source page: with no active `select, flag=makethin`, MAD-X uses its default slicing (one slice per element). Note (not in source): one slice per combined-function magnet can change tunes and beta functions noticeably compared with the thick lattice; compare `booster_thin.tfs` with `match.outx` before tracking.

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

### 7.9 Errors in the script

From the source page [booster_simplified_madx, Caveats], none fixed in the listing:

| line | problem | effect |
|---|---|---|
| 19, 25, 27-30, 55 | sequence `booster` and variables `k1Lfs`, `k11dl`, `k2lfs`, `k2ldl` are not defined; no `call` statement | the script cannot run on its own |
| 28 | `k11dl` (digit one, digit one) does not match the pattern `k1ldl` of the other names | probably a typo; if the lattice defines `k1ldl`, the match varies an unused variable and cannot set both tunes with one quadrupole family (cannot be confirmed without the lattice file) |
| 46 | a row of `*` characters with no `!` or `//` | unknown whether MAD-X accepts it as a comment or stops with an error ("I would need to check" on the source page) |
| 74, 76 | `tab;e(...)` instead of `table(...)` | the `;` ends the statement: `ax0`, `ay0` are set to an undefined `tab` (zero if MAD-X treats undefined variables as zero), and `e(twiss, ...)` is an invalid statement; $\alpha_0 = 0$ in the distribution, correct only at a symmetry point |
| 64, 103 | `: =` written with a space | needs checking that MAD-X accepts it |
| 135-136, 146-147, 152 | `x0`, `px0`, `y0`, `py0`, `pts` undefined | if MAD-X takes them as 0, the beam is centred with $p_t = 0$ |
| 66 | `sigmap` defined, never used | no longitudinal distribution |
| 165-166 | comment says the plot below is commented out, but `setplot` and `plot` (l. 168-176) are active | plot runs |
| all | emittance and plot axes carry no units | |

Note (not in source): additional observations for a design agent:
- The script never prints $\alpha_c$ or $\gamma_t$, peak $\beta$, or circumference, which requirements 1, 6 and 10 need.
- The beam is set only at 8 GeV; requirement 5 needs the injection energy too, at least for apertures and the `etax` correction.
- After `makethin` (l. 54) the thin lattice is not rematched; the tunes of the thin lattice can differ from the matched thick ones.
- The tune targets 6.785 / 6.810 and chromaticity 0 are for the present Booster; a replacement lattice needs its own targets.

## 8. MAD-X commands: shown in the sources, needed but not shown

### 8.1 Commands and syntax that appear in the sources

All from `booster_simplified_madx`; no other source shows MAD-X input.

| command / syntax | example in the script | line |
|---|---|---|
| assignment, deferred assignment | `kinetic = 8.;` `etax := beta*table(twiss,dx);` | 2, 15 |
| built-in constants and functions | `pmass`, `twopi`, `sqrt`, `log`, `cos`, `sin`, `ranf()` | 4, 130-131 |
| `value` | `value, kinetic ;` | 9 |
| `beam` | `Beam, particle = proton, energy = etotal ;` | 12 |
| `table(name, column)`, `table(name, element, column)` | `table(twiss,dx)`, `table(twiss, BOOSTER$START, betx)` | 15, 73 |
| sequence start marker | `BOOSTER$START` | 73 |
| `use` | `use, sequence = booster;` | 19 |
| `select, flag=twiss` | `select, flag=twiss, clear;` and `column=...` | 20-21 |
| `twiss` | `twiss , table=TWISS, file='booster.outx';` and `twiss, sequence=booster, table = twiss, file= 'booster_thin.tfs';` | 22, 60 |
| `match` block | `match, sequence=...; vary, name=..., step=...; global, sequence=..., q1=, q2=, dq1=, dq2=; lmdif, tolerance=...; endmatch;` | 26-33 |
| `plot` | `plot, haxis=s, hmin=0, hmax=475, vaxis1=rbetx, rbety, vaxis2=etax, ...` | 41-42 |
| `select, flag = makethin` (commented) and `makethin` | `makethin, sequence = booster, style = teapot;` | 50-54 |
| `track` block | `track, ...; start, ...; run, turns=..., ffile=..., maxaper={...}; endtrack;` | 87, 152, 161, 178 |
| macro | `tr$macro(tr$turni) : macro = { };` | 95 |
| `eoption` | `eoption, seed = 32754 ;` | 112 |
| control flow | `while(n <= nprotons ) { ... }`, `if(radiusx <= sigx_max) { ... }` | 122, 140 |
| `write` | `write, table= trackloss, file = "lost.tfs" ;` | 163 |
| `setplot` | `setplot, post = 1 ;` | 168 |
| `stop` | `stop ;` | 183 |
| comments | `!` | throughout |

Element class names `sbend` and `quadrupole` appear only inside the commented `select, flag = makethin, class = ...` lines (l. 50-53).

### 8.2 Needed by a design agent but not shown in any source

Note (not in source): the references do not show the syntax of the following. A design agent must take it from the MAD-X manual, not from this wiki, and should test it on the benchmarks of Part C before using it on a new lattice.

1. Element definitions: dipoles (sector and rectangular type, with length, bend angle, quadrupole component for combined-function magnets, edge (pole-face) angles at entrance and exit, fringe-field integral and half gap), quadrupoles (length, normalized gradient), sextupoles, drifts, markers, RF cavities, kickers, monitors, collimators. The only statements in the sources about MAD element types are notes by source-page authors: a curved dipole with parallel end faces is a rectangular bend (MAD RBEND) with each pole face rotated by half the bend angle [protondriver2_2002/01_ch01-03_layout_optics p. 24, Note]; the 1970 Booster magnets correspond to sector bends with edge angles $E_1 = E_2 = \theta/2$ [booster_1973/01_p001-053 p. 14, Note].
2. Building the ring: sequence definition with element positions (or a line), and the `call` of a lattice file.
3. Reading the global results: tunes, chromaticities, momentum compaction, $\gamma_t$, maximum $\beta$ and $D$ and their locations, circumference, from the Twiss summary table (the variable names `alfa` and `gammatr` are mentioned only in a note on the script's source page).
4. Local matching constraints (values of $\beta$, $\alpha$, $D$, $D'$ at a given element, upper bounds such as $\beta \le 50$ m over a range), weights, and other minimizers than `lmdif`.
5. Geometry: survey of the ring coordinates, needed to compare the footprint with the existing tunnel (requirement 9).
6. Off-momentum Twiss (Twiss at $\Delta p/p \ne 0$) for chromatic checks (Section 5.2).
7. Errors and orbit correction, aperture definitions, dynamic-aperture tracking.
8. Saving the matched lattice to a file.

## Part C. Benchmark cases

## 9. How to use the benchmarks

Purpose: before trusting MAD-X output for a new lattice, build each benchmark below in the same way the new lattice will be built (same element types, same edge treatment, same energy definition, same dispersion normalization) and compare with the expected numbers.

Note (not in source): the independent check quoted in every section ("own check") was done for this page with a linear transfer-matrix code written for the purpose: thick elements; combined-function and pure dipoles as sector bodies with horizontal focusing $K_1 + h^2$ and vertical $-K_1$; dipole edges as thin lenses with horizontal $M_{21} = +h\tan e$ and vertical $M_{21} = -h\tan e$ ($e$ = edge angle; for a dipole with parallel end faces $e = \theta/2$ at each end; no fringe-field correction); dispersion with respect to $\delta$; $\alpha_c = (1/C)\oint hD\,ds$ by integration over 50 slices per metre; maxima over the same slices. It is not MAD-X. Agreement of that code with the printed results is evidence that the inputs below are complete; MAD-X must reproduce the same numbers if its elements are defined to mean the same physics.

General rules (Note (not in source), from the checks below):
1. **Dipole edges.** Four of the five lattices (Booster, Teng, PD2, Chou) reproduce the published tunes only if the dipoles have edge focusing of a parallel-face magnet (edge angle $\theta/2$ at each end). With sector dipoles the errors are 0.24 in $Q_x$ (Booster), swapped cell tunes and $\gamma_t^2$ off by a factor 3 (Teng), 0.19 in $Q_x$ (PD2). The PD2 report requires it explicitly: dipoles are curved but their end faces are parallel, and "vertical edge focusing must be included in the lattice design" [protondriver2_2002/01_ch01-03_layout_optics p. 24]; the Booster laminations are parallel, giving "a small edge-angle focusing at each magnet end" [booster_1973/01_p001-053 p. 11].
2. **Dispersion normalization.** Compare dispersion per $\delta$. If the code gives $D$ per $p_t$, multiply by $\beta$ (0.994475 at 8 GeV) [booster_simplified_madx l. 14-16].
3. **Maxima.** Printed maxima are maxima over printed rows (element ends or slice ends). A code that reports the continuous maximum can be higher by 0.05 % (Teng $\beta$) to 16 % (Teng mid-D dispersion, whose maximum lies in rows that were not printed).
4. **Energy.** Linear optics depends only on normalized strengths ($K_1$, $h$, $\theta$). Give the beam energy that the listing used to convert fields into normalized strengths, or enter normalized strengths directly.
5. **What to compare.** Tunes (fractional and integer), $\beta$, $\alpha$, $D$, $D'$ at named points, the maxima, $\alpha_c$ (compare $\alpha_c$ rather than $\gamma_t^2$ when $\alpha_c$ is near zero: Teng $\gamma_t^2 = -1811$ is $\alpha_c = -5.52\times10^{-4}$).

Summary of the benchmarks:

| # | lattice | energy, $B\rho$ | length | what it tests | quality of the reference numbers |
|---|---|---|---|---|---|
| 10 | present Booster period, 1970 SYNCH | 8 GeV, 29.65 T m | 19.75845 m x 24 = 474.203 m | combined-function sector magnets, thin edge lenses, positive $\alpha_c$ ($\gamma_t = 5.446$) | printed to 5-6 digits, full input; own check agrees to $\le 10^{-4}$ |
| 11 | Teng FODO cell and pi-insertion superperiods, SYNCH | 400 GeV, 1337.38 T m | 59.4868 m cell; 1034.63862 m x 6 = 6207.83 m | separated function, parallel-face dipoles, pi-insertion, negative $\alpha_c$ | printed to 5-8 digits, full input; own check agrees to $10^{-5}$ in tunes and to 0.01 in $\gamma_t^2$ |
| 12 | Nagaitsev-Lebedev RCS cell (Table II) | 8 GeV, 29.65 T m | 8.38232 m | separated-function FODO, small $D$ | full cell input; published optics only as "102 deg" and figure readings; dipole edge type not stated |
| 13 | PD2 cell, arc module, ring | 8 GeV, 29.65 T m (source uses 29.7) | 10.777 m x 44 = 474.188 m | doublet cells, achromatic modules, transparent arcs, parallel-face dipoles, $\gamma_t = 13.758$ | magnet table and published optics exact; positions inside the cell reconstructed; own check within about 4 % |
| 14.1 | Chou ring | 8 GeV, 29.65 T m | 10.52696 m x 48 = 505.294 m | doublet missing-dipole modules, $\gamma_t = 18.6$ | magnet table and published optics; cell layout reconstructed; own check reproduces tunes to 0.01 |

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
- Dispersion per $p_t$ instead of $\delta$ (if MAD-X `DX` is per $p_t$ as the script's source page states): 3.2068 m at mid-F, 1.8516 m in the long straight.
- Using the measured effective lengths of Table B-II (2.917 m dipole, 2.904/2.942 m gradient) instead of 2.889612 m changes the model; Table B-I is the design case [booster_1973/01_p001-053 p. 15].

### 10.3 Printed lattice functions through one period

Values at the exit of the named element; $\psi$ in units of $2\pi$; $\beta$, $D$ in m; $\sqrt\beta$ in m$^{1/2}$; vertical dispersion 0 everywhere [booster_1973/01_p001-053 p. 14]. Transcription notes from the source page: row 2 $\psi_x$ (scan 0.00162, 0.00142 from rows 1 and 3), row 16 $\alpha_x$ (scan 0.45481, 0.49481 from row 22 and the ED kick), rows 26/27 $s$, rows 6/32 $\beta_y$, rows 7/31 $D'$ were fixed by symmetry and transfer relations.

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

### 11.3 Printed lattice functions

Columns: s (m) at the end of the element; $\psi$ in units of $2\pi$; $\beta$ (m); $\alpha$; $D$ = XEQ (m); $D'$ = DXEQ [teng_transition_design p. 13-16].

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

## Consequences for the Booster replacement

Requirement by requirement (numbers of `master_prompt.txt`), what this topic implies for generating the MAD-X lattice, verifying it, and optimizing it. Lines without a citation are Notes (not in source) built from the sections above.

1. **Circumference 474.2 m.** Read the total length from the MAD-X Twiss output and compare with 474.2 m. The present Booster is $24\times19.75845 = 474.203$ m [booster_1973/01_p001-053 p. 14]; PD2 is $44\times10.777 = 474.188$ m, printed as 474.2 m [protondriver2_2002/01_ch01-03_layout_optics p. 19, 25]. In an optimization the circumference is an equality that removes one length per period (Padidar eq. 6) [padidar_lattice_optimization p. 7]. Ring closure (sum of bend angles $2\pi$) is a second equality (eq. 7).
2. **Peak dipole field below 1.4 T; realistic quadrupoles.** For every dipole compute $B = B\rho\,\theta/L$ at 8 GeV ($B\rho = 29.650$ T m); the bound is $\rho \ge 21.18$ m, the paper's $\rho \ge 21.2$ m [padidar_lattice_optimization p. 4, 8], and total dipole length $\ge 133.1$ m. Benchmark values at 8 GeV: present Booster 0.726 T (F) and 0.617 T (D) [booster_1973/01_p001-053 p. 14]; Nagaitsev-Lebedev 0.874 T [nagaitsev_lebdev_rcs p. 5]; Padidar optimum about 1.32 T (digitized); PD2 1.49 T and Chou 1.5 T (printed values), both above 1.4 T [protondriver2_2002/01_ch01-03_layout_optics p. 27; chou_rcs p. 2]. Quadrupole bound: $\lvert K_1\rvert \le 1.2$ m$^{-2}$ (35.6 T/m) in the paper, 10 T/m in PD2; gradients of the benchmarks: Booster 1.6/1.7 T/m (combined function), NL 17.7 T/m, PD2 10.02 T/m, Chou 10.26 T/m.
3. **Stable Twiss in MAD-X.** Build and pass benchmarks 10 and 11 first (they test edge focusing, combined-function bodies, negative $\alpha_c$), then 13 for a 474.2 m doublet lattice. A periodic `twiss` without initial conditions is the stability test [booster_simplified_madx l. 18-22]; in an optimization it is the constraint $\lvert\lambda\rvert = 1$ [padidar_lattice_optimization p. 8-9]. Expect most arbitrary layouts to be unstable (90 % in the paper [p. 10]), so start from a stable layout.
4. **Minimum spacing between components.** Write each gap between consecutive magnetic elements as a linear constraint. Numbers from the references: 0.2 m [padidar_lattice_optimization p. 4]; 0.47 m quad-quad and 0.85 m quad-dipole [protondriver2_2002/01_ch01-03_layout_optics p. 24]; 0.5 m F-D in the present Booster [booster_1973/01_p001-053 p. 10]. Gaps are between magnetic lengths; the present Booster's measured effective lengths (2.904 to 2.942 m) sit between the model length 2.890 m and the physical 3.048 m [booster_1973/01_p001-053 p. 15], so the physical gap is shorter than the model gap. The physical allowances are in `vacuum_chambers_and_component_spacing.md`.
5. **0.8 to 8 GeV.** The repository script sets 8 GeV only [booster_simplified_madx l. 2]. Run the verification at both energies: 8 GeV for fields (step 2), 0.8 GeV for apertures and beam sizes. If MAD-X dispersion is per $p_t$, the correction factor is 0.842 at 0.8 GeV (16 %) against 0.9945 at 8 GeV. Normalized linear optics does not change with energy if all magnets track; field tracking between dipoles and quadrupoles is a magnet issue (`magnets_rapid_cycling.md`).
6. **No transition crossing.** Print $\alpha_c$ and $\gamma_t$ from the code (the script does not) and require $\alpha_c < 1/9.5263^2 = 0.01102$ ($\gamma_t > 9.53$, the PD2 criterion $\gamma_t > 9.5$ [protondriver2_2002/01_ch01-03_layout_optics p. 23]), or $\alpha_c < 0$. The Padidar paper used the tighter $\alpha_c \le 5.5\times10^{-3}$ to keep longitudinal focusing from about 1 to 8 GeV [padidar_lattice_optimization p. 3]. Validation: the present Booster model must give $\gamma_t = 5.446$ (crosses transition at about 4.2 GeV) [booster_1973/01_p001-053 p. 11, 14]; Teng's ring must give $\alpha_c = -5.52\times10^{-4}$ and $-2.09\times10^{-4}$ [teng_transition_design p. 14, 16]; PD2 must give 13.76 [protondriver2_2002/01_ch01-03_layout_optics p. 29].
7. **RF real estate for at least 20 Hz.** In the optimization: a lower bound on the summed length of dispersion-free drifts reserved for RF, with $\lvert D\rvert \le 10^{-3}$ m there (Padidar tolerance [padidar_lattice_optimization p. 9]). The length needed comes from `rf_acceleration_and_ramp.md`. PD2 reserved 49.35 m for 21 reused Booster cavities of 2.35 m, three per 10.777 m straight cell [protondriver2_2002/01_ch01-03_layout_optics p. 24].
8. **Injection straight of at least 8 m.** A lower bound of 8 m on one dispersion-free drift. Benchmarks for comparison: present Booster long straight 6 m [booster_1973/01_p001-053 p. 10] (fails); PD2 free drift 7.03 to 7.14 m per cell [protondriver2_2002/01_ch01-03_layout_optics p. 25] (fails in a single drift); Padidar optimum 7.4 m RF straight (fails); Nagaitsev-Lebedev injection drift 10.43 m between doublets [nagaitsev_lebdev_rcs p. 16]; Chou long free space 7.55 m [chou_rcs p. 2] (fails). Details in `injection_straight_and_h_minus_injection.md`.
9. **Fit in the 10 ft tunnel with aisle space.** Not testable with the commands shown in the sources. Needs ring coordinates from the lattice (a survey) compared with the existing ring (24 periods, 24-sided polygon of survey monuments at the long-straight centres [booster_1973/01_p001-053 p. 27-28]), and transverse magnet sizes compared with the tunnel width (`booster_tunnel_and_footprint.md`, `magnets_rapid_cycling.md`). A lattice with 24 identical periods of 19.758 m and the same bend per period as the present Booster keeps the same polygon.
10. **Minimize peak beta.** Use $h_b = \max(\max\beta_x, \max\beta_y)$ over sliced elements [padidar_lattice_optimization p. 12]. Values to beat: present Booster 33.66 m (x) / 20.46 m (y) [booster_1973/01_p001-053 p. 14]; PD2 15.14 / 20.33 m [protondriver2_2002/01_ch01-03_layout_optics p. 19]; Chou 15.6 / 16.2 m [chou_rcs p. 2]; Nagaitsev-Lebedev regular cells about 15 m [nagaitsev_lebdev_rcs p. 4]; Padidar 17.80 m in 53 m DBA cells [padidar_lattice_optimization p. 16]. After optimizing, report which constraints are active (the paper found dispersion matching and phase-advance constraints active, no bounds) [padidar_lattice_optimization p. 18], and check robustness to $10^{-3}$ quadrupole errors [p. 17].

## Open points and gaps in the references

**MAD-X.**
- No source shows MAD-X element definitions, sequence or line construction, `call`, local matching constraints, Twiss summary variables, off-momentum Twiss, `survey`, aperture, error or orbit-correction commands, or saving a lattice. The only MAD-X input in the references is the driver script (Section 6). Statements on this page about what MAD-X does (`DX` per $p_t$, `alfa` and `gammatr` in the summary table, default `makethin` slicing, treatment of undefined variables) come from notes of the source-page author and have not been verified by running MAD-X.
- The lattice file that defines the sequence `booster` and the variables `k1Lfs`, `k11dl`, `k2lfs`, `k2ldl` is not in the repository. The tune targets 6.785 / 6.810 are not explained.
- PD2's MAD files (http://www-bd.fnal.gov/pdriver/8GEV) are cited but not included [protondriver2_2002/01_ch01-03_layout_optics p. 40].

**Benchmarks.**
- Only two benchmarks (Booster 1970, Teng) have printed element-by-element optics with a complete input; PD2 and Chou need reconstructed positions; Nagaitsev-Lebedev has a complete cell but only rounded or figure-read results.
- No benchmark is at 0.8 GeV or tests the $p_t$ dispersion correction directly against a printed number at low energy.
- No benchmark gives printed chromaticities together with a complete input. Published chromaticities: PD2 natural -13.61 / -11.88 [protondriver2_2002/01_ch01-03_layout_optics p. 29]; Chou -15.1 / -15.5 (natural or corrected not stated) [chou_rcs p. 2]; Nagaitsev-Lebedev about -25 natural [nagaitsev_lebdev_rcs p. 5]; J-PARC RCS -8.253 / -8.359 [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 133].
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
