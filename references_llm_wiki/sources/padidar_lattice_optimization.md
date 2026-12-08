---
title: Derivative-Free Optimization of a Rapid-Cycling Synchrotron
authors: Jeffrey S. Eldred (Fermi National Accelerator Laboratory, Batavia, IL); Jeffrey Larson (Mathematics & Computer Science Division, Argonne National Laboratory, Lemont, IL); Misha Padidar (Argonne MCS Division and Center for Applied Mathematics, Cornell University, Ithaca, NY); Eric Stern (Fermi National Accelerator Laboratory); Stefan M. Wild (Argonne MCS Division)
year: 2021 (arXiv stamp 10 Aug 2021; the title page also prints the date "November 27, 2024", which is the compilation date of this PDF)
identifier: arXiv:2108.04774v1 [math.OC]
source_file: references/Padidar_Lattice_Optimization.pdf
pages: 24
type: paper
topics: [lattice-optimization, lattice-design, rcs, integrable-optics, momentum-compaction, transition-energy, proton-driver, magnets]
---

# Derivative-Free Optimization of a Rapid-Cycling Synchrotron

PDF page numbers and printed page numbers are the same (PDF p. 1 is printed
"1"). All page references below are PDF pages.

New topic keyword `integrable-optics` was added because the lattice is built to
the Danilov-Nagaitsev criteria for nonlinear integrable optics, and no keyword
in the list covers that.

## Summary

An applied-mathematics paper (Argonne + Fermilab) that writes the design of
one cell of a proposed 8 GeV Fermilab rapid-cycling synchrotron (RCS) with
nonlinear integrable optics as a constrained optimization problem and solves
it (p. 1-2). The ring is fixed at $C = 637.0468718545753$ m and built from 12
identical cells; each cell is two double-bend achromatic (DBA) arcs separating
a dispersion-free "RF" straight (center of cell) and a dispersion-free
"nonlinear insert" straight (cell edge) (p. 3-4). The half-cell has 9
quadrupoles and 2 dipoles; positions, lengths and strengths form 32 decision
variables, with 55 linear constraints (engineering: bend radius
$\rho \ge 21.2$ m, i.e. 1.4 T at 8 GeV; $|K_1| \le 1.2$ m$^{-2}$; 0.2 m minimum
spacing) and 23 constraints computed with the Synergia linear-optics code
(stability, $\alpha_c \le 5.5\times10^{-3}$, zero dispersion in both straights,
$\beta_x=\beta_y$ in the nonlinear insert, T-insert phase advance a multiple of
$\pi$, $\nu_x=\nu_y$, $C_x \approx C_y$, nonlinear-insert phase advance
$\ge 0.2\times 2\pi$) (p. 6-9). Random sampling of the linear polytope never
found a feasible point; a two-stage COBYLA feasibility search from an expert
lattice did (p. 10-11). A manifold-sampling trust-region method then
minimized the peak beta function, reducing $\max\beta$ from 29.91 m to
17.80 m (40 %) (p. 16). The optimum is limited by the NL-insert dispersion,
T-insert phase-advance and tune-matching constraints, and by a tradeoff
between $\beta_y$ in the arc and $\beta_y$ in the inner doublet (p. 18-19).
Only linear optics was optimized; space charge was not included (p. 5, p. 16).

## Key numbers

| quantity | value | units | context | page |
|---|---|---|---|---|
| ring circumference $C$ (fixed, not varied) | 637.0468718545753 | m | chosen to fill the Main Injector | 3, 7 |
| number of periodic cells | 12 | - | 12 cells improved integrable-optics performance with space charge by more than a factor 2 | 3, 4 |
| half-cell length $C/24$ | 26.544 | m | Note (not in source): arithmetic from $C$ | 7 |
| cell length $C/12$ | 53.087 | m | Note (not in source): arithmetic; Fig. 7 axis ends at about 53 m | 7, 16 |
| bend angle per half-cell | $\pi/12$ | rad | ring closure, eq. (7) | 7 |
| dipoles per half-cell / per ring | 2 / 48 | - | Note (not in source): 48 = 2 x 24 | 6 |
| quadrupoles per half-cell / per ring | 9 / 216 | - | Note (not in source): 216 = 9 x 24 | 6 |
| minimum dipole bending radius $\rho$ | 21.2 | m | equals 1.4 T at 8 GeV | 4, 8 |
| peak dipole field | 1.4 | T | at 8 GeV, comparable to Main Injector dipoles at 120 GeV | 4 |
| maximum quadrupole strength $K_1$ | 1.2 | m$^{-2}$ | pole radius and pole field comparable to Main Injector at 120 GeV | 4, 7 |
| minimum gap between magnetic elements | 0.2 | m | clearance for copper coil winding and vacuum flanges | 4, 8 |
| element length bounds | 0 to 5 | m | quadrupoles; dipoles $\le 5$ m | 7 |
| dipole strength (bend angle) bounds | $\pi/12-0.2 \le \theta_1 \le 0.2$ | rad | first dipole of half-cell | 7 |
| RF-insert length per half-cell | 3 to 3.75 | m | full RF straight therefore 6 to 7.5 m | 8 |
| NL-insert length per half-cell | $\ge 1$ | m | first quad center minus half length $\ge 1$ m | 8 |
| maximum momentum compaction $\alpha_c$ | $5.5\times10^{-3}$ | - | to avoid loss of longitudinal focusing from about 1 to about 8 GeV | 3, 9 |
| Note (not in source): $\gamma_t$ at the $\alpha_c$ limit | $1/\sqrt{5.5\times10^{-3}} = 13.5$ | - | $\gamma$ at 8 GeV kinetic is 9.53, so the ring stays below transition | 3 |
| energy range | about 1 to about 8 | GeV | RCS acceleration (PIP-II linac 0.8 GeV in Fig. 1) | 3, 4 |
| upgrade target | 2.4 | MW | LBNF beam power after PIP-II (1.2 MW) | 1, 2 |
| RF-straight dispersion tolerance | $|D_x| \le 10^{-3}$ | m (units not printed) | constraint $c_4, c_5$ | 9 |
| NL-insert dispersion tolerance | $|D_x| \le 10^{-5}$ | m (units not printed) | constraints $c_6$-$c_9$ | 9 |
| NL-insert beta matching | $|\beta_y/\beta_x - 1| \le 0.01$ | - | at both ends of NL insert | 9 |
| T-insert phase advance tolerance | $10^{-4}$ | rad | about a multiple of $\pi$ | 9 |
| tune difference tolerance | $|\nu_x-\nu_y| \le 10^{-4}$ | - | ring tunes | 9 |
| NL-insert phase advance | $\ge 0.2\times2\pi$ | rad | IOTA uses $0.3\times2\pi$ | 4-5, 9 |
| chromaticity difference | $|C_x-C_y| \le 0.1$ | - | global | 9 |
| peak beta, initial lattice | 29.91 | m | before optimization | 16 |
| peak beta, optimized lattice $x_b$ | 17.80 | m | objective $h_b$ | 16 |
| $\beta_x=\beta_y$ at NL-insert center (tracking beam) | 2.15 | m | Table 1 | 16 |
| peak horizontal dispersion in arc, $x_b$ | about 0.37 | m | read from figure, approx. | 16 |
| $\alpha_c$ at $x_b$ | about $0.6\times10^{-3}$ | - | Note (not in source): from $c_3 \approx -4.9\times10^{-3}$ read from Fig. 8 and Fig. 10, approx. | 17, 19 |
| tracking: turns without loss | 20,000 | turns | $10^6$ particles | 16 |
| quadrupole error used in robustness test | $U([-10^{-3},10^{-3}])$ | in $K_1$ units | about 0.08 % of strength bound range | 17 |
| practical tolerance on positions, lengths, strengths | $10^{-3}$ to $10^{-4}$ | relative precision | "roughly" | 17-18 |

## Content

### Abstract and 1 Introduction (p. 1-2)

- The design criteria are written as 78 linear and nonlinear constraints and
  one nonsmooth objective. Objective and some constraints are computed from
  Synergia output. The simulation-constrained part of the space has 23
  dimensions (the abstract says "23-dimensional simulation-constrained
  decision space"; in the text there are 23 simulation-based constraints and
  32 decision variables) (p. 1-2).
- Motivation: after the PIP-II 1.2 MW upgrade, a 2.4 MW upgrade of the
  Fermilab complex for LBNF; a new high-intensity RCS gives a path to
  2.4 MW (p. 1).
- Previous accelerator optimization methods cited: simplex, particle swarm,
  multiobjective genetic algorithms, ML-assisted genetic algorithms; online
  tuning with model-based, extremum-seeking and Gaussian-process methods (p. 1).
  The paper claims the first nonsmooth optimization of nonlinear integrable
  lattice optics (p. 1).
- General problem (eq. 1, p. 2):
  $$\min_{x\in\Omega} f(x), \qquad \Omega=\{x\in\mathbb{R}^{n_x}: Ax\le b,\; c_i(x)\le 0,\ i=1,\dots,n_{sc}\}$$
  $x$: decision variables (lengths, strengths and positions of quadrupoles,
  dipoles, RF inserts and NL inserts); $f$: objective; $c$: nonlinear
  simulation-based constraints; $A, b$: linear constraints.
- Synergia computes linearized optics quickly (p. 2). Nonlinear integrable
  optics gives strong nonlinear focusing without new parametric resonances;
  in high-intensity rings the nonlinearity is expected to suppress halo
  formation and enhance Landau damping of space-charge-dominated instabilities
  (p. 2). Experiments: IOTA at Fermilab, University of Maryland, Rutherford
  Appleton Laboratory (p. 2).
- After algebraic reduction: 55 linear constraints, 23 simulation-based
  constraints, 32 decision variables (p. 2).

### 2 Rapid-cycling synchrotron design case study (p. 2-5)

Purpose of an integrable RCS: improve capability, reduce technical risk, and
"dramatically reduce costs associated with constructing the superconducting
linac injector" (p. 2). Integrable-optics constraints must not degrade
conventional lattice criteria (p. 2).

Basic optics terms as the source uses them (p. 3): beta function and phase
advance $\phi$ from Floquet solution of Hill's equations; betatron tune;
dispersion = change of orbit with momentum; chromaticity = change of tune
with momentum; "momentum compactor [sic] factor" = change of path length with
momentum aggregated over one turn. The sign convention of $\alpha_c$ is not
stated; only the upper limit $\alpha_c \le 5.5\times10^{-3}$ is imposed.

Danilov-Nagaitsev criteria (p. 3):
1. Alternating linear and nonlinear sections.
2. Linear sections ("T inserts") are dipoles and quadrupoles with total
   betatron phase advance an integer multiple of $\pi$ in both planes.
3. In the nonlinear sections the lattice is dispersion-free and
   $\beta_x = \beta_y$ throughout.
4. For off-momentum particles (lowest order), horizontal and vertical
   chromaticities should be equal (refs. [51, 53]).

Earlier integrable RCS lattices [16, 17] were made with Nelder-Mead simplex
plus manual changes; the lattice of [17] is the starting point here (p. 3).

Conventional RCS criteria (p. 3-4):
- Circumference $C = 637.0468718545753$ m, fixed; chosen for filling the
  Main Injector. The circumference is large relative to the Booster because of
  the many periodic cells, low momentum compaction and dispersion-free
  straights (p. 3).
- 12 periodic cells: going to 12 improved the integrable-optics performance
  with intense space charge by more than a factor of 2 (p. 3).
- $\alpha_c < 5.5\times10^{-3}$ is "necessary to avoid a loss of longitudinal
  focusing when accelerating the beam from ≈1 GeV to ≈8 GeV" (p. 3).
- Dispersion-free straights remove transverse-longitudinal coupling from RF
  focusing and simplify injection and extraction optics (p. 3).
- Dipoles: $\rho \ge 21.2$ m, equal to 1.4 T at 8 GeV, comparable to Main
  Injector dipoles at 120 GeV (p. 4).
  Note (not in source): for 8 GeV kinetic energy, $p = 8.889$ GeV/c,
  $B\rho = 29.65$ T m, and $B = 29.65/21.2 = 1.40$ T, consistent.
- Quadrupoles: $K_1 \le 1.2$ m$^{-2}$, pole radius and pole field comparable to
  Main Injector magnets at 120 GeV (the text says "Main Injector dipoles", p. 4).
  Note (not in source): at 8 GeV this is a gradient of $1.2 \times 29.65 = 35.6$ T/m.
- Minimum 0.2 m between magnetic elements for copper coil winding and vacuum
  flanges (p. 4).

Why peak beta is the objective (p. 4, citing [15]): beam size scales as
$\sqrt{\beta\varepsilon}$ (neglecting dispersion), so peak $\beta$ sets the
round beam-pipe aperture. Magnet size scales with aperture diameter squared
(transversely, to capture return flux) or cubed (longitudinally, to keep the
same integrated field). For a fixed aperture, smaller $\beta$ allows a
proportionally larger emittance, which weakens space-charge effects.

Cell layout (p. 4, Fig. 2): 12 identical cells; each cell = two DBA arcs
separating two dispersion-free straights of unequal length.
- Center straight ("RF straight"): RF cavities, injection chicane, extraction
  septa, collimators. A quadrupole doublet carries the beam through it.
- Outer straight: nonlinear-optics insert. At least a quadrupole triplet is
  needed to match into it with equal beta functions; a fourth quadrupole gives
  extra freedom between phase advance, chromaticity and peak-beta constraints.
- Each achromatic arc: a quadrupole triplet between two dipoles; tightly
  constrained by dispersion matching, low $\alpha_c$, quadrupole strength and
  compactness.
- Everything outside the NL insert forms the linear T insert.
- NL-insert phase advance is related to the achievable nonlinear tune shift
  with amplitude and to error sensitivity. IOTA uses $0.3\times2\pi$; the RCS
  may use less for robustness (p. 4-5).

**Figure 1 (p. 4).** Map of the Fermilab complex: Linac (400 MeV), Booster
(8 GeV), Main Injector (120 GeV), Recycler (8 GeV), PIP-II linac (0.8 GeV,
dashed blue), proposed RCS (8 GeV, green, a ring smaller than the Main
Injector near the PIP-II linac end), LBNF (60-120 GeV), Booster Neutrino Beam
(8 GeV), NuMI-MINOS (120 GeV), Muon Campus, Delivery Ring, Switchyard
(120 GeV), target. Adapted from [48].

**Figure 2 (p. 5).** Lattice structure of one of the 12 cells, unoptimized
positions and lengths. Horizontal axis: length along cell, 0 to about 53 m.
Quadrupoles are orange bars (up or down = alternating sign; bar heights are
not proportional to strength), dipoles blue. Labels: "Nonlinear Insert" at
both cell ends, "Outer matching quadrupoles", "Achromatic bend" (x2),
"RF straight", and "T-insert" spanning from about 6.3 m to about 46.9 m.
Element extents for the first half-cell (read from figure, approx., error
about ±0.1 m; the figure has no tick marks, calibration from the axis labels):

| element | start (m) | end (m) | length (m) | bar direction |
|---|---|---|---|---|
| NL insert | 0 | about 6.3 | about 6.3 | - |
| Q1 | 6.40 | 6.68 | about 0.3 | up |
| Q2 | 7.37 | 7.94 | about 0.6 | down |
| Q3 | 9.37 | 9.66 | about 0.3 | up |
| Q4 | 11.13 | 11.70 | about 0.6 | down |
| D1 | 11.85 | 14.53 | about 2.7 | dipole |
| Q5 | 14.71 | 15.79 | about 1.1 | up |
| Q6 | 15.94 | 17.22 | about 1.3 | down |
| Q7 | 17.51 | 18.55 | about 1.0 | up |
| D2 | 18.76 | 21.45 | about 2.7 | dipole |
| Q8 | 21.60 | 22.17 | about 0.6 | down |
| Q9 | 22.60 | 22.89 | about 0.3 | up |
| RF insert | about 22.9 | 26.54 (cell center) | about 3.65 | - |

The second half-cell is the mirror image about the cell center (about
26.5 m), with Q9' at about 30.2 m and the T insert ending at about 46.9 m.
The gaps Q4-D1, D1-Q5, Q5-Q6, D2-Q8 read about 0.15 m, which matches the
statement on p. 10 that the expert point $e_0$ had 0.1 m gaps at D2-Q7, D2-Q8,
D1-Q4, D1-Q5, Q5-Q6 (within reading error). The identification of Fig. 2 with
$e_0$ is mine; the caption only says "unoptimized".
Note (not in source): a 2.7 m dipole bending $\pi/24$ has
$\rho \approx 20.6$ m, slightly below the 21.2 m limit; this is within the
reading error of the figure or reflects an unequal split of the bend angle.

### 3 RCS simulation with Synergia (p. 5-6)

- Synergia (refs. [3, 4]) combines single-particle optics and collective
  effects (space charge via field solvers). Collective effects are neglected
  in this study (p. 5).
- Optics functions are derived from the one-turn transfer map, obtained by
  automatic differentiation of particle coordinates tracked through the
  elements (ref. [34], CHEF). Beta functions and phase advances are available
  at each beamline element (p. 5).
- Synergia is C++ with Python bindings (Boost.Python), OpenMPI and OpenMP;
  collective simulations use $10^5$-$10^7$ particles per bunch (p. 5-6).
- Workflow: optimizer passes a candidate to a Python script that builds the
  Synergia beamline, computes beta functions and other quantities, and returns
  a Python dictionary (p. 6).

### 4 Mathematical model for the RCS case study (p. 6-10)

#### 4.1 Decision variables (p. 6-7)

The ring is built from a half-cell (1/24 of the ring), reflected once to form
a cell and repeated 12 times (p. 6). Element types
$e \in \{d, q, r, n\}$ = dipole, quadrupole, RF insert, NL insert. Per
half-cell: $n_q = 9$ quadrupoles, $n_d = 2$ dipoles, one RF insert, one NL
insert, in the fixed order (eq. 2, p. 6)
$$(n, q, q, q, q, d, q, q, q, d, q, q, r).$$

$x_{e,p,i}$, $x_{e,l,i}$, $x_{e,s,i}$: position (element center, m), length
(m), strength of the $i$-th element of type $e$. Element start
$x_{e,p,i}-0.5x_{e,l,i}$, end $x_{e,p,i}+0.5x_{e,l,i}$. Quadrupole strength is
"a scaled focusing strength given in radians/m$^2$"; dipole strength is the
bend angle in rad (p. 6). RF and NL inserts are not simulated; they only
occupy space (p. 6).

Decision vector, $n_x = 3n_q + 2n_d + 1 = 32$ (eq. 3, p. 6):
$$\left(x_{q,l,i},\,x_{q,p,i},\,x_{q,s,i}\right)_{i=1}^{n_q},\;\left(x_{d,l,i},\,x_{d,p,i}\right)_{i=1}^{n_d},\;x_{d,s,1}.$$

Eliminated variables ($x_{n,p}, x_{n,l}, x_{r,p}, x_{r,l}, x_{d,s,2}$) via
(p. 6-7):
- (4) NL insert starts at the half-cell start: $x_{n,p}-0.5x_{n,l}=0$.
- (5) NL insert ends at the start of Q1: $x_{q,p,1}-0.5x_{q,l,1}-(x_{n,p}+0.5x_{n,l})=0$.
- (6) Fixed circumference: $x_{r,p}+0.5x_{r,l}=C/24$, $C=637.0468718545753$ m.
- (7) Ring closure: $x_{d,s,1}+x_{d,s,2}=\pi/12$.
- (8) RF insert starts at the end of Q9: $x_{r,p}-0.5x_{r,l}-(x_{q,p,9}+0.5x_{q,l,9})=0$.

Recovered values (p. 7):
$$x_{n,p}=0.5\,(x_{q,p,1}-0.5x_{q,l,1}),\qquad x_{n,l}=x_{q,p,1}-0.5x_{q,l,1},$$
$$x_{r,p}=\frac{C}{24}-0.5\left(\frac{C}{24}-x_{q,p,9}-0.5x_{q,l,9}\right),\qquad x_{r,l}=\frac{C}{24}-x_{q,p,9}-0.5x_{q,l,9},$$
$$x_{d,s,2}=\frac{\pi}{12}-x_{d,s,1}.$$

Note (not in source): the text (p. 7) defines "simulation-based constraints
(i.e., those for which (in)feasibility can be verified without a Synergia
call)"; this is a wording error, the intended meaning (used everywhere else)
is that simulation-based constraints need a Synergia call.

#### 4.2 Algebraic constraints (p. 7-8)

Bounds (p. 7):
$$0 \le x_{q,l,i} \le 5,\ i=1..n_q; \qquad x_{d,l,i}\le 5,\ i=1..n_d;$$
$$-1.2 \le x_{q,s,i} \le 1.2,\ i=1..n_q; \qquad \pi/12-0.2 \le x_{d,s,1} \le 0.2.$$
The dipole bound is tightened from eq. (7) so that both dipoles bend at most
0.2 rad (p. 7). Lengths in m, quad strengths in rad/m$^2$, bend in rad.

Ordering and spacing (p. 8), all in m:
$$x_{q,p,1}-0.5x_{q,l,1} \ge 1$$
$$x_{q,p,i}-0.5x_{q,l,i}-(x_{q,p,i-1}+0.5x_{q,l,i-1}) \ge 0.2,\quad i=2,\dots,4$$
$$x_{d,p,1}-0.5x_{d,l,1}-(x_{q,p,4}+0.5x_{q,l,4}) \ge 0.2$$
$$x_{q,p,5}-0.5x_{q,l,5}-(x_{d,p,1}+0.5x_{d,l,1}) \ge 0.2$$
$$x_{q,p,i}-0.5x_{q,l,i}-(x_{q,p,i-1}+0.5x_{q,l,i-1}) \ge 0.2,\quad i=6,7$$
$$x_{d,p,2}-0.5x_{d,l,2}-(x_{q,p,7}+0.5x_{q,l,7}) \ge 0.2$$
$$x_{q,p,8}-0.5x_{q,l,8}-(x_{d,p,2}+0.5x_{d,l,2}) \ge 0.2$$
$$x_{q,p,9}-0.5x_{q,l,9}-(x_{q,p,8}+0.5x_{q,l,8}) \ge 0.2$$
The first line combines (4), (5) and a lower bound of 1 m on the NL-insert
length (p. 8).

RF-insert length in [3, 3.75] m, combined with (6) and (8) (eqs. 9-10, p. 8):
$$x_{q,p,9}+0.5x_{q,l,9} \le \frac{C}{24}-3, \qquad -x_{q,p,9}-0.5x_{q,l,9} \le 3.75-\frac{C}{24}.$$

Dipole length lower bound from the bending radius, $\rho\,x_{d,s,i}\le x_{d,l,i}$,
with $\rho = 21.2$ m (eqs. 11-12, p. 8):
$$\rho\,x_{d,s,1}-x_{d,l,1}\le 0, \qquad -\rho\,x_{d,s,1}-x_{d,l,2}\le -\frac{\rho\pi}{12}.$$

Count: $2n_q+1 = 19$ two-sided bounds, $n_d = 2$ one-sided bounds, 15 other
linear inequalities; $A$ is $n_{ac}\times n_x = (4n_q+19)\times(3n_q+2n_d+1) = 55\times32$
(p. 8). Note (not in source): 19 x 2 + 2 + 15 = 55; the 15 are 11 spacing
rows plus (9), (10), (11), (12). Variables are rescaled to the unit cube using
the smallest box enclosing the polytope $\{Ax\le b\}$ (p. 8).

#### 4.3 Simulation-based constraints (p. 8-10)

$n_{sc} = 23$ constraints, each needs a Synergia call; $c_i \le 0$ means
feasible (p. 8, 10).

| constraint | definition | tolerance | meaning | page |
|---|---|---|---|---|
| $c_1, c_2$ (13-14) | $\pm(\lvert\lambda(x)\rvert-1)-\epsilon_\lambda\le0$ | $\epsilon_\lambda=10^{-10}$ | one-turn map $M(x)$ eigenvalue modulus 1 in $x$ and $y$ (periodic, stable orbit) | 8-9 |
| $c_3$ (15) | $\alpha_c(x)-5.5\times10^{-3}\le0$ | - | low momentum compaction | 9 |
| $c_4, c_5$ (16-17) | $\pm D_{x,\mathrm{rf}}(x)-10^{-3}\le0$ | $10^{-3}$ | dispersion-free RF insert | 9 |
| $c_6, c_7$ (18-19) | $\pm D_{x,\mathrm{nl1}}(x)-10^{-5}\le0$ | $10^{-5}$ | dispersion-free NL insert, start | 9 |
| $c_8, c_9$ (20-21) | $\pm D_{x,\mathrm{nl2}}(x)-10^{-5}\le0$ | $10^{-5}$ | dispersion-free NL insert, end | 9 |
| $c_{10}, c_{11}$ (22-23) | $\beta_{y,1}-(1+\epsilon_\beta)\beta_{x,1}\le0$; $-\beta_{y,1}+(1-\epsilon_\beta)\beta_{x,1}\le0$ | $\epsilon_\beta=0.01$ | $\beta_x=\beta_y$ at NL-insert start | 9 |
| $c_{12}, c_{13}$ (24-25) | same at NL-insert end ($\beta_{\cdot,2}$) | $\epsilon_\beta=0.01$ | $\beta_x=\beta_y$ at NL-insert end | 9 |
| $c_{14}, c_{15}$ (26-27) | $(\pi/2+\Phi_x)\bmod\pi-(\pi/2+\epsilon_\Phi)\le0$; $-(\pi/2+\Phi_x)\bmod\pi+(\pi/2-\epsilon_\Phi)\le0$ | $\epsilon_\Phi=10^{-4}$ | T-insert horizontal phase advance multiple of $\pi$; the $\pi/2$ shift moves away from the discontinuity of mod $\pi$ | 9 |
| $c_{16}, c_{17}$ (28-29) | same with $\Phi_y$ | $10^{-4}$ | T-insert vertical phase advance multiple of $\pi$ | 9 |
| $c_{18}, c_{19}$ (30-31) | $\pm(\nu_x-\nu_y)-10^{-4}\le0$ | $10^{-4}$ | equal ring tunes | 9 |
| $c_{20}, c_{21}$ (32-33) | $-\Psi_{x,y}+0.2\times2\pi\le0$ | - | NL-insert phase advance at least $0.2\times2\pi$ | 9 |
| $c_{22}, c_{23}$ (34-35) | $\pm(C_x-C_y)-0.1\le0$ | 0.1 | equal global chromaticities | 9 |

Symbols: $\lambda(x)$ = the single relevant eigenvalue of the one-turn map;
$D_{x,\cdot}$ = horizontal dispersion (units not printed, presumably m);
$\beta_{\cdot,1}$, $\beta_{\cdot,2}$ = beta at start and end of the NL insert
(m); $\Phi_{x,y}$ = T-insert phase advances (rad); $\nu_{x,y}$ = ring tunes;
$\Psi_{x,y}$ = NL-insert phase advances (rad); $C_{x,y}$ = chromaticities
(normalization not stated). The stability constraint $c_1, c_2$ was always
satisfied at points feasible for all other constraints (p. 9). The source
gives no numerical values of the tunes or chromaticities.

### 5 Phase-one solution: finding a feasible point (p. 10-11)

- Random sampling of the polytope: convex combinations of polytope vertices
  (vertex enumeration tractable because strengths appear only in bound
  constraints) and MCMC (hit-and-run, Vaidya walk) (p. 10).
- Result: 67,810 samples, none feasible; about 90 % failed in simulation
  (stability $c_1, c_2$ violated). MCMC had an even higher failure fraction.
  Feasible points are rare among points satisfying the linear constraints
  (p. 10).
- Starting from an infeasible expert-designed point $e_0$ worked. $e_0$ had
  0.1 m instead of 0.2 m gaps at D2-Q7, D2-Q8, D1-Q4, D1-Q5, Q5-Q6, and
  violated $c_7, c_9, c_{14}, c_{16}, c_{19}$ (p. 10).
- Stage 1 (COBYLA, refs. [42, 43]): from $e_0$ minimize
  $\sum_{i=1}^{n_{ac}}\max\{A_i x-b_i,0\}^2$ while keeping satisfied
  constraints satisfied and not letting violated simulation constraints
  worsen beyond $c_i(e_0)$; reached a point $e_1$ inside the polytope
  (p. 10-11).
- Stage 2 (COBYLA): from $e_1$ minimize
  $\sum_{i=1}^{n_{sc}}\max\{c_i(x),0\}^2$ with the same "do not worsen" rules,
  plus all $\beta_x, \beta_y \le 50$ m (nominal value) to avoid affecting the
  objective. Found a point in $\Omega$ in about 60,000 function evaluations
  (p. 11).
- Starting points with large simulation-constraint violation did not lead to
  feasible solutions (nonconvexity) (p. 11).
- Simulation outputs are smooth: no visible noise for changes in $x$ larger
  than about $10^{-10}$ (p. 10, Fig. 4).

**Figure 3 (p. 11).** Bar chart, log vertical axis "Constraint Satisfaction
Fraction" (0.1 % to 100 %), fraction of the 6,182 successfully simulated
random points that satisfy each constraint pair (read from figure, approx.):
$c_1,c_2$: 100 %; $c_{22},c_{23}$: 6.5 %; $c_8,c_9$: 0.52 %; $c_6,c_7$:
0.52 %; $c_4,c_5$: 0.52 %; $c_{12},c_{13}$: 0.42 %; $c_{10},c_{11}$: 0.42 %;
$c_3$: 0.13 %; $c_{20},c_{21}$: 0.03 %; $c_{18},c_{19}$, $c_{16},c_{17}$,
$c_{14},c_{15}$: never satisfied (0, stated in caption).
Note (not in source): 6,182 / 67,810 = 9.1 % successful, consistent with
"roughly 90 %" failures.

**Figure 4 (p. 12).** Normalized simulation output (vertical, 0.999 to 1.002)
versus $\lVert x-x_0\rVert$ on the unit cube (horizontal, 0 to
$10\times10^{-9}$). $\alpha_c$ (blue) rises linearly to about 1.0019 at
$10^{-8}$; $D_{x,\mathrm{nl1}}$ (orange) stays at 1.000; $\nu_x-\nu_y$ (green)
falls linearly to 0.999 at $10^{-8}$ (read from figure, approx.). Inset
(0 to $6\times10^{-10}$) shows small irregularity in $\alpha_c$ only below
about $10^{-10}$.

### 6 Nondifferentiable composite objective functions and local optimality (p. 11-15)

Experts named a low maximum beta as the leading criterion and symmetry of the
beta peaks as a second criterion (p. 11). Three objectives $f(x)=h(\beta(x))$,
with $\beta_{x,j}$, $\beta_{y,j}$ the beta values at element index $j$
(eqs. 36-38, p. 12):
$$h_a=\max_j\beta_{x,j}+\max_j\beta_{y,j}=\lVert\beta_x\rVert_\infty+\lVert\beta_y\rVert_\infty$$
$$h_b=\max\{\max_j\beta_{x,j},\max_j\beta_{y,j}\}=\lVert\beta\rVert_\infty$$
$$h_c=\max_j\{\beta_{x,j}+\beta_{y,j}\}=\lVert\beta_x+\beta_y\rVert_\infty$$
For $\beta\ge0$: $h_b\le h_c\le h_a$ (p. 12). Nonsmooth forms are kept for
interpretability (p. 12).

**Figure 5 (p. 13).** Color map of $h_b$ on a random 2D slice of
$\mathbb{R}^{n_x}$ around a feasible point, with contour lines. Four regions
with different active index: $\beta_{x,48}$ (bottom left), $\beta_{x,180}$
(top right), $\beta_{y,111}$ (bottom right), $\beta_{y,158}$ (top left). Kinks
in the contours at region boundaries show nondifferentiability. No axes or
units printed.

#### 6.1 Manifold sampling from feasible points (p. 12-14)

- Manifold-sampling trust-region method (refs. [23, 24, 26]) uses the known
  form of $h$ and builds local models $m_{\beta_j}$ of each $\beta_j$ (no
  derivatives available) (p. 12-13).
- Quadratic penalty instead of the 78 constraints (eq. 39, p. 12), with
  $[\cdot]_+=\max\{\cdot,0\}$ and penalty $\alpha$:
  $$f(x)=h(\beta(x))+\alpha\sum_{i=1}^{n_{sc}}[c_i(x)]_+^2+\alpha\sum_{i=1}^{n_{ac}}[A_ix-b_i]_+^2.$$
  As $\alpha\to\infty$ solutions converge to a KKT point of (1) under
  conditions in [40, Thm. 17.2] (p. 12-13).
- Clarke subdifferential for $h=h_b$ (eq. 40, p. 13):
  $$\partial h_b(\beta(x))=\operatorname*{co}_{j\in J^*(x)}\{\nabla\beta_j(x)\}+2\alpha\left(\sum_{i=1}^{n_{sc}}[c_i(x)]_+\nabla c_i(x)+\sum_{i=1}^{n_{ac}}[A_ix-b_i]_+A_i^T\right),$$
  $J^*(x)=\arg\max_j\{\beta_j(x)\}$.
- Active set approximated by
  $\bigcup_{y\in Y:\lVert y-x\rVert\le\Delta}\{j:\beta_j(y)\ge\max_i\beta_i(y)-10^{-8}\}$,
  $Y$ = past evaluated points, $\Delta$ = trust-region radius (p. 13). This
  union is needed for performance; warm-starting with past points helps
  (p. 13-14).

#### 6.2 Local optimality conditions (p. 14-15)

Parameterized feasible set (eq. 41): $\Omega_\varepsilon=\{x: Ax\le b,\ c_i(x)\le\varepsilon_i\}$;
$\varepsilon_i>0$ relaxes constraint $i$. Nonsmooth KKT conditions under LICQ
(eqs. 42-47, p. 14): there exist $g(x)\in\partial h(\beta(x))$ and
$\lambda=(\lambda^s,\lambda^a)\ge0$ with
$$g(x)+\sum_{i\in\mathcal{A}_{sc}(x)}\lambda_i^s\nabla c_i(x)+\sum_{j\in\mathcal{A}_{ac}(x)}\lambda_j^aA_j^T=0,$$
$c_i(x)\le\varepsilon_i$, $Ax\le b$, $\lambda_i^s c_i(x)=0$,
$\lambda_i^a(A_ix-b_i)=0$. Along a direction $d$ orthogonal to all active
constraint gradients except $\nabla c_i$, the objective changes by about
$-\lambda_i^s d^T\nabla c_i(x)$ (p. 14). For $h_b$,
$g=\sum_{j\in J^*}\gamma_j\nabla\beta_j$, $\gamma\ge0$, $\sum\gamma_j=1$; the
multipliers solve (eqs. 48-52, p. 14)
$$\min_{\lambda,\gamma}\left\lVert\sum_{j\in J^*}\gamma_j\nabla\beta_j+\sum_{i\in\mathcal{A}_{sc}}\lambda_i^s\nabla c_i+\sum_{i\in\mathcal{A}_{ac}}\lambda_i^aA_i^T\right\rVert^2$$
subject to $\lambda,\gamma\ge0$, $\lambda_i^s(c_i-\varepsilon_i)=0$,
$\lambda_i^a(A_ix-b_i)=0$, $\sum\gamma_j=1$. In practice: active beta indices
are those within $10^{-8}$ of the maximum; active constraints are found by
moving along the steepest-descent direction and collecting the constraints
that become violated; right-hand sides are then shifted so active
constraints equal zero at the optimum (p. 15).

### 7 Numerical results (p. 15-19)

#### 7.1 Studying different objectives (p. 15-16)

All three objectives, quadratic penalty, manifold sampling (ref. [22] cited
here), same initial point: solutions have similar beta profiles and similar
element positions, lengths and strengths (p. 15). Experts had no physics
preference but preferred $h_b$ for interpretability of $\max_j\beta_j$; the
rest of the paper uses the minimizer $x_b$ (p. 15-16).

**Figure 6 (p. 15).** $\beta_x$ (solid) and $\beta_y$ (dashed) in m versus
length in cell (0 to about 53 m) for $x_a$ (blue), $x_b$ (orange), $x_c$
(green). Caption: "$h_b$ and $h_c$ objectives produce minima with nearly
identical beta functions; the $h_a$ minimizer also has a similar profile."
In the image the green curves are drawn on top and the blue curves are
almost completely hidden; the visible orange ($x_b$) and green ($x_c$) curves
differ by up to about 1 m at the peaks. Values (read from figure, approx.):

| feature | $x_b$ (orange) | $x_c$ (green) |
|---|---|---|
| $\beta_x$ peak near 5.4 m | 17.8 | 18.4 |
| $\beta_y$ peak near 13.8 m | 17.8 | 18.8 |
| $\beta_x$ peak near 16.3 m | 13.8 | 14.5 |
| $\beta_y$ peak near 21.2 m | 17.8 | 17.6 |
| $\beta_x$ at RF-straight edges (22.8 m, 30.2 m) | 17.9 | 16.9 |
| $\beta_x$ at RF-straight center (about 26.5 m) | 17.0 | 16.0 |
| $\beta$ at cell ends (0, 53 m) | about 2.15 | about 2.15 |

Whether the caption swaps the labels of $h_a$ and $h_c$ cannot be decided from
the image.

#### 7.2 A preferred lattice (p. 16-17)

Peak beta reduced from 29.91 m (initial lattice) to 17.80 m, a 40 %
reduction; $x_b$ satisfies all constraints, the initial lattice does not
(p. 16). Several constraints are nearly active because of the tight
two-sided tolerances (p. 16).

**Figure 7 (p. 16), the optimized lattice $x_b$.** Three panels sharing the
horizontal axis "Length in cell [m]", 0 to about 53 m.
- Top: element placement and strengths (vertical "strengths", -1 to 1;
  quadrupole $K$ in rad/m$^2$ and dipole bend angle in rad per p. 6; the RF
  (red) and NL (yellow) bars have arbitrary height). Legend: Q green, D blue,
  R red, N yellow.
- Middle: $\beta_x$ (blue) and $\beta_y$ (orange) in m, with green dashed
  vertical lines at the locations where $\beta$ reaches the maximum (about
  5.5, 13.9, 21.4, 22.85, 30.25, 31.7, 39.2, 47.6 m). The source does not
  explain the dashed lines; this identification is mine.
- Bottom: horizontal dispersion in m.

Element-by-element half-cell of $x_b$ (read from figure, approx.; pixel
digitization of the embedded image, edge uncertainty about ±0.08 m in
position and ±0.02 in strength; the sign convention of $K$ is not stated, but
$\beta_x$ peaks at the positive-$K$ quadrupoles, so positive is horizontally
focusing; this inference is mine):

| element | start (m) | end (m) | length (m) | center (m) | strength |
|---|---|---|---|---|---|
| NL insert (half) | 0.00 | 2.15 | 2.15 | 1.08 | not simulated |
| Q1 | 2.15 | 2.90 | 0.75 | 2.52 | +0.57 |
| Q2 | 3.05 | 4.03 | 0.98 | 3.54 | -0.68 |
| Q3 | 5.01 | 5.91 | 0.90 | 5.46 | +0.82 |
| Q4 | 6.14 | 6.89 | 0.75 | 6.51 | -0.72 |
| D1 | 7.79 | 10.73 | 2.94 | 9.26 | about 0.13-0.14 rad |
| Q5 | 11.78 | 12.84 | 1.05 | 12.31 | +0.70 |
| Q6 | 13.29 | 14.50 | 1.20 | 13.89 | -0.74 |
| Q7 | 15.40 | 16.45 | 1.05 | 15.93 | +0.66 |
| D2 | 17.28 | 20.22 | 2.94 | 18.75 | about 0.13-0.14 rad |
| Q8 | 20.97 | 21.95 | 0.98 | 21.46 | -0.72 |
| Q9 | 22.10 | 22.85 | 0.75 | 22.48 | +0.66 |
| RF insert (half) | 22.85 | 26.54 | 3.69 | 24.70 | not simulated |

The second half-cell is the mirror image about 26.54 m (measured: Q9' 30.23-30.99,
Q8' 31.14-32.12, D2' 32.87-35.81, Q7' 36.63-37.69, Q6' 38.59-39.80,
Q5' 40.25-41.30, D1' 42.36-45.29, Q4' 46.20-46.95, Q3' 47.18-48.08,
Q2' 49.06-50.04; Q1' and the NL insert are hidden by the legend).
Measured gaps Q1-Q2 and Q8-Q9 read about 0.15 m; this is within the pixel
error of the 0.2 m constraint, which $x_b$ satisfies (p. 16).
Note (not in source): both dipoles read the same length and height, so the
bend is close to $\pi/24 = 0.1309$ rad each, giving $\rho = 2.94/0.1309 = 22.5$ m
and $B = 1.32$ T at 8 GeV; total dipole length in the ring
$48\times2.94 = 141$ m. Peak $|K| \approx 0.82$ m$^{-2}$ corresponds to
24 T/m at 8 GeV. The RF straight is $2\times3.69 = 7.4$ m and the NL straight
$2\times2.15 = 4.3$ m. Compared with Fig. 2 the optimizer shortened the NL
straight from about 12.6 m to about 4.3 m (the NL-insert length is only
bounded below by 1 m per half-cell) and moved the arcs outward.

Beta functions of $x_b$ (read from figure, approx., m):

| s (m) | location | $\beta_x$ | $\beta_y$ |
|---|---|---|---|
| 0 | NL-insert center (cell boundary) | 2.15 | 2.15 |
| 0-2.4 | NL insert | equal, rising to about 4.7 | equal, rising to about 4.8 |
| 2.7 | Q1 | 4.8 (local max) | about 6.5 |
| 3.0-3.3 | Q2 | 4.5 (local min) | - |
| 3.6 | between Q2 and Q3 | - | 11.9 (peak) |
| 5.4 | Q3 | 17.8 (peak, active) | 6.7 (local min) |
| 6.6 | Q4 | - | 12.8 (peak) |
| 7-8 | drift before D1 | 8.6 (flat min) | falling |
| 11.8 | end of D1 | 10.5 (local max) | 4.5 (min) |
| 13.9 | Q6 | 0.4 (min) | 17.8 (peak, active) |
| 16.3 | Q7 | 13.7 (peak) | - |
| 16.9 | after Q7 | - | 1.1 (min) |
| 21.1 | before Q8 | 7.0 (min) | - |
| 21.4 | Q8 | - | 17.8 (peak, active) |
| 22.85 | Q9 / RF start | 17.8 (peak, active) | about 7.5 |
| 26.5 | RF center | 17.1 (min of plateau) | 4.6 (min) |

Dispersion of $x_b$ (read from figure, approx., m): zero from 0 to about
7.8 m; rises through D1 to a first peak 0.37 at about 12.3 m (between D1
and Q5); local minimum 0.24 at about 14.0 m (Q6); second peak 0.34 at about
15.9 m (Q7); returns to zero at about 20 m (end of D2); zero (within line
width, below about 0.002) through the RF straight 20-33 m; mirror image in
the second arc (peaks 0.34 at 37.3 m, 0.375 at 40.7 m). The dispersion is
positive everywhere in the arc (no negative excursion).

**Table 1 (p. 16).** Beam parameters for the $x_b$ tracking simulation:

| parameter | value | units |
|---|---|---|
| particles | 1,000,000 | - |
| normalized emittance | 24.0 | mm-mr |
| beta functions $x$ and $y$ | 2.15 | m |
| transverse RMS beam size | 2.34 | mm |
| width $\Delta p/p$ | 2.5 % | uniform |

Note (not in source): $\sigma^2/\beta = (2.34\ \text{mm})^2/2.15\ \text{m} = 2.55$ mm-mrad,
which matches the emittance level in Fig. 9 (about 2.565 mm-mr), and
$\beta\gamma = 9.47$ at 8 GeV kinetic gives $9.47\times2.55 = 24.1$ mm-mrad,
matching the normalized 24.0. So the table emittance is RMS normalized, and
the tracking was done at 8 GeV, with the beam matched at the NL-insert center
where $\beta = 2.15$ m. The source states neither the energy nor the RMS
definition.

Tracking: 20,000 turns, no particle loss; emittance stable within 0.1 %, no
oscillation or long-term growth (p. 16-17). The validation is linear optics
only; a collective (space-charge) simulation is still needed (p. 16).

**Figure 8 (p. 17).** Constraint values $c_i$ on a symmetric-log horizontal
axis (ticks $-10^{-2}$, $-10^{-6}$, $-10^{-10}$, 0, $10^{-10}$, $10^{-6}$,
$10^{-2}$) for the initial point $e_0$ (blue triangles) and $x_b$ (orange
squares). Values (read from figure, approx.):

| constraint | $e_0$ | $x_b$ |
|---|---|---|
| $c_1, c_2$ | same as $x_b$ (hidden) | $-10^{-10}$ |
| $c_{14}$ | $+1.0\times10^{-3}$ (violated) | $-3\times10^{-9}$ |
| $c_9$ | $+0.9\times10^{-3}$ (violated) | $-8\times10^{-6}$ |
| $c_7$ | $+1.0\times10^{-3}$ (violated) | $-1.0\times10^{-5}$ |
| $c_6$ | $-1.0\times10^{-3}$ | $-0.9\times10^{-5}$ |
| $c_8$ | $-0.9\times10^{-3}$ | $-1.3\times10^{-5}$ |
| $c_{17}$ | $-2\times10^{-4}$ | $-1.9\times10^{-5}$ |
| $c_4$ | $-8\times10^{-4}$ | $-5\times10^{-5}$ |
| $c_{18}$ | $-2.6\times10^{-3}$ | $-9\times10^{-5}$ |
| $c_{19}$ | $+2.4\times10^{-3}$ (violated) | $-1.1\times10^{-4}$ |
| $c_{16}$ | $+2\times10^{-5}$ (violated) | $-1.9\times10^{-4}$ |
| $c_{15}$ | $-1.2\times10^{-3}$ | $-1.9\times10^{-4}$ |
| $c_5$ | $-1.1\times10^{-3}$ | $-2.0\times10^{-3}$ |
| $c_{23}$ | $-0.13$ | $-3.9\times10^{-3}$ |
| $c_3$ | same as $x_b$ (hidden) | $-4.9\times10^{-3}$ |
| $c_{11}$ | $-0.04$ | $-0.020$ |
| $c_{10}$ | $-0.06$ | $-0.021$ |
| $c_{12}$ | $-0.13$ | $-0.044$ |
| $c_{13}$ | $-0.15$ | $-0.044$ |
| $c_{22}$ | $-0.08$ | $-0.21$ |
| $c_{20}, c_{21}$ | same as $x_b$ (hidden) | about $-1$ |

Note (not in source): derived from the $x_b$ column, approx.:
$\alpha_c \approx 5.5\times10^{-3}-4.9\times10^{-3}\approx0.6\times10^{-3}$
(one pixel of reading error changes this by about $0.3\times10^{-3}$), so
$\gamma_t\approx40$; $D_{x,\mathrm{rf}}\approx+0.95\times10^{-3}$ m (close to its
tolerance); $C_x-C_y\approx+0.096$ (close to its tolerance);
$\beta_{x,1}\approx2.05$ m and $\beta_{x,2}\approx4.4$ m at the NL-insert ends.
For the NL phase advance, $c_{20}\approx-1$ gives $\Psi\approx2.3$ rad
($0.36\times2\pi$), but a drift of 4.3 m with $\beta^*=2.15$ m at its center
gives $2\arctan(2.15/2.15)=\pi/2$ ($0.25\times2\pi$, $c_{20}\approx-0.31$).
These two estimates disagree; I cannot resolve this from the source.

**Robustness (p. 17, Fig. 10).** Quadrupole strengths perturbed by
$\xi\sim U([-10^{-3},10^{-3}]^{n_q})$ (about 0.08 % of the strength bound
range). Dipole errors are not studied because they can be corrected more
precisely and affect optics only indirectly (p. 17).
- Most variation: chromaticity matching $c_{22},c_{23}$ and NL-center beta
  ratio $c_{10},c_{11}$; these and the dispersion constraints $c_4$-$c_9$
  span the allowed range and are "easily restored under tuning".
- Tune matching $c_{18},c_{19}$ and T-insert phase advances $c_{14}$-$c_{17}$
  (Danilov-Nagaitsev criteria) are violated under almost any small random
  perturbation, but can be measured precisely and restored by tuning.
- Insensitive: "beam stability criterion ($c_8, c_9$)" (as printed; by the
  definitions on p. 8-9 stability is $c_1, c_2$ and $c_8, c_9$ is NL
  dispersion, so this is probably a typo), $\alpha_c$ ($c_3$), beta matching
  at NL-insert edge ($c_{12},c_{13}$), NL phase advance ($c_{20},c_{21}$).
- Feasible points tend to be robust to large perturbations; infeasible points
  show unstable constraint values (p. 17).

**Figure 9 (p. 18).** $x$ and $y$ emittance (mm-mr, axis 2.55 to 2.58) versus
turn (0 to 20,000). Both start at about 2.565; $x$ rises to about 2.5665-2.567
within the first about 1,000 turns and stays flat; $y$ stays at
2.5655-2.566 (read from figure, approx.). Relative change below 0.1 %.

**Figure 10 (p. 19).** Box plots of constraint values (symmetric-log vertical
axis, $-10^0$ to $10^0$, linear region $\pm10^{-4}$) under the quadrupole
perturbations, worst of each pair; orange squares = value at $x_b$
(read from figure, approx.):

| pair | median | box (quartiles) | whiskers / outliers |
|---|---|---|---|
| $c_{22},c_{23}$ | $5\times10^{-2}$ | $-2.5\times10^{-2}$ to $0.15$ | $-0.1$ to 0.4, outliers to 0.6 |
| $c_{18},c_{19}$ | $4\times10^{-2}$ | $1.7\times10^{-2}$ to $6\times10^{-2}$ | $-10^{-4}$ to 0.12, outliers to 0.17 |
| $c_{16},c_{17}$ | $2\times10^{-2}$ | $9\times10^{-3}$ to $3\times10^{-2}$ | $-10^{-4}$ to $6\times10^{-2}$ |
| $c_{14},c_{15}$ | $1.2\times10^{-2}$ | $6\times10^{-3}$ to $2\times10^{-2}$ | $-10^{-4}$ to $4\times10^{-2}$ |
| $c_{10},c_{11}$ | $6\times10^{-3}$ | $-1.5\times10^{-2}$ to $2.5\times10^{-2}$ | $-2.5\times10^{-2}$ to $7\times10^{-2}$, outliers to 0.1 |
| $c_8,c_9$ | $2\times10^{-3}$ | $10^{-3}$ to $3.5\times10^{-3}$ | about 0 to $7\times10^{-3}$ |
| $c_4,c_5$ | $10^{-3}$ | $-2\times10^{-5}$ to $2\times10^{-3}$ | $-10^{-3}$ to $5\times10^{-3}$ |
| $c_6,c_7$ | $2\times10^{-4}$ | $5\times10^{-5}$ to $5\times10^{-4}$ | about 0 to $10^{-3}$, outliers to $3\times10^{-3}$ |
| $c_1,c_2$ | 0 | no spread | - |
| $c_3$ | $-5\times10^{-3}$ | no spread | - |
| $c_{12},c_{13}$ | $-4\times10^{-2}$ | no spread | - |
| $c_{20},c_{21}$ | $-1$ | no spread | - |

#### 7.3 Sensitivity and tradeoff analysis (p. 17-19)

- All optima found are constrained optima: the objective would keep
  decreasing if the active constraints were removed (p. 17).
- A physical design needs positions, lengths and strengths only to about
  $10^{-3}$-$10^{-4}$; higher precision is needed only to verify KKT and
  compute multipliers (p. 17-18).
- Linearized prediction at $x_b$ (eq. 53, p. 18):
  $$h_b(\beta(x))\approx\hat h_b(\beta(x)):=h_b(\beta(x_b))-\sum_{i\in\mathcal{A}_{sc}(x_b)}\lambda_i^s d^T\nabla c_i(x_b).$$
  (Printed with $h_b(\beta(x))$ in the first term of the right-hand side;
  the intended expansion point is presumably $x_b$.)
- Active constraints at $x_b$: $c_9$ (NL dispersion), $c_{14}$ (T-insert
  phase advance), $c_{18}$ (tune matching). Relaxing $c_9$ gives a small
  improvement, which "suggests that a redesign of the achromatic bend may
  allow for smaller peak beta functions". Relaxing $c_{14}$ or $c_{18}$ also
  has a small effect. Many integrability constraints are inactive, so
  relaxing all of $c_6$-$c_{23}$ has a small effect. No bound or linear
  constraint is active at $x_b$ (p. 18).
- Active beta indices at $x_b$: $\beta_{x,48}$, $\beta_{x,180}$,
  $\beta_{y,112}$ within $10^{-4}$ of $h_b$ (p. 18). Relaxed objective
  $h_b(\beta(x)-\sum_{j\in J^*(x_b)}\epsilon e_j)$, $e_j$ = $j$-th unit vector,
  $\epsilon>0$ small (p. 18-19).
- Along $x_b+td^*$, $d^*$ = normalized
  $\mathrm{proj}\{0,\mathrm{co}\{\nabla\beta_{x,48},\nabla\beta_{x,180},\nabla\beta_{y,112}\}\}$:
  the three active betas must drop by about 0.015 before $\beta_{y,159}$
  becomes the sole active index. Tradeoff between peak $\beta_y$ in the
  bending section ($\beta_{y,112}$) and in the inner quadrupole doublet
  ($\beta_{y,159}$) (p. 19).
- Location names given by the source: $\beta_{x,48}$ = outer matching
  section; $\beta_{x,180}$ = inner quadrupole doublet; $\beta_{y,112}$ =
  bending section; $\beta_{y,159}$ = inner quadrupole doublet (p. 19). The
  index numbers refer to Synergia's element list; positions are not given.
  Matching to Fig. 7 (mine): $\beta_{x,48}$ at Q3 (5.5 m), $\beta_{y,112}$ at
  Q6 (13.9 m), $\beta_{y,159}$ at Q8 (21.4 m), $\beta_{x,180}$ at Q9 / RF-straight
  start (22.85 m).
- Design remarks (p. 19): peak beta may be allowed higher over a contiguous
  section (e.g. inner doublets and RF section) by increasing the aperture
  there, at higher cost and lower field. If peak $\beta_y$ in the bending
  section is reduced, the two $\beta_x$ peaks in the bending section can rise
  without changing $h_b$; the $\beta_x$ peaks in the bending section can rise
  while $\beta_x$ at the outer matching section ($\beta_{x,48}$) and inner
  doublet ($\beta_{x,180}$) are reduced.

**Figure 11 (p. 20).** Top: $h_b(\beta(x))-h_b(\beta(x_b))$ (symlog, 0 to
$-10^{-3}$) versus $c_i(x)-c_i(x_b)$ (0 to $8\times10^{-5}$) when relaxing
$c_9$ (blue), $c_{14}$ (orange), $c_{18}$ (green). End points (read from
figure, approx.): $c_9$ about $-2\times10^{-5}$ at $3.5\times10^{-5}$;
$c_{14}$ about $-10^{-3}$ at $8\times10^{-5}$; $c_{18}$ about
$-6\times10^{-4}$ at $8\times10^{-5}$. Bottom: $h_b-\hat h_b$ (units
$10^{-8}$): $c_9$ reaches $3.4\times10^{-8}$ at $3.5\times10^{-5}$; $c_{14}$
$2.7\times10^{-8}$ at $8\times10^{-5}$; $c_{18}$ $0.4\times10^{-8}$ at
$8\times10^{-5}$. The linearization (53) is accurate, so the multipliers
describe the tradeoff well.

**Figure 12 (p. 21).** Beta values (m) versus step $t$ (0 to
$4\times10^{-5}$) along $x_b+td^*$: $\beta_{x,48}$, $\beta_{x,180}$,
$\beta_{y,112}$ fall together from 17.805 to 17.775; $\beta_{y,159}$ rises from
17.789 to 17.793; crossing at $t\approx1.9\times10^{-5}$, $\beta\approx17.791$;
$h_b$ (dotted) follows the falling lines, then $\beta_{y,159}$ (read from
figure, approx.).

### 8 Conclusion (p. 19-20)

- Model: 32 variables, 55 linear constraints, 23 simulation-based
  constraints, no derivatives, nonsmooth objective. Manifold sampling found
  feasible, well-performing integrable lattice designs (p. 19-20).
- Future work: include nonlinear space-charge simulation in the optimization
  (results then depend on assumed initial distribution, machine errors,
  available tuning and loss model) (p. 20).
- The cell structure (magnet sequence, number of cells) was fixed. In earlier
  work it was chosen by hand through splitting, merging, transposing and
  changing the number of cells. Pairing this optimization with an algorithm
  that selects cell structures would give a general method; most candidate
  structures are unstable, incompatible with constraints, or ineffective
  (p. 20).

## Design recipes and rules

1. Fix the global parameters first: circumference, number of identical cells,
   bend per half-cell ($2\pi/(2N_{cell})$), and the element sequence in the
   half-cell; reflect the half-cell to make a symmetric cell (p. 6-7).
2. Encode engineering limits as linear constraints: bending radius
   $\rho\,\theta\le L_{dipole}$ with $\rho\ge21.2$ m for 1.4 T at 8 GeV;
   $|K_1|\le1.2$ m$^{-2}$; gaps $\ge0.2$ m between magnets for coils and
   flanges; straight-section length windows (RF 3-3.75 m per half-cell, NL
   $\ge1$ m per half-cell) (p. 4, 7-8).
3. Encode optics requirements as simulation constraints with explicit
   tolerances: stability, $\alpha_c$ upper limit, zero dispersion in
   straights, beta matching, phase advances, tunes, chromaticities (p. 8-9).
4. Keep $\alpha_c<5.5\times10^{-3}$ for 1-8 GeV acceleration without
   transition (p. 3). Note (not in source): this corresponds to
   $\gamma_t>13.5$ versus $\gamma=9.53$ at 8 GeV.
5. Use dispersion-free straights for RF, injection, extraction and
   collimation; it removes RF-induced transverse-longitudinal coupling and
   simplifies injection/extraction optics (p. 3-4).
6. Arc as a DBA: quadrupole triplet between two dipoles; doublet through the
   RF straight; triplet (plus one extra quad) to match into the other
   straight (p. 4).
7. Do not search for feasible points by random sampling of the linear
   polytope: in this problem 0 of 67,810 samples were feasible and about 90 %
   were unstable. Start from an expert lattice near feasibility and run a
   two-stage feasibility search (first linear, then simulation constraints,
   never letting satisfied constraints become violated), with a cap on
   $\beta$ (50 m) during the search (p. 10-11).
8. Use peak beta ($\max(\max\beta_x,\max\beta_y)$) as the objective; it is
   interpretable and gives nearly the same lattice as the sum-type objectives
   (p. 12, 15).
9. After optimizing, check which constraints are active and compute their
   multipliers to see which requirements limit peak beta (here NL-insert
   dispersion, T-insert phase advance, tune matching) (p. 18).
10. Check robustness with random quadrupole errors of about $10^{-3}$ in $K$;
    expect integrability conditions (phase advances, tune equality) to need
    tuning, while $\alpha_c$ and stability are insensitive (p. 17).
11. Precision of about $10^{-3}$-$10^{-4}$ in positions, lengths and strengths
    is enough for a physical design (p. 17-18).

## Relevance to the Booster replacement design

Requirements from `master_prompt.txt`:

1. **Circumference 474.2 m.** Not met directly: this RCS is 637.047 m with
   12 cells of 53.09 m (p. 3, 7). The circumference was set by Main Injector
   filling and was described as large relative to the Booster because of the
   many cells, low $\alpha_c$ and dispersion-free straights (p. 3). Note (not
   in source): 474.2/53.09 = 8.93 cells, so the cell cannot be reused
   unchanged; a 474.2 m ring needs a shorter cell or fewer cells.
2. **Realistic magnets, peak dipole field below 1.4 T.** Directly useful:
   $\rho\ge21.2$ m is exactly 1.4 T at 8 GeV; $K_1\le1.2$ m$^{-2}$ (35.6 T/m at
   8 GeV, my arithmetic) is called comparable to Main Injector magnet pole
   field and radius (p. 4). The $x_b$ lattice uses 2.94 m dipoles (about
   1.32 T at 8 GeV, my arithmetic) and $|K|\le0.82$ m$^{-2}$ (Fig. 7, p. 16).
   Note (not in source): any 8 GeV ring under 1.4 T needs at least
   $2\pi\times21.2=133$ m of dipole length, 28 % of 474.2 m.
3. **Stable Twiss solution.** The constraint $|\lambda|=1$ of the one-turn
   map (p. 8-9) is the same test; 90 % of random layouts were unstable
   (p. 10), so start from a known working layout.
4. **Minimum spacing for flanges.** 0.2 m between magnetic elements for
   coil windings and vacuum flanges (p. 4, 8) is a usable number for the
   spacing rule.
5. **0.8 to 8 GeV.** Same energy range (PIP-II 0.8 GeV, "≈1 GeV to ≈8 GeV",
   p. 3-4). The source simulates linear optics at a single reference
   momentum, and the tracking was at 8 GeV (my inference from Table 1).
6. **No transition crossing.** $\alpha_c\le5.5\times10^{-3}$ is the stated
   condition for 1-8 GeV without loss of longitudinal focusing (p. 3, 9).
   This is done with a positive-dispersion DBA arc (no negative-dispersion
   region, Fig. 7), not with a negative-$\alpha_c$ lattice. Note (not in
   source): at $x_b$, $\alpha_c\approx0.6\times10^{-3}$ read from Fig. 8/10,
   $\gamma_t\approx40$.
7. **RF real estate for 20 Hz.** The source gives RF straight lengths only
   (3-3.75 m per half-cell, 7.4 m per cell in $x_b$, 12 such straights,
   which also hold injection, extraction and collimators) (p. 4, 8, Fig. 7).
   No RF voltage, ramp rate or cavity data are given.
8. **Injection straight of at least 8 m.** Not met by $x_b$: the RF straight
   is 7.4 m and the NL straight 4.3 m (Fig. 7, my readings); the unoptimized
   layout of Fig. 2 had an NL straight of about 12.6 m, but that straight is
   reserved for the nonlinear insert. The source says the injection chicane
   goes in the dispersion-free RF straight (p. 4). If the Booster design used
   this structure, the RF-insert upper bound of 3.75 m per half-cell would
   have to be raised to 4 m or more.
9. **Fits in the 10 ft tunnel with aisle.** No transverse dimensions or
   tunnel data in the source.
10. **Minimize peak beta.** This is the paper's objective. Results: peak
    $\beta$ 17.80 m for 53-m DBA cells with $\rho\ge21.2$ m and
    $\alpha_c\le5.5\times10^{-3}$ (p. 16); argument that magnet size scales
    with aperture squared or cubed (p. 4); the method (penalty plus
    derivative-free nonsmooth optimization, active-constraint analysis) and
    the finding that peak beta is limited by achromat dispersion matching
    and by the $\beta_y$ tradeoff between arc and inner doublet (p. 18-19).

Parts that do not apply: the Danilov-Nagaitsev integrability constraints
($\beta_x=\beta_y$ in the NL insert, T-insert phase advance multiple of
$\pi$, $\nu_x=\nu_y$, $C_x\approx C_y$, NL phase advance) are specific to
integrable optics and are not Booster requirements; they over-constrain a
conventional lattice. The circumference and cell count differ. Space charge
and collective effects were not simulated (p. 5).

## Caveats

- Optics only to linear order; RF and NL inserts are empty drifts in the
  model; no space charge, no errors other than the quadrupole-strength test,
  no chromaticity correction or sextupoles described (p. 5-6, 16-17).
- No lattice table is printed. All element positions, lengths and strengths of
  $x_b$ and of the unoptimized layout above come from digitizing Fig. 7 and
  Fig. 2 (about ±0.08 m and ±0.1 m respectively). Fig. 2 has no tick marks;
  its scale was calibrated from the axis labels.
- The source gives no tune values, chromaticity values, $\alpha_c$ value or
  $\gamma_t$ at the optimum; values above derived from Fig. 8 / Fig. 10 are
  approximate (symmetric-log axes).
- Dispersion and beta units in the constraints are not printed (assumed m).
- Sign convention of quadrupole strength is not stated; the dipole bend sign
  is positive.
- Possible inconsistencies in the source: (a) p. 7 defines simulation-based
  constraints as those verifiable "without a Synergia call" (wording error);
  (b) p. 17 calls $c_8, c_9$ the "beam stability criterion" while p. 8-9
  define stability as $c_1, c_2$; (c) Fig. 6 caption pairs $h_b$ and $h_c$ as
  nearly identical, while in the plot $x_c$ (green) differs visibly from
  $x_b$ (orange) and $x_a$ (blue) is hidden; (d) the NL phase advance implied
  by Fig. 8/10 ($c_{20}\approx-1$) does not match a drift estimate from
  Fig. 7 (see Note under Fig. 8); (e) Fig. 5 uses indices $\beta_{y,111}$,
  $\beta_{y,158}$ while p. 18-19 use $\beta_{y,112}$, $\beta_{y,159}$ (Fig. 5
  is at a different, arbitrary point, so this may be intended).
- The title page date (November 27, 2024) differs from the arXiv stamp
  (10 Aug 2021, v1).

## References cited in the source

- [2] Ainsworth, R., Dey, J., Eldred, J., Harnik, R., Jarvis, J., Johnson, D.E., Kourbanis, I., Neuffer, D., Pozdeyev, E., Syphers, M.J., Valishev, A., Yakovlev, V.P., Zwaska, R.: An upgrade path for the Fermilab accelerator complex. Fermilab, Batavia, FERMILAB-TM-2754-AD-APC-PIP2-TD (2021). URL https://arxiv.org/abs/2106.02133
- [10] Danilov, V., Nagaitsev, S.: Nonlinear accelerator lattices with one and two analytic invariants. Physical Review Accelerators and Beams 13(8), 084002 (2010). doi:10.1103/PhysRevSTAB.13.084002
- [13] Edwards, D.A., Syphers, M.J.: An Introduction to the Physics of High Energy Accelerators. Wiley-VCH (1993). doi:10.1002/9783527617272
- [14] Eldred, J.: Novel approaches to high-power proton beams. PoS NuFact2019, 055 (2020). doi:10.22323/1.369.0055
- [15] Eldred, J., Lebedev, V., Valishev, A.: Rapid-cycling synchrotron for multi-megawatt proton facility at Fermilab. Journal of Instrumentation 14(07), P07021 (2019). doi:10.1088/1748-0221/14/07/P07021
- [16] Eldred, J., Valishev, A.: Space-charge simulation of integrable rapid cycling synchrotron. Proceedings of the 8th Int. Particle Accelerator Conf. (2017). doi:10.18429/JACOW-IPAC2017-THPVA032
- [17] Eldred, J., Valishev, A.: Simulation of integrable synchrotron with space-charge and chromatic tune-shifts. Proceedings of the 9th Int. Particle Accelerator Conf. (2018). doi:10.18429/JACOW-IPAC2018-TUPAF073
- [28] Lebedev, V., et al.: The PIP-II conceptual design report. Fermilab, Batavia, FERMILAB-TM-2649-AD-APC (2017). URL https://pxie.fnal.gov/PIP-II_CDR/PIP-II_CDR_v.0.3.pdf
- [29] Lee, S.Y.: Accelerator Physics, third edn. World Scientific (2011). doi:10.1142/8335
- [36] Nagaitsev, S., Lebedev, V.: A cost-effective rapid-cycling synchrotron. Reviews of Accelerator Science and Technology 10(01), 245–266 (2019). doi:10.1142/s1793626819300135
- [37] Nelder, J.A., Mead, R.: A simplex method for function minimization. The Computer Journal 7(4), 308–313 (1965). doi:10.1093/comjnl/7.4.308
- [42] Powell, M.J.D.: A direct search optimization method that models the objective and constraint functions by linear interpolation. In: S. Gomez, J.P. Hennart (eds.) Advances in Optimization and Numerical Analysis, Mathematics and its Applications, vol. 275, pp. 51–67. Springer (1994). doi:10.1007/978-94-015-8330-5_4
- [53] Webb, S.D., Bruhwiler, D.L., Valishev, A., Nagaitsev, S.N., Danilov, V.V.: Chromatic and dispersive effects in nonlinear integrable optics. Tech. Rep. 1504.05981, ArXiv (2015). URL https://arxiv.org/abs/1504.05981
- [54] Wei, J.: Synchrotrons and accumulators for high-intensity proton beams. Reviews of Modern Physics 75(1383), 1383–1432 (2003). doi:10.1103/RevModPhys.75.1383
- [23] Khan, K.A., Larson, J., Wild, S.M.: Manifold sampling for optimization of nonconvex functions that are piecewise linear compositions of smooth components. SIAM Journal on Optimization 28(4), 3001–3024 (2018). doi:10.1137/17m114741x
- [26] Larson, J., Menickelly, M., Zhou, B.: Manifold sampling for optimizing nonsmooth nonconvex compositions. SIAM Journal on Optimization (2021). URL https://arxiv.org/abs/2011.01283. To appear
