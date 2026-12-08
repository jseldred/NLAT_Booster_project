---
topic: lattice_design_principles
scope: General rules for designing a synchrotron lattice: cell types and thin-lens formulas, phase advance, superperiodicity, dispersion suppression and achromats, dispersion-free straights, working point, chromaticity and sextupoles, dynamic aperture, errors and correction, and how to keep peak beta small.
sources: [wei_ring_design/01_p001-028, wei_ring_design/02_p026-050, tang_ring_design, alpha_c_tutorial, protondriver2_2002/01_ch01-03_layout_optics, jparc_tdr/01_ch1_overview_and_contents, jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction, jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport, jparc_tdr/05_sec2.3.1-2.3.2_mr_optics, jparc_tdr/12_ch10a_parameter_list, jparc_tdr/13_ch10b_parameter_list, eldred_valishev_rcs, nagaitsev_lebdev_rcs, padidar_lattice_optimization, chou_rcs, booster_1973/01_p001-053, booster_rookie_book/02_p047-086, gupta_transition_design, teng_transition_design, trbojevic_transition_design, main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking, main_injector_1994/02_sec2.4_beamlines_transfers, main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities, main_injector_1994/04_ch3.1a_magnets, main_injector_1994/05_ch3.1b_magnets, main_injector_1994/09_ch3.6_instrumentation, main_injector_1994/12_appendix_lattice_files]
updated: 2026-12-08
---

# Lattice design principles

## What this page covers

The general toolbox for building the linear and weakly nonlinear lattice of a rapid-cycling proton synchrotron, as stated in the references: superperiodicity and the use of straights; cell types (FODO, doublet, triplet, DBA, combined function) with thin-lens formulas and the numbers of the machines in the sources; choice of phase advance; dispersion propagation, achromats and dispersion suppressors; dispersion-free straights and their matching; tune choice against structure and space-charge resonances; chromaticity and sextupole placement; dynamic aperture; error tolerances and correction systems; and the rules for keeping the peak beta function small. It serves requirements 3 (stable Twiss solution) and 10 (minimum peak beta) of the master prompt.

The Fermilab Main Injector Technical Design Handbook (1994/1995, source directory `main_injector_1994/`) adds a fully documented 90 deg FODO ring with missing-dipole straights and 3/4-length dispersion-suppressor cells, quadrupoles of three lengths on two busses, a straight-section phase-advance rule for kickers and septa, a complete error, tolerance and dynamic-aperture study with measured multipoles, a chromaticity-sextupole sizing procedure, harmonic correction of the half-integer stopband and a BPM-per-quadrupole orbit system. Its principles and worked numbers are here; the full MI lattice is on `reference_lattices.md`. The MI is a slow-cycling 8.9 to 150 GeV/c ring of 3319.419 m (7 times the Booster), so its numbers transfer by scaling, not directly.

Neighbouring pages (short statements with key numbers only here):
- `transition_energy_and_momentum_compaction.md` (definitions of $\alpha_c$, $\gamma_t$, slip factor, crossing problems) and `transition_free_lattices.md` (missing-bend, $\pi$-straight, harmonic and negative-$\alpha_c$ constructions).
- `reference_lattices.md` (complete element-by-element lattices of PD2 and others); `existing_booster_lattice_and_magnets.md` (the present Booster).
- `injection_straight_and_h_minus_injection.md`, `extraction_and_downstream_requirements.md`, `rf_acceleration_and_ramp.md`, `collimation_and_beam_loss.md` (what each straight must hold).
- `space_charge_apertures_and_beam_parameters.md` (tune shifts, emittances, aperture budgets), `magnets_rapid_cycling.md`, `vacuum_chambers_and_component_spacing.md`, `booster_tunnel_and_footprint.md`, `lattice_optimization_and_madx_validation.md`, `machine_parameter_survey.md`.

## Conventions and notation

- Energies are kinetic unless stated. 8 GeV kinetic: $p = 8.889$ GeV/c, $B\rho = 29.65$ T m, $\gamma = 9.53$; 0.8 GeV kinetic: $p = 1.463$ GeV/c, $B\rho = 4.88$ T m, $\beta\gamma = 1.559$ ($m_p = 0.93827$ GeV).
- $\beta_x, \beta_y$: Courant-Snyder beta functions (m). $\beta^+$, $\beta^-$: largest and smallest beta in a cell. $D$ or $\eta$: horizontal dispersion (m), same quantity; $D'$ its slope.
- $\mu$ or $\mu_c$: betatron phase advance per cell (deg or rad, stated); $\psi$: phase along the ring; $\nu$ or $Q$: tune (phase advance per turn over $2\pi$).
- $L_c$: cell length (m); $\phi_c$: bend angle per cell (rad); $\rho$: dipole bend radius (m).
- Quadrupole strength $k$ or $K_1 = (\partial B_y/\partial x)/B\rho$ (m$^{-2}$), positive when horizontally focusing (MAD-X convention). Sextupole: $B''$ is the full second derivative $\partial^2B_y/\partial x^2$ (T/m$^2$); MAD-X $K_2 = B''/B\rho$. Wei's multipole coefficients $b_n, a_n$ start at $n=0$ for the dipole. The existing Booster's $k = (1/B_0)dB/dx$ is normalized to the dipole field, not to $B\rho$.
- Chromaticity $\xi$ is unnormalized: $\Delta\nu = \xi\,\Delta p/p$. Natural chromaticity = sextupoles off.
- Momentum compaction $\alpha_c = 1/\gamma_t^2$; $\gamma_t$ imaginary when $\alpha_c<0$. J-PARC writes $\gamma_t = -31.6$ for $\alpha_c = -0.001$; this page writes "imaginary".
- Emittances: "$\pi$ mm mrad" as printed by each source. Unnormalized (geometric) unless marked normalized ($\varepsilon_N = \beta\gamma\varepsilon$). J-PARC acceptances (216, 324, 486 $\pi$ mm mrad) are unnormalized; PD2 ($40\pi$ mm mrad) and Eldred-Valishev (24 mm mrad, 95 %) are normalized.
- Superperiodicity $S$ (Wei writes $M$; Eldred-Valishev $p$): number of identical lattice periods. Structure resonances: $m\nu_x + n\nu_y = kS$.
- Main Injector conventions: all MI emittances are 95 % normalized [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 7]; MI multipoles are in units of $10^{-4}$ of the main field at 1 inch radius, with order numbered as $2n$-pole (8 = octupole) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 27]; the MAD 8 printout of the MI prints $D_x$ negative in the arcs because of the bend-angle sign in the input, and this page quotes the magnitude [main_injector_1994/12_appendix_lattice_files p. 507, p. 529]. The MI text calls its 17.2886 m and 12.9665 m units "cells", but they are half-cells (quadrupole spacing); this page says half-cell [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, p. 14].
- Values read from figures are marked "read from figure" and are approximate. Lines starting "Note (not in source):" are arithmetic or checks by the page author; "arithmetic on the source page" means the arithmetic was done in the source extraction page, not in the original document.

## Short answers for the designer

1. FODO peak beta: $\beta^+/L_c = (1+\sin\frac{\mu}{2})/\sin\mu$, minimum 1.665 at 75.6 deg, 1.73 at 60 deg, 1.71 at 90 deg, 1.82 at 102 deg. Peak beta is set mainly by the cell length; use 60 to 90 deg per cell [wei_ring_design/01_p001-028 p. 7]. Many short cells minimize beta [eldred_valishev_rcs p. 18].
2. FODO dispersion: $D^+ = L_c\phi_c(1+\frac12\sin\frac{\mu}{2})/(4\sin^2\frac{\mu}{2})$; larger phase advance lowers $D$ and $\alpha_c$ but raises $\beta^+/\beta^-$ (3.0 at 60 deg, 5.8 at 90 deg) [wei_ring_design/01_p001-028 p. 7].
3. Tang: keep the phase advance per period below 90 deg, especially with strong space charge [tang_ring_design p. 6]. Counter-examples in the references: Nagaitsev-Lebedev 102 deg FODO, PD2 96 deg doublet; both reach $\gamma_t$ well above 9.53 [nagaitsev_lebdev_rcs p. 4; protondriver2_2002/01_ch01-03_layout_optics p. 25].
4. Natural chromaticity per FODO cell is $-\tan(\mu/2)/\pi$ ($-1/\pi$ at 90 deg) [alpha_c_tutorial p. 24]; a ring's natural chromaticity is negative with magnitude close to the tune [wei_ring_design/01_p001-028 p. 26] (PD2: $-13.61/-11.88$ at tunes 11.75/8.68 [protondriver2_2002/01_ch01-03_layout_optics p. 29]).
5. Superperiodicity: Wei and Tang recommend 2 to 4 (Tang prefers 4: one straight per function: injection, extraction, RF, collimation) [wei_ring_design/01_p001-028 p. 6; tang_ring_design p. 5, p. 7]; Eldred-Valishev use 8 to lower the space-charge tune shift per superperiod (0.044 against J-PARC's 0.1) [eldred_valishev_rcs p. 14, p. 15]. PD2 at 474.2 m used 2 (racetrack) [protondriver2_2002/01_ch01-03_layout_optics p. 24].
6. Dispersion-free straights for RF, injection, extraction and transverse collimation; RF at $D\neq0$ risks synchro-betatron resonances (a listed problem of the present Booster) [wei_ring_design/01_p001-028 p. 7; protondriver2_2002/01_ch01-03_layout_optics p. 12, p. 23; nagaitsev_lebdev_rcs p. 3].
7. Dispersion suppression: (a) arc phase advance $2\pi n$ (compact; peak $D$ above the periodic value); (b) half-field or missing-dipole cells (dispersion suppressed after $\pi/\mu_c$ cells); (c) achromatic modules whose arc is the identity matrix (PD2 $(8\pi,6\pi)$, J-PARC MR $8\times270° = 6\times360°$, Chou $4\times270°$) [wei_ring_design/01_p001-028 p. 7; protondriver2_2002/01_ch01-03_layout_optics p. 25; jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 237; chou_rcs p. 1].
8. Achromat condition: $I_c = \int C/\rho\,ds = 0$ and $I_s = \int S/\rho\,ds = 0$; a FODO section with 360 deg total phase advance satisfies it [alpha_c_tutorial p. 13, p. 14].
9. Transparent arcs (identity 4x4 matrix) make the matching of straights automatic: the straight-cell periodic functions are the real functions in the straight [protondriver2_2002/01_ch01-03_layout_optics p. 25, p. 26].
10. Avoid a module phase advance of $\pi$ in a plane with dipole edge focusing (half-integer stop band; PD2 $(96°,60°)$ failed) [protondriver2_2002/01_ch01-03_layout_optics p. 40, p. 41].
11. Working point: avoid low-order structure resonances ($k$ a multiple of $S$) over the whole space-charge footprint (0.1 to 0.4 below the bare tunes); the half-integer structure resonance is the most dangerous [tang_ring_design p. 7, p. 8, p. 9]. Split tunes by at least half a unit for decoupling; keep at least one unit of tuning range at the design stage [wei_ring_design/01_p001-028 p. 8, p. 9]. PD2 judged $\pm0.3$ enough [protondriver2_2002/01_ch01-03_layout_optics p. 35].
12. Resonance strength scales as $\beta_x^{|m|/2}\beta_y^{|n|/2}$ at the error source; multipole and fringe-field tune shifts scale with powers of $\beta$; closed-orbit response scales as $\sqrt{\beta_i\beta_j}$ [wei_ring_design/01_p001-028 p. 27, p. 28; protondriver2_2002/01_ch01-03_layout_optics p. 33].
13. Sextupoles: two families at high dispersion, one where $\beta_x\gg\beta_y$, one where $\beta_y\gg\beta_x$ [alpha_c_tutorial p. 23]; place them so their third-order driving terms cancel (odd-$\pi$ horizontal pairs; J-PARC MR 8 modules at 270 deg; PD2 two of three cells per module) [chou_rcs p. 1; jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 244; protondriver2_2002/01_ch01-03_layout_optics p. 37].
14. Below transition full chromaticity correction is not required and costs dynamic aperture (J-PARC RCS DA drops from 3000 to 8000 to 200 to 1750 $\pi$ mm mrad); PD2 and Nagaitsev-Lebedev plan slightly negative chromaticity; more sextupole families do not help DA (J-PARC MR) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 127; protondriver2_2002/01_ch01-03_layout_optics p. 29; nagaitsev_lebdev_rcs p. 5; jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 243].
15. Dynamic aperture should exceed about 3 times the beam emittance or the physical aperture (PD2: $3\times40\pi$ mm mrad over $\pm1$ %); model fringe fields for large-aperture magnets; map-based tracking needs at least 9th order [protondriver2_2002/01_ch01-03_layout_optics p. 23; jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 127; jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 246-254].
16. Aperture: $A = \sqrt{3\varepsilon_N\beta_{max}/\beta\gamma} + D_{max}\Delta p/p + \text{c.o.d.}$ (PD2, c.o.d. 10 mm); informal limits $\beta\le20$ m, $D\le2.5$ m [protondriver2_2002/01_ch01-03_layout_optics p. 18, p. 23]. J-PARC hierarchy: painting 216, collimator 324, physical 486 $\pi$ mm mrad (factors 1.5) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119].
17. Magnet size scales with aperture squared to cubed, so minimize beta most in the high-field magnets (dipoles) [eldred_valishev_rcs p. 15; tang_ring_design p. 7].
18. Thin metal pipe in the dipoles: eddy heating $\propto\chi = \max\beta/\rho^2$; limit about 0.012 m$^{-1}$ (Inconel 718, 15 Hz); existing Booster 0.017 [eldred_valishev_rcs p. 16, p. 17].
19. Injection straight conflict: the foil wants large beta ($\sqrt{\beta_x\beta_y}$ 20.5 m Nagaitsev-Lebedev, $\beta_x\beta_y = 320$ m$^2$ Eldred-Valishev, but 10 m chosen by PD2), at the cost of local peak beta (about 40 m in Nagaitsev-Lebedev) [nagaitsev_lebdev_rcs p. 3; eldred_valishev_rcs p. 22; protondriver2_2002/01_ch01-03_layout_optics p. 23].
20. Large arc betas bring transition into the energy range for any cell type; $\gamma_t\approx\nu_x$ in a regular FODO ring; the 8 GeV designs reach $\gamma_t$ 13.8 to 18.6 with tunes 11.7 to 18.4 [nagaitsev_lebdev_rcs p. 3; jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 232; comparison table 2.6].
21. Missing-bend and imaginary-$\gamma_t$ variants raise peak beta and dispersion (PD2 missing magnet 26 / 30 m, imaginary-$\gamma_t$ triangle 41.4 / 36.1 m) and force sextupoles into the few dispersive cells [protondriver2_2002/01_ch01-03_layout_optics p. 40, p. 42; jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 242].
22. Tolerances used: quadrupole offset 0.2 to 0.25 mm rms, dipole and quadrupole roll 0.2 to 0.5 mrad, dipole field uniformity $2\times10^{-4}$ to $5\times10^{-4}$, systematic multipoles $10^{-4}$; correctors near every quadrupole (H at F, V at D) with a BPM each; correct COD from about 10 mm to about 1 mm [protondriver2_2002/01_ch01-03_layout_optics p. 32, p. 33; jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 124, p. 126; wei_ring_design/01_p001-028 p. 22]. Main Injector: 0.25 mm and 0.5 mrad (item 28) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 27].
23. Use separated-function magnets with several quadrupole families (independent steering and focusing, wide tune range) [wei_ring_design/01_p001-028 p. 5, p. 20].
24. Main Injector 90 deg FODO: $\beta_{max}$ 57 to 58 m and $D_{max}$ 1.9 m with a 34.577 m cell (MAD printout: 60.0 / 63.1 m, 1.97 m), i.e. $\beta_{max}\approx1.7L_c$, as the thin-lens formula predicts (59.0 m); the MI kept $\beta$ small by a short quadrupole spacing (two dipoles per half-cell instead of the Main Ring's four: Main Ring 110 m and 6.6 m) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, p. 14; main_injector_1994/12_appendix_lattice_files p. 529].
25. Straights by omitting dipoles at the regular quadrupole spacing, with dispersion suppressors on both sides made of half-cells 3/4 as long that bend 2/3 as much (shorter dipoles); then $D$ in the straights is below 0.1 m, the maximum dispersion anywhere is no larger than in the arc cell, and $\beta$ in the straights is no larger than in the arc [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 13, p. 14, p. 18; main_injector_1994/12_appendix_lattice_files p. 507, p. 530].
26. All MI quadrupoles run on two busses (F, D); the different strengths of arc, suppressor and boundary quadrupoles are made by three magnet lengths (2.13, 2.54, 2.95 m) of one lamination, so that saturation tracks; $\pm1$ % trim coils allow fine matching of arcs to straights [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 18; main_injector_1994/05_ch3.1b_magnets p. 185, p. 187].
27. Give each straight at least 135 deg of phase advance so kicker and septum fit in one straight; MI injection kickers sit 90 deg downstream of the injection Lambertson [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 18; main_injector_1994/02_sec2.4_beamlines_transfers p. 59].
28. MI tolerances and orbit system: 0.25 mm rms misalignment of all magnets and BPMs, 0.5 mrad dipole roll, give 5.0 mm (H) / 3.9 mm (V) rms uncorrected orbit and about 50 µrad corrector kicks at 8.9 GeV; one BPM in every quadrupole (about 4 per betatron wavelength per plane, one plane per quadrupole; measuring both planes improves the corrected orbit by only 10 %) and a trim dipole next to every quadrupole (H at F, V at D) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 27, p. 28; main_injector_1994/09_ch3.6_instrumentation p. 342; main_injector_1994/05_ch3.1b_magnets p. 209].
29. Dynamic aperture requirement (MI): survive the injection storage time (35,000 turns) with all measured multipoles and misalignments, $\Delta p/p$ at the edge ($2\times10^{-3}$), launched at $\beta_{max}$ with a margin (70 m for a 57 to 65 m lattice); result 127 $\pi$ mm mrad normalized, about 3 times the 40 $\pi$ admittance [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 28, p. 29].
30. Half-integer stopband: two orthogonal families of trim quadrupoles (equal F and D counts per family, opposite-polarity pairs at odd multiples of 90 deg) cancel it; in the MI near $Q_x = 26.485$ this cut the beta beat from 76 % to 6 % (max) and 41 % to 3 % (rms); sorting the quadrupoles onto the F and D busses by strength cut the strength spread from 24 to 7 units [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 106, p. 107, p. 108; main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 30, p. 31].
31. Low $\beta$ and low $D$ cost sextupole strength: MI natural chromaticity $-33.65/-32.87$, raised by dipole saturation and beam-pipe eddy currents to effective $-77$ (H) / $-55$ (V); correcting to +10 over the ramp needs 55 T m/m$^2$ integrated per sextupole (120 T/m$^2$ over 0.457 m) at each arc quadrupole [main_injector_1994/05_ch3.1b_magnets p. 200, p. 205]. Budget the eddy-current sextupole of a 20 Hz machine in the chromaticity correction.

## 1. Ring layout: superperiodicity, straights and their uses

### 1.1 Superperiodicity

- High periodicity reduces the low-order resonances driven by magnet imperfections, but in a ring of several hundred metres it leaves no room for long straights. Modern high-intensity synchrotrons therefore use periodicity 2 to 4 [wei_ring_design/01_p001-028 p. 6].
- Structure resonances: for systematic errors the major resonances are those $m\nu_x + n\nu_y = k$ with $k$ an integer multiple of the superperiodicity $M$ [wei_ring_design/01_p001-028 p. 28]. A higher $M$ leaves fewer structure resonances near the working point.
- Superperiodicities of the machines in the references (working-point table of Wei, Table I) [wei_ring_design/01_p001-028 p. 10]: AGS 12, AGS Booster 6, CERN PSB 16, CERN PS 10, CERN SPS 6, FNAL Booster 24, FNAL MI 2, IPNS 6, ISIS 10, KEK PSB 8, KEK PS 4, PSR 10, U1.5 12, U70 12; designs: ESS 3, J-PARC 3-GeV RCS 3, J-PARC 50-GeV MR 3, SNS 4.

- Tang: the superperiodicity is often set by the site geometry. A larger $S$ gives sparser structure-resonance lines but makes dispersion-free straights harder. $S = 3$ or 4 is usual, and $S = 4$ is preferred [tang_ring_design p. 7]. Structure resonances: $mQ_x \pm nQ_y = pS$ ($m, n, p = 1, 2, 3, \dots$), order $k = m + n$ [tang_ring_design p. 7]. Examples: ISIS $S = 10$ (no dispersion-free long straights); SNS, CSNS, UK neutrino-factory proton driver $S = 4$; ESS accumulator, AUSTRON, J-PARC RCS $S = 3$ [tang_ring_design p. 7]. J-PARC RCS chose threefold mainly for site geometry; ESS chose threefold with injection in an arc [tang_ring_design p. 5].
- A fourfold lattice matches the four main functions (injection, extraction, RF, collimation) naturally, one function per straight [tang_ring_design p. 5].

- Proton Driver II (PD2, 474.2 m, 0.6 to 8 GeV, 15 Hz) uses superperiodicity 2: a racetrack with two 161.66 m, 180 deg arcs and two 75.44 m dispersion-free straights. The racetrack gives longer straights and arcs with a higher transition energy; a triangle (preferred in PD1, 711.3 m) was hard to design in PD2 with enough usable straight length and the wanted phase advance per module [protondriver2_2002/01_ch01-03_layout_optics p. 11, p. 19, p. 24, p. 25]. Trim quadrupoles in the straights set the working point and must be powered symmetrically to keep superperiodicity 2 [protondriver2_2002/01_ch01-03_layout_optics p. 23]. With superperiodicity 2, a sextupole-driven resonance such as $\nu_x + 2\nu_y = 29$ builds up over one arc and cancels only between the two arcs, so the cancellation depends on keeping the superperiodicity (arc-to-arc phase error below about 21 to 24 deg) [protondriver2_2002/01_ch01-03_layout_optics p. 36, p. 38].

- J-PARC 3-GeV RCS (348.333 m, 0.4 to 3 GeV, 25 Hz): threefold and mirror symmetry; each superperiod (116.1 m) = two 3-cell arc modules with a missing-bend middle cell + one dispersion-free 3-cell insertion. The three insertions hold injection plus collimation (I: injection in the first one and a half cells, collimators in the rest), extraction (E) and RF (R) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119]. The insertion quadrupoles have large apertures for the injection bump, the extraction displacement and collimation [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 120].

- Fermilab Main Injector (3319.419 m, 8.9 to 150 GeV/c, cycle 1.47 to 4 s): superperiodicity 2 (twofold rotational symmetry), 8 straight sections [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, p. 18]. In the MAD printout every marker of the first half ring has a counterpart $C/2 = 1659.695$ m downstream with identical Twiss values [main_injector_1994/12_appendix_lattice_files p. 507-528]. The straights that serve real functions in one half (MI-52 and MI-62 for Tevatron transfers, MI-10 for injection) were given partners in the other half that are unused or used for the abort (MI-22 and MI-32 "added opposite for symmetry", MI-40 "placed symmetrically" for the abort), so the symmetry is kept although only some straights are needed [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 18]. The twofold symmetry is also used for correction: the 54 octupoles, one at each focusing sextupole, cancel their half-integer driving terms by the symmetry [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 106].

- Eldred-Valishev RCS (600 m, 1 to 11 GeV, 15 Hz): unlike PD2 and ICD-2 the lattice is highly superperiodic (8 superperiods) to reduce the space-charge tune shift per superperiod. For $k$ identical superperiods only $nQ_x + mQ_y = kp$ resonances are structural. Designs should be compared by tune shift per superperiod, not only global: J-PARC RCS 0.3 global, 0.1 per superperiod; this RCS 0.35 global, 0.044 per superperiod. The existing Booster does not get the full benefit of its 24-fold symmetry; modern optics correction gives beta beating below 5 % [eldred_valishev_rcs p. 7, p. 14, p. 15].
- Note (not in source): Wei and Tang recommend 2 to 4 (Tang: prefer 4) to keep long straights; Eldred-Valishev recommend high superperiodicity (8) with shorter straights (6 m minimum). The two positions are a trade between long straights and fewer structure resonances; the sources do not settle it for a 474 m ring.

### 1.2 Circumference and straights

- The circumference is set by the space needed for injection, collimation, RF, extraction, diagnostics and upgrades. A larger circumference also gives fewer injection turns, less foil scattering and lower particle density [wei_ring_design/01_p001-028 p. 6].
- Dispersion-free regions simplify injection, extraction, RF and transverse collimation, because horizontal and longitudinal motion decouple there [wei_ring_design/01_p001-028 p. 7].
- SNS (248 m, fourfold symmetry) uses its four straights for injection, collimation, RF and extraction, one function per straight [wei_ring_design/01_p001-028 p. 5, p. 6].

- Tang: injection, extraction, RF acceleration and collimation are the most important functions and take most of the space. Each should be in an uninterrupted long straight with no arc in between; this helps cabling, installation in service buildings and maintenance [tang_ring_design p. 5].
- Shorter circumference lowers tunnel and RF cost. For a given ramp and synchronous phase the RF voltage per turn is proportional to the circumference [tang_ring_design p. 6]:
  $$V_{RF}\sin\phi_s = 2\pi R\,\rho\,\dot B,$$
  with $R$ the average radius (m), $\rho$ the dipole bend radius (m), $\dot B$ the dipole ramp rate (T/s), $\phi_s$ measured from the RF zero crossing. More RF stations make the ring longer, so the lattice should be optimized for short circumference; MA cavities save space against ferrite [tang_ring_design p. 6]. For the Booster the circumference is fixed (474.2 m), so this becomes a question of how much straight length the lattice leaves for RF: see `rf_acceleration_and_ramp.md`.
- Reserve from the start: injection region for a later higher injection energy, space for second-harmonic RF cavities, collimators for higher energy [tang_ring_design p. 4]; drift space for fast trim quadrupoles (tune control during the cycle) and for sextupole families in dispersive regions [tang_ring_design p. 7, p. 8, p. 10].
- Collimation: the whole two-stage system (primary plus two secondaries at about $\pi/6$ and $2\pi/3$ phase advance from the primary) goes in one uninterrupted long straight, preferably dispersion-free; momentum primary at high normalized dispersion [tang_ring_design p. 18, p. 19]. Details: `collimation_and_beam_loss.md`.
- Extraction: SNS places 14 kickers and one Lambertson in two dispersion-free long drifts on either side of a doublet; phase advance from the first kicker to the septum about 140 deg (H) and 100 deg (V) over 20 m (read from figure) [tang_ring_design p. 15]. Details: `extraction_and_downstream_requirements.md`.

- PD2 allocation [protondriver2_2002/01_ch01-03_layout_optics p. 14, p. 16, p. 23, p. 24]: straight P20 holds RF (about 5 of 7 cells) then injection (about the last 2 cells); straight P40 holds RF (about 5 cells) then extraction (about 2 cells); collimation in the first part of the arc after the injection straight (P30 modules 1 and 2). Two long straights for injection, extraction and acceleration; collimation in the arcs. The circumference of 474.2 m "severely limits the amount of space available for utility hardware"; it could be enlarged only by adding cells to the straights or by longer cells with stronger focusing [protondriver2_2002/01_ch01-03_layout_optics p. 22].
- PD2 places RF only where $D = 0$, to avoid synchro-betatron coupling resonances ($\nu_s \approx 0.06$ at low energy); this is the reason the arc horizontal phase advance must be a multiple of $2\pi$ [protondriver2_2002/01_ch01-03_layout_optics p. 23]. The present Booster has its RF cavities in dispersive regions, listed by PD2 as one of its problems [protondriver2_2002/01_ch01-03_layout_optics p. 12].

- J-PARC MR (1567.5 m, 3 to 50 GeV, superperiodicity 3): three dispersion-free insertions of about 116 m: (1) slow extraction only; (2) injection, beam abort and collimation; (3) RF and fast extraction; residual radiation expected to fall in this order. RF cavities need frequent maintenance, so the RF insertion is kept away from loss sources; the slow-extraction insertion, where activation cannot be avoided, is also isolated [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 236, p. 237]. Design considerations listed in order: no transition crossing; long straight insertions for injection, abort, extraction, collimation, RF; dispersion-free insertions (to avoid transverse-longitudinal coupling at the electrostatic septum and the RF cavities); a reasonable adjustment range for tune, chromaticity and momentum compaction [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 236].

- Main Injector design drivers, in the order stated [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 13, p. 14]: (1) the site boundary fixes the maximum ring size, which sets the minimum magnet field; (2) the number and location of straights follow from the ring's roles; (3) the transverse beam size must be smaller than in the Main Ring over the whole energy range, and the two parameters for it are $\beta$ and the dispersion $\eta$; (4) $\beta$ is kept small by a short quadrupole spacing; (5) $\eta$ is kept small by dispersion matching around every straight-section insertion, so that the maximum dispersion anywhere is no larger than in the standard cell; (6) no overpasses, so zero vertical dispersion. Stated advantages of the result: zero dispersion in the straights (smaller horizontal beam size, easier transfers), $\beta$ in the straights and in the dipoles next to them equal to or less than in the normal cells, a long RF straight, transfer lines that match vertical dispersion exactly [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 14]. The MI also lists "no dispersion in the RF regions" among its benefits over the Main Ring [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 8].
- MI straight sections [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 18; main_injector_1994/12_appendix_lattice_files p. 530-532]:

| straight | function | length (text) | half-cells (survey) | quad centre to quad centre (survey) |
|---|---|---|---|---|
| MI-10 | 8 GeV proton injection | 69 m (two cells) | 4 | 69.155 m |
| MI-40 | proton abort | 69 m | 4 | 69.155 m |
| MI-30 | unused | 138 m (four cells) | 8 | 138.309 m |
| MI-60 | RF (18 cavities) | 138 m (136 m on p. 14) | 8 | 138.309 m |
| MI-22, MI-32 | unused | 52 m (1.5 cells) | 3 | 51.866 m |
| MI-52 | 150/120 GeV proton extraction, 8 GeV antiproton injection | 52 m | 3 | 51.866 m |
| MI-62 | 150 GeV antiproton extraction | 52 m | 3 | 51.866 m |

  The survey does not attach the location names to the markers; the assignment of 3, 4, 8 half-cells to names is by the lengths in the text. All straights are made by omitting dipoles while keeping the 17.29 m quadrupole spacing; the long RF straight gives flexible cavity spacing and free space for diagnostics [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 18]. The 18 RF cavities sit at 2.8225 m pitch in groups of 4 or 5 per 17.29 m half-cell over four half-cells (69.2 m) of the 8-half-cell straight, where the residual $|D_x|\le0.098$ m (arithmetic on the source page) [main_injector_1994/12_appendix_lattice_files p. 507, p. 528, p. 529].
- MI circumference is exactly 7 times the Booster (3319.419/7 = 474.203 m, arithmetic on the source page) and $h = 588 = 7\times84$; six Booster batches fill it [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 8, p. 9]. For the replacement this fixes the circumference (requirement 1) and the harmonic relation; see `extraction_and_downstream_requirements.md`.

- Eldred-Valishev: an insertion should be at least 6 m for an H- injection region or for four perpendicular-biased RF cavities; two or three insertions for injection, extraction, collimation and damping, the rest for RF; the injection optics can be used in all straights (maximum superperiodicity) or in a symmetric subset [eldred_valishev_rcs p. 18]. The longest insertion in their 600 m example is 6.5 m [eldred_valishev_rcs p. 19]. The Booster at 20 Hz needs at least 1.2 MV, an RCS with beam loading up to 2 MV; present Booster cavities give 60 kV over 2.25 m, perpendicular-biased cavities about the same over half the length [eldred_valishev_rcs p. 17]. Note (not in source, arithmetic on the source page): 1.2 MV is 20 Booster-type cavities (45 m) or about 22.5 m of perpendicular-biased cavities.

## 2. Cell types and thin-lens formulas

### 2.1 FODO cell

**Qualitative properties.** FODO needs only modest quadrupole gradients; the beam sizes alternate between the planes, so the two planes are easy to correct separately; it is relatively insensitive to quadrupole tuning errors [wei_ring_design/01_p001-028 p. 6].

**Cell length and bend angle.** The minimum cell length $L_c$ is set by the drift space needed for the magnets (dipole, quadrupole, sextupole, correctors) and services (vacuum ports, bellows, joints, BPMs). The bend angle per cell $\phi_c$ is set by the ring geometry and is a compromise between the number of arc cells and the largest tolerable dispersion [wei_ring_design/01_p001-028 p. 6]. Design aims: low $\beta^+$ (betatron acceptance), low dispersion (momentum acceptance), and low $\beta^+/\beta^-$ (less halo generation) [wei_ring_design/01_p001-028 p. 6, p. 7].

**Thin-lens formulas (Wei).** $\mu_c$ = horizontal phase advance per cell, $L_c$ = cell length (m), $\phi_c$ = bend angle per cell (rad), $\beta^+$, $\beta^-$ = largest and smallest beta in the cell (m), $D^+$ = largest dispersion (m) [wei_ring_design/01_p001-028 p. 7]:

$$\frac{\beta^+}{L_c} = \frac{1+\sin\frac{\mu_c}{2}}{\sin\mu_c}, \qquad
\frac{\beta^+}{\beta^-} = \frac{1+\sin\frac{\mu_c}{2}}{1-\sin\frac{\mu_c}{2}}, \qquad
\frac{D^+}{L_c} = \frac{\phi_c\left(1+\frac{1}{2}\sin\frac{\mu_c}{2}\right)}{4\sin^2\frac{\mu_c}{2}}.$$

$\beta^+/L_c$ has its minimum at $\mu_c/2\pi = 0.21$ (75.6 deg). The usual choice is $\mu_c/2\pi = 0.16$ to 0.25 (60 to 90 deg per cell) [wei_ring_design/01_p001-028 p. 7]. Figures 11 and 12 of Wei plot these functions: $\beta^+/L_c$ has its minimum about 1.65 at 0.21 and exceeds 5 below about 0.06 and above about 0.44; $D^+/(L_c\phi_c)$ is about 1.25 at 0.167, about 0.68 at 0.25, about 0.38 at 0.5; $\beta^+/\beta^-$ is about 3 at 0.167, about 5.8 at 0.25 and 20 at about 0.36 (read from figure, approx.) [wei_ring_design/01_p001-028 p. 9].

Values of these formulas (from the Wei source page, not printed in the paper):

| $\mu_c$ (deg) | $\beta^+/L_c$ | $\beta^+/\beta^-$ | $D^+/(L_c\phi_c)$ |
|---|---|---|---|
| 60 | 1.732 | 3.00 | 1.25 |
| 75.6 | 1.665 | 4.17 | 0.869 |
| 90 | 1.707 | 5.83 | 0.677 |

- Tang: FODO gives uniform quadrupole apertures, smaller quadrupole strengths, and is stable against field variation [tang_ring_design p. 5]. Example: J-PARC RCS (threefold FODO): $\beta$ 2.6 to 21 m in the arc part and up to about 38 m in the straight; dispersion peaks about 5.6 m (read from figure) [tang_ring_design p. 6].

**Thin-lens FODO in the notation of the Cousineau lecture.** Cell = ½Q, bend, ½Q ½Q, bend, ½Q; $L$ = half-cell length (m, equal to the bend length, bend angle $\theta = L/\rho \ll 1$), $f$ = focal length of a half quadrupole (m), $\kappa = f/L$ [alpha_c_tutorial p. 10]. Half-cell 3x3 matrix (right to left: focusing half-quad, bend, defocusing half-quad):

$$\mathcal{M}_{1/2} = \begin{pmatrix}1&0&0\\1/f&1&0\\0&0&1\end{pmatrix}\begin{pmatrix}1&L&L^2/2\rho\\0&1&L/\rho\\0&0&1\end{pmatrix}\begin{pmatrix}1&0&0\\-1/f&1&0\\0&0&1\end{pmatrix} = \begin{pmatrix}1-L/f & L & L^2/2\rho\\ -L/f^2 & 1+L/f & \frac{L}{\rho}(1+\frac{L}{2f})\\ 0&0&1\end{pmatrix}.$$

Periodic dispersion (extremum, $\eta'=0$, at each quadrupole), maximum at the F quadrupole and minimum at the D quadrupole [alpha_c_tutorial p. 10]:

$$\eta^+ = \frac{f^2}{\rho}\left(1+\frac{L}{2f}\right) = \frac{L^2}{2\rho}\kappa(2\kappa+1), \qquad \eta^- = \frac{f^2}{\rho}\left(1-\frac{L}{2f}\right) = \frac{L^2}{2\rho}\kappa(2\kappa-1).$$

The phase advance per cell $\varphi$ obeys $\sin(\varphi/2) = 1/\kappa$ (stated on the chromaticity slide through $\tan(\varphi/2) = 1/\sqrt{\kappa^2-1}$) [alpha_c_tutorial p. 24]. For 90 deg, $\kappa=\sqrt2$, $\eta^+ = 2.71L^2/\rho$, $\eta^- = 1.29L^2/\rho$ (arithmetic on the source page) [alpha_c_tutorial p. 10]. Larger $\kappa$ (weaker focusing, smaller phase advance) gives larger dispersion.

Note (not in source): the two forms agree. With $L_c = 2L$, $\phi_c = 2L/\rho$ and $\kappa = 1/\sin(\mu_c/2)$, $\eta^+ = \frac{L_c\phi_c}{8}(2\kappa^2+\kappa) = L_c\phi_c\frac{1+\frac12\sin\frac{\mu_c}{2}}{4\sin^2\frac{\mu_c}{2}}$, which is Wei's $D^+$. The thin-lens beta values are $\beta^\pm = L\kappa(\kappa\pm1)/\sqrt{\kappa^2-1}$ (given on the alpha_c source page as a note, not on the slides); with $L_c = 2L$ this is Wei's $\beta^+/L_c = (1+\sin\frac{\mu_c}{2})/\sin\mu_c$.

**Natural chromaticity of a thin-lens FODO cell** [alpha_c_tutorial p. 24]:

$$\xi_{x0} = -\frac{1}{4\pi}\left(\beta^+ - \beta^-\right)\int k\,ds\ \text{(half cell)}, \qquad \xi_{x0,\rm cell} = -\frac{1}{\pi}\frac{1}{\sqrt{\kappa^2-1}} = -\frac{1}{\pi}\tan\frac{\varphi_x}{2}.$$

A 90 deg FODO cell has $\xi = -1/\pi$ per cell. A ring of $N$ identical cells has $N$ times the per-cell value (note on the source page).

Note (not in source): per-cell natural chromaticity $-\tan(\mu/2)/\pi$ is $-0.184$ at 60 deg, $-0.247$ at 75.6 deg, $-0.318$ at 90 deg; the ratio of chromaticity to the tune contribution of the cell ($\mu/2\pi$) is $-1.10$, $-1.18$, $-1.27$. This is the "natural chromaticity of magnitude near the tune" quoted by Wei [wei_ring_design/01_p001-028 p. 26].

**J-PARC RCS FODO ("DOFO") cells with missing bends.** Element order of one superperiod (from the magnet-arrangement figure): insertion QDX, QFL, QDL, QFM, QDL, QFL, QDX; arc QDX, BM, QFN, BM, QDN, QFX, QDN, BM, QFN, BM, QDX (arc centre), BM, QFN, BM, QDN, QFX, QDN, BM, QFN, BM, QDX; seven quadrupole families QFN, QDN, QFX, QDX, QFL, QDL, QFM [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 120]. Cell lengths read from the optics figure: arc module (QDX to QDX) about 35.5 m made of cells of about 13.2, 9.5 (missing bend) and 12.8 m; insertion about 44.7 m with quadrupole centre spacings about 6.4, 8.0, 8.0 m; free drift between insertion quadrupoles about 7 m [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 121, p. 142]. Lattice functions (read from figure, approx.) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 121]:

| location | $\beta_x$ (m) | $\beta_y$ (m) | $\eta_x$ (m) |
|---|---|---|---|
| QDX (arc end) | 5.4-5.8 | 19-21 | 0 |
| QFN | 21.0-21.2 | 4.1-4.5 | 0.8-0.9 |
| QDN | 2.4-5.4 | 18.6-20.7 | 2.2-2.3 |
| missing-bend cell centre | 13.5-13.7 | 6.2 | 5.45-5.46 (table 5.555) |
| QDX (arc centre) | 2.9 | 19.9 | 0 |
| QFL (insertion) | 23.6-23.7 | 3.6-3.8 | 0 |
| QDL (insertion) | 4.5 | 25.5 | 0 |
| QFM (insertion centre) | 28.6 | 4.3 | 0 |

Table values at the operating point (6.68, 6.27): max $\beta_x/\beta_y$ 26.3 / 26.3 m in both arc and insertion; max $\eta$ 5.555 m in the arc, 0 in the insertions; natural chromaticity $-8.5/-8.8$; $\gamma_t = 9.14$, $\alpha = 0.012$ [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 122]. The figures show about 28.6 to 30 m at QFM, more than the table; the source does not explain the difference (the figures may be for another tune) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 121, p. 149].

**Nagaitsev-Lebedev RCS: 102 deg separated-function FODO** [nagaitsev_lebdev_rcs p. 3-5]. 2 to 8 GeV, 10 Hz, 553.2 m (MI/6), racetrack with two 7-cell dispersion-free straights and two 180 deg arcs; 66 cells of 8.38232 m (periodic equivalent), constant quadrupole-centre spacing around the ring except the injection region; tunes (18.42, 18.44); kinetic transition energy 13.3 GeV; 100 dipoles (0.87375 T at 8 GeV, 2.13216 m, $\rho = 33.9$ m), 130 quadrupoles (p. 4; 132 on p. 26). The FODO with missing dipoles was chosen as "a natural choice": modest magnet and chamber requirements and strongly suppressed nonlinear resonances. F and D quadrupoles have the same strength and are powered in series with the dipoles on one 10 Hz resonant circuit; tune and optics corrections come from trim coils on each quadrupole. Strong focusing gives a small beam, small dispersion and little difference between horizontal and vertical envelopes [nagaitsev_lebdev_rcs p. 3, p. 4].

Cell at 8 GeV, element by element (S = exit position) [nagaitsev_lebdev_rcs p. 5]:

| element | S (cm) | L (cm) | B (kG) | G (kG/cm) | S'' (kG/cm$^2$) |
|---|---|---|---|---|---|
| qF | 65.9 | 65.9 | 0 | 1.7675 | 0 |
| drift | 85.9 | 20 | | | |
| sF (corrector package) | 105.9 | 20 | 0 | 0 | 0.185 |
| drift | 135.9 | 30 | | | |
| bend | 349.116 | 213.216 | 8.7375 | 0 | 0 |
| drift | 419.116 | 70 | | | |
| qD | 485.016 | 65.9 | 0 | $-1.7634$ | 0 |
| drift | 505.016 | 20 | | | |
| sD | 525.016 | 20 | 0 | 0 | $-0.324$ |
| drift | 555.016 | 30 | | | |
| bend | 768.232 | 213.216 | 8.7375 | 0 | 0 |
| drift | 838.232 | 70 | | | |

Read from figure: regular cells $\beta_{max}$ about 14.5 to 15 m, $\beta_{min}$ about 1.8 to 2 m in both planes; arc dispersion maxima about 0.60 m, minima about 0.27 m [nagaitsev_lebdev_rcs p. 4].

Note (not in source): thin-lens check with Wei's formula at $\mu = 102°$, $L_c = 8.382$ m: $\sin\mu = 0.978$, $\sin(\mu/2) = 0.777$; $\beta_+ = 8.382\times1.777/0.978 = 15.2$ m, $\beta_- = 8.382\times0.223/0.978 = 1.91$ m. With $\varphi_c = 2\times62.83$ mrad, $D_+ = 8.382\times0.1257\times(1+0.389)/(4\times0.604) = 0.61$ m. Both agree with the figure. So 102 deg is above Wei's usual 60 to 90 deg range and above Tang's 90 deg ceiling; the gain is a lower $D$ and $\alpha_c$ (higher $\gamma_t$) at the cost of a slightly higher $\beta_+$ than the 75.6 deg optimum ($\beta_+/L_c$ = 1.82 vs 1.67).

Note (not in source): the quadrupole gradient in SI is 17.675 T/m, $k_1 = 17.675/29.65 = 0.596$ m$^{-2}$ at 8 GeV ($B\rho = 29.65$ T m).

**Main Injector: 90 deg separated-function FODO with two dipoles per half-cell.** The standard cell is a FODO like the Main Ring's but with two dipoles between quadrupoles instead of four, at the Main Ring interelement spacings, so the half-cell is about half as long: 17.2886 m quadrupole spacing, full cell 34.5772 m [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, p. 14]. 90 deg per cell gives $\beta_{max} = 58$ m and $\eta_{max} = 1.9$ m in the cells, against 110 m and 6.6 m in the Main Ring; the beam size from emittance is 70 % of the Main Ring's and from momentum spread a factor 3 smaller [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 14, p. 18] (Table 1-1 prints $\beta_{max}$ = 57 m [p. 9]). Dipoles 6.096 m (arc) and 4.064 m (suppressor) magnetic length, built curved because the sagitta in a 6 m dipole is 16 mm; 1.72 T at 150 GeV, 0.10 T at 8.9 GeV/c [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, p. 14, p. 26].

Note (not in source, arithmetic on the source page): thin-lens check with half-cell $L = 17.2886$ m, $\mu = 90$ deg: $\beta_{max} = 2L(1+\sin45°)/\sin90° = 59.0$ m, $\beta_{min} = 10.1$ m; with $\theta = 0.0417$ rad per half-cell, $\eta_{max} = L\theta(1+\frac12\sin45°)/\sin^245° = 1.95$ m. Both agree with the source.

One arc cell from the MAD 8 printout (values at element exits; $D_x$ magnitude; the full table is on `reference_lattices.md`) [main_injector_1994/12_appendix_lattice_files p. 509]:

| element | s (m) | $\beta_x$ (m) | $\beta_y$ (m) | $\lvert D_x\rvert$ (m) | $\mu_x$ ($2\pi$) | $\mu_y$ ($2\pi$) |
|---|---|---|---|---|---|---|
| F quadrupole centre M_628 | 345.771 | 58.329 | 10.403 | 1.850 | 2.922 | 2.811 |
| first dipole exit | 354.236 | 26.509 | 26.475 | 1.275 | 2.956 | 2.898 |
| second dipole exit | 360.691 | 12.147 | 50.824 | 0.954 | 3.014 | 2.926 |
| D quadrupole centre M_629 | 363.060 | 9.916 | 59.616 | 0.883 | 3.050 | 2.933 |
| F quadrupole centre M_630 | 380.348 | 57.353 | 10.767 | 1.809 | 3.178 | 3.052 |

Cell phase advance 0.256 / 0.241 ($2\pi$), arc mean over 11 cells 0.2546 / 0.2439 (derived on the source page) [main_injector_1994/12_appendix_lattice_files p. 509, p. 511, p. 514]. Bend per arc half-cell 0.041703 rad [p. 531]. Element-exit spacings in the half-cell (derived on the source page): quadrupole centre to sextupole exit 1.668 m, sextupole to octupole exit 0.242 m, octupole exit to first dipole exit 6.555 m, dipole exit to dipole exit 6.455 m, second dipole exit to corrector exit 1.137 m, corrector exit to quadrupole centre 1.232 m [p. 509]. A sextupole sits next to every quadrupole and an octupole in many half-cells [p. 509]. The arc betas are not exactly periodic: $\beta_y$ at D-quadrupole centres falls from 63.078 m to 60.674 m along the 38-half-cell arc; $\beta_x$ at F centres lies between 55.86 and 60.00 m [p. 511-517].

Note (not in source): $\beta_{max}/L_c = 58/34.58 = 1.68$, the thin-lens FODO value at 90 deg (1.707); $\beta_{max}$ per half-cell 3.4 to 3.6. The MI shows that the rule "peak beta about $1.7L_c$" holds in a real ring of 104 cells.

### 2.2 Doublet cell

- Doublet and triplet lattices give long uninterrupted straights for injection and collimation, and vacuum chambers with fewer segments and joints [wei_ring_design/01_p001-028 p. 6].
- SNS hybrid: FODO arcs (4 cells per arc) with doublet straights, fourfold symmetry, tunes (6.23, 6.20). It combines the robustness and ease of correction of FODO with the long doublet drift (12.5 m). Arcs and straights are matched for maximum transverse acceptance. Each dipole is centred between two quadrupoles to maximize the vertical acceptance of the dipoles [wei_ring_design/01_p001-028 p. 6, p. 9, p. 20]. Optics of one SNS superperiod (read from figure, approx.): in the doublet straight $\beta_x$ peaks about 28 m at the doublets, about 11 m between them, 2.3 m at mid-straight; $\beta_y$ 13 to 15 m in the straight, about 7 m minimum; in the FODO arc both planes oscillate between about 2.3 and 13 m; $D_x$ peaks about 3.9 m in the arc, zero in the straight [wei_ring_design/01_p001-028 p. 9]. Reversing the quadrupole polarities is an alternative; the peak dispersion then rises by about 10 % [wei_ring_design/01_p001-028 p. 9].
- The doublet straight costs peak beta: SNS reaches about 28 m in the doublet straight against about 13 m in the FODO arc (read from figure) [wei_ring_design/01_p001-028 p. 9].

- Tang: doublets give long drifts with small betas [tang_ring_design p. 5]. Uniform focusing is useful for beam matching when space charge dominates [tang_ring_design p. 5].

**PD2 doublet cell (474.2 m, 8 GeV).** Reasons for a doublet instead of PD1's singlet (FODO): fewer dipoles (dipole ends take a large part of the drift space) and fewer quadrupole families [protondriver2_2002/01_ch01-03_layout_optics p. 11]. Cell = 10.777 m, 44 cells (15 per arc, 7 per straight); in each cell QD (1.126 m) and QF (1.262 m) on the main bus at $\mp10.02$ T/m with 0.47 m between them, plus a pair of 0.20 m independently powered trim quadrupoles 0.19 m outside the doublet; about 7.1 m of free space per cell, holding dipoles in the arcs and injection, extraction and RF hardware in the straights; BPMs, correctors and dampers must fit in what remains [protondriver2_2002/01_ch01-03_layout_optics p. 25]. Arc and straight cells are identical except for the dipoles, so only four main-bus magnet types exist (QF, QD, long dipole B1 5.646 m, short dipole B2 1.188 m, both 1.49 T); this matches arcs and straights reasonably while minimizing the number of magnet lengths [protondriver2_2002/01_ch01-03_layout_optics p. 26, p. 27]. Space use: dipoles 26.32 % of the circumference, main quadrupoles 22.16 %, sextupoles 2.53 %, trims 2.02 %, free 222.728 m [protondriver2_2002/01_ch01-03_layout_optics p. 26, p. 27].

Phase advance per cell: arc average $(96°, 72°)$; straight cell $(96°, 0.96\times72° = 69.1°)$, the difference being the missing dipole edge focusing [protondriver2_2002/01_ch01-03_layout_optics p. 25, p. 26]. Straight cell periodic functions (read from figure): $\beta_x$ 4.2 m at cell start, peak 15.4 m in QF, minimum about 4.0 m; $\beta_y$ 16 m at cell start, peak 17.7 m in QD, minimum about 5.8 m [protondriver2_2002/01_ch01-03_layout_optics p. 26]. Ring: max $\beta_x$ 15.14 m, max $\beta_y$ 20.33 m, min 4.105 / 4.57 m, max $D_x$ 2.52 m [protondriver2_2002/01_ch01-03_layout_optics p. 19]. Element-by-element sequence (reconstructed on the source page and checked there with transfer matrices): see `reference_lattices.md`.

Note (not in source): from the straight-cell numbers above, across the 7 m drift $\beta_x$ falls from about 15 m (QF end) to about 4 m and $\beta_y$ rises from about 6 m to about 16 m (QD end): in a doublet cell each end of the long drift has one plane near its maximum. PD2's largest $\beta_y$ (20.3 m) is higher than the straight-cell value (17.7 m) because of the vertical beta wave from dipole edge focusing in the arcs [protondriver2_2002/01_ch01-03_layout_optics p. 28].

**Chou 2 to 8 GeV RCS: 90 deg doublet cells with missing-dipole modules** [chou_rcs p. 1, p. 2]. 505.294 m (Debuncher enclosure, triangular), $h = 90$, repetition rate not given. 48 identical doublet cells of 10.527 m, 90 deg / 90 deg per cell; one dipole type (24 x 5.2 m, 1.5 T at 8 GeV, full gap 7.5 cm) and one quadrupole type (96 x 1.238 m, 10.26 T/m; QF and QD identical). Free space: 7.55 m x 24, 1.18 m x 48, 0.50 m x 48. $\beta_x/\beta_y$ max 15.6 / 16.2 m, $D_{max}$ 2.4 m, $\gamma_t = 18.6$, $\xi_x/\xi_y = -15.1/-15.5$, tunes (11.98, 12.21), dynamic aperture 350 $\pi$ (units not printed); at $\pm1$ % momentum: $\Delta\nu < 0.005$, $\Delta\beta < 0.4$ m, $\Delta D < 0.14$ m, $\Delta\gamma_t < 0.4$; space-charge tune shift 0.15 at injection (intensity not given). Third-order resonance cancelled by the sextupole phase arrangement. "Low beta functions (16 m)".

Note (not in source): the source gives no element sequence. The counts fit exactly if each cell is Q (1.238) + 0.50 + Q (1.238) + [1.17548 + B (5.2) + 1.17548] or + [7.55096 drift]; $48\times10.52696 = 505.294$ m. Each dipole bends 15 deg, $\rho = 19.863$ m, which gives 1.493 T at 8 GeV kinetic ($B\rho = 29.65$ T m), consistent with 1.5 T. The longest free drift (7.55 m) is below the 8 m injection requirement. Thin-lens FODO at 90 deg and $L_c = 10.527$ m would give $\beta_+ = 10.527\times1.707/1 = 18.0$ m; the doublet's 16 m is lower, but the doublet cell is not a symmetric FODO, so the comparison is indicative only.

### 2.3 Triplet cell

- ESS accumulator ring (superperiodicity 3, triplets, 1.334 GeV): each superperiod is an achromatic arc of 5 dipoles between two long dispersion-free straights with triplets (reading of the drawing by the source page author) [wei_ring_design/01_p001-028 p. 8]. Optics (read from figure, approx.): superperiod 73.3 m; $\beta_V$ peaks about 24.5 m, $\beta_H$ peaks about 19 m; minimum about 2.5 m in both planes; at mid-straight $\beta_H \approx 11.7$ m, $\beta_V \approx 13.7$ m; $D_H$ zero in the straights, largest about 6.2 m in the arc [wei_ring_design/01_p001-028 p. 8].

- Tang: a triplet is an enhanced doublet; it can give similar betas or double waists in long drifts. Triplet arcs suppress dispersion with a symmetric lattice [tang_ring_design p. 5]. At CSNS the triplet gave long drifts with small betas, which reduced the cost of injection, extraction, collimation, dipoles and RF cavities [tang_ring_design p. 5]. Triplet rings: CSNS, ESS, AUSTRON [tang_ring_design p. 5].
- CSNS RCS (1.6 GeV, fourfold triplet lattice, superperiod about 57 m) optics (read from figure, approx.) [tang_ring_design p. 6]: one plane (red, $\beta_y$) peaks about 26.5 m at the end triplets and about 24 m in the arc triplets, minimum about 4.8 m; the other plane (black, $\beta_x$) peaks about 11 m, minimum about 3.2 m; at mid long straight both betas are about 6 m; $D_x$ zero in the straights, peaks about 3.85 m in the arc. The arc is dipole, triplet, dipole repeated (four dipoles between the end triplets; reading of the schematic by the source page author).

**Eldred-Valishev RCS: achromatic FODO arcs bookended by triplets** [eldred_valishev_rcs p. 18, p. 19]. 600 m, 8 superperiods, bend radius 35 m, max beta 13 m in the arcs and 30 m in the straights, max dispersion 1.2 m, insertion lengths per superperiod 6.5, 2 x 4.4, 2 x 2.4, 2 x 1.3 m, tunes (16.8, 17.9), linear chromaticity $-24.5$, transition energy 12.5 GeV (Table 1 says 13 GeV). Read from the superperiod figure (about 74.3 m plotted): straight triplet (Q$-$, Q+, Q$-$, short quadrupoles 0.2 to 0.45 m), a long large-aperture Q+ (about 1.4 m), a matching Q$-$, then an arc of 7 FODO cells (about 5.8 to 6.0 m per cell, 14 dipoles of about 1.8 m and 15 quadrupoles of 0.25 to 0.55 m), mirror symmetric. Betas (read from figure): mid-straight $\beta_x \approx 26.5$, $\beta_y \approx 12.4$ m; peaks about 27 m at the triplet; arc maxima 10.6 to 11.6 m, minima down to 1.1 to 1.2 m, not periodic cell to cell (beta beat inside the arc); $\eta_x$ zero outside the arc, peaks 1.0 m, the whole arc being one achromat. Rules stated:
- In a FODO cell the peak beta is proportional to the cell length, so many alternating quadrupoles minimize beta. Splitting the achromatic arcs into many FODO bends also minimizes the momentum compaction (avoids transition). Maximize the bend radius within the circumference to lower $\chi$ (eddy heating) and $\alpha_c$ [eldred_valishev_rcs p. 18].
- Large-aperture quadrupoles in the straights must be longer to keep the same field; beam pipe 5 cm diameter in arcs, 7.6 cm in straights; sextupoles in the FODO arcs at high dispersion with suitable phase advances [eldred_valishev_rcs p. 18].

### 2.4 Double-bend achromat (DBA) and other achromatic cells

No primary source gives thin-lens DBA formulas. The only DBA lattice in the references is Padidar's integrable-optics RCS cell; the optimization method itself is in `lattice_optimization_and_madx_validation.md`.

**Padidar et al. integrable RCS cell** [padidar_lattice_optimization p. 3-9, p. 16]. About 1 to 8 GeV, $C = 637.047$ m (fixed, to fill the Main Injector), repetition rate not given. 12 identical cells (going to 12 improved integrable-optics performance with intense space charge by more than a factor of 2). Each cell (about 53.09 m) is two DBA arcs separating two dispersion-free straights of unequal length: the centre "RF straight" (RF, injection chicane, extraction septa, collimators; a quadrupole doublet carries the beam through it) and the outer "nonlinear insert" straight (at least a triplet is needed to match into it with $\beta_x = \beta_y$; a fourth quadrupole gives extra freedom). Each achromatic arc is a quadrupole triplet between two dipoles. Half-cell order: (NL insert, Q1, Q2, Q3, Q4, D1, Q5, Q6, Q7, D2, Q8, Q9, RF insert).

Engineering constraints used [padidar_lattice_optimization p. 4, p. 7, p. 8, p. 9]:
- $\rho\ge21.2$ m (1.4 T at 8 GeV, comparable to Main Injector dipoles at 120 GeV); dipole bend at most 0.2 rad each; lengths $\le5$ m.
- $|K_1|\le1.2$ m$^{-2}$ (pole radius and pole field comparable to Main Injector magnets at 120 GeV). Note (not in source, arithmetic on the source page): 35.6 T/m at 8 GeV.
- At least 0.2 m between magnetic elements (copper coil winding and vacuum flanges).
- RF straight 6 to 7.5 m (3 to 3.75 m per half-cell); NL straight at least 2 m.
- $\alpha_c\le5.5\times10^{-3}$, "necessary to avoid a loss of longitudinal focusing when accelerating the beam from about 1 GeV to about 8 GeV"; $|D_x|\le10^{-3}$ in the RF straight, $\le10^{-5}$ in the NL insert.

Optimized cell $x_b$ (read from figure): quadrupoles 0.75 to 1.2 m, $|K_1|$ 0.57 to 0.82 m$^{-2}$; dipoles 2.94 m; peak beta reduced from 29.91 m (starting lattice) to 17.80 m (printed); $\beta_x$ about 17 to 17.9 m over the RF straight; dispersion peaks about 0.37 m and is positive everywhere in the arc; RF straight 7.4 m, NL straight 4.3 m. The peak beta was limited by the NL-insert dispersion, the T-insert phase advance and tune-matching constraints, and by a trade between peak $\beta_y$ in the bend section and in the inner doublet; "a redesign of the achromatic bend may allow for smaller peak beta functions" [padidar_lattice_optimization p. 16, p. 18, p. 19]. Peak beta may be allowed higher over a contiguous section (e.g. inner doublets and RF section) by a larger aperture there, at higher cost and lower field [padidar_lattice_optimization p. 19]. Element tolerances of about $10^{-3}$ to $10^{-4}$ relative are enough [padidar_lattice_optimization p. 17, p. 18].

Note (not in source, arithmetic on the source page): two 2.94 m dipoles bending $\pi/24$ each give $\rho = 22.5$ m and 1.32 T at 8 GeV; total dipole length 141 m.

### 2.5 Combined-function cells (existing Booster)

The full existing lattice and its magnets are on `existing_booster_lattice_and_magnets.md`. Key facts for comparison:

- 474.2 m (24 periods of 19.75845 m), 96 combined-function magnets (48 F, 48 D, 10 ft long), no superperiod; each period F, D, 6 m straight, D, F with a 1.2 m straight between the F magnets and 0.5 m F-D gaps. Element sequence of one period from the mid-F straight (SYNCH model): 0.6 m drift, F (2.889612 m), 0.5 m, D (2.889612 m), 6.0 m straight, D, 0.5 m, F, 0.6 m; thin edge-focusing kicks at each magnet end from the parallel laminations [booster_1973/01_p001-053 p. 10, p. 14].
- Gradients $k = (1/B_0)dB/dx$ = 2.20 m$^{-1}$ (F) and $-2.76$ m$^{-1}$ (D); field at 8 GeV 7.2588 kG (F) and 6.1727 kG (D); most focusing comes from the wedge-shaped pole gap; a small sextupole component in the pole shape and special end laminations reduce the momentum dependence of the tune [booster_1973/01_p001-053 p. 11, p. 14]. Note (not in source, arithmetic on the source page): MAD-X $K_1 = B'/B\rho$ = +0.0542 m$^{-2}$ (F), $-0.0577$ m$^{-2}$ (D).
- Lattice functions: $\beta_x$ 33.66 m (mid-F) to 6.12 m (mid-straight); $\beta_y$ 20.46 m (D ends) to 5.27 m (mid-F); $D_x$ 3.189 m (mid-F) to 1.841 m (long straight); phase advance per period 0.27916 and 0.28333 (x $2\pi$); tunes 6.7 / 6.8; $\gamma_t = 5.446$ (transition at about 4.2 GeV kinetic, arithmetic on the source page) [booster_1973/01_p001-053 p. 10, p. 11, p. 14].
- Note (not in source): phase advance per period 100.5 deg (x) and 102.0 deg (y). In the Wei FODO formula at 100.5 deg and $L_c = 19.76$ m, $\beta^+ = 19.76\times(1+0.769)/0.983 = 35.6$ m, close to the actual 33.7 m. The large peak beta comes from the long period (19.76 m), not from the phase advance.
- The 6 m straights have non-zero dispersion (1.84 m) and hold the RF cavities, injection and extraction [booster_1973/01_p001-053 p. 10, p. 14]; PD2 lists RF in dispersive regions and the large lattice functions (max $\beta$ 33.7 m, max $D$ 3.2 m) among the present Booster's problems [protondriver2_2002/01_ch01-03_layout_optics p. 12].
- Working point rule used in 1973: no second- or third-order structure resonances near the working diamond; a fourth-order structure resonance on the integer boundary at $\nu = 6$; tunes split to avoid coupling because multiturn injection makes the horizontal emittance larger than the vertical [booster_1973/01_p001-053 p. 10].
- Wei's preference for separated-function magnets (independent steering and focusing, multi-family quadrupoles) [wei_ring_design/01_p001-028 p. 5, p. 20] is against this cell type; all RCS designs in the references for the replacement (PD2, Nagaitsev-Lebedev, Chou, Eldred-Valishev, Padidar) are separated function.

### 2.6 Comparison of cells in the reference machines

One row per machine. Energies kinetic; "fig" = read from a figure (approximate); "n.g." = not given in the source pages. Cell length is the repeating focusing period in the arc.

| machine | energy (GeV) | C (m) | rep. rate (Hz) | S | cell type | cell (m) | $\mu$ per cell (deg, x/y) | tunes | $\beta_{x}/\beta_{y}$ max (m) | $D_{max}$ (m) | $\gamma_t$ | origin |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Fermilab Booster (1973) | 0.2 to 8 (now 0.4) | 474.2 | 15 | 24 | combined-function FDOODF | 19.758 | 100.5 / 102.0 | 6.7 / 6.8 | 33.66 / 20.46 | 3.19 | 5.446 | [booster_1973/01_p001-053 p. 7, p. 14]; [booster_rookie_book/02_p047-086 p. 49] |
| PD2 baseline | 0.6 to 8 | 474.2 | 15 | 2 | doublet, achromatic 3-cell modules | 10.777 | 96 / 72 (arc avg.) | 11.747 / 8.684 | 15.14 / 20.33 | 2.52 | 13.8 | [protondriver2_2002/01_ch01-03_layout_optics p. 19, p. 25]; rate [eldred_valishev_rcs p. 7] |
| PD2 missing-magnet alt. | same | 474.2 | 15 | 2 | doublet, missing magnet | n.g. | 90 / 90 | n.g. | 19.2 / 20.7 (table); 26 / 30 (text) | 4.33 (table); 3 (text) | 12.35 | [protondriver2_2002/01_ch01-03_layout_optics p. 40, p. 42] |
| PD2 imaginary-$\gamma_t$ triangle | same | n.g. | 15 | n.g. (triangle) | n.g. | n.g. | 90 / 90 | n.g. | 41.4 / 36.1 | 3.8 ($|D|$) | imaginary | [protondriver2_2002/01_ch01-03_layout_optics p. 40, p. 42] |
| Nagaitsev-Lebedev RCS | 2 to 8 | 553.2 | 10 | 2 (racetrack) | separated FODO, missing dipole | 8.382 | 102 | 18.42 / 18.44 | about 15 regular (fig); about 40 at injection (fig) | 0.6 (fig) | 15.17 (13.3 GeV kin.) | [nagaitsev_lebdev_rcs p. 3, p. 4, p. 5] |
| Chou RCS | 2 to 8 | 505.294 | n.g. | 3 | doublet, 3-cell missing-dipole module | 10.527 | 90 / 90 | 11.98 / 12.21 | 15.6 / 16.2 | 2.4 | 18.6 | [chou_rcs p. 2] |
| Eldred-Valishev RCS | 1 to 11 | 600 | 15 | 8 | FODO arc + triplet straights | about 5.9 (fig) | n.g. | 16.8 / 17.9 | 13 arc, 30 straight (table); 12, 27 (fig) | 1.2 (table); 1.0 (fig) | 12.5 GeV transition energy (13 GeV in Table 1) | [eldred_valishev_rcs p. 7, p. 19] |
| Padidar integrable RCS | about 1 to 8 | 637.05 | n.g. | 12 | DBA arcs, doublet and triplet straights | 53.09 | n.g. ($\nu_x=\nu_y$) | n.g. | 17.80 (both) | 0.37 (fig) | constraint $\alpha_c\le5.5\times10^{-3}$ | [padidar_lattice_optimization p. 3, p. 9, p. 16] |
| J-PARC 3-GeV RCS | 0.4 to 3 | 348.333 | 25 | 3 | FODO, missing-bend 3-cell modules | about 9.5 to 13.2 (fig) | n.g. | 6.68 / 6.27 | 26.3 / 26.3 (table); 28.6 to 30 (fig) | 5.555 | 9.14 (8.95 on p. 778; 9.17 on p. 47) | [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 122]; [jparc_tdr/12_ch10a_parameter_list p. 738, p. 740]; [jparc_tdr/13_ch10b_parameter_list p. 778]; [jparc_tdr/01_ch1_overview_and_contents p. 47] |
| J-PARC 50-GeV MR | 3 to 50 | 1567.5 | 0.3 | 3 | FODO, missing-bend 3-cell modules | about 17 | 90 (270 per module) | 22.33 / 22.28 (also 22.25 / 22.23) | 35.0 / 35.7 arc; 34.4 / 33.4 insertion | 3.0 | imaginary ($\alpha = -0.001$) | [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 236, p. 238]; [jparc_tdr/13_ch10b_parameter_list p. 766, p. 769, p. 778] |
| SNS accumulator | 1 | 248 | n.g. | 4 | FODO arcs + doublet straights | n.g. | n.g. | 6.23 / 6.20 | about 28 straight, 13 arc (fig) | about 3.9 (fig) | n.g. | [wei_ring_design/01_p001-028 p. 6, p. 9] |
| ESS accumulator (design) | 1.334 | about 220 (mean radius 35 m) | n.g. | 3 | triplet | n.g. | n.g. | 4.19 / 4.31 | about 19 / 24.5 (fig) | about 6.2 (fig) | n.g. | [wei_ring_design/01_p001-028 p. 8, p. 10, p. 19] |
| Fermilab Main Injector | 8.9 to 150 GeV/c (8.0 to 149 kin.) | 3319.419 | cycle 1.47 to 4 s | 2 | separated FODO, missing-dipole straights, 3/4-length suppressor cells | 34.577 | 90 (arc mean 91.7 / 87.8, MAD) | 26.425 / 25.415 | 57 (table), 58 (text); 60.00 / 63.08 (MAD) | 1.9 (text); 1.972 (MAD) | 21.8 (table); 21.60 (MAD) | [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, p. 14, p. 21]; [main_injector_1994/12_appendix_lattice_files p. 529] |
| CSNS RCS | 1.6 (top) | n.g. | n.g. | 4 | triplet | about 57 (superperiod) | n.g. | n.g. | about 11 / 26.5 (fig) | about 3.85 (fig) | n.g. | [tang_ring_design p. 6] |

Note (not in source): ESS circumference $2\pi\times35 = 220$ m. Nagaitsev-Lebedev $\gamma_t = 1 + 13.3/0.93827 = 15.17$. Eldred-Valishev $\gamma_t$ = 14.3 if 12.5 GeV is kinetic, 13.3 if total.

Note (not in source), what the table shows:
- The rings designed for 8 GeV without transition crossing (PD2, Nagaitsev-Lebedev, Chou, Padidar) all keep $\beta_{max}$ between about 15 and 21 m in the regular cells, with cells of 8.4 to 10.8 m, against 33.7 m in the existing Booster with 19.8 m periods.
- High $\gamma_t$ goes with high tunes: 11.7 to 18.4 for $\gamma_t$ 13.8 to 18.6, against 6.7 for $\gamma_t = 5.4$.
- Long dispersion-free straights for injection raise the local peak beta (Nagaitsev-Lebedev about 40 m, Eldred-Valishev 30 m, J-PARC RCS 26 to 30 m, SNS about 28 m).
- Missing-magnet or imaginary-$\gamma_t$ variants raise $\beta_{max}$ and $D_{max}$ (PD2 alternatives, J-PARC MR).
- The Main Injector is the counter-example to the straight-section rule: its straights are arc cells without dipoles, so they do not raise $\beta$: the straight quadrupoles have about 10 / 54 to 63 m, the same as the arc, and the ring maximum (63.08 m, $\beta_y$ at M_113, an arc D quadrupole 5 half-cells after a suppressor) is about 5 % above the typical arc value, a residual beat [main_injector_1994/12_appendix_lattice_files p. 507, p. 508, p. 512]. Its $\gamma_t/\nu_x = 21.6/26.4 = 0.82$ is the plain-FODO relation $\gamma_t\approx\nu_x$; the MI crosses transition.

## 3. Choice of phase advance per cell

- Wei: FODO $\mu_c$ between 60 and 90 deg per cell; $\beta^+/L_c$ is smallest at 75.6 deg ($\mu_c/2\pi = 0.21$) [wei_ring_design/01_p001-028 p. 7]. Larger $\mu_c$ lowers the dispersion ($D^+/(L_c\phi_c)$ from 1.25 at 60 deg to 0.68 at 90 deg) but raises $\beta^+/\beta^-$ (3.0 to 5.8), i.e. more halo generation and more modulated beam size.
- Tang: keep the phase advance per period below 90 deg for any focusing structure; this is more important with strong space charge [tang_ring_design p. 6]. The source does not state the mechanism; it cites its ref. [36].

- PD2 (5 three-cell modules per arc) [protondriver2_2002/01_ch01-03_layout_optics p. 25, p. 40, p. 41]:
  - With 5 modules per arc the module phase advance must be $(m_x\pi/5, m_y\pi/5)$ with integer $m$. Zero dispersion in the straights needs $m_x$ even and each module a first-order achromat.
  - $m_x = 8$ (96 deg per cell) puts $\gamma_t$ comfortably above the energy reach ($\gamma_t = 13.8$); $m_x = 6$ (72 deg per cell) gives insufficient horizontal focusing (the context is $\gamma_t$).
  - A horizontal phase advance close to 90 deg per cell is convenient for injection and extraction.
  - $(96°, 60°)$ per cell ($\Delta\psi_y = \pi$ per module) was used for much of the study, but with parallel-face dipoles the vertical edge focusing put the module on the half-integer stop band: either vertically unstable or $\beta_y$ not matched into the straights. Avoid a module phase advance of $\pi$ in a plane with edge focusing.
  - Chosen: $(8\pi/5, 6\pi/5)$ per module, $(8\pi, 6\pi)$ per arc, arc transparent in both planes. Penalty: $\nu_x + 2\nu_y = 29$ is driven when the superperiodicity is broken.
  - Not studied: $(8\pi/5, 7\pi/5)$ per module; the resonance of concern would be $2\nu_x + 2\nu_y = 44$, which with 44 cells and space-charge driving "could be ominous".
  - PD1 used 4 modules per arc with $(3\pi/2, 3\pi/2)$ per module (90 deg per cell).
- Alternative PD2 lattices with $(90°, 90°)$ per cell: missing-magnet racetrack and imaginary-$\gamma_t$ triangle (numbers in Section 2.6) [protondriver2_2002/01_ch01-03_layout_optics p. 40].

- Chou: 90 deg in both planes per cell (270 deg per 3-cell module) chosen so the missing-dipole module is achromatic and sextupole pairs two modules apart are at odd-$\pi$ separation; 90/60 deg would also work [chou_rcs p. 1].
- J-PARC MR: 270 deg per module (90 deg per cell) horizontally, so 8 modules make the arc transparent; vertically 270 deg preferred for sextupole cancellation, down to 200 deg possible [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 237].
- Nagaitsev-Lebedev: 102 deg per FODO cell, which keeps the dispersion (0.6 m) and $\alpha_c$ low ($\gamma_t$ = 15.2) [nagaitsev_lebdev_rcs p. 3, p. 4].
- Main Injector: 90 deg per cell, chosen for small $\beta$ and low dispersion [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 14]. Other uses of the 90 deg cell in the MI: dipoles can be placed by measured strength in local two-bumps, one strong and one weak 360 deg apart or two strong (or two weak) 180 deg apart [main_injector_1994/04_ch3.1a_magnets p. 165]; strong or weak quadrupoles paired exactly one FODO cell apart reduce the beta beat further [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 30, p. 31]; harmonic trim quadrupoles of opposite polarity at odd multiples of 90 deg keep the wanted harmonic and cancel the zeroth [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 106, p. 107]; one BPM per quadrupole gives about 4 BPMs per betatron wavelength per plane [main_injector_1994/09_ch3.6_instrumentation p. 342]. The 8 GeV transfer line also uses 90 deg cells (0.250 / 0.252 per 30.02 m cell) and 84 deg cells in its reverse-bend section [main_injector_1994/12_appendix_lattice_files p. 536; main_injector_1994/02_sec2.4_beamlines_transfers p. 54].
- Note (not in source): the phase advance per cell and the number of cells per arc are tied by the achromat condition (arc phase $2\pi n$, or module phase such that the module is an achromat); this, more than $\beta^+$, fixes the phase advance in all the 8 GeV designs in the references.

## 4. Dispersion: propagation, periodic solution, beam size

### 4.1 Definition and 3x3 matrices

Horizontal motion with momentum error $\delta = \Delta p/p_0$, keeping the lowest momentum-dependent term: $x'' + (k_0 + 1/\rho_0^2)x = \delta/\rho_0(s)$ [alpha_c_tutorial p. 3]. General solution $x(s) = C(s)x_0 + S(s)x_0' + \delta D(s)$, with $C, S$ the cosine-like and sine-like trajectories and the dispersion function [alpha_c_tutorial p. 4]

$$D(s) = \int_0^s\frac{1}{\rho(\tilde s)}\left[S(s)C(\tilde s) - C(s)S(\tilde s)\right]d\tilde s.$$

Motion splits into betatron and dispersive parts, $x = x_\beta + \delta D$. Propagation with 3x3 matrices [alpha_c_tutorial p. 4, p. 9]:

$$\begin{pmatrix}D(s)\\D'(s)\\1\end{pmatrix} = \begin{pmatrix}C&S&D\\C'&S'&D'\\0&0&1\end{pmatrix}\begin{pmatrix}D(s_0)\\D'(s_0)\\1\end{pmatrix}.$$

Sector bend of angle $\theta = s/\rho_0$ [alpha_c_tutorial p. 7]:

$$\mathcal{M}_{s,\rho} = \begin{pmatrix}\cos\theta & \rho_0\sin\theta & \rho_0(1-\cos\theta)\\ -\frac{1}{\rho_0}\sin\theta & \cos\theta & \sin\theta\\ 0&0&1\end{pmatrix}.$$

Drift of length $l$: $\begin{pmatrix}1&l&0\\0&1&0\\0&0&1\end{pmatrix}$ (the slide prints 1 in place of $l$); thin quadrupole of focal length $f$ (positive when focusing): $\begin{pmatrix}1&0&0\\-1/f&1&0\\0&0&1\end{pmatrix}$ [alpha_c_tutorial p. 7, p. 8]. Bends are the only source of dispersion; quadrupoles and drifts change $D$ but do not create it [alpha_c_tutorial p. 8].

Bending radius and quadrupole strength from fields [alpha_c_tutorial p. 6, p. 18]: $1/\rho\,[\mathrm{m^{-1}}] = 0.3\,B[\mathrm T]/cp[\mathrm{GeV}]$, $k\,[\mathrm{m^{-2}}] = 0.3\,(\partial B/\partial x)[\mathrm{T/m}]/cp[\mathrm{GeV}]$.

### 4.2 Periodic dispersion

$\eta'' + K\eta = 1/\rho$, periodic solution [alpha_c_tutorial p. 11]:

$$\eta(s) = \frac{\sqrt{\beta(s)}}{2\sin\pi\nu}\int_s^{s+L_p}\frac{\sqrt{\beta(\sigma)}}{\rho(\sigma)}\cos\nu\left[\varphi(s)-\varphi(\sigma)+\pi\right]d\sigma,$$

$L_p$ the period length, $\nu$ the tune; the betatron phase $\varphi$ is normalized to advance $2\pi$ per period (note on the source page, not stated on the slide). The $1/\sin\pi\nu$ factor shows that the dispersion grows without bound as the horizontal tune approaches an integer.

### 4.3 Beam size with momentum spread

$$\sigma_u(s) = \sqrt{\epsilon_u\beta(s) + \eta^2(s)\sigma_\delta^2}, \qquad \sigma_{u'}(s) = \sqrt{\epsilon_u\gamma_u(s) + \eta'^2(s)\sigma_\delta^2}$$

[alpha_c_tutorial p. 11]. Example on the slide: $\beta_x = 20$ m, $\beta_y = 10$ m, $D = 8$ m, $\epsilon = 1$ mm mrad, $\sigma_\delta = 0.0007$ gives $\sigma_x = 7.2$ mm and $\sigma_y = 3.2$ mm (arithmetic on the source page): the dispersion term is larger than the betatron term there [alpha_c_tutorial p. 12]. So peak dispersion matters for the aperture as much as peak beta.

## 5. Achromats and dispersion suppressors

### 5.0 Achromat condition

If $D = D' = 0$ at some point, $D = 0$ everywhere downstream up to the next bend; such a section is achromatic [alpha_c_tutorial p. 13]. Writing $D(s)$ through the integrals

$$I_c = \int_0^s\frac{C(\tilde s)}{\rho_0(\tilde s)}d\tilde s, \qquad I_s = \int_0^s\frac{S(\tilde s)}{\rho_0(\tilde s)}d\tilde s,$$

$D(s) = S(s)I_c - C(s)I_s$ (the slide prints the opposite overall sign), the condition for a bending section that starts with $D = D' = 0$ to end with $D = D' = 0$ is $I_c = I_s = 0$ [alpha_c_tutorial p. 13]. A FODO section with bends and 360 deg total horizontal phase advance satisfies it [alpha_c_tutorial p. 14]. The example plotted (identified by the source page author as four FODO cells of about 7 m, about 90 deg each): $\beta_x$ between 2.0 and 11.0 m; $D$ zero with zero slope at both ends, peaks 3.2 m at the second and third F quadrupoles, 1.9 m between them (read from figure) [alpha_c_tutorial p. 14].

Note (not in source): in normalized coordinates each thin bend kicks the dispersion vector $(D/\sqrt\beta,\ \alpha D/\sqrt\beta + \sqrt\beta D')$ by $\sqrt\beta\,\theta$ in the angle direction; for identical cells the kicks of $N$ cells cancel when $N\mu = 2\pi n$ and $\mu \neq 2\pi n'$, which is the content of $I_c = I_s = 0$ for identical cells. The arc-level statement in the sources is given in 5.1 (Wei, method 1) and 5.2 (Proton Driver II).

### 5.1 Methods listed by Wei

[wei_ring_design/01_p001-028 p. 7]:

1. **Arc phase advance an integer multiple of $2\pi$.** If the total horizontal phase advance of each arc is $2\pi n$, the dispersion outside the arc is zero. Advantage: compact arc, no dispersive half-cells. Disadvantage: the peak dispersion inside the arc is higher than the matched (periodic) value. SNS is the example (4 FODO cells per arc).
2. **Half-field (missing-bend) suppressor.** Halving the bend strength launches a dispersion oscillation around half of the matched value. With arc phase advance $\mu_c$ per cell the dispersion is suppressed after $\pi/\mu_c$ FODO cells; for $\mu_c = \pi/2$, two cells. The half-field kick can be made with half-field dipoles or by leaving out the dipole in one of the two half-cells. The second option gives the longest usable dispersion-free drift and avoids a second dipole type (Cho et al. 1996). In the schematic (Fig. 13) each of the two suppressor cells has one full dipole and one empty half-cell; the dipole is in the half-cell after the F quadrupole (read from figure) [wei_ring_design/01_p001-028 p. 7, p. 9]. A worked example of the half-bend method in a 90 deg FODO channel (the MI 8 GeV line) is in 5.9; the MI ring uses a variant with 3/4-length half-cells bending 2/3 as much (5.8).

- Tang: FODO arcs use the half-field method or the full $2\pi$ phase-advance method depending on the number of cells; triplet arcs use a symmetric lattice [tang_ring_design p. 5].

### 5.2 Achromatic modules and transparent arcs (PD2)

- Each PD2 arc = 5 modules of 3 doublet cells. The two outer cells hold a long dipole (5.646 m, 16.2 deg), the central cell a short one (1.188 m, 3.4 deg); the dipole lengths are chosen to make the module a first-order achromat, which zeroes the dispersion between modules [protondriver2_2002/01_ch01-03_layout_optics p. 25].
- Arc phase advance $(8\pi, 6\pi)$: to first order the arc 4x4 transfer matrix is the identity, so it preserves all lattice functions across the straights, including zero dispersion. Because the arcs are transparent, the periodic functions of the straight cell are the actual functions in the straights [protondriver2_2002/01_ch01-03_layout_optics p. 25, p. 26].
- Conditions for 5 modules per arc: module phase $(m_x\pi/5, m_y\pi/5)$; $m_x$ even; each module a first-order achromat (otherwise the arc dispersion is not periodic across module boundaries) [protondriver2_2002/01_ch01-03_layout_optics p. 40].
- Module dispersion (read from figure): 0 for the first 4.5 m, rises through B1 to about 0.8 m, peaks about 2.5 m just after the second QF, about 1.7 to 1.8 m at B2, returns to 0 at the end of the last B1 [protondriver2_2002/01_ch01-03_layout_optics p. 26]. The arc is 5 arches of dispersion, one per module, each peaking at 2.5 to 2.6 m [protondriver2_2002/01_ch01-03_layout_optics p. 28]. Matrix check on the source page: module $R_{16} = 0.009$ m, $R_{26} = 0.0023$, max $D$ 2.52 m.
- Two design choices for the match between arcs and straights: (a) main-bus quadrupoles match arcs and straights automatically, trims only for small perturbations; (b) trims control the arc functions even in the base configuration. PD2 chose (a) [protondriver2_2002/01_ch01-03_layout_optics p. 41].
- Edge focusing: dipoles curved to the orbit but with parallel end faces (rectangular bends) add vertical edge focusing that must be included; the vertical beta wave it causes is confined to the arcs by arc transparency ($\beta_y$ peaks 17 to 20 m in the arc against about 17.5 m in the straight) [protondriver2_2002/01_ch01-03_layout_optics p. 24, p. 28]. In a "tuned configuration" (straight-section trims moving tunes to 11.880, 8.850) the vertical beta wave moved from the arcs to the straights [protondriver2_2002/01_ch01-03_layout_optics p. 28].

### 5.3 Missing-magnet module (PD2 alternative)

Removing the short dipole from the central cell gives more free space and removes about 40 % of the momentum compaction; lengths and strengths are adjusted so the module stays a linear achromat; only one quadrupole and one dipole type. Not pursued because max $D \approx 3$ m, $\beta_{x,max}\approx26$ m, $\beta_{y,max}\approx30$ m were too large for $40\pi$ mm mrad at injection [protondriver2_2002/01_ch01-03_layout_optics p. 42]. The table of alternatives lists different numbers for the missing-magnet racetrack (90/90 deg cells, 4 modules per arc, 6 cells per straight): max $\beta$ (19.2, 20.7) m, max $D_x$ 4.33 m, $\alpha = 0.0066$, $\gamma_t = 12.35$ [protondriver2_2002/01_ch01-03_layout_optics p. 40]. The source does not say whether text and table describe different versions.

### 5.4 Missing-bend arc modules (J-PARC RCS)

- Each J-PARC RCS arc module (3 FODO cells) has its middle cell without dipoles; the horizontal dispersion is largest there (5.555 m), and the dispersion returns to zero at the module ends (reading of the figure on the source page; the source itself only states that the insertions are dispersion-free) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119, p. 121]. Putting the dispersion maximum where there are no dipoles raises $\gamma_t$ (to 9.14, $\alpha = 0.012$) "compared to normal FODO lattices for an easier RF operation" [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119]. For $\gamma_t$ limits see `transition_free_lattices.md`.
- The missing-bend cell holds the chromaticity sextupoles and the longitudinal primary collimator; $\beta_x$ is kept low there (about 13.5 m against 21 m at the arc QF) for effective momentum collimation [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119, p. 121].

### 5.5 Transparent arcs of missing-bend modules (J-PARC MR)

- Module = 3 FODO cells starting with a QD; the centre cell has no bends; the centre QF is split with a focusing sextupole between the halves. Element order read from the drawing: [QD B QF B] [QD O (QF SF QF) O] [QD B QF B] QD, bends about 5.9 m, quadrupoles about 2 m, module about 51 m; the dispersion peaks at the module centre (+2.5 m periodic) and is negative at both module ends (about $-0.45$ to $-0.56$ m at the bends) "with appropriate phase advance" [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 236].
- Horizontal phase advance 270 deg per module; 8 modules per 120 deg arc give $8\times270° = 6\times360°$, so the arc is transparent (identity) and no dispersion leaks out; eight modules at 270 deg also cancel the nonlinearity of the chromaticity sextupoles [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 237]. With the arc entered at $\eta = \eta' = 0$ the dispersion beats around the periodic solution: peaks 2.1, 3.0, 3.0, 2.1 m and minima down to $-1.25$ m, returning to zero after 4 modules (read from figure; $4\times270° = 3\times360°$, arithmetic on the source page). The beating arc peak (3.0 m) is higher than the periodic module value (2.5 m), and no separate suppressor is needed [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 238].
- Vertical phase advance about 270 deg per module is preferred for the sextupoles, but may go down to 200 deg, since the vertical arc phase is not constrained; 270 deg in both planes puts the tunes close to the coupling resonance $\nu_x - \nu_y = 0$ [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 237].
- The dispersion is modulated with missing bends rather than with $\beta_x$ modulation, to avoid a larger beam size, at the cost of a slightly longer ring [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 233]. Note (not in source): removing bends from one cell in three raises the field needed in the remaining bends by 3/2 for the same bend length per cell; this matters for the 1.4 T limit (point made on the source page).

### 5.6 Missing-dipole suppressor in a racetrack (Nagaitsev-Lebedev)

26 cells per 180 deg arc (52 dipole slots) with 50 dipoles: one empty dipole slot at each arc end suppresses the dispersion; the straights (7 cells each) have zero dispersion; the dispersion is zero over the first about 60 m and returns to zero at the end of the half ring (read from figure) [nagaitsev_lebdev_rcs p. 3, p. 4]. (Slot count is arithmetic in the source page: 66 cells $-$ 14 straight cells = 52 arc cells, 104 slots, 100 dipoles.) Zero dispersion in the straights also handles synchro-betatron resonances at the RF cavities [nagaitsev_lebdev_rcs p. 3].

### 5.7 Chou: the three-cell missing-dipole module

- Two equal bends separated by 180 deg in betatron phase form an achromatic bend. With 90 deg cells, the module (cell + bend, cell without bend, cell + bend) is achromatic: zero dispersion in and out. It puts the bends where the dispersion is low and the dispersion peak in the cell without bend [chou_rcs p. 1].
- Any number of modules can be chained without dispersion suppressors; non-bend cells are automatically matched (same optics as the arc cells) and can be inserted to form straights; this design uses 4 modules per arc ($4\times270° = 6\pi$, so the arc closes) and 4 non-bend cells per straight, 3 periods [chou_rcs p. 1, p. 2].
- The high-dispersion non-bend cells hold sextupoles, correctors and collimators [chou_rcs p. 1].
- The modular design can be used for rings of other sizes and shapes (racetrack, rectangular) [chou_rcs p. 2].
- Note (not in source, arithmetic on the source page): $\alpha_c = 1/18.6^2 = 2.89\times10^{-3}$, so the dispersion averaged over the dipoles is $\alpha_cC/2\pi = 0.232$ m against the 2.4 m peak in the non-bend cell. This is how the module keeps $\gamma_t$ high without negative dispersion.
- Compare J-PARC MR (5.5): same idea of a 3-cell module with the centre cell unbent at 270 deg per module, but J-PARC MR tunes the module to give negative dispersion at the bends and imaginary $\gamma_t$; Chou keeps the dispersion positive and $\gamma_t$ real and high.

### 5.8 Main Injector: dispersion suppressors of 3/4-length half-cells

- Two cell types: normal FODO half-cells of 17.2886 m and dispersion-suppressor FODO half-cells of 12.9665 m with shorter dipoles that match the horizontal dispersion to zero in the straights; 72 normal cells (54 in arcs, 18 within straights) and 32 suppressor cells (full cells) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, p. 14]. Arc dipoles 216 x 6.096 m, suppressor dipoles 128 x 4.064 m (2/3 the length) [p. 9, p. 26].
- From the survey (derived on the source page): the suppressor half-cell is 0.7500 of the arc half-cell and bends 0.027802 rad against 0.041703 rad, i.e. 2/3 as much; each straight is bordered on both sides by 4 suppressor half-cells [main_injector_1994/12_appendix_lattice_files p. 530, p. 531]. Between some pairs of straights the "arc" is only 2 arc half-cells long, giving the sequence straight, 4 suppressor half-cells, 2 arc half-cells, 4 suppressor half-cells, straight [main_injector_1994/12_appendix_lattice_files p. 530-532].
- One suppressor (RF straight to the first short arc), at quadrupole centres [main_injector_1994/12_appendix_lattice_files p. 507]:

| marker | s (m) | $\beta_x$ (m) | $\alpha_x$ | $\beta_y$ (m) | $\lvert D_x\rvert$ (m) | $\mu_x$ ($2\pi$) | $\mu_y$ ($2\pi$) |
|---|---|---|---|---|---|---|---|
| M_609 (straight end, D quad) | 69.155 | 9.756 | 0.023 | 62.618 | 0.054 | 0.509 | 0.489 |
| M_610 | 82.121 | 42.741 | 0.243 | 8.524 | 0.257 | 0.618 | 0.584 |
| M_611 | 95.087 | 6.033 | $-0.035$ | 29.844 | 0.472 | 0.767 | 0.735 |
| M_612 | 108.054 | 45.728 | $-0.241$ | 8.531 | 1.648 | 0.909 | 0.886 |
| M_613 (arc start, D quad) | 121.020 | 9.732 | 0.047 | 62.621 | 0.877 | 1.014 | 0.981 |

  Phase advance over the four suppressor half-cells 0.505 / 0.492 ($2\pi$), i.e. about 180 deg in both planes; $D_x$ goes from the straight value to the arc value at a D quadrupole (0.883 m at M_629); $\alpha_x\ne0$ at the suppressor quadrupoles, so the suppressor optics is matched, not periodic (all derived on the source page). Other suppressors differ: one reaches the ring's lowest $\beta_x$ (5.623 m), another the lowest $\beta_y$ (5.754 m) [main_injector_1994/12_appendix_lattice_files p. 508, p. 517].
- Lattice-function plot over one normal cell, two suppressor cells, three straight half-cells, two suppressor cells, one normal cell (read from figure, approx.): in the suppressor $\beta$ peaks about 44 m and 31 m with a minimum about 6 m; $\eta_x$ about 1.65 m early in the suppressor, about 0.1 m by its end; in the straight $\eta_x\approx0$ and the peak $\beta$ equals that of the normal cells; the dispersion pattern on the two sides of the straight is not mirror-symmetric (1.65 m peak on one side, 0.9 m on the other), not explained in the source [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 16].
- Quadrupole bussing: three quadrupole lengths, 2.13 m in the normal cells, 2.95 m in the suppressor cells, 2.54 m at the boundary between the two, chosen so that all quadrupoles run on the two main busses [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 18]. The integrated strengths are in the ratio 2.1336 : 2.5433 : 2.9530 m; all three types share one lamination (pole radius 41.74 mm, 19.6 T/m) so that they saturate identically; the match between lengths is exact at only one current and was set at 120 GeV/c (about 2900 A, 15.7 T/m), the most sensitive operating point; a systematic deviation of 10 parts in $10^4$ of the long magnets changes $\beta$ and $D$ insignificantly, 25 parts in $10^4$ is noticeable but tolerable [main_injector_1994/05_ch3.1b_magnets p. 185, p. 187, p. 188]. The length mismatch between short and long quadrupoles adds less than 2 % beta beat [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 28]. The new (longer) quadrupoles carry 16-turn trim coils for $\pm1$ % gradient adjustment, not for regular use but for a more precise match between arcs and dispersionless straights and for diagnostics [main_injector_1994/05_ch3.1b_magnets p. 185, p. 187].
- Note (not in source): the suppressor quadrupoles are 2.95/2.13 = 1.38 times stronger in integrated gradient than the arc quadrupoles, in half-cells 0.75 as long; with $KL$ scaled by 1.38 and $L$ by 0.75, the thin-lens $f/L$ ratio is $1/(1.38\times0.75) = 0.97$ of the arc value, so the suppressor cell has nearly the arc phase advance per cell while bending 2/3 as much. This is how the MI keeps one pair of busses for all quadrupoles.
- Note (not in source): for a 474.2 m ring the same construction (straights = arc cells without dipoles; suppressors of shorter cells with shorter dipoles; three quadrupole lengths on two busses) keeps $\beta$ in the straights at the arc value, which is what requirement 10 asks. It does not raise $\gamma_t$; the MI has $\gamma_t = 21.6$ at $\nu_x = 26.4$.

### 5.9 Half-bend dispersion suppression in the 8 GeV transfer line (worked example)

The MAD printout of the electromagnet version of the Booster-to-MI line (May 1994) shows Wei's half-field method in a 90 deg FODO channel of 30.02 m cells (0.250 / 0.252 per cell) [main_injector_1994/12_appendix_lattice_files p. 536, p. 538]:
- With two B2 dipoles per half-cell the dispersion is periodic, 3.11 to 3.13 m at F and 1.50 to 1.51 m at D quadrupoles; $\beta$ 50.7 m maximum, 8.8 m minimum in both planes.
- In each section of 8 half-cells with one B2 per half-cell (half the bend), $D_x$ goes from 3.115 m to zero in the middle (0.001 m at Q826, $-0.013$ m at Q840) and back to 3.115 m at its end. Note (not in source): zero after 4 half-cells = 2 cells = $\pi/\mu_c$ cells at 90 deg, as Wei's rule states (Section 5.1).
- Q810 to Q818: 8 half-cells with one B2 each, the first 4 bending one way and the next 4 the other; $D_x$ goes from $-3.114$ m through 0 at Q814 to $+3.114$ m.
- The final match (individually powered quadrupoles) brings $D_x$ from 1.487 m to 0.448 m and one 2.286 m trim dipole (A0) removes the rest (0.006 m).

The December 1996 permanent-magnet version of the line notes that its regular and suppressor cells are not perfectly matched (space made for diagnostics), so the dispersion never reaches exactly zero (0.12 to 3.71 m in the arc), judged acceptable; six quadrupoles in the vertical drop give about 360 deg of vertical phase advance so that the vertical dogleg is achromatic (maximum $D_y$ 1.20 m) [main_injector_1994/02_sec2.4_beamlines_transfers p. 51, p. 54].

## 6. Dispersion-free straight sections: uses and matching

### 6.1 Uses

- Dispersion-free regions simplify injection, extraction, RF and transverse collimation because horizontal and longitudinal motion decouple [wei_ring_design/01_p001-028 p. 7].
- RF in $D = 0$ straights avoids synchro-betatron coupling (PD2) [protondriver2_2002/01_ch01-03_layout_optics p. 23].
- Momentum collimation wants high dispersion; transverse collimation dispersion-free [wei_ring_design/01_p001-028 p. 12; tang_ring_design p. 19].

### 6.2 Optics wanted in each straight (PD2 rules)

[protondriver2_2002/01_ch01-03_layout_optics p. 23, p. 24]
- Injection: beam size at the foil large enough to keep the foil temperature down, but large beta increases emittance growth from multiple scattering; compromise $\beta_x\approx\beta_y\approx10$ m. The foil can sit between the F and D quadrupoles of a doublet. A defocusing quadrupole upstream of the foil separates injected and circulating beams at the injection Lambertson; a focusing quadrupole downstream separates the H0 beam from the circulating beam at the entrance of the neutral dump. The drifts between neighbouring doublets must hold H- injection and H0 dumping. Phase advance between the first and last painting kickers close to 180 deg, to limit kicker strength.
- Extraction: phase advance between kickers and septa and the lattice functions at the extraction devices chosen to limit magnet demands; the extraction channel must accept at least twice the 95 % emittance ($40\pi$ mm mrad normalized), so no halo is scraped in any extraction magnet. Wei: kicker-to-septum phase advance optimum $\pi/2$; kick $\langle\theta_{kick}\rangle\approx x_{sep}/(\langle\sqrt{\beta_{kick}}\sin\Delta\mu\rangle\sqrt{\beta_{sep}})$ [wei_ring_design/01_p001-028 p. 18, p. 19], so large beta at kicker and septum lowers the kick. Main Injector: injection kickers 90 deg downstream of the Lambertson, at least 135 deg per straight (Section 6.4).
- RF: reuse of Booster cavities (2.35 m each); at least 21 needed (49.35 m); with at least 7.05 m between quadrupoles, three cavities fit in one straight cell.
- Collimation: large beta and dispersion at the primary collimators; phase advance over the collimation system at least 180 deg in both planes.

Details on each function are on the neighbour pages: `injection_straight_and_h_minus_injection.md`, `extraction_and_downstream_requirements.md`, `rf_acceleration_and_ramp.md`, `collimation_and_beam_loss.md`.

### 6.3 Matching a straight to the arcs

- PD2: identical cells in arcs and straights; transparent arcs (identity matrix) make the straight-cell periodic solution the actual solution; matching is automatic with the main bus [protondriver2_2002/01_ch01-03_layout_optics p. 25, p. 26, p. 41].
- SNS: FODO arcs matched to doublet straights for maximum transverse acceptance [wei_ring_design/01_p001-028 p. 6].

- J-PARC MR insertion (about 116 m): 3 regular FODO cells (about 16.6 m per cell, $\beta$ 6 to 27 m in both planes) plus matching sections at both ends. The regular cells fine-tune the total tune with their phase advance and hold the collimation system (regular beta and zero dispersion). The matching sections match the regular cells to the arc and provide long half-cells (about 10.5 to 11 m between quadrupole centres, read from figure) for the septa of injection, abort and extraction, and one short half-cell (about 4 m) where $\beta_x$ is largest (about 37 m) with $\alpha_x\approx0$, used for the electrostatic septum. 4 arc and 7 insertion quadrupole families, 11 in total [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 237, p. 238].
- J-PARC RCS insertion (about 44.7 m between arc QDX): QDX, QFL, QDL, QFM, QDL, QFL, QDX with about 7 m free drifts; injection chicane in one quadrupole-to-quadrupole drift (about 6.9 m), painting bumps outside the quadrupoles; extraction kickers in the first two half-cells and septa in the third; peak beta in the insertion 24 to 30 m [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 121, p. 142, p. 149, p. 153-155].

- Eldred-Valishev injection straight: large beta at the foil to reduce foil heating (beta product $\beta_x\beta_y$ = 320 m$^2$ in their RCS against 124 m$^2$ for PIP-II Booster injection), unless laser stripping is used; at least $2\pi/3$ phase advance between the foil and the first arc, with two-stage scattering collimators there and main collimation after the arc; foil at the centre of a four-bump; H0/unstripped beam to a dump downstream [eldred_valishev_rcs p. 18, p. 22, p. 25]. This conflicts with minimizing peak beta [eldred_valishev_rcs p. 18] (point made on the source page). Contrast: PD2 chose $\beta_x\approx\beta_y\approx10$ m (product about 100 m$^2$) as a compromise between foil temperature and scattering [protondriver2_2002/01_ch01-03_layout_optics p. 23].

- Nagaitsev-Lebedev injection insertion: the optics of seven half-cells near the injection point is modified, with two quadrupole doublets (Q3-Q4, Q5-Q6, about 1.5 m between centres) replacing six FODO quadrupoles, leaving a 10.43 m drift between Q4 and Q5 for the 3-dipole chicane, foil and septum. This raises $\sqrt{\beta_x\beta_y}$ at the foil from 5.5 m (plain FODO) to 20.5 m and lowers foil heating by more than an order of magnitude; the betas peak at about 40 m in the doublets (read from figure, possibly clipped). Q3 to Q6 and Q11 to Q14 have 45 mm instead of 25 mm aperture radius, longer but with the same integrated strength. The chicane causes a $\pm5$ % vertical beta wave, corrected with trim quadrupoles. Extraction (two kickers between Q10 and Q12, Lambertson between Q13 and Q14) sits in the same straight downstream of the collimators [nagaitsev_lebdev_rcs p. 3, p. 4, p. 15, p. 16, p. 22].
- Nagaitsev-Lebedev rule: if such large beta values were used in the arcs, the transition energy would fall inside the energy range regardless of cell type (FODO, doublet, triplet), and the beam pipe size and its eddy-current heating would grow [nagaitsev_lebdev_rcs p. 3].

### 6.4 Main Injector straights: arc cells without dipoles

- Construction: straights of 3, 4 or 8 half-cells, made by omitting the dipoles while keeping the 17.29 m quadrupole spacing, bordered by 4 suppressor half-cells on each side; all straights are dispersion matched to the cells [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 18; main_injector_1994/12_appendix_lattice_files p. 530-532]. As in PD2 and Chou (identical cells), no separate matching section is needed and $\beta$ stays at the arc value.
- Optics at the straight quadrupoles (MAD printout): $\beta$ about 10 m in one plane and 54 to 63 m in the other, $|D_x|\le0.098$ m. Short straight M_619 to M_622: $\beta_x/\beta_y$ = 10.46/54.65, 58.70/10.65, 9.66/62.51, 57.16/10.68 m; $\mu_x$ from 1.781 to 2.165 ($2\pi$), i.e. 138 deg over 3 half-cells; $\mu_y$ 1.711 to 2.072, 130 deg [main_injector_1994/12_appendix_lattice_files p. 508]. Note (not in source): a 3-half-cell straight of 90 deg cells gives 135 deg, so the shortest MI straight just meets the "at least 135 deg" rule below; the source does not say whether the rule set the straight length or the reverse.
- Phase-advance rule: at least 135 deg of phase advance in each straight gives space for kickers and septa in the same straight, which the Main Ring lacked [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 18].
- Injection at MI-10 (December 1996 version of section 2.4.1): horizontal Lambertson (rolled about 2.5 deg), injected beam at about 35 mrad to clear Q100, vertical kick 1.03 mrad from 3 kicker modules placed 90 deg downstream of the Lambertson, upstream of Q103; circulating beam displaced 12 mm down at injection [main_injector_1994/02_sec2.4_beamlines_transfers p. 59]. Quadrupole Q101, next to the injection Lambertson, is rolled 90 deg to give enough vertical aperture for the injected beam ($\pm6$ cm good field vertically) [main_injector_1994/05_ch3.1b_magnets p. 187; main_injector_1994/02_sec2.4_beamlines_transfers p. 59].
- Slow extraction in MI-52: three electrostatic septum modules downstream of the kickers, 70.1 deg in betatron phase upstream of the first Lambertson [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 106].
- Local orbit bumps to clear the Lambertson septa put the beam off-centre in quadrupoles; with measured quadrupole multipoles versus position, the 8.9 GeV dynamic aperture starts to shrink for bumps larger than 25 mm (at $\beta$ = 70 m), and about 25 mm is expected to be needed; DA about 129 $\pi$ mm mrad at 0 mm, 136 at 10 and 20 mm, 128 at 25 mm, 112 at 30 mm (read from figure) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 29, p. 39].
- Scrapers are placed in the 8 GeV line, not in the ring, because the MI dispersion is low [main_injector_1994/09_ch3.6_instrumentation p. 362]. Note (not in source): a low-dispersion lattice has no good place for momentum collimation; see `collimation_and_beam_loss.md`.
- The 8 GeV line ends at P8_GEV with $\beta_x = 10.0$ m, $\beta_y = 60.0$ m, $\alpha = 0$, $D = 0.005$ m, which resembles the ring optics at a vertically focusing quadrupole in a straight; the Booster end of the same line starts at $\beta_x = 6.270$ m, $\alpha_x = 0.174$, $D_x = -1.841$ m, $D_x' = 0.087$, $\beta_y = 20.060$ m, $\alpha_y = 0.050$ (the present Booster's extraction optics) [main_injector_1994/12_appendix_lattice_files p. 535, p. 538]. A replacement ring that keeps the line must deliver these or rematch the first quadrupoles (see `extraction_and_downstream_requirements.md`).

## 7. Momentum compaction from the lattice (short; see neighbour pages)

This page only states how the lattice choices on this page change the momentum compaction. Definitions and the crossing problem are in `transition_energy_and_momentum_compaction.md`; constructions that avoid transition are in `transition_free_lattices.md`.

- Newly designed rings usually avoid transition by the choice of injection and extraction energies, or by a lattice that puts negative dispersion in the bends [wei_ring_design/01_p001-028 p. 18].
- Two ways to make $\alpha_c$ small or negative: the harmonic approach (raise a higher Fourier component of the dispersion; KAON factory rings had the horizontal tune just below the number of superperiods; cost: large dispersion oscillations and no dispersion-free sections), and the modular approach (supercells with missing dipoles so the bends sit at negative dispersion; cost: usually many quadrupole families; J-PARC 50 GeV arc is the example) [wei_ring_design/01_p001-028 p. 7, p. 8].

- Momentum compaction from the dispersion in the bends: $\alpha_c = \frac{1}{L_0}\oint\frac{D(s)}{\rho(s)}ds$, $\gamma_t = 1/\sqrt{\alpha_c}$ [alpha_c_tutorial p. 16]. Only the dispersion inside dipoles counts. Staying below transition up to 8 GeV with real $\gamma_t$ needs $\gamma_t > 9.53$, i.e. $\alpha_c < 0.0110$ (arithmetic on the source page) [alpha_c_tutorial p. 16].
- Tang: below about 5 GeV maximum energy, put $\gamma_t$ outside the energy range; above, use an imaginary-$\gamma_t$ lattice. $\gamma_t$ should be significantly larger than the extraction energy to give enough longitudinal acceptance [tang_ring_design p. 6, p. 7].

- Harmonic form of the momentum compaction (J-PARC MR, eq. 1) [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 232, p. 233]:
  $$\alpha = \frac{1}{\gamma_t^2} = \frac{1}{C}\oint\frac{\eta}{\rho}ds = \frac{\nu_x^3}{R}\sum_{n=-\infty}^{\infty}\frac{|a_n|^2}{\nu_x^2 - n^2}, \qquad a_n = \frac{1}{2\pi}\int_0^{2\pi}\frac{\beta_x^{3/2}}{\rho}e^{-in\phi}d\phi,$$
  $\phi$ the normalized betatron phase (0 to $2\pi$ around the ring; not defined in the source). A harmonic $n > \nu_x$ of $\beta_x^{3/2}/\rho$ gives a negative contribution. In a regular FODO ring $\gamma_t\approx\nu_x$; J-PARC MR ($\nu_x\approx22$) would cross transition at 50 GeV ($\gamma = 54.3$) [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 232].
- Note (not in source): for $\gamma_t \approx \nu_x$ to stay above 9.53, a plain FODO 474.2 m ring needs $\nu_x$ well above 9.5, or one of the methods of `transition_free_lattices.md`. PD2 reaches $\gamma_t = 13.8$ at $\nu_x = 11.75$ with achromatic modules [protondriver2_2002/01_ch01-03_layout_optics p. 19, p. 29]; J-PARC RCS reaches 9.14 at $\nu_x = 6.68$ with missing bends [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 122]; the existing Booster has 5.45 at 6.7 [protondriver2_2002/01_ch01-03_layout_optics p. 12; wei_ring_design/01_p001-028 p. 10]. The Main Injector (90 deg FODO with dispersion suppressors) has $\alpha_c = 2.143\times10^{-3}$, $\gamma_t = 21.60$ at $\nu_x = 26.425$ (MAD; Table 1-1 prints 21.8), ratio 0.82, and crosses transition [main_injector_1994/12_appendix_lattice_files p. 529; main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9]. Note (not in source, from the source page): the same kind of lattice in a 474 m ring with $\nu_x\approx7$ would have $\gamma_t\approx6$, below 9.53. The MI handles transition with a fast ramp and keeps a $\gamma_t$ jump (pulsed quadrupoles in groups of three focusing quadrupoles 180 deg apart, about 1 unit in about 1 ms) as an option [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 94]; see `transition_energy_and_momentum_compaction.md`.
- Arc quadrupoles as a momentum-compaction knob: J-PARC MR varies $\alpha$ from $-0.0022$ to $+0.0022$ ($\gamma_t$ from $21j$ to 21) with its 4 arc families; the maximum dispersion falls from about 2.6 m at $\alpha = -0.002$ to 1.5 to 1.6 m at $+0.002$, while the maximum betas stay between about 31 and 42 m except at the ends of the range, where $\beta_y$ rises to 47 m or more (read from figures) [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 239, p. 240].

- Costs in peak beta and dispersion of the classical transition-free constructions (full treatment in `transition_free_lattices.md`):
  - Gupta (TRIUMF KAON Factory, 30 GeV): $\gamma_t$ is changed strongly by a harmonic of $\beta^{3/2}/\rho$ at a superperiodicity $S$ close to $\nu_x$, made by trim-quadrupole pairs (modulate $\beta$), missing magnets (modulate $1/\rho$) or a "modulated drift" lattice; the long drifts serve RF, injection and extraction [gupta_transition_design p. 1, p. 3].
  - Teng (1971): $N$ "$\pi$-straight sections" (horizontal matrix $-I$) in a FODO ring drive $\alpha_c$ to zero or negative without reverse bends; drawback: large $\beta$ and very large dispersion at the insertions (about 45 m against 5.3 m in the normal cells of the 400 GeV main ring example), reduced by using more insertions (6 to 9) [teng_transition_design p. 1, p. 12].
  - Trbojevic: negative momentum compaction by placing most dipoles where the normalized dispersion vector is in the $D<0$ half plane; repetitive unit of two 55 deg FODO cells plus a low-beta cell; example 3071 m ring, $\gamma_t = i\,18.27$, $D$ from $-2.7$ to $+2.7$ m, peak $\beta_x = 75$ m, $\beta_y = 78$ m [trbojevic_transition_design p. 1, p. 2, p. 3].
- Nagaitsev-Lebedev: large betas in the arcs would bring transition into the energy range regardless of cell type [nagaitsev_lebdev_rcs p. 3]. Eldred-Valishev: many short FODO cells in achromatic arcs and a large bend radius minimize $\alpha_c$ [eldred_valishev_rcs p. 18]. Both are statements that low arc beta and high $\gamma_t$ go together.

## 8. Tunes and working point

### 8.1 Resonance conditions and strengths

Resonance condition and order [wei_ring_design/01_p001-028 p. 28]:

$$m\nu_x + n\nu_y = k, \qquad l = |m| + |n|,$$

with $m, n, k$ integers; same signs give a sum resonance, opposite signs a difference resonance. Strength of the resonance driven by the $k$-th harmonic of a $2l$-pole error:

$$\kappa = \frac{R_0}{\pi\, 2^l\, m!\, n!}\oint \beta_x^{|m|/2}\beta_y^{|n|/2}K_\perp^{(l)}e^{i\Psi}\,d\theta, \qquad K_\perp^{(l)} = \frac{1}{B_0\rho}\frac{\partial^{(l-1)}B_i}{\partial x^{(l-1)}},$$

$B_i = B_y$ for normal ($n$ even), $B_x$ for skew ($n$ odd) errors; $\theta = s/R$; $\Psi \approx k\theta$ near the resonance. (The source page transcribes the exponents as $|m/2|$, $|n/2|$.) Stop-band width (Schoch 1958; Guignard 1975):

$$\Delta\nu^{(m,n)} = \pm|\kappa|\,\epsilon_x^{|m|/2}\epsilon_y^{|n|/2}\left(\frac{m^2}{\epsilon_x} + \frac{n^2}{\epsilon_y}\right).$$

For systematic errors the major resonances are the structure resonances, with $k$ an integer multiple of the superperiodicity $M$. Correction minimizes $\kappa$ with correctors of the right multipole order placed at azimuths that generate the needed harmonic [wei_ring_design/01_p001-028 p. 28]. Note (not in source): the resonance strength grows as $\beta^{l/2}$ for an $l$-th order resonance, so a lower peak beta at the error sources lowers every resonance strength; this is one reason to minimize peak beta.

Tune shift from a gradient perturbation (Courant and Snyder) [wei_ring_design/01_p001-028 p. 25]:

$$\Delta\nu = -\frac{1}{4\pi}\oint\beta_\perp\,\Delta K_\perp\,ds, \qquad \Delta K_\perp = \frac{\partial B_y/\partial x}{B_0\rho}.$$

(The sign is as printed; with the convention of this page, a focusing $\Delta K>0$ in the plane considered raises the tune: $\Delta\nu = +\frac{1}{4\pi}\oint\beta\,\Delta K\,ds$.)

### 8.2 Rules for the working point

- Choose $(\nu_x, \nu_y)$ to avoid the major linear and nonlinear resonances; the fractional part also affects the transverse instability thresholds [wei_ring_design/01_p001-028 p. 8].
- For decoupled motion use a split-tune working point, the tunes differing by at least half a unit. Splitting by half a unit or more also reduces the effect of systematic skew-quadrupole errors [wei_ring_design/01_p001-028 p. 8, p. 9, p. 22].
- At the design stage keep a tuning range of one unit or more in both planes [wei_ring_design/01_p001-028 p. 9].
- Tunes are often changed during the cycle. ISIS (70 to 800 MeV, 10 ms) uses trim quadrupoles to compensate natural chromaticity and the varying field at injection, to raise the tunes during capture (space charge), to lower them 2 to 4 ms after injection (resistive-wall instability), and to lower them at extraction (coupling resonances). J-PARC 3 GeV plans no dynamic tuning and compensates natural chromaticity with sextupoles. SNS reserves drift space at symmetric locations for future pulsed trim quadrupoles [wei_ring_design/01_p001-028 p. 9, p. 11].
- Space-charge coherent resonance condition (Smith 1963; Sacherer 1968; Baartman 1998): $k/l = \nu_0 - C_l\Delta\nu_{sc}$, with $\nu_0$ the bare tune, $\Delta\nu_{sc}$ the incoherent shift of the rms-equivalent uniform beam, $k$ the harmonic and $l$ the order. Near the half integer ($l=2$) for a round beam with close tunes $C_2 = 1/2$ (symmetric mode) or $3/4$ (antisymmetric mode); with split tunes $C_2 = 5/8$. SNS: $\Delta\nu_{sc}\approx0.15$ gives an effective shift $5\Delta\nu_{sc}/8 = 0.09$ [wei_ring_design/01_p001-028 p. 26].
- SNS tune footprint at the end of injection ($2\times10^{14}$ protons, bare tunes 6.23, 6.20): a narrow band along the diagonal from (6.23, 6.20) down to about (5.99, 6.00), touching the integer lines (read from figure) [wei_ring_design/01_p001-028 p. 25].

**Table: working points for high-intensity operation** (Wei, Table I) [wei_ring_design/01_p001-028 p. 10]

| machine | superperiodicity | $\nu_x$ | $\nu_y$ | protons per pulse |
|---|---|---|---|---|
| AGS | 12 | 8.8 | 8.9 | 7e13 |
| AGS Booster | 6 | 4.8 | 4.9 | 2.3e13 |
| CERN PSB | 16 | 4.28 | 5.56 | 1.3e13 |
| CERN PS | 10 | 6.25 | 6.30 | 3.2e13 |
| CERN SPS | 6 | 26.62 | 26.58 | 4.6e13 |
| FNAL Booster | 24 | 6.7 | 6.8 | 5e12 |
| FNAL MI | 2 | 26.425 | 25.415 | 3e13 |
| IPNS | 6 | 2.20 | 2.32 | 3.5e12 |
| ISIS | 10 | 4.31 | 3.83 | 2.5e13 |
| KEK PSB | 8 | 2.17-2.10 | 2.30-2.40 | 2.4e12 |
| KEK PS | 4 | 7.14-7.16 | 5.24 | 8e12 |
| PSR | 10 | 3.19 | 2.19 | 5e13 |
| U1.5 | 12 | 3.92 | 3.75 | 5e11 |
| U70 | 12 | 9.92 | 9.85 | 1.2e13 |
| ESS (design) | 3 | 4.19 | 4.31 | 2.3e14 |
| J-PARC 3-GeV (design) | 3 | 6.72 | 6.35 | 8.3e13 |
| J-PARC 50-GeV (design) | 3 | 22.4 | 22.25 | 3.3e14 |
| SNS (design) | 4 | 6.23 | 6.20 | 2e14 |

Note (not in source): most rows put the fractional tunes between 0.15 and 0.45, i.e. above the integer and below the half integer, or just below the integer (U70, U1.5, ISIS vertical). Several (AGS, PS, SNS, ESS, U70, J-PARC MR) use nearly equal tunes, contrary to the split-tune rule above.

### 8.3 Tune-shift budget (SNS example)

Wei, Table II: tune shifts of a 2 MW beam in the SNS ring (emittance $120\pi$ µm per plane, $\Delta p/p = \pm0.7$ %) [wei_ring_design/01_p001-028 p. 25]: space charge $-0.2$; chromaticity $\pm0.06$; kinematic nonlinearity ($480\pi$) 0.001; fringe field ($480\pi$) $\pm0.025$; uncompensated ring magnet error $\pm0.02$; compensated ring magnet error $\pm0.002$; fixed injection chicane $\pm0.004$; injection painting bump $\pm0.001$; electron cloud about 0.04.

Space-charge tune shift for a round beam without neutralization [wei_ring_design/01_p001-028 p. 26]: $\Delta\nu_{sc}\approx f_{sc}N_0r_0/(4\pi B_f\epsilon_{rms}\beta^2\gamma^3)$ (printed without minus sign), with $\epsilon_{rms} = \sigma_\perp^2/\beta_\perp$ and the smooth approximation $\beta_\perp\approx R_0/\nu_0$; $f_{sc}=1/2$ (uniform) or 1 (Gaussian); $B_f$ the bunching factor. Target: keep it below about 0.15 by painting; losses appear at 0.25 or more [wei_ring_design/01_p001-028 p. 5]. Full treatment: `space_charge_apertures_and_beam_parameters.md`.

### 8.4 Working point and space charge (Tang)

- Space charge makes crossing some low-order nonlinear resonances unavoidable, but the lattice must avoid crossing low-order structure resonances; place the whole tune footprint (which extends 0.1 to 0.4 below the bare tunes) in a region free of them [tang_ring_design p. 7, p. 8].
- Split tunes suppress the space-charge coupling resonance; close tunes give a large clear area, and the space-charge coupling is then the fourth-order difference resonance $2Q_x - 2Q_y = 0$ (Montague), less important when the two emittances are similar [tang_ring_design p. 7, p. 10].
- The half-integer structure resonance is the most dangerous one for the space-charge tune spread [tang_ring_design p. 9].
- Laslett tune shift $\Delta Q_{x,y} = -N r_c/(2\pi\varepsilon_{x,y}\beta^2\gamma^3B_f)$ ($N$ protons in the ring, $r_c = 1.53\times10^{-18}$ m, $\varepsilon$ unnormalized emittance in m rad, $B_f$ bunching factor). Values reached: about $-0.3$ or less for 100 to 200 kW rings (ISIS, CSNS-I), about $-0.2$ for 0.5 to 1 MW RCS (J-PARC RCS, CSNS-II), $-0.14$ for SNS (1.4 MW), $-0.07$ for ESS (2.5 MW) [tang_ring_design p. 9].
- Bare tunes are often changed during the cycle with fast trim quadrupoles; SNS and CSNS reserve drift space for them, J-PARC RCS was studying them [tang_ring_design p. 7]. Trim quadrupoles also correct gradient errors from uncorrected saturation and can keep the optics ideal in the presence of linear space charge; practised at ISIS [tang_ring_design p. 10].
- SNS simulated footprint: from the working point (6.23, 6.20) down the diagonal to about (6.04, 6.01) at the end of accumulation (1052 turns) (read from figure) [tang_ring_design p. 7].
- Lowering the tune quickly away from the integer suppressed a resistive-wall head-tail instability at ISIS [tang_ring_design p. 11].

### 8.5 PD2 working point, tuning range and resonance analysis

- Base tunes (11.747, 8.684); if the arc-cell phase advance were repeated around the ring they would be (11.73, 8.80); a "tuned configuration" moved them to (11.880, 8.850) with straight-section trims without breaking the superperiodicity [protondriver2_2002/01_ch01-03_layout_optics p. 25, p. 28].
- Tune adjustment: arc quadrupoles keep the module phase advance; straight-section quadrupoles set the working point. Main Injector and Accumulator experience suggests less than $\pm0.3$ tuning range may suffice [protondriver2_2002/01_ch01-03_layout_optics p. 35]. Tune shift of one trim quadrupole: $(\Delta\nu_x, \Delta\nu_y) = \frac{1}{4\pi}\frac{B'l}{B\rho}(\beta_x, \beta_y)$; 1 T/m over 0.2 m at 8 GeV ($B\rho = 29.7$ T m) at $\beta = (14, 16)$ m gives (0.0075, 0.0086); the 14 trims in the straights give $(\pm0.053, \pm0.060)$ per T/m; 1 % gradient change of one main quadrupole gives 0.005, of the 14 main quadrupoles in the straights about $\pm0.07$ [protondriver2_2002/01_ch01-03_layout_optics p. 35].
- Space charge lowers the core tunes; sextupoles give large-amplitude particles slightly higher tunes; the two spread the tunes in opposite directions; the spread is largest at injection [protondriver2_2002/01_ch01-03_layout_optics p. 28, p. 29].
- Resonances near the PD2 working point [protondriver2_2002/01_ch01-03_layout_optics p. 37-39]:
  - $\nu_x - \nu_y = 3$ (linear coupling; see 11.4).
  - $\nu_x + 2\nu_y = 29$ (sextupole-driven, $\delta = 0.12$). Driving term $g = \frac{\sqrt2}{8\pi}\left|\sum\frac{B''l}{B\rho}\sqrt{\beta_x}\beta_y e^{i(\psi_x+2\psi_y-\delta\theta)}\right|$. With $(8\pi/5, 6\pi/5)$ per module the terms add in phase from module to module ($g\approx1.36$ m$^{-1/2}$ per module, 6.82 per arc with sextupoles in two of three cells; with sextupoles in all three cells $g$ per module would nearly vanish, since $\Delta(\psi_x+2\psi_y)$ per cell is $(2/3)2\pi$). Because 29 is odd, the two arcs cancel: $g_{ring} = 2|\sin(\Phi/2)|g_{arc}$ with $\Phi$ the arc-to-arc phase error of $\psi_x + 2\psi_y$. Required $\Phi < 24$ deg at injection and $< 21$ deg near extraction to keep the beam within $\pm0.01$ of the line.
  - $3\nu_y = 26$, excited by rolled chromaticity sextupoles ($B''_{skew} = 3\Theta B''$) and skew sextupole errors in dipoles ($B''_{skew} = 2Ba_2$); systematic errors cancel over an arc ($3\Delta\psi_y$ per module $= 18\pi/5$); random rolls of 0.5 mrad give $\sigma_g^2 = 3.9\times10^{-5}$ m$^{-1}$, not threatening.
  - $4\nu_y = 35$: the dynamic aperture boundary orbits cluster on it; it is driven at second order by the chromaticity sextupoles, which also shift large-amplitude tunes onto it.
  - $2\nu_x - 2\nu_y = 6$ (Montague type) is driven by space charge.
- Amplitude-dependent tune shift from the sextupoles (second-order perturbation theory, base configuration, $\Delta\nu$ in $10^{-3}$, $\varepsilon/\pi$ in mm mrad, single-particle action): $\Delta\nu_x = 0.120\varepsilon_x/\pi + 0.114\varepsilon_y/\pi$, $\Delta\nu_y = 0.114\varepsilon_x/\pi + 0.230\varepsilon_y/\pi$; tuned configuration $0.126, 0.397$ / $0.397, 0.384$. Even at injection ($\varepsilon/\pi \le 30.8$ mm mrad geometric) the vertical tune spread from sextupoles is only about 0.02 [protondriver2_2002/01_ch01-03_layout_optics p. 30, p. 31].

### 8.6 J-PARC RCS working point and tunability

- Nominal working point (6.68, 6.27), chosen to avoid structure resonances, to suppress emittance growth from intrabeam scattering and from beta modulation with the injection bump on, and for a large dynamic aperture [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 122].
- The lattice can be tuned over a wide range; changing a tune by half a unit changes the beta functions by less than 15 % and the dispersion very little; off-momentum beta and dispersion behave well up to $\pm1$ % [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 122, p. 123]. Ring-acceptance map (read from figure): acceptance stays high for $\nu_x$ from 5.75 to 7.3 and $\nu_y$ from 5.6 to 6.95; low for $\nu_x > 7.35$, $\nu_y < 5.45$ (with $\nu_x > 6.4$), and in a band near $\nu_y = 6.0$ [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 124].
- Structure resonances of the threefold lattice near the working point: $\nu_y = 6$, $2\nu_y - \nu_x = 6$ [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 123]; fringe-field tracking adds $4Q_x = 27$ and $3Q_x = 20$ (see 10.3).
- Recommended change from the bare design point (6.72, 6.35) to (6.64, 6.27), or at least lowering $\nu_y$ (e.g. 6.72/6.32) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 135, p. 137].
- Injection bump magnets with edge focusing change the vertical tune by up to 0.05 and the vertical beta by up to about 10 % [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 146].

Note (not in source): the source pages give three J-PARC RCS working points: (6.68, 6.27) nominal, (6.72, 6.35) bare design and Wei's table value, and (6.64, 6.27) recommended.

### 8.7 J-PARC MR working point

- Design $(Q_H, Q_V) = (22.33, 22.28)$; $Q_H$ is fixed near 22.33 by third-order resonant slow extraction; without that constraint the reasonable $\nu_x$ range is 21.50 to 22.80; $\nu_y$ can be chosen from 17.25 to 22.25 (small changes with the insertion phase advance, large ones with the arc phase advance) [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 238, p. 244].
- Space-charge-driven structure resonances to avoid with superperiodicity 3: $2\nu_x \pm 2\nu_y = n$, $\nu_x = 22.5$, $\nu_y = 18, 19.5, 21, 22.5$ (i.e. $2\nu = 3m$). Odd-order structure resonances are also excited by space charge when the dispersion is sizable and the beam has momentum spread (Okamoto and Machida) [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 239].
- Other constraints [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 245]: far enough from fourth-order lines (fourth-order space-charge nonlinearity); not crossing third-order structure resonances excited by normal and skew sextupole components; incoherent space-charge shift at injection $(-0.062, -0.166)$.
- Structure resonances near the design point: $2Q_H - 2Q_V = 0$ and $2Q_H = 45$ [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 244]. DA scan in $Q_H$ at $Q_V = 22.28$: maximum at fractional $Q_H = 0.375$; below the physical aperture at 0.28 (difference resonance); falls above 0.40 (half-integer structure resonance). Recommended optimum (22.40, 22.28). With $Q_V = 20.82$ the DA is limited by the vertical integer structure resonance $Q_V = 21$. Keeping 0.75 phase advance per module in both planes gives a larger DA than the lower-$Q_V$ alternatives [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 251, p. 252, p. 254].
- Detuning at injection (3 GeV): linear amplitude-dependent tune shift $5.5\times10^{-3}$ (H), $4.9\times10^{-3}$ (V) for 54 $\pi$ mm mrad, mostly from the chromaticity sextupoles (detuning coefficients $a_{hh}$, $a_{vv}$, $a_{hv}$ = 31, 36, 30 m$^{-1}$ from fringe fields; 180, 135, 172 m$^{-1}$ from sextupoles); chromatic tune shift after correction $1.2\times10^{-2}$ (H), $1.7\times10^{-3}$ (V) at $\pm1$ %; all much smaller than the space-charge shift [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 249, p. 250]. Fringe fields and sextupoles also move the fractional tunes: bare (0.33, 0.28), with fringe fields (0.3168, 0.2647), with fringe fields and strong sextupoles (0.2664, 0.3141) [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 248].

### 8.8 Other working-point facts

- J-PARC RCS space-charge simulations: the vertical edge-emittance blow-up is very sensitive to the operating tune; a working point higher than the nominal one is recommended (no numbers given); watch $2Q_x\approx13$, $2Q_x - Q_y$ and $3Q_x - Q_y$, keep the depressed tune spread away from $Q_y = 6$ and the horizontal half integer [jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport p. 201, p. 203, p. 211].
- J-PARC MR operating point in the parameter list is (22.25, 22.23), against (22.33, 22.28) in the optics chapter and (22.4, 22.25) in Wei's table [jparc_tdr/13_ch10b_parameter_list p. 769; jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 238; wei_ring_design/01_p001-028 p. 10].
- SNS loss model: below a tune spread of about 0.15, weak resonance crossing gives a roughly constant fractional loss without chromatic and nonlinear correction; above about $2\times10^{14}$ protons per pulse, the loss grows when the tune spread overlaps half-integer coherent-resonance lines, and the intensity is "not achievable without resonance correction" [wei_ring_design/02_p026-050 p. 29].
- Existing Booster: correction quadrupoles give a tune range of about 0.6 and are ramped with momentum; DC offsets set in proper ratios around the ring reduce losses from half-integer and integer resonances; long-straight quadrupoles act on the vertical tune about twice as much as on the horizontal, short-straight ones the opposite; the third-order resonance at 6.667 is corrected with harmonic normal and skew sextupole pairs in the long straights of periods 4 to 7 [booster_rookie_book/02_p047-086 p. 51, p. 52, p. 53]. Note (not in source): this matches the lattice table ($\beta_y\approx20$ m in the long straights, $\beta_x\approx34$ m at mid-F).
- Nagaitsev-Lebedev: series F and D trim families at $\pm1$ % give $\pm0.25$ in both tunes (see 11.7) [nagaitsev_lebdev_rcs p. 5].

### 8.9 Main Injector working point and harmonic half-integer correction

- Nominal tunes (26.425, 25.415), split by one unit, fractional parts just below the half integer (earlier DA studies used 26.407, 25.409) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, p. 27]. F and D quadrupoles on separate supplies give independent horizontal and vertical tune control; most operating tune adjustments are made with the two main busses [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 30; main_injector_1994/05_ch3.1b_magnets p. 207]. Main-quadrupole current ripple of $10^{-4}$ gives $\Delta\nu\approx\pm0.003$ [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 107]. Note (not in source): this is a measure of tune sensitivity to bus regulation in a ring with $\nu\approx26$; it scales roughly with the tune, so a ring with $\nu\approx7$ to 12 would see about 0.001.
- For slow extraction the horizontal tune is moved to 26.485 with the main quadrupole circuits; the tune change alone costs about 10 mm of dynamic aperture [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 30].
- Half-integer stopband correction. Quadrupole errors drive the half-integer resonance at twice the tune. Two orthogonal (cosine and sine) families of 8 refurbished Main Ring trim quadrupoles on the 53rd harmonic (16 in all) correct the intrinsic stopband and, for slow extraction, excite it [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 105, p. 106, p. 108; main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 31]. Design rules [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 106, p. 107]:
  - number and strength set by the needed tune change at the quadrupole $\beta$: to move the fractional tune from 0.485 to 0.500 at 120 GeV/c with $\beta_x\approx50$ m at the quadrupoles needs about 15 kG m/m in total (8 trim quadrupoles at about 7 A);
  - equal numbers of F and D located quadrupoles in each family cancel the zeroth harmonic (no net tune shift);
  - quadrupoles of opposite polarity separated by odd multiples of 90 deg in betatron phase add up in the wanted harmonic.
- Measurement of the stopband: ramp the two families through positive and negative currents to the resonance; the four resonant currents lie on a circle whose centre gives the stopband width and phase and the correcting currents. With full magnet harmonics, random field and alignment errors (MAD tracking), correction at $Q_x$ = 26.485 reduced the maximum $\Delta\beta/\beta$ from 76 % to 6 % and the rms from 41 % to 3 % [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 108]. Before correction $\sqrt\beta$ peaks reached about 10.3 m$^{1/2}$ ($\beta$ about 106 m) against a uniform 8 ($\beta$ about 64 m) after (read from figure) [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 109].
- Note (not in source): $\Delta\beta/\beta\propto1/\sin(2\pi\nu)$ near the half integer, which is why the beat grows from about 7 % at 0.425 (Section 11.9) to 76 % at 0.485; a working point within about 0.05 of the half integer needs harmonic correction.
- Amplitude detuning: tune-tune plots at 8.9 and 120 GeV lie on a straight line up to 28 mm (at $\beta$ = 70 m), small below 10 mm; about $\Delta Q_x = +0.011$, $\Delta Q_y = -0.006$ at 28 mm (read from figure, arithmetic on the source page); half of it from the systematic octupole of the recycled Main Ring quadrupoles, the rest second-order sextupole effects [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 29, p. 30, p. 40]. 54 octupoles (one at each focusing sextupole, same polarity) plus 8 octupole correctors on bipolar supplies cancel the quadrupole octupole at injection and reduce large-amplitude detuning by about 30 % [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 30, p. 31; main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 106].
- 16 Main Ring skew quadrupoles adjust betatron coupling [main_injector_1994/05_ch3.1b_magnets p. 207]. In the tracking all skew-quadrupole errors were turned off (assumed decoupled) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 27].
- Space-charge tune shift at 8.9 GeV (design intensity): incoherent $-0.086$ (V), $-0.041$ (H), judged no problem by comparison with the Main Ring; full table on `space_charge_apertures_and_beam_parameters.md` [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 118, p. 119].

## 9. Chromaticity and sextupoles

### 9.0 Formulas

Chromaticity $\xi$ is the tune change per unit $\delta$: $\Delta\nu = \xi\delta$ [alpha_c_tutorial p. 20]. With sextupole strength $m$ (m$^{-3}$, $\frac{e}{cp}B_y = \frac12m(x^2-y^2)$, $\frac{e}{cp}B_x = mxy$) and quadrupole strength $k$ (positive horizontally focusing) [alpha_c_tutorial p. 20, p. 22, p. 23]:

$$\xi_{x0} = -\frac{1}{4\pi}\oint\beta_xk\,ds, \qquad \xi_{y0} = +\frac{1}{4\pi}\oint\beta_yk\,ds,$$

$$\xi_x = \xi_{x0} + \frac{1}{4\pi}\oint m\beta_x\eta\,ds, \qquad \xi_y = \xi_{y0} - \frac{1}{4\pi}\oint m\beta_y\eta\,ds.$$

The natural chromaticity (sextupoles off) is always negative [alpha_c_tutorial p. 20]. A sextupole at a dispersive location acts as a quadrupole of gradient $\frac{e}{cp}\partial B_y/\partial x = m\delta\eta$ for an off-momentum particle, which counteracts the momentum dependence of the quadrupole focusing [alpha_c_tutorial p. 22].

Two-family correction to zero, with sextupoles of length $l$ and strengths $m_1, m_2$ [alpha_c_tutorial p. 23]:

$$\xi_{x0} + \frac{1}{4\pi}(m_1l\eta_1\beta_{x1} + m_2l\eta_2\beta_{x2}) = 0, \qquad \xi_{y0} - \frac{1}{4\pi}(m_1l\eta_1\beta_{y1} + m_2l\eta_2\beta_{y2}) = 0.$$

Sextupoles at large dispersion are more effective; one family needs $\beta_x \gg \beta_y$ and the other $\beta_y \gg \beta_x$ [alpha_c_tutorial p. 23]. Why it matters: an energy spread becomes a tune spread that can reach resonance lines, and the sign of the chromaticity decides whether some intensity-dependent motion is stable [alpha_c_tutorial p. 21].

Note (not in source): the two equations are a 2x2 linear system for $m_1l$ and $m_2l$; its determinant is $\eta_1\eta_2(\beta_{x1}\beta_{y2} - \beta_{x2}\beta_{y1})$, so the strengths become large when the beta ratios at the two families are similar or when the dispersion at them is small.

### 9.1 Chromatic tune shift and the need for correction

- $\Delta\nu_\perp = \xi_\perp\,\Delta p/p$. A linear lattice with moderate focusing has a negative natural chromaticity of magnitude close to the tune. Negative chromaticity is needed for damping (head-tail) instabilities below transition. ISIS and PSR run below transition without chromaticity control. New rings often need sextupoles when a large (sometimes deliberately widened) momentum spread is used; sextupole nonlinearity then makes the chromaticity depend on $\Delta p/p$; SNS uses four sextupole families to control the chromatic tune shift over the full momentum range [wei_ring_design/01_p001-028 p. 26].
- Chromaticity control is necessary above transition (head-tail) and desirable below [wei_ring_design/01_p001-028 p. 22].

### 9.2 Sextupole placement

- Below transition: chromatic sextupoles placed by symmetry in several families. SNS: four families of chromatic sextupoles in high-dispersion regions, and resonance-correction sextupole windings in zero-dispersion regions [wei_ring_design/01_p001-028 p. 22].
- J-PARC 3-GeV RCS: a split quadrupole creates a high-dispersion drift used for momentum-halo scraping and chromatic adjustment [wei_ring_design/01_p001-028 p. 7].

### 9.3 Correct or not (Tang)

- Two effects matter: the tune spread from chromaticity combined with momentum spread, and the control of collective instabilities. With $\pm1$ % momentum spread at injection (fast acceleration and painting) the natural-chromaticity tune spread is about $\pm0.06$, smaller than the space-charge shift ($-0.1$ to $-0.4$) [tang_ring_design p. 8]. Correction is more worthwhile in MW rings where the tune shift must stay smaller in magnitude than 0.2; it may be unnecessary in lower-power fast RCS [tang_ring_design p. 8].
- At least two sextupole families in dispersive locations correct the horizontal and vertical chromaticity; four families for second-order chromaticity. Chromatic sextupoles can shrink the dynamic aperture unless they are placed with suitable phase advances or balanced by resonance-correction sextupoles [tang_ring_design p. 8].
- Practice [tang_ring_design p. 8]: ISIS and PSR, no correction (space reserved); SNS, four families; J-PARC RCS, three families ramped with the main magnets; CSNS, two fixed-field families, mainly for low energy; ESS (2002), no sextupoles, natural chromaticity kept for instability control.

### 9.4 PD2 sextupole scheme

- Natural chromaticity $(\xi_x, \xi_y) = (-13.61, -11.88)$ for tunes (11.747, 8.684) [protondriver2_2002/01_ch01-03_layout_optics p. 29]. Note (not in source): ratios $\xi/\nu = -1.16$ and $-1.37$.
- Zeroed by 40 sextupoles of 0.30 m in the arcs, four per module, placed in the four trim-quadrupole slots nearest the short dipole (cells 2 and 3 of each module): SF $B'' = +49.10$ T/m$^2$ near the F quadrupole, SD $-71.05$ T/m$^2$ near the D quadrupole (tuned configuration 50 and $-73$ T/m$^2$); $B''$ is the full second derivative, $k_2 = B''/B\rho$ [protondriver2_2002/01_ch01-03_layout_optics p. 25, p. 27, p. 29]. A combined quadrupole plus sextupole corrector package is mentioned as an alternative [protondriver2_2002/01_ch01-03_layout_optics p. 25].
- In operation the chromaticity will be set slightly negative (machine below transition) [protondriver2_2002/01_ch01-03_layout_optics p. 29].
- After correction (read from figure): $\xi_x$ from about $-1.15$ at $\delta = -2$ % to $+1.55$ at $+2$ %; $\xi_y$ within 0.5; max $\beta_x$ 15.1 m on momentum, 16.4 m at $-2$ %, 18.4 m at $+2$ %; max $\beta_y$ 21.3 m at $-2$ %, 19.9 m at $+2$ %; max $D$ 2.50 m on momentum, 3.23 m at $+2$ %; $\gamma_t$ 13.64 to 14.42 over $\pm2$ %. Closed-orbit estimates based on on-momentum $D$ should be raised about 12 % at $\delta = 1$ % [protondriver2_2002/01_ch01-03_layout_optics p. 30].
- Sextupole errors in dipoles change the chromaticity by $(\Delta\xi_x, \Delta\xi_y) = \frac{1}{4\pi}\frac{B''l}{B\rho}D(\beta_x, -\beta_y)$; with $|B''/B_0| < 0.1$ m$^{-2}$ this is negligible against $(-14, -12)$ [protondriver2_2002/01_ch01-03_layout_optics p. 36].
- Placement rule from the resonance analysis: sextupoles in two of three cells per module; all three would cancel the $\nu_x + 2\nu_y$ driving term per module [protondriver2_2002/01_ch01-03_layout_optics p. 37].

### 9.5 J-PARC RCS: the cost of full correction

- Natural chromaticity about $-8.5$ in both planes; with $\Delta p/p = \pm1$ % the tune spread is $\pm0.085$ (the text prints $\pm0.85$, the figure shows $\pm0.085$). Three sextupole families are prepared (the fringe-field section says two) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 126, p. 133].
- Dynamic aperture against $\Delta p/p$ (read from figure): without correction 3000 to 8000 $\pi$ mm mrad over most of $\pm1$ %; with full correction 200 to 1750 $\pi$ mm mrad, and for one working point below the 486 $\pi$ mm mrad physical aperture at $|\Delta p/p| > 0.55$ % [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 127]. Full chromaticity correction reduces the dynamic aperture by a large factor.
- Near the structure resonance $2Q_z - Q_x = 6$ the sextupole nonlinearity dominates: the largest emittance that survives in the primary collimator drops to 140 $\pi$ mm mrad (instead of 214); at (6.64, 6.27) it is about 305 [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 137, p. 138].
- The low-$\beta_x$ high-dispersion missing-bend cell holds the sextupoles [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119].

### 9.6 J-PARC MR: sextupoles in a missing-bend lattice

- Natural chromaticity about $-30$ in both planes (tune shift up to $-0.30$ at $\pm1$ %) [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 244].
- Drawback of this imaginary-$\gamma_t$ lattice: the missing-bend cell is the only place with dispersion for sextupoles (elsewhere it is almost zero), so the sextupoles are stronger and the dynamic aperture smaller than in a normal FODO lattice [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 242].
- Two families at the module centre (baseline). Phase advance between sextupoles of neighbouring modules 0.75 (x $2\pi$) in both planes; with 8 modules per arc all third-order driving terms from the sextupoles and from the average sextupole component of the bends cancel [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 233, p. 244].
- Families against DA (10,000 turns, with synchrotron motion) [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 243]: 2 families 230 / 180 $\pi$ mm mrad (on / off momentum); 3 families 230 / 200; 6 families 180 / 130 (chromatic tune shift much smaller, but DA smaller). "The more number of sextupole family does not improve the nonlinear behavior."
- Below transition the negative natural chromaticity need not be fully corrected and damps head-tail modes up to high order; for slow extraction it is corrected to zero [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 233, p. 234, p. 245].

### 9.7 Nagaitsev-Lebedev sextupoles

98 sextupoles (in the corrector packages at quadrupoles 16 to 64 and 82 to 130, i.e. where the dispersion is non-zero), two families F (50) and D (48). Natural chromaticity $\xi_x\approx\xi_y\approx-25$. Correction to zero at 8 GeV needs $\int S_F dL$ = 3.7 kG/cm and $\int S_D dL = -6.8$ kG/cm; operation planned at chromaticity $-10$ to $-20$; maximum strength 4 kG/cm (200 T/m$^2$ over 0.2 m) for margin. Eddy currents in the chamber add a sextupole component worth about +1 / $-0.85$ units of chromaticity at 16 ms, handled by the sextupoles [nagaitsev_lebdev_rcs p. 5, p. 6, p. 30].

### 9.8 Chou: phase rule for cancelling sextupole geometric aberrations

Cancelling the geometric (amplitude-dependent) aberrations of the sextupoles requires sextupole pairs at odd-$\pi$ separation horizontally. With 270 deg per module, the odd-$\pi$ condition is met at 540 deg (3$\pi$), i.e. two modules apart. Vertically, odd-$\pi$ or even-$\pi$ pairs both work. So the missing-magnet scheme uses either a 90/90 deg cell (270/270 deg module, "odd-odd", chosen) or a 90/60 deg cell (270/180 deg module, "odd-even") [chou_rcs p. 1]. Sextupoles: 24 horizontal and 24 vertical [chou_rcs p. 2].

### 9.9 Main Injector: sextupole placement and sizing

- Natural chromaticity $-33.6/-33.9$ (Table 1-1) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9]; $-33.68/-32.87$ in the MAD printout [main_injector_1994/12_appendix_lattice_files p. 529]; $-33.65/-32.87$ in the magnet chapter [main_injector_1994/05_ch3.1b_magnets p. 200]. Note (not in source): 104 cells of about 90 deg at $-\tan(45°)/\pi = -0.318$ each give $-33.1$, and $\xi/\nu = -1.27$ / $-1.29$, the thin-lens FODO values of Section 2.1.
- Placement: an F (D) sextupole at each F (D) main quadrupole in the arcs, where $\eta$ is large; 108 sextupoles in two circuits (F and D) [main_injector_1994/05_ch3.1b_magnets p. 200, p. 205]. In the printed arc cell the sextupole exit is 1.67 m from the quadrupole centre [main_injector_1994/12_appendix_lattice_files p. 509].
- "The lattice was designed for low $\beta$ and $\eta$ (58 m and 1.9 m maximum in the arcs), so very strong sextupoles are needed" [main_injector_1994/05_ch3.1b_magnets p. 200]. Note (not in source): by the two-family formulas of 9.0, the sextupole strength scales as $\xi/(\beta D)$ at the sextupoles, so lowering $D$ to raise $\gamma_t$ or lowering $\beta$ raises the sextupole strength in proportion.
- Sizing procedure [main_injector_1994/05_ch3.1b_magnets p. 200, p. 205]:
  1. Start from the natural chromaticity and add the sextupole components of the dipoles: steel saturation near 150 GeV and eddy currents in the beam pipe raise the effective "natural" chromaticity to $-77$ (H, at 150 GeV) and $-55$ (V, near 20 GeV).
  2. Set the target: corrected chromaticity +10 in each plane through the entire ramp.
  3. Result: maximum integrated strength 55 T m/m$^2$ per sextupole; geometry limits the steel length to 0.457 m (18 in; 21 in with coils), so 120 T/m$^2$ ignoring end effects.
  4. Check against the power bus: rms current under 200 A, peak 300 A. Prototype measured 59.3 T m/m$^2$ at 293 A (0.202 T m/m$^2$/A). Whether "strength" is $B''$ or $B''/2$ is not stated; the pole-tip field at 48 mm is 0.14 T if it is $B''$ (arithmetic on the source page).
- Ramp program: chromaticity set to $-20$ below transition and $+20$ above (peak currents 331 A F, $-304$ A D on the 150 GeV ramp) or 0 (249 A, $-183$ A) (read from figure, printed currents) [main_injector_1994/05_ch3.1b_magnets p. 201]. In the injection tracking the chromaticity was set to $-5$ in both planes, at 120 GeV to 0 [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 37].
- Tracking shows no loss of dynamic aperture from the strong sextupole correction; no further sextupoles are planned, but individually powered Main Ring trim and skew sextupoles are available in the straights for third-order resonance driving terms [main_injector_1994/05_ch3.1b_magnets p. 207].
- Measured dipole sextupole component (units of $10^{-4}$ at 1 inch): $-0.40$ mean, 0.18 rms at 8.9 GeV; $-2.04$ mean, 0.15 rms at 120 GeV [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 44, p. 45].
- Note (not in source): for a 20 Hz ring the eddy-current sextupole in metallic chambers is larger than in the slow MI (Nagaitsev-Lebedev: about +1 / $-0.85$ units of chromaticity at 16 ms, Section 9.7), so the MI rule "size the sextupoles for natural plus eddy plus saturation chromaticity over the whole ramp" applies with a larger eddy term.

## 10. Dynamic aperture and nonlinear effects

### 10.1 Requirements stated in the sources

- PD2: with chromaticity sextupoles on and no other significant nonlinearity, the dynamic aperture must exceed $3\times40\pi$ mm mrad (normalized, transverse) over $\Delta p/p = \pm1$ %; consistent with the aperture criterion with a factor 3 on the emittance [protondriver2_2002/01_ch01-03_layout_optics p. 18, p. 19, p. 23].
- Tang: chromatic sextupoles can shrink the dynamic aperture unless placed with proper phase advances or balanced by resonance-correction sextupoles [tang_ring_design p. 8].

### 10.2 PD2 tracking procedure and result

[protondriver2_2002/01_ch01-03_layout_optics p. 31, p. 32]
- Model: dipoles, quadrupoles and chromaticity sextupoles only; no space charge, synchrotron motion, ramping or field errors; result is an upper bound.
- Procedure: launch at $(x, y)$ with $x' = y' = 0$; if the particle does not survive $10^5$ turns (the figure legend says 10000), lower $y$ and retry; when it survives, $(x, y_{max})$ is inside the DA; then lower $x$ and repeat down to $x=0$. Convert $(x, y_{max})$ pairs to normalized emittances with the lattice functions at the launch point. Scan the interior to exclude isolated stable islands.
- Result at injection (600 MeV, where DA is smallest): about $10\times40\pi$ mm mrad along the diagonal, about $25\times40\pi$ purely horizontal, about $20\times40\pi$ mostly vertical. Boundary orbits have tunes clustered near $4\nu_y = 35$.

### 10.3 Fringe fields and dynamic aperture (J-PARC RCS study)

[jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 127-138]
- Large-acceptance rings have magnets with a large ratio of aperture to length, especially quadrupoles and sextupoles; then the nonlinear fringe fields must be modelled. The dynamic aperture must exceed the physical aperture; fringe fields can reduce it.
- Scaling: ratio of fringe to body momentum kick $\approx\varepsilon_\perp/L_{eff}$ (rms emittance over effective length) for magnets where beta changes slowly; quadrupole fringes matter first. Leading-order quadrupole fringe Hamiltonian (hard-edge limit) $H_f\approx\frac{\pm Q}{12B\rho(1+\delta)}(y^3p_y - x^3p_x + 3x^2yp_y - 3y^2xp_x)$, octupole-like. Amplitude-dependent tune shift from quadrupole fringes: $\Delta Q_{x,y}\approx\frac{1}{8\pi}\sum_q(K_ql_q)K_q[\beta_{x,y,q}^2I_{x,y} + 2\beta_{x,q}\beta_{y,q}I_{x,y}] \pm\frac{5}{8\pi}\sum_q\Delta^2l_qK_q^3\beta_{x,y,q}^2I_{x,y}$ (as printed; $I$ actions, $\Delta$ fringe extent), valid for $\beta_q^2\gg1/K_q\gg l_q^2$. The effect grows where the orbit crosses the fringe at a large angle, in particular where the dispersion slope near the quadrupoles is large. Note (not in source): this tune shift scales as $\beta^2$ at the quadrupoles, another reason for low peak beta.
- Method: COSY INFINITY 8th-order map, six-parameter Enge fringe profiles $F(z) = 1/(1+\exp(a_1 + a_2z/D + \dots + a_6(z/D)^5))$ with $D$ the full aperture; coefficients from PEP multipole measurements; results insensitive to the coefficient set. 100 turns tracked; emittance 216 $\pi$ mm mrad, $\Delta p/p = \pm0.75$ %. Apertures used: dipole gap 210 mm, quadrupole pole radius 145 and 205 mm, sextupole 145 mm.
- Results: at (6.72, 6.35) the horizontal structure resonance $4Q_x = 27$ creates fourth-order islands; "linear" DA (regular motion) about 3.6 to 4.0 $\sigma$ against "non-linear" DA (survival) 4.5 to 8 $\sigma$ (2 $\sigma_x$ = 214 $\pi$ mm mrad). At (6.64, 6.27) the fourth-order effect disappears and the non-linear DA is limited by $3Q_x = 20$. With coupling, DA drops near $2Q_z - Q_x = 6$ for both horizontal tunes; in all cases DA exceeds the 486 $\pi$ mm mrad acceptance without errors.
- Not included: skew quadrupoles, skew sextupoles, field errors, misalignments, space charge.
- Wei, quadrupole fringe-field detuning and fringe-field kick formulas: see 11.1 [wei_ring_design/01_p001-028 p. 21, p. 27].

### 10.4 J-PARC MR dynamic aperture method and map order

[jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 246-254]
- COSY INFINITY one-turn Taylor map with Enge fringe fields of all magnets (pole radius 65 mm for quadrupoles and sextupoles, dipole half gap 53 mm). Enge coefficients $a_1\dots a_6$: dipole 0.478959, 1.911289, $-1.185953$, 1.630554, $-1.082657$, 0.318111; quadrupole 0.296471, 4.533219, $-2.270982$, 1.068627, $-0.036391$, 0.022261; sextupole 0.176659, 7.153079, $-3.113116$, 3.444311, $-1.976740$, 0.540068.
- DA definition: largest initial emittance that keeps circulating in a chamber 10 times the physical aperture (100 turns), observed where the horizontal beam size is largest; beam survival in the real pipe over 1000 turns.
- Map order matters: relative DA (in units of the 54 $\pi$ beam) 0.8 at orders 3 and 4, 1.0 at 5 and 6, 1.55 at 7 and 8, 2.9 at 9 and 10, 2.95 at 11. Use at least 9th order with sextupoles plus fringe fields; lower orders underestimate DA strongly.
- Result at the design point: DA at least 3 times the physical aperture (81 $\pi$ mm mrad) in both planes, on and off momentum ($\pm1$ %); including the chamber limit, the largest surviving emittance is about the physical acceptance.

Note (not in source): the source pages give no dynamic-aperture result that includes space charge; DA studies in the references are single-particle.

### 10.5 Nonlinear integrable optics (mention)

Eldred-Valishev and Padidar discuss RCS lattices with nonlinear integrable optics (insertions in dispersion-free regions with $\beta_x = \beta_y$, separated by $n\pi$ phase advance; tunes equal; chromaticities need not be zero if equal in both planes); simulation of an error-free test lattice showed suppressed halo at space-charge tune shift 0.4 [eldred_valishev_rcs p. 19-21]. This is research-stage; full treatment of the Padidar optimization is in `lattice_optimization_and_madx_validation.md`.

### 10.6 Main Injector tracking with measured multipoles and errors

[main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 26-31, p. 37-46]
- Goal stated in the magnet chapter: field quality high enough that the dynamic aperture is limited only by the physical aperture (not achieved in the Main Ring) [main_injector_1994/04_ch3.1a_magnets p. 138].
- Code: TEAPOT, thin-element tracking. Model: dipole body and end multipoles (normal and skew) from ten measured R&D dipoles; long-quadrupole systematics from new measurements and randoms from Main Ring quadrupoles; no random sextupole multipoles (only two built); all skew-quadrupole errors off; misalignment of all dipoles, quadrupoles, sextupoles and BPMs 0.25 mm rms in both planes; dipole roll 0.5 mrad rms (other rolls not included); synchrotron oscillations on (18 cavities, 0.39 MV total at 8.9 GeV, $h$ = 588); chromaticity set to the desired value ($-5$ at injection) [p. 26, p. 27, p. 37].
- Energy-dependent magnetic length: end saturation makes the dipole magnetic length 0.3 mm longer at 8.9 GeV than at 120 GeV; modelled as an end kick $H_{kick} = 2\pi\,\frac{\Delta L}{2L_{ref}}\left(\frac{904}{3}\right)^{-1}$ rad ($\Delta L$ change of magnetic length, $L_{ref}$ reference length, both m; $2\pi/(904/3)$ is the bend of one 6.096 m dipole counting a 4.064 m dipole as 2/3, interpretation on the source page) and corrected by lowering the dipole excitation [p. 26].
- Requirements: survive the storage time, 35,000 turns at 8.9 GeV (time to fill with six Booster batches) and about 100,000 turns (1 s flattop) at 120 GeV; momentum offset $\delta_{max} = 2.0\times10^{-3}$ at 8.9 GeV, $0.33\times10^{-3}$ at 120 GeV [p. 28, p. 29].
- Launch: horizontal amplitude $A$ defined at $\beta_{max}$; the maximum $\beta$ with errors for a seed is below 65 m, about 12 % above the error-free value, and 70 m is assumed conservatively; vertical amplitude $0.4A$ ($x/y = 2.5$, approximating the beam-pipe shape); $A$ from 15 to 35 mm; five seeds [p. 29].
- DA definition: the smallest amplitude that does not survive the full number of turns [p. 29].
- Result at injection: $30.6\pm0.5$ mm at $\beta$ = 70 m, i.e. $127\pm4$ $\pi$ mm mrad normalized; all seeds survive 35,000 turns up to 28 mm (read from figure) [p. 29, p. 37]. Note (arithmetic on the source page): $\varepsilon_N = \beta\gamma A^2/\beta = 9.49\times30.6^2/70 = 127$ $\pi$ mm mrad, so no 95 % factor is applied. At 120 GeV all seeds survive 100,000 turns to 29 mm and are lost by 33 to 34 mm (read from figure) [p. 37].
- Conclusion: the design exceeds the 40 $\pi$ mm mrad injection admittance; the text says the DA is "about twice the design aperture" [p. 30, p. 46]. Note (not in source): 127/40 = 3.2 in emittance is $\sqrt{3.2} = 1.8$ in amplitude, so "twice" refers to amplitude.
- At slow extraction the large octupole of the quadrupoles and the random quadrupole strength spread limit DA; octupole cancellation, quadrupole sorting and half-integer correction raise it by about 7 mm (survival at $\beta$ = 75 m from 20 mm before to 27 mm after correction, read from figure) [p. 30, p. 31, p. 43].

Table: magnetic errors used at 8.9 GeV (units $10^{-4}$ at 1 inch; $b$ normal, $a$ skew; mean and rms) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 44]:

| magnet | multipole | $\langle b_n\rangle$ | $\sigma_{bn}$ | $\langle a_n\rangle$ | $\sigma_{an}$ |
|---|---|---|---|---|---|
| dipole | dipole | 1.10 | 15.30 | - | - |
| dipole | quadrupole | 0.06 | 0.80 | - | - |
| dipole | sextupole | $-0.40$ | 0.18 | 0.00 | 0.12 |
| dipole | octupole | 0.04 | 0.06 | 0.03 | 0.03 |
| dipole | decapole | 0.33 | 0.05 | 0.00 | 0.05 |
| dipole | 12-pole | $-0.01$ | 0.05 | $-0.03$ | 0.04 |
| dipole | 14-pole | $-0.03$ | 0.05 | 0.00 | 0.05 |
| recycled MR quad | quadrupole | - | 24.00 | - | - |
| recycled MR quad | sextupole | 0.50 | 2.73 | 0.12 | 1.85 |
| recycled MR quad | octupole | 5.85 | 1.02 | $-1.16$ | 2.38 |
| recycled MR quad | decapole | $-0.10$ | 1.12 | 0.42 | 0.47 |
| recycled MR quad | 12-pole | $-1.82$ | 0.63 | 0.40 | 0.70 |
| recycled MR quad | 20-pole | $-0.80$ | 0.06 | 0.02 | 0.07 |
| new MI quad | quadrupole | - | 24.00 | - | - |
| new MI quad | sextupole | $-0.51$ | 2.73 | 1.08 | 1.85 |
| new MI quad | octupole | 3.41 | 1.02 | $-2.05$ | 2.38 |
| new MI quad | 12-pole | $-1.49$ | 0.63 | 0.43 | 0.70 |
| new MI quad | 20-pole | $-0.77$ | 0.06 | $-0.12$ | 0.07 |

(Rows for orders 14 to 18 of the quadrupoles and the 120 GeV table, with dipole sextupole $-2.04$ units from saturation, are on the source page.) Note (not in source): the quadrupole strength spread of 24 units rms is $2.4\times10^{-3}$, far above the $10^{-4}$ multipole tolerance of Wei (Section 11.1); the MI reaches its DA with it because of sorting (Section 11.9). The large systematic octupole (+3 to +6 units) is intentional, for slow extraction.

## 11. Errors, tolerances, closed-orbit and optics correction

### 11.1 Field-quality and magnet rules

- Separate-function magnets (separate dipoles and quadrupoles) are preferred to combined-function magnets, for independent orbit steering and focusing adjustment; use multi-family quadrupole supplies for a wide tune range; normal-conducting electromagnets [wei_ring_design/01_p001-028 p. 5, p. 20].
- Multipole error tolerances: $10^{-4}$ (relative) for lattice dipoles and quadrupoles; $10^{-3}$ for transfer-line magnets, low-field chicane magnets and chromatic sextupoles; $10^{-2}$ for correctors [wei_ring_design/01_p001-028 p. 22].
- Allowed multipoles of a $2m$-pole magnet: orders $2m(2k+1)$, $k = 0,1,2,\dots$ (dipole: sextupole, decapole; quadrupole: 12-pole, 20-pole) [wei_ring_design/01_p001-028 p. 21].
- Main sources of field errors in a rapid-cycling ring: eddy currents during the ramp and saturation; different saturation of different magnet types gives tracking errors. A metal chamber of wall $d_w$, resistivity $\rho_r$ in a dipole of gap $g$ gives a sextupole $\partial^2B_y/\partial x^2 = (\mu_0/\rho_r)(d_w/g)\dot B$ [wei_ring_design/01_p001-028 p. 21].
- Transfer-function spread from magnet to magnet gives closed-orbit errors (dipoles) and beta errors (quadrupoles). SNS solid-core dipoles: spread up to 0.25 % (std. dev. 0.165 %) as built, 0.010 % after shimming [wei_ring_design/01_p001-028 p. 21].
- Magnetic interference: the minimum iron-to-iron distance between adjacent magnets is usually chosen equal to the diameter of the pole opening [wei_ring_design/01_p001-028 p. 22]. Spacing rules in detail: `vacuum_chambers_and_component_spacing.md`.
- Fringe fields: relative kick $\Delta x'_{fr}/\Delta x'_0\approx(\epsilon_\perp/L)\sqrt{(1+0.75\beta'^2)/8}$ ($L$ magnet length, $\beta' = d\beta/ds$); important for large emittance and short magnets. SNS 0.5 m quadrupole, $240\pi$ µm: about $5\times10^{-4}$ of the main kick per end [wei_ring_design/01_p001-028 p. 21, p. 22]. Quadrupole fringe-field detuning (octupole-like), summed over magnet ends $i$, $+$ for entrance, $-$ for exit: $\Delta\nu_x = \pm\frac{1}{16\pi}\sum_i K_i[-\beta_{x,i}\alpha_{x,i}\epsilon_x + (\beta_{x,i}\alpha_{y,i}-\beta_{y,i}\alpha_{x,i})\epsilon_y]$, and the analogous $\Delta\nu_y$ [wei_ring_design/01_p001-028 p. 27].
- Kinematic tune shift (octupole-like): $\Delta\nu_{x,y} = \frac{1}{4\pi}[\frac{3\epsilon_{x,y}}{8}\int\gamma_{x,y}^2ds + \frac{\epsilon_{y,x}}{4}\int\gamma_x\gamma_yds]$, about $10^{-3}$ for SNS at $480\pi$ µm [wei_ring_design/01_p001-028 p. 26].
- Multipole tune shifts to first order: Wei Eqs. (24)-(27) give $\Delta\nu_{x,y}$ in terms of $C_1\dots C_5$, with $C_1 = \frac12(\Delta b_1 - b_1\delta) + b_2\Delta_x - a_2\Delta_y + \frac32(b_3\Delta_x^2 - a_3\Delta_y^2)$, $C_2 = \frac12(\frac14b_3 + b_4\Delta_x - a_4\Delta_y)$, etc., where $\Delta_{x,y} = D_{x,y}\delta + (x_c, y_c)$ is the offset of the particle in the magnet from dispersion and closed orbit; the leading term in $\Delta\nu_x$ is $(-\Delta b_0/2\rho + b_0\delta/2\rho - C_1)\beta_x$ and the octupole-like term $3C_2\beta_x^2\epsilon_x - 6C_2\beta_x\beta_y\epsilon_y$ [wei_ring_design/01_p001-028 p. 27]. The point for a designer: every term scales with a power of $\beta$ at the magnet.

### 11.2 Correction systems

- Main Injector hardware and numbers: Section 11.9.
- Orbit: minimize BPM readings with dipole correctors, placed preferably at peak $\beta$; global (response matrix) or local (bumps) correction; several BPMs and correctors per betatron wavelength; dynamic correction during rapid acceleration; combined-function rings need separate correctors [wei_ring_design/01_p001-028 p. 22].
- Trim quadrupoles correct the beta envelope; beta is measured by tune response to quadrupole changes, by the envelope after a perturbation, or by BPM phase after resonant excitation [wei_ring_design/01_p001-028 p. 22].
- Coupling strength is proportional to $\sum_i a_{2,i}\sqrt{\beta_{x,i}\beta_{y,i}}\sin(\psi_{x,i}-\psi_{y,i})$ ($a_2$ skew-quadrupole error). Use at least two skew-quadrupole families for global decoupling [wei_ring_design/01_p001-028 p. 22].
- Resonance correction was used at CERN PS, AGS and AGS Booster; at the AGS Booster correction up to normal and skew sextupole order was essential at high intensity (beam survival about 85 % without correction against flat with correction, read from figure) [wei_ring_design/01_p001-028 p. 22, p. 23].

### 11.3 Error sources and correction in an RCS (Tang)

[tang_ring_design p. 10]: error sources are field imperfection, installation, fringe-field interference, power-supply errors and synchronization errors (saturation during the ramp is not compensated with resonant supplies).
1. Closed-orbit errors: BPMs and correctors, fast correctors and supplies, usually 10 to 20 corrections per cycle.
2. Quadrupole errors (uncorrected saturation): a few sets of trim quadrupoles.
3. Higher-order components in dipoles and quadrupoles: with short storage time and a working point away from low-order structure resonances, halo from resonance crossing is usually tolerable.
4. RF errors (frequency, voltage, phase) desynchronize RF and magnets; correct by putting BPMs in dispersive regions into the LLRF loops.

- Large apertures raise magnet and power-supply cost and cause field interference between neighbouring magnets [tang_ring_design p. 8, p. 21].

### 11.4 PD2 alignment and field-quality tolerances and their effects

Positioning errors (same as PD1, from Antiproton Accumulator criteria) [protondriver2_2002/01_ch01-03_layout_optics p. 32, p. 33]:
1. transverse quadrupole misalignment $\sigma_X = \sigma_Y = 0.2$ mm;
2. dipole roll $\sigma_\Theta = 0.2$ mrad, relaxed to 0.5 mrad;
3. integrated dipole field uniformity $|\Delta B/B| < 2\times10^{-4}$, relaxed to $5\times10^{-4}$ (tighter values judged too hard to achieve reliably).

Field-quality "flatness" criterion: $|\int B_y(x_0,0,z)dz/\int B_y(0,0,z)dz - 1|$ at $x_0 = 3$ in: $3\times10^{-4}$ for dipoles, $3\times10^{-3}$ (same definition with the gradient $G$) for quadrupoles. Equivalent isolated multipoles (unit = $10^{-4}$ in$^{-n}$): dipoles $|B^{(2)}/B| < 0.1$ m$^{-2}$ (0.3 units), $|B^{(4)}/B| < 214$ m$^{-4}$ (0.04 units); quadrupoles $|G^{(2)}/G| < 1$ m$^{-2}$ (3 units), $|G^{(3)}/G| < 41$ m$^{-3}$ (1 unit) [protondriver2_2002/01_ch01-03_layout_optics p. 33]. Curvature terms in curved dipoles are small against these error fields [protondriver2_2002/01_ch01-03_layout_optics p. 33].

Closed-orbit response and kick sources [protondriver2_2002/01_ch01-03_layout_optics p. 33, p. 34]:

$$M_{ij} = \frac{\partial x_i}{\partial\Delta x'_j} = \frac{\sqrt{\beta_i\beta_j}}{2\sin\pi\nu}\cos(\psi_i - \psi_j - \pi\nu), \qquad \sigma^2(x_i) = \sum_jM_{ij}^2\sigma^2(\Delta x'_j),$$

with kick rms $\frac{B'l}{B\rho}\sigma_X$ (quadrupole offset), $\frac{Bl}{B\rho}\sigma_\Theta$ (dipole roll, vertical), $\frac{Bl}{B\rho}\sigma_{\Delta B/B}$ (field error, horizontal). Result: rms closed-orbit error 3 to 6.5 mm (base tunes) and 5.5 to 12.5 mm (tuned configuration), the increase being mostly from $\sin\pi\nu$ in the denominator (tunes closer to an integer), plus slightly larger lattice functions [protondriver2_2002/01_ch01-03_layout_optics p. 34]. Note (not in source): the response scales as $\sqrt{\beta_i\beta_j}$, so both the orbit error and the corrector strength needed scale with the peak beta.

Correctors [protondriver2_2002/01_ch01-03_layout_optics p. 24, p. 34, p. 35]: correctors are needed for 5 to 10 mm (or more) orbit excursions; maximum kick 5 mrad in both planes (50 mm horizontal and 77 mm vertical maximum deflection generated). Horizontal: special windings in each dipole (5 mrad is 1.8 % of the long-dipole bend). Vertical: 0.2 m steering magnets; 5 mrad needs 0.10 T at injection and 0.74 T at extraction; capping at 0.5 T (0.3 T) limits full kicks to below 5.1 GeV (2.8 GeV). No room for correctors in cells with RF, so orbit and slope must be minimized at the boundaries of the RF regions.

Linear coupling near $\nu_x - \nu_y = 3$ [protondriver2_2002/01_ch01-03_layout_optics p. 35, p. 36]: $g = \frac{1}{2\pi}\left|\sum\frac{B'_{skew}l}{B\rho}\sqrt{\beta_x\beta_y}e^{i(\psi_x-\psi_y-\delta\theta)}\right|$, $\delta = \nu_x - \nu_y - 3$; a quadrupole rolled by $\Theta$ has $B'_{skew} = 2\Theta B'$. With $\sigma_\Theta = 0.5$ mrad: $\sigma_g = \frac{1}{\pi}\sigma_\Theta(\sum(B'l/B\rho)^2\beta_x\beta_y)^{1/2} = 5.9\times10^{-3}$ (QF at $\beta_x = 13$, $\beta_y = 7.5$ m; QD at 6.0, 15.3 m). Coupling into the other plane about $(1+(\delta/\sigma_g)^2)^{-1/2}$, about 9 % for the base tunes (1 cm horizontal gives about 0.9 mm rms vertical): enough to consider a few skew-quadrupole correctors or a working point farther from the diagonal.

### 11.5 J-PARC RCS errors and orbit correction

- Error assumptions [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 126]: systematic $10^{-4}$ (bending magnets and quadrupoles); random displacement 0.25 mm; random rotation 0.5 mrad.
- Correction scheme: a horizontal corrector next to each focusing quadrupole and a vertical corrector next to each defocusing quadrupole, 54 in total, each with a BPM; BPM resolution 0.2 mm rms [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 124]. Note (not in source): this places correctors where the beta of their plane is largest, as Wei recommends.
- Result: COD up to about 10 mm before correction (read from figure: $x$ from $-13$ to $+12.5$ mm, $y$ from $-6.5$ to $+6$ mm), under 1 mm after [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 124, p. 125].
- Quadrupole tilt: 0.2 mrad rms adds no new resonant behaviour in space-charge simulations; tilts above 0.6 mrad rms are judged not allowed [jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport p. 208]. The stated reason is that the tune split is roughly half an integer, so the tunes stay far from sum and difference resonances even with space-charge depression [jparc_tdr/04_sec2.2.5b-2.2.7_rcs_space_charge_transport p. 208].

### 11.6 J-PARC MR orbit correction

Steering magnets next to each quadrupole; COD sources (1 $\sigma$, Gaussian, cut at 3 $\sigma$): effective length of a bend $0.6\times10^{-3}$ (relative), quadrupole misalignment $0.3\times10^{-3}$ (presumably m); typical COD about 10 mm before and within about 1 mm after correction (rms 2 to 9 mm before, 0.2 to 0.3 mm after for 20 seeds); steering strength mostly below 0.15 T, maximum 0.20 T over 0.2 m at 170 T m [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 240-242].

### 11.7 Nagaitsev-Lebedev correctors and tolerances

[nagaitsev_lebdev_rcs p. 5, p. 26, p. 28-30]
- Every quadrupole has a corrector package: a dipole coil (horizontal at F quadrupoles, vertical at D) and a sextupole coil where the dispersion is non-zero. 124 regular dipole correctors sized from dipole field accuracy < 0.3 % and quadrupole alignment < 1 mm: 11 kG cm (0.054 T over 0.2 m), ramp 1 kG cm/ms. 4 injection correctors per plane (30 kG cm) for painting.
- Trim quadrupoles: two series families F and D (47 each) at $\pm1$ % ($\int G dL$ = 1.1 kG) give a tune range of $\pm0.25$ in both planes; 36 individually powered trims (twice the strength) at both ends of each straight and the middle and ends of each arc for optics correction. Trim strength is set by quadrupole fabrication accuracy (about $2\times10^{-3}$), different magnetization of dipole and quadrupole cores (up to $5\times10^{-4}$), different eddy-current corrections ($5\times10^{-4}$) and the tune range wanted.
- 12 skew quadrupoles (20 cm, 5 kG) for vertical dispersion and x-y coupling.
- Field quality: dipole homogeneity 0.02 % over a 40 mm good-field diameter (44 mm gap); quadrupole nonlinearity (2D) 0.03 % over 40 mm (25 mm pole radius).

### 11.8 Existing Booster correction system

[booster_rookie_book/02_p047-086 p. 48-53]
- Reasons for correctors: magnet and power-supply manufacturing defects, wear of the lamination stamping dies, misaligned laminations (effective length, tilt, twist), survey errors. Correctors handle DC errors (remanent and stray fields) and can be ramped against errors that grow with field.
- A nested package (horizontal dipole, vertical dipole, normal quadrupole, skew quadrupole) at every long and every short straight (48 locations); separate sextupoles (horizontal chromaticity in the odd short straights, vertical chromaticity in long straights L4, L10, L18), harmonic sextupoles, and four octupoles (amplitude-dependent tune) in long straights of periods 8 and 20.
- Dipole correctors: designed for 1.4 cm at 10 m at injection energy (about 1.4 mrad); run DC so the kick falls as $1/p$. Vertical bumps are made in the long straights and horizontal ones in the short straights, where the beam is larger in that plane; three-bumps span 60 m; bump ratios must include the betatron phase advance.
- Skew quadrupoles against coupling resonances $A\nu_x \pm B\nu_y$ = integer; coupling comes from rotated main or correction magnets (survey errors, floor settling) and misaligned laminations.
- Wei: combined-function rings need separate correctors [wei_ring_design/01_p001-028 p. 22].

### 11.9 Main Injector: alignment tolerances, closed orbit, beta beat and orbit system

**Alignment and strength tolerances.**
- Tracking assumptions: 0.25 mm rms misalignment of all dipoles, quadrupoles, sextupoles and BPMs with respect to the closed orbit, both planes; dipole roll 0.5 mrad rms [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 27]. The same values (plus $\Delta B/B$ = 0.25 %) were used for the 150 GeV transfer lines [main_injector_1994/02_sec2.4_beamlines_transfers p. 64].
- BPM alignment tolerance: 2.5 mm random (maximum), 1 mm systematic [main_injector_1994/09_ch3.6_instrumentation p. 347]. Quadrupole magnetic centres: a systematic offset of about 0.25 mm from the geometric centre suggested by two Main Ring quadrupoles (0.26 and 0.47 mm measured); Tevatron BPM-to-quadrupole-centre offsets have mean 0.34 mm, standard deviation 0.60 mm [main_injector_1994/05_ch3.1b_magnets p. 191; main_injector_1994/09_ch3.6_instrumentation p. 347].
- Dipole strength: rms magnet-to-magnet spread $10\times10^{-4}$ with 0.030 T m trims gives a 1 mm orbit; a systematic error of about $5\times10^{-4}$ in the 4 m / 6 m strength ratio is tolerated [main_injector_1994/04_ch3.1a_magnets p. 165].
- Quadrupoles: a satisfactory ring can be built with 12 units rms strength spread; 24 units (Main Ring quadrupoles) also gave a satisfactory ring in tracking [main_injector_1994/05_ch3.1b_magnets p. 191, p. 196, p. 197].

**Closed orbit** [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 27, p. 28, p. 32, p. 46]:
- Sources: horizontal from quadrupole misalignment, random dipole field errors and the systematic dipole strength change $\Delta L$ away from 120 GeV; vertical from quadrupole misalignment and dipole roll.
- 20 seeds: rms of the uncorrected rms orbits 5.0 mm (H), 3.9 mm (V); a typical uncorrected orbit peaks about $\pm12$ mm (read from figure). One seed: 5.10 / 5.56 mm, corrected in three least-squares iterations to $4.8\times10^{-4}$ / $1.0\times10^{-8}$ mm. The magnet chapter quotes about 6 mm rms uncorrected [main_injector_1994/05_ch3.1b_magnets p. 209].
- Breakdown for one seed at 8.9 GeV (mm, H / V): all 5.93 / 4.37; dipole systematic including $\Delta L$ 1.05 / 0; dipole random 5.04 / 0; quadrupole systematic and random 0 / 0; displacement and rotation 2.62 / 4.09. Note (not in source): horizontally the dipole field errors dominate, vertically the misalignments and rolls.
- Corrector strength needed: about 50 µrad in both planes at both energies (a few outliers up to about 90 µrad, read from figure), against 2000 µrad (H) and 1300 µrad (V) available at 8.9 GeV [p. 28, p. 34].

**Beta beat** [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 28, p. 30, p. 31, p. 35, p. 36, p. 41]:
- Random errors and misalignments give an average maximum $\delta\beta/\beta$ of about 7 %, mostly from random quadrupole strength errors, plus under 2 % from the length mismatch between short and long quadrupoles; per-seed maxima 2.5 to 12.5 % (read from figure).
- Quadrupole sorting: all recycled quadrupoles remeasured, large deviations sent to beamlines, the 128 ring quadrupoles split into stronger-than-mean (F bus) and weaker-than-mean (D bus); the strength-error sigma falls from 24 to 7 units, reducing $\Delta\beta/\beta$ by a few percent; pairs of strong or weak quadrupoles exactly one FODO cell apart reduce it further. After shuffling about $\pm2.5$ % (up to $\pm4.5$ %) at 8.9 GeV; about $\pm2$ % at 120 GeV after shuffling and half-integer correction (read from figure).
- Half-integer correction: Section 8.9.

**Orbit and optics correction hardware.**
- BPMs: one new four-stripline BPM inside the downstream end of every quadrupole, 208 in all, about 4 per betatron wavelength in each plane; one plane per quadrupole (plates combined in pairs in the tunnel), because measuring both planes at every quadrupole improves the rms corrected orbit by only 10 %; both planes at 20 locations near beam transfer points, 5 of them large-aperture BPMs outside the quadrupole next to Lambertsons. Placing the BPM inside the quadrupole conserves tunnel space, keeps the beam-pipe shape and lowers impedance [main_injector_1994/09_ch3.6_instrumentation p. 342, p. 344]. The tracking section says vertical position is measured at F quadrupoles and horizontal at D (as printed), with corrector kicks just after the BPMs [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 27]; this is the opposite of the corrector assignment below and of the usual choice (each plane at its own $\beta$ maximum); the source does not resolve it.
- BPM accuracy budget: largest single term 1 mm from AM-to-PM nonlinearity and beam size for a 20 $\pi$ beam 10 mm off centre at 8 GeV; geometric-to-magnetic centre 0.5 mm; cable matching 0.6 to 0.76 mm; 8-bit ADC 150 µm per bit [main_injector_1994/09_ch3.6_instrumentation p. 347, p. 351]. Turn-by-turn data (1024 turns, both planes) at two locations give tune and coupling by FFT [main_injector_1994/09_ch3.6_instrumentation p. 352].
- Trim dipoles: a horizontal trim dipole next to every focusing and a vertical one next to every defocusing quadrupole, built in two halves to assemble around the beam pipe; 0.060 T m (H) and 0.030 T m (V), 0.305 m steel, 17 in physical length; 120 µrad (normal) and 180 µrad (straight-section version, 0.090 T m) at 150 GeV/c; sized to correct errors up to 4 mm (H) and 3 mm (V) at 150 GeV [main_injector_1994/05_ch3.1b_magnets p. 209, p. 210].
- Note (not in source): at 8 GeV ($B\rho = 29.65$ T m) the same 0.060 / 0.030 T m give 2.0 / 1.0 mrad, close to the 2000 / 1300 µrad quoted for 8.9 GeV. Against the 50 µrad needed this is a factor 20 to 40 of margin at injection; in an RCS the corrector must ramp with the field to keep the margin at extraction.
- Multipole correctors: 16 trim quadrupoles (half-integer stopband, slow extraction), 16 skew quadrupoles (coupling), 62 octupoles, 108 chromaticity sextupoles; trim and skew sextupoles available [main_injector_1994/05_ch3.1b_magnets p. 207, p. 208].

## 12. Keeping the peak beta small

### 12.1 Why peak beta matters

- Transverse acceptance must hold [wei_ring_design/01_p001-028 p. 9, p. 10]: (1) betatron oscillations; (2) the off-momentum orbit from dispersion; (3) design orbit bumps (injection, extraction, diagnostics); (4) closed-orbit errors from dipole errors, impedance and image charge; (5) beta beating from gradient errors; (6) loss of dynamic acceptance from nonlinear field errors; (7) diffusion from intrabeam scattering; plus clearance for halo collimation and for injection and kicker faults. Items (1), (4), (5), (6) scale with $\sqrt\beta$ or $\beta$ (Note (not in source): the beam half size is $\sqrt{\beta\epsilon + (D\delta)^2}$, so magnet apertures scale with $\sqrt{\beta_{max}}$).
- SNS RCS-version example: painted beam $260\pi$ µm (full, unnormalized), vacuum-pipe acceptance above $520\pi$ µm at $\Delta p/p = \pm1$ % at all working tunes, collimators at $300\pi$ to $400\pi$ µm in dispersion-free regions, and $\pm2$ % momentum acceptance in dispersive regions [wei_ring_design/01_p001-028 p. 11]. Note (not in source): pipe/beam emittance ratio 2.0; collimator/beam 1.15 to 1.54.
- Design aims for a FODO arc: low $\beta^+$, low $D$, low $\beta^+/\beta^-$ (halo) [wei_ring_design/01_p001-028 p. 6, p. 7]. Fringe-field kicks and the multipole tune shifts grow with emittance and with $\beta$ at the magnet [wei_ring_design/01_p001-028 p. 21, p. 27].

### 12.2 Rules from the sources

- FODO: $\beta^+/L_c$ is smallest (1.665) at $\mu_c = 75.6$ deg and rises slowly between 60 and 90 deg (1.73 and 1.71); so peak beta in a FODO arc is set mainly by the cell length [wei_ring_design/01_p001-028 p. 7] (Note (not in source): evaluation of the formula).
- Long doublet or triplet straights raise the peak beta above the arc value: SNS about 28 m in the doublet straight against 13 m in the arc; J-PARC 3-GeV RCS about 36 to 40 m in the straight against about 19 to 21 m in the arc (read from figures) [wei_ring_design/01_p001-028 p. 7, p. 9].

- Tang: apertures drive magnet and power-supply cost because the physical acceptance is large (a few hundred $\pi$ mm mrad, nearly equal in H and V). Optimize beta mainly at the magnets, especially the dipoles (longer than in electron rings). A less modulated beta reduces the largest quadrupole apertures. Small betas in the straights reduce the apertures of injection and extraction magnets and RF cavities. A triplet lattice gives long drifts with small betas (CSNS) [tang_ring_design p. 5, p. 7, p. 8].
- Main Injector: "$\beta$ is kept small by a short quadrupole spacing", two dipoles per half-cell instead of four, halving the peak $\beta$ against the Main Ring (58 m against 110 m) and cutting the peak dispersion to a third (1.9 m against 6.6 m); dispersion matching around every straight keeps the maximum dispersion anywhere at the standard-cell value, and straights made of dipole-free arc cells keep $\beta$ there at or below the arc value [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 8, p. 13, p. 14]. The cost appears in the chromaticity correction (Section 9.9). The MAD maxima (60.0 / 63.1 m) are 5 to 10 % above the 57 to 58 m quoted, from residual beating where suppressors meet arcs (Section 2.6); random errors add about 7 % on average and up to 12 % for a seed (Section 11.9).
- Peak betas of three superperiods plotted by Tang (read from figure, approx.) [tang_ring_design p. 6]: CSNS triplet about 26.5 m; SNS hybrid about 28 m; J-PARC RCS FODO about 38 m.
- Physical and collimation acceptances (Tang, Table 3; normalization not stated) [tang_ring_design p. 8]: Fermilab Booster 24.3 / 15.0; AGS Booster 250 (H) / 125 / and 185 (H) / 90 (V); ISIS 540 (H) / 430 (V) and 300; SNS 310 and 240; J-PARC RCS 486 and 324; CSNS 540 and 350; ESS (2002) 480 and 270 ($\pi$ mm mrad).

### 12.3 PD2 aperture criterion and lattice-function bounds

Aperture criterion [protondriver2_2002/01_ch01-03_layout_optics p. 18]:

$$A = \left(\frac{3\varepsilon_N\beta_{max}}{\beta\gamma}\right)^{1/2} + D_{max}\frac{\Delta p}{p} + \text{c.o.d.},$$

$A$ the required half-aperture, $\varepsilon_N$ the normalized emittance ($40\pi$ mm mrad, 100 %), $\beta\gamma$ at injection, c.o.d. "generously" 10 mm; the factor 3 holds the halo seen in high-intensity proton machines. With PD2 numbers this gives the 4 in x 6 in good-field region (source page arithmetic at 600 MeV, $\Delta p/p = 1$ %: vertical $43.3 + 10 = 53$ mm half aperture; horizontal $37.4 + 25.2 + 10 = 72.6$ mm).

Informal criterion: $\beta \le 20$ m and $D \le 2.5$ m, giving a maximum horizontal excursion of about $\pm5$ cm from the closed orbit, evenly divided between dispersion and emittance [protondriver2_2002/01_ch01-03_layout_optics p. 23].

PD2 lists the present Booster's large lattice functions (max $\beta$ 33.7 m, max $D$ 3.2 m) among the features that make an intensity increase difficult, and the smaller PD2 values (15.1, 20.3, 2.5 m) among its design answers [protondriver2_2002/01_ch01-03_layout_optics p. 12].

Note (not in source): at 0.8 GeV injection ($\beta\gamma = 1.560$) the same formula with $\varepsilon_N = 40$ mm mrad gives a betatron term $\sqrt{3\cdot40\times10^{-6}\cdot\beta_{max}/1.560}$: 34.0 mm at $\beta_{max} = 15$ m, 39.2 mm at 20 m, 48.1 mm at 30 m. Each 10 m of peak beta costs about 4 to 9 mm of half-aperture in this range.

### 12.4 What raised peak beta in the sources' alternatives

- Missing-magnet PD2 version: $\beta_{max}$ 26 / 30 m and $D_{max}$ 3 m (text) [protondriver2_2002/01_ch01-03_layout_optics p. 42].
- Imaginary-$\gamma_t$ triangle: low $\beta_y$ regions must coincide with negative dispersion, and "small $\beta$ in one place requires large $\beta$ elsewhere": $\beta_{max}$ 41.4 / 36.1 m, $|D|_{max}$ 3.8 m [protondriver2_2002/01_ch01-03_layout_optics p. 40, p. 42].
- Vertical edge focusing of rectangular dipoles: $\beta_y$ in the PD2 arcs 17 to 20 m against 17.7 m in a straight cell [protondriver2_2002/01_ch01-03_layout_optics p. 26, p. 28].

### 12.5 J-PARC RCS aperture hierarchy

- Painting emittance 216, collimator acceptance 324, physical aperture at least 486 $\pi$ mm mrad (each 1.5 times the previous), plus $\Delta p/p = \pm1$ %, applied around the whole ring including injection bump and extraction [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119, p. 122, p. 153].
- Collimation efficiency against physical aperture (aperture scaled 0.7 to 1.3 of design, read from figure): transverse halo about 40 % at 0.7, 94 % at 0.8, 99 % at 0.9 and above; longitudinal halo 99 % only from 1.0. Efficiency saturates above the design value, so larger apertures are not worth the cost of larger gaps and bores [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 151].
- Apertures: pipe 267 mm diameter outside dipoles; dipole pipe elliptical 120 x 93.5 mm (probably semi-axes) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 148, p. 151].
- Note (not in source): because the aperture must hold $\sqrt{486\pi\ \text{mm mrad}\cdot\beta}$ around the whole ring, the peak beta (26 to 30 m) sets the 267 mm pipe; at $\beta = 26.3$ m the 486 $\pi$ mm mrad half size is $\sqrt{486\times10^{-6}\cdot26.3} = 113$ mm.

- J-PARC MR: arc module $\beta_x$ 3.9 to 35 m, $\beta_y$ 4.7 to 36 m with about 17 m cells; insertion $\beta_x$ up to 37 to 39 m at the electrostatic-septum half-cell; the momentum-compaction scans raise $\beta_y$ to 47 m or more at the ends of the $\alpha$ range (read from figures) [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 236-240]. Note (not in source): $\beta_{max}/L_c\approx35/17 = 2.1$, above the FODO minimum of 1.67, because of the 270 deg module phase advance per 3 cells (90 deg per cell) and the missing-bend modulation.

### 12.6 Eldred-Valishev: aperture, magnet size and eddy heating all scale with beta

- Aperture radius for $k\sigma$, round pipe, 95 % normalized emittance $\epsilon_n$ [eldred_valishev_rcs p. 15]:
  $$a(k) = \frac{k}{1.96}\left[\max(\beta_x,\beta_y)\frac{\epsilon_n}{\gamma\beta}\right]^{1/2} + \max(D_x,D_y)\delta_{max}.$$
  Following J-PARC: collimator acceptance 3 $\sigma$; ring acceptance 1.5 times the collimator acceptance ("3.6 $\sigma$"). The existing Booster aperture is just under 3 $\sigma$ vertically. Example: 24 mm mrad at 1.0 GeV, $\beta_{max} = 13$ m gives 2.45 cm, with $D = 1.2$ m and $\delta_{max} = 0.5\times10^{-3}$ 2.51 cm [eldred_valishev_rcs p. 15].
- Magnet size scales with aperture squared (transverse, return flux) or cubed (longitudinal, same integrated field), so minimize beta especially in high-field magnets [eldred_valishev_rcs p. 15].
- Eddy figure of merit $\chi = \max(\beta_x,\beta_y)/\rho^2$ (m$^{-1}$): beam-pipe eddy power per area $\propto\sigma_0d\,\epsilon_nf_{RCS}^2(p_f-p_i)^2\chi$. Their lattice has $\chi = 0.010$, limit about 0.012 for a 0.45 mm Inconel 718 pipe at 15 Hz (about 20 K rise without forced cooling); the Booster lattice has $\chi = 0.017$, J-PARC RCS 0.22. Lowering $\chi$ further generally costs circumference [eldred_valishev_rcs p. 16, p. 17]. Note (not in source, arithmetic on the source page): eddy heating scales as $f^2$, so 20 Hz gives 1.78 times the 15 Hz heating at the same $\chi$.
- Note (not in source): scaling the limit to 0.8 to 8 GeV at 20 Hz with the same pipe and emittance: $(p_f-p_i)^2$ is $(8.889-1.463)^2 = 55.1$ against $(11.90-1.696)^2 = 104.1$ (GeV/c)$^2$, times $(20/15)^2 = 1.78$, gives 0.94 of the source's heating, so the limit becomes about $\chi\le0.012/0.94 = 0.0128$ m$^{-1}$. For the 474.2 m ring at 1.4 T ($\rho = 21.2$ m) this needs $\max\beta\le0.0128\times21.2^2 = 5.8$ m, which no lattice in the references reaches; at $\rho = 30$ m (0.99 T) the limit is 11.5 m. The existing Booster with $\chi = 0.017$ would be above the limit. The $\chi$ criterion applies only if a thin metallic pipe is used in the dipoles; with ceramic chambers (J-PARC) it does not apply [eldred_valishev_rcs p. 17].

### 12.7 Nagaitsev-Lebedev: small aperture from small beta

Normalized acceptance 40 mm mrad at 2 GeV gives a maximum beam half-size of 14 mm at the regular-cell $\beta_{max}$; 6 mm is left for orbit distortion, within the normal orbit distortion of the present Booster; chamber 22 mm outer radius, 0.7 mm wall, round stainless steel; the dipole sagitta (1.7 cm) requires a curved chamber [nagaitsev_lebdev_rcs p. 3, p. 6, p. 10]. Small chamber means small magnets (44 mm dipole gap, 25 mm quadrupole pole radius) against 101.6 x 152.5 mm good-field area in PD2 [nagaitsev_lebdev_rcs p. 26].

Note (not in source): scaling to 0.8 GeV injection ($p = \sqrt{0.8^2 + 2\times0.8\times0.93827} = 1.463$ GeV/c, $\beta\gamma = 1.463/0.93827 = 1.559$, against 2.968 at 2 GeV), the same normalized acceptance gives a half-size larger by $\sqrt{2.968/1.559} = 1.38$, i.e. $14.3\times1.38 = 19.7$ mm at $\beta = 15.2$ m.

### 12.8 Main Injector: beam size at 8 GeV and what a 474 m version would give

- MI admittance requirement 40 $\pi$ mm mrad normalized (95 %) at 8.9 GeV/c in both planes, three times the Main Ring's; beam sigma 4.5 mm at 8 GeV for 20 $\pi$ at $\beta$ = 57 m [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 8, p. 9; main_injector_1994/09_ch3.6_instrumentation p. 366]. Beam pipe in the magnets about 5.08 cm x 12.3 cm (full height x width, approximately elliptical) [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 117].
- The 8 GeV line reaches its largest $\beta$ (about 68 m) in the Booster matching section, beam size $\pm17$ mm for 40 $\pi$ [main_injector_1994/02_sec2.4_beamlines_transfers p. 51]; its regular 90 deg cells of 30.02 m have $\beta_{max}$ 50.7 m (1.69 $L_c$) [main_injector_1994/12_appendix_lattice_files p. 536].
- Note (not in source): scaling the MI cell to the Booster circumference at the same phase advance, $\beta_{max}\approx1.7L_c$: the 34.58 m MI cell gives 58 m; a 474.2 m ring needs $L_c\le9$ m (53 or more cells) for $\beta_{max}\le15$ m (Consequences, requirement 10). 474.2 m is 27.4 MI half-cells (arithmetic on the source page).

## Consequences for the Booster replacement

Requirement numbers from `master_prompt.txt`. All arithmetic below is Note (not in source) unless a reference is given.

**1. Circumference 474.2 m.** Two of the references are designs at exactly this circumference: the existing Booster (24 periods of 19.758 m) [booster_1973/01_p001-053 p. 14] and PD2 (44 doublet cells of 10.777 m, two arcs of 5 three-cell modules and two 7-cell straights) [protondriver2_2002/01_ch01-03_layout_optics p. 25]. PD2 found that 474.2 m "severely limits the amount of space available for utility hardware" [protondriver2_2002/01_ch01-03_layout_optics p. 22]. Cell counts for other cell lengths: 474.2/8.382 = 56.6 (Nagaitsev-Lebedev cell), 474.2/10.527 = 45.0 (Chou cell), so these cells need small rescaling to close the ring. Chou states his modular scheme scales to other sizes and to racetrack shapes [chou_rcs p. 2]. The Main Injector is exactly 7 times 474.2 m (3319.419 m) with $h = 588 = 7\times84$ [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 8, p. 9]; the replacement must keep this ratio. The MI half-cell (17.29 m) is 1/27.4 of the Booster circumference, so its cell does not transfer; its construction rules do (Sections 5.8, 6.4).

**2. Dipole field below 1.4 T.** At 8 GeV the total dipole length must be at least $2\pi\times29.65/1.4 = 133.1$ m, 28 % of 474.2 m. PD2 used 1.49 T with dipoles filling 26.32 % of the circumference [protondriver2_2002/01_ch01-03_layout_optics p. 26, p. 27] ($0.2632\times474.2 = 124.8$ m $= 10\times(2\times5.646 + 1.188)$ m; $2\pi\times29.65/124.8 = 1.49$ T, consistent), and Chou 1.5 T with 124.8 m [chou_rcs p. 2]; both exceed 1.4 T and would need about 8.3 m more dipole length. Missing-bend schemes put all bending into two of three cells, so the remaining dipoles must be longer (the 133 m is fixed); this takes drift space from the bend cells. Padidar used exactly the 1.4 T limit ($\rho\ge21.2$ m) as a constraint [padidar_lattice_optimization p. 4].

**3. Stable Twiss solution (MAD-X).** What the references give for a stable, well-behaved linear lattice:
- Periodic cells or modules, with arcs whose total phase advance makes them achromatic or transparent (sections 5.0 to 5.7); dispersion zero in the straights.
- Tunes away from integer and half-integer and from low-order structure resonances of the chosen superperiodicity; tunes split by about 0.5 or more, unless a close-tune scheme is chosen deliberately (section 8).
- Edge focusing of rectangular dipoles included; no module phase advance of $\pi$ in a plane with edge focusing (PD2) [protondriver2_2002/01_ch01-03_layout_optics p. 41].
- Reference targets for an 8 GeV ring: $\beta_{max}$ 15 to 21 m, $D_{max}$ 2.4 to 2.5 m, $\gamma_t$ 13.8 to 18.6, natural chromaticity $-12$ to $-25$ (table in 2.6).
- Robustness: J-PARC RCS beta changes less than 15 % for a half-unit tune change [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 122]; Chou $\Delta\beta < 0.4$ m and $\Delta D < 0.14$ m at $\pm1$ % momentum [chou_rcs p. 2]. These can serve as checks for a MAD-X solution.
- Main Injector checks [main_injector_1994/12_appendix_lattice_files p. 529; main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 28, p. 30, p. 31; main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 108]: the MAD summary (tunes, chromaticities, $\alpha_c$, $\gamma_t$, $\beta_{max}$, $D_{max}$, rms $D$) is what a MAD-X TWISS summary reports and can be used the same way; with 0.25 mm / 0.5 mrad errors expect about 7 % beta beat and 4 to 5 mm rms uncorrected orbit in a 90 deg FODO ring of 104 cells; keep the fractional tunes away from the half integer (MI: 0.425 / 0.415) or provide two orthogonal harmonic trim-quadrupole families (beat 76 % at 0.485 before correction). Note (not in source): a MAD-X error study (EALIGN with 0.25 mm and 0.5 mrad, EFCOMP with the multipoles of Section 10.6) followed by CORRECT with one BPM and one corrector per quadrupole reproduces the MI procedure; the orbit and beat numbers scale with $\sqrt{\beta}$ and the number of magnets, so a 474 m ring with lower $\beta$ will give smaller values.

**4. Spacing between components.** Padidar: at least 0.2 m between magnetic elements (coil ends, flanges) [padidar_lattice_optimization p. 4]. Nagaitsev-Lebedev cell: 20 cm quadrupole to corrector, 20 cm corrector package, 30 cm corrector to dipole, 70 cm dipole to quadrupole [nagaitsev_lebdev_rcs p. 5]. Wei: iron-to-iron distance about equal to the diameter of the pole opening [wei_ring_design/01_p001-028 p. 22]. PD2 doublet: 0.47 m between QD and QF, 0.19 m to the trims [protondriver2_2002/01_ch01-03_layout_optics p. 25]. Main Injector arc half-cell: quadrupole centre to sextupole exit 1.668 m, sextupole to octupole 0.242 m, dipole exit to dipole exit 6.455 m for a 6.096 m dipole (so about 0.36 m between dipoles), corrector exit to quadrupole centre 1.232 m (derived from the MAD printout on the source page) [main_injector_1994/12_appendix_lattice_files p. 509]; correctors are 2 to 5 in longer than their steel (sextupole 18 / 21 in, trim dipole 12 / 17 in), the quadrupole effective length extends 28 mm per end beyond the laminations, and BPMs sit inside the quadrupoles to save space [main_injector_1994/05_ch3.1b_magnets p. 188, p. 205, p. 207, p. 209; main_injector_1994/09_ch3.6_instrumentation p. 342]. Details: `vacuum_chambers_and_component_spacing.md`.

**5. 0.8 to 8 GeV.** $B\rho$ goes from 4.88 to 29.65 T m (ratio 6.08). The aperture is set at injection: with the PD2 criterion and $\varepsilon_N = 40\pi$ mm mrad, the betatron half-aperture is 34.0, 39.2 and 48.1 mm at $\beta_{max}$ = 15, 20 and 30 m (section 12.3). The Nagaitsev-Lebedev beam half-size (14.3 mm at 2 GeV) becomes 19.7 mm at 0.8 GeV for the same $\beta_{max}$ (section 12.7). Low injection energy raises the space-charge tune shift (Eldred-Valishev 0.44 at 0.8 GeV against 0.35 at 1.0 GeV for 26e12 protons) [eldred_valishev_rcs p. 15], which makes a structure-resonance-free footprint (section 8) and a higher superperiodicity more valuable.

**6. No transition crossing.** Need $\gamma_t > 9.53$ ($\alpha_c < 0.0110$) with real $\gamma_t$, or imaginary $\gamma_t$ [alpha_c_tutorial p. 16]. With $\gamma_t\approx\nu_x$ for regular FODO [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 232], the horizontal tune must be well above 9.5 unless the dispersion in the bends is suppressed (missing bends, achromatic modules). The 8 GeV designs: PD2 $\gamma_t$ 13.8 at $\nu_x$ 11.75 (96 deg doublet cells, achromatic modules); Chou 18.6 at 11.98 (90 deg doublet, missing dipole); Nagaitsev-Lebedev 15.2 at 18.42 (102 deg FODO) (table 2.6). Higher phase advance per cell lowers $D$ and $\alpha_c$ but raises $\beta^+/\beta^-$. The existing Booster ($\gamma_t = 5.45$, $\nu_x = 6.7$) is the counter-example; so is the Main Injector ($\gamma_t = 21.6$ at $\nu_x = 26.4$, ratio 0.82), whose dispersion suppressors and missing-dipole straights do not change the plain-FODO relation [main_injector_1994/12_appendix_lattice_files p. 529]. Full treatment: `transition_free_lattices.md`.

**7. RF real estate for 20 Hz.** RF only in dispersion-free straights (sections 1.2 and 6). Requirements quoted: at least 1.2 MV for the Booster at 20 Hz, up to 2 MV with beam loading [eldred_valishev_rcs p. 17]; with present cavities (60 kV per 2.25 m) 1.2 MV is 20 cavities, 45 m of cavity length; with perpendicular-biased cavities about 22.5 m (arithmetic on the source page). PD2 at 15 Hz needed at least 21 cavities of 2.35 m (49.35 m), three per 7.05 m straight cell [protondriver2_2002/01_ch01-03_layout_optics p. 23, p. 24]. The Main Injector packs 18 cavities at 2.8225 m pitch, 4 or 5 per 17.29 m half-cell, in four dispersion-free half-cells ($|D|\le0.1$ m) [main_injector_1994/12_appendix_lattice_files p. 507, p. 528]. So the lattice must leave roughly 25 to 50 m of dispersion-free drift for RF, in drifts of at least about 2.3 to 7 m each, plus injection, extraction and collimation straights. Eddy heating of a metallic chamber rises by $(20/15)^2 = 1.78$ against 15 Hz designs [eldred_valishev_rcs p. 16]. Details: `rf_acceleration_and_ramp.md`.

**8. Injection straight at least 8 m.** The regular cells in the references give at most 7.1 m (PD2 doublet) or 7.55 m (Chou) of free drift [protondriver2_2002/01_ch01-03_layout_optics p. 25; chou_rcs p. 2]; Eldred-Valishev's longest insertion is 6.5 m [eldred_valishev_rcs p. 19]. Nagaitsev-Lebedev obtain a 10.43 m drift by replacing six FODO quadrupoles with two doublets over seven half-cells [nagaitsev_lebdev_rcs p. 4, p. 16]; J-PARC RCS insertion drifts are about 7 m [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 142]. So an 8 m injection drift needs a dedicated insertion (doublet or triplet), and its beta peaks will be the ring's highest unless designed for it. Alternatively, as in the Main Injector, a straight can be built from regular cells with the dipoles left out (Section 6.4); the injection drift is then the free length of one half-cell, so the half-cell must be long enough. Note (not in source): the MI half-cell (17.29 m, 2.13 m quadrupole) leaves about 13 m free without dipoles; a FODO cell of 9 m (the length that gives $\beta_{max}\le15$ m, requirement 10) has 4.5 m half-cells and cannot give 8 m this way, so with this construction the 8 m drift and the peak-beta goal conflict; a doublet cell (PD2, 7.1 m free in 10.78 m) comes closer. Phase-advance rules from the MI: at least 135 deg per straight so that kicker and septum fit in it; injection kickers 90 deg downstream of the Lambertson; a quadrupole next to the Lambertson may need to be rolled or enlarged for the injected beam; orbit bumps at the septum beyond about 25 mm cost dynamic aperture [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 18, p. 29; main_injector_1994/02_sec2.4_beamlines_transfers p. 59; main_injector_1994/05_ch3.1b_magnets p. 187]. Foil beta: PD2 chose about 10 m in both planes; Nagaitsev-Lebedev $\sqrt{\beta_x\beta_y} = 20.5$ m; at least $2\pi/3$ phase advance from foil to first arc for scattering collimators (Eldred-Valishev) [protondriver2_2002/01_ch01-03_layout_optics p. 23; nagaitsev_lebdev_rcs p. 3; eldred_valishev_rcs p. 18]. Details: `injection_straight_and_h_minus_injection.md`.

**9. 10 ft tunnel.** This topic's sources say nothing about tunnel width. The existing Booster magnets sit in a 10 ft wide, 8 ft high tunnel against the inner wall [booster_1973/01_p001-053 p. 5, p. 6]. Neither the references nor this page address fitting a new cell structure to the existing 24-fold tunnel geometry. See `booster_tunnel_and_footprint.md`.

**10. Minimize peak beta.** What the references say, in order of effect:
- Cell length: $\beta_{max}\approx1.7L_c$ for a FODO between 60 and 102 deg. The existing Booster's 33.7 m comes from its 19.76 m period; cells of 8.4 to 10.8 m give 15 to 18 m (sections 2.1, 2.5, 2.6). Note (not in source): for $\beta_{max}\le15$ m, $L_c\le15/1.665 = 9.0$ m, at least 53 cells in 474.2 m.
- Phase advance near 75.6 deg minimizes $\beta^+/L_c$, but the curve is flat (within 4 % from 60 to 90 deg); the choice is usually driven by $\gamma_t$ and dispersion, not beta.
- Straights: matched doublet or triplet straights raise peak beta locally (SNS about 28 m, J-PARC RCS 26 to 30 m, Eldred-Valishev 30 m, Nagaitsev-Lebedev about 40 m at injection) against 13 to 15 m in the arcs; Padidar's optimizer brought a doublet-straight DBA cell from 29.91 to 17.80 m [padidar_lattice_optimization p. 16]. Identical cells in arcs and straights (PD2, Chou, Main Injector) avoid this; the MI adds 3/4-length suppressor cells on two busses and still keeps the ring maximum within about 5 % of the arc value (Sections 5.8, 6.4, 12.2).
- Edge focusing of rectangular dipoles adds a vertical beta wave (PD2 17 to 20 m against 17.7 m) [protondriver2_2002/01_ch01-03_layout_optics p. 28].
- Missing-magnet and imaginary-$\gamma_t$ schemes raise peak beta (PD2 alternatives 26 / 30 m and 41.4 / 36.1 m).
- The beta that matters most is at the dipoles (largest magnets) [tang_ring_design p. 7; eldred_valishev_rcs p. 15]. Larger beta is acceptable over a short section if the aperture is raised there [padidar_lattice_optimization p. 19].

## Open points and gaps in the references

**Not covered by the references (silent, not left out):**
- No thin-lens formulas for doublet, triplet or DBA cells; only FODO formulas are given (Wei, Cousineau). DBA appears only in Padidar's optimized cell.
- No systematic comparison of cell types at equal circumference, energy and constraints; the comparison in 2.6 mixes machines of 220 to 1567.5 m and 1 to 50 GeV.
- No mechanism is given for Tang's "below 90 deg per period" rule (it cites its ref. [36]); 8 GeV designs at 96 and 102 deg exist.
- Superperiodicity: Wei and Tang favour 2 to 4, Eldred-Valishev 8; no source studies the choice for a 474 m ring with 0.8 GeV injection.
- No dynamic-aperture study with space charge; all DA results are single-particle. No DA study of any lattice at 0.8 GeV injection.
- Phase-advance rules for the injection straight are only: $\ge2\pi/3$ foil to first arc (Eldred-Valishev), $\approx180$ deg between painting kickers (PD2), $\ge135$ deg per straight and kicker 90 deg after the Lambertson (Main Injector, for single-turn proton injection, not H$^-$ painting).
- No guidance on fitting a new lattice into the existing tunnel geometry (24-fold, 6 m and 1.2 m straight positions).
- The repetition rates of SNS, ESS, CSNS, Chou and Padidar rings are not given in the source pages used.
- The Main Injector is the only source with a complete error-and-tracking study (measured multipoles, misalignments, correction, DA over the storage time), but it is a slow-cycling ring (cycle 1.47 to 4 s, about 3 T/s) at 8.9 GeV/c injection. Nothing in the references repeats such a study for an RCS at 0.8 GeV, with eddy-current multipoles of a 20 Hz ramp or with space charge.
- The MI lattice appendix prints only Twiss and survey output, no element lengths, gradients or bend angles of the ring; quadrupole strengths cannot be recovered from it [main_injector_1994/12_appendix_lattice_files p. 507].
- No source explains the MI rule "at least 135 deg per straight" beyond "space for kickers and septa".

**Main Injector conflicts (both values kept in the text):**
- $\beta_{max}$ 57 m (Table 1-1) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9], 58 m (text) [p. 14], 60.00 m ($\beta_x$) and 63.08 m ($\beta_y$) in the MAD printout [main_injector_1994/12_appendix_lattice_files p. 529]; $D_{max}$ 1.9 m against 1.972 m.
- $\gamma_t$ 21.8 (Table 1-1) against 21.60 (MAD); natural chromaticity $-33.6/-33.9$ (Table 1-1), $-33.68/-32.87$ (MAD), $-33.65/-32.87$ (magnet chapter) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9; main_injector_1994/12_appendix_lattice_files p. 529; main_injector_1994/05_ch3.1b_magnets p. 200]. Note (not in source): the MAD printout (September 1994) may be a later iteration than Table 1-1.
- RF straight 136 m (p. 14) against 138 m (p. 18); the survey gives 138.309 m quadrupole centre to quadrupole centre.
- Dynamic aperture "about twice the design aperture" (p. 30) against 127 $\pi$ = 3.2 times the 40 $\pi$ admittance (p. 29): amplitude against emittance (Section 10.6).
- Uncorrected rms orbit 5.10 / 5.56 mm (one seed, p. 27), 5.93 / 4.37 mm (Table 2.3-3, one seed), 5.0 / 3.9 mm (rms of 20 seeds, p. 28), about 6 mm (magnet chapter, p. 209).
- BPM plane: vertical at F and horizontal at D quadrupoles (tracking section, p. 27, as printed) against horizontal correctors at F and vertical at D quadrupoles (magnet chapter, p. 209); not resolved in the source.
- The dispersion pattern on the two sides of a straight in Fig. 2.1-2 is not mirror-symmetric (1.65 m against 0.9 m peak), not explained [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 16].
- Sextupole design current 300 A against 331 A peak in the ramp program; inductance 2.8 mH against 0.95 mH [main_injector_1994/05_ch3.1b_magnets p. 201, p. 205, p. 208].

**Conflicts between or within sources (both values kept in the text):**
- SNS working point (6.23, 6.20) [wei_ring_design/01_p001-028 p. 10; tang_ring_design p. 7] against (6.40, 6.30) on the Cousineau slide [alpha_c_tutorial p. 15].
- J-PARC RCS working point: (6.68, 6.27) nominal, (6.72, 6.35) bare design and Wei table, (6.64, 6.27) recommended [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 122, p. 135, p. 137]. $\beta_{max}$ 26.3 m (table) against 28.6 to 30 m (TDR figures) and about 36 to 40 m in the straight in the review figures of Wei and Tang (possibly an earlier lattice version) [wei_ring_design/01_p001-028 p. 9; tang_ring_design p. 6]. $\gamma_t$ 9.14 [p. 122, p. 740], 9.17 [jparc_tdr/01_ch1_overview_and_contents p. 47], 8.95 [jparc_tdr/13_ch10b_parameter_list p. 778]. Sextupole families 3 or 2. Chromatic tune spread $\pm0.85$ (text) against $\pm0.085$ (figure).
- J-PARC MR working point (22.33, 22.28) [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 238], (22.25, 22.23) [jparc_tdr/13_ch10b_parameter_list p. 769], (22.4, 22.25) [wei_ring_design/01_p001-028 p. 10]; modules per arc 6 or 8 in different places of the optics chapter (8 used in the design).
- PD2: dipole bend radius 19.77, 19.86 or 19.93 m; peak field 1.5 or 1.49 T; missing-magnet alternative numbers in text (26 / 30 m, $D$ 3 m) against table (19.2 / 20.7 m, $D$ 4.33 m); DA tracking $10^5$ turns (text) against $10^4$ (figure legend) [protondriver2_2002/01_ch01-03_layout_optics p. 31, p. 40, p. 42].
- Eldred-Valishev: transition energy 12.5 GeV (Table 5) against 13 GeV (Table 1); $\beta_{max}$ 13 / 30 m (table) against about 12 / 27 m (figure); $D_{max}$ 1.2 m against about 1.0 m; kinetic or total energy not stated [eldred_valishev_rcs p. 7, p. 19].
- Nagaitsev-Lebedev: 130 (p. 4) or 132 (p. 26) quadrupoles; quadrupole gradient 17.675 T/m over 0.659 m (Table II) against 17.43 T/m over 0.612 m (Table V) [nagaitsev_lebdev_rcs p. 5, p. 29].
- J-PARC MR $\beta_x$ at the electrostatic septum: 34.5 m, $\alpha_x = 0.02$ printed [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 233; jparc_tdr/13_ch10b_parameter_list p. 781] against about 37 to 39 m read from the optics figures [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 237, p. 238].
- Tang's acceptance table (Fermilab Booster 24.3 / 15.0 $\pi$ mm mrad) has no stated normalization and does not match the 1973 acceptances (90 / 40 $\pi$ mm mrad at 200 MeV) [tang_ring_design p. 8; booster_1973/01_p001-053 p. 12].
- Peak dipole field: Wei says about 1.2 T and 50 T/s are typical RCS limits [wei_ring_design/01_p001-028 p. 21]; Tang about 1 T; PD2 1.49 T; Chou 1.5 T; Padidar and Eldred-Valishev 1.4 T (ferrite saturation). Note (not in source): a 1.4 T sinusoidal ramp from 0.23 T at 20 Hz has a peak $\dot B$ of $\pi\times20\times(1.4-0.23) = 73.5$ T/s, above Wei's 50 T/s (0.23 T is $1.4\times4.88/29.65$).
- Superperiodicity recommendation (2 to 4 against 8), see 1.1.
