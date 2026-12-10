---
topic: reference_lattices
scope: Element-by-element descriptions (where the sources allow) of the ring lattices in the references that are candidates or models for the Booster replacement, with optics results and the requirements each one fails.
sources: [protondriver2_2002/01_ch01-03_layout_optics, protondriver2_2002/02_ch04_beam_dynamics, protondriver2_2002/03_ch05_technical_systems, protondriver2_2002/04_ch06-12_loss_injection_civil, chou_rcs, nagaitsev_lebdev_rcs, eldred_valishev_rcs, padidar_lattice_optimization, jparc_tdr/01_ch1_overview_and_contents, jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction, jparc_tdr/05_sec2.3.1-2.3.2_mr_optics, jparc_tdr/12_ch10a_parameter_list, jparc_tdr/13_ch10b_parameter_list, booster_1973/01_p001-053, tang_ring_design, wei_ring_design/01_p001-028, alpha_c_tutorial, gupta_transition_design, teng_transition_design, main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking, main_injector_1994/02_sec2.4_beamlines_transfers, main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities, main_injector_1994/04_ch3.1a_magnets, main_injector_1994/05_ch3.1b_magnets, main_injector_1994/08_ch3.4-3.5_rf_extraction, main_injector_1994/10_ch3.9_utilities_abort, main_injector_1994/11_ch4_civil_enclosure_drawings, main_injector_1994/12_appendix_lattice_files, syphers_eldred_rcs_design, johnson_pip2_injection, pip2_cdr/02_sec2.2-2.3_transport_booster_modifications, pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems]
updated: 2026-12-10
---

# Reference lattices

## What this page covers

Ring lattices from the references that a designer of the 474.2 m, 0.8 to 8 GeV, 20 Hz Booster replacement can copy, scale or learn from. One section per lattice. Each section gives the ring layout and symmetry, the cell or module element by element (name, type, length, strength or bend angle, with units), drifts, magnet counts, the optics results (tunes, phase advances, beta and dispersion extremes, gamma_t, chromaticity), the straight sections and their use, a block of MAD-X-ready numbers where the source allows, and a list of where the lattice fails the requirements of `master_prompt.txt` and what would have to change.

Lattices treated in full: Proton Driver Study II (PD2, 474.2 m, 8 GeV) and its two rejected alternatives; Chou's 505 m triangular missing-dipole doublet ring; the Nagaitsev-Lebedev 553.2 m FODO RCS; the Eldred-Lebedev-Valishev 600 m 8-fold RCS; its successor, the Syphers-Eldred et al. 570 m 8-fold example RCS (2 to 8 GeV, 20 Hz, 2022) and the 570 m 4-fold 2 GeV accumulator ring of the same report; the Eldred-Padidar (Eldred, Larson, Padidar, Stern, Wild) optimized 12-cell DBA RCS; the J-PARC 3 GeV RCS; the J-PARC 50 GeV main ring (missing-bend imaginary-gamma_t module); the Fermilab Main Injector (90 deg FODO with dispersion suppressors and missing-dipole straights, printed MAD solution; it crosses transition and is 7 times the Booster, so it is a model for cell, suppressor and straight construction, not a candidate). The PIP-II Booster injection lattice (the present Booster with the new 800 MeV injection insert in Long 11, as used in PyORBIT and Synergia; Johnson 2024 and the PIP-II CDR 2017) has its own section because it is the only 0.8 GeV H- injection design for a 474.2 m ring in the references. Short entries: the present Fermilab Booster, and other rings that appear in the references only as parameter rows (SNS, CSNS and others).

Neighbouring pages (file names):
- `existing_booster_lattice_and_magnets.md`: the present Booster lattice in full (this page has only a short entry).
- `transition_free_lattices.md`: the general recipes (missing-bend, pi-insertion, harmonic, normalized-dispersion methods) behind the lattices here. This page gives the lattices; that page gives the theory.
- `transition_energy_and_momentum_compaction.md`: definitions of alpha_c, gamma_t, slip factor.
- `lattice_design_principles.md`: cell types, thin-lens formulas, achromats, sextupole placement.
- `lattice_optimization_and_madx_validation.md`: the Eldred-Padidar optimization procedure in full and MAD-X benchmark cases (including the PD2 cell and the Nagaitsev-Lebedev cell).
- `magnets_rapid_cycling.md`, `rf_acceleration_and_ramp.md`, `injection_straight_and_h_minus_injection.md`, `extraction_and_downstream_requirements.md`, `collimation_and_beam_loss.md`, `booster_tunnel_and_footprint.md`, `vacuum_chambers_and_component_spacing.md`, `space_charge_apertures_and_beam_parameters.md`: hardware and beam details for these lattices.
- `machine_parameter_survey.md`: one-row-per-machine parameter tables.
- `extraction_and_downstream_requirements.md`: the Main Injector as the receiving machine (7:1 circumference, h = 588, 8 GeV line optics). This page has only the MI ring lattice.

## Conventions and notation

- Energies are kinetic unless stated. Proton mass $m_p = 0.938272$ GeV.
- Momentum compaction $\alpha_c = \frac{1}{C}\oint \frac{D_x}{\rho}\,ds$, positive for a normal lattice; $\gamma_t = 1/\sqrt{\alpha_c}$ when $\alpha_c > 0$ ("real gamma_t"); $\alpha_c < 0$ is called "imaginary gamma_t". Slip factor on this page: $\eta = \alpha_c - 1/\gamma^2$, so $\eta < 0$ below transition. The J-PARC parameter list uses $\eta = 1/\gamma^2 - \alpha_c$ (positive below transition) [jparc_tdr/12_ch10a_parameter_list p. 740]; Nagaitsev-Lebedev and Eldred-Valishev give transition as a kinetic energy in GeV, not as gamma_t [nagaitsev_lebdev_rcs p. 3; eldred_valishev_rcs p. 19].
- Quadrupole gradient $G = \partial B_y/\partial x$ in T/m; MAD-X strength $k_1 = G/(B\rho)$ in m$^{-2}$, positive = horizontally focusing. Sextupole: $B'' = \partial^2 B_y/\partial x^2$ in T/m$^2$, MAD-X $k_2 = B''/(B\rho)$ in m$^{-3}$. Nagaitsev-Lebedev print gradients in kG/cm (1 kG/cm = 10 T/m) and sextupole strength in kG/cm$^2$ (1 kG/cm$^2$ = 1000 T/m$^2$) without saying whether the sextupole number is $B''$ or $B''/2$ [nagaitsev_lebdev_rcs p. 5].
- Lengths are magnetic (effective) lengths unless "core" or "physical" is stated.
- Emittances: the sources mix normalized and un-normalized, 95 % and 100 %, with and without $\pi$. Each value is quoted with the source's own label.
- Rigidities used for all "Note (not in source)" arithmetic on this page: 0.8 GeV: $p = 1.4633$ GeV/c, $B\rho = 4.881$ T m, $\gamma = 1.8526$, $\beta = 0.8418$, $\beta\gamma = 1.5596$. 8 GeV: $p = 8.8889$ GeV/c, $B\rho = 29.650$ T m, $\gamma = 9.5263$, $\beta = 0.99447$, $\beta\gamma = 9.4737$.
- Origins: `[slug p. N]` with N the PDF page given in the source page. Three kinds of numbers are kept apart: values printed in the source (plain citation); values read from a figure (marked "read from figure, approx."); element sequences reconstructed by the extraction agent from counts, lengths and figures (marked "reconstructed by the extraction agent" and cited to the source page that contains the reconstruction). My own arithmetic is in lines starting "Note (not in source):". Inside a lattice section a bare `[p. N]` refers to that section's main source: PD2 `protondriver2_2002/01_ch01-03_layout_optics`; Chou `chou_rcs`; Nagaitsev-Lebedev `nagaitsev_lebdev_rcs`; Eldred-Valishev `eldred_valishev_rcs`; Eldred-Padidar `padidar_lattice_optimization`; J-PARC RCS `jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction`; J-PARC MR `jparc_tdr/05_sec2.3.1-2.3.2_mr_optics`; Main Injector `main_injector_1994/12_appendix_lattice_files`; Syphers-Eldred RCS and accumulator ring `syphers_eldred_rcs_design`; PIP-II Booster injection lattice `johnson_pip2_injection` (there N is the slide number); the SNS notes under "Other rings" `wei_ring_design/01_p001-028`.
- Bends: a dipole with parallel end faces (rectangular magnet) is modelled on this page as a sector bend with entrance and exit edge angles $e_1 = e_2 = \theta/2$. Note (not in source): this is the standard equivalence; writing the bend as SBEND with E1 = E2 = ANGLE/2 avoids any ambiguity about how a program interprets the length of an RBEND.

Requirement numbers used everywhere below (Note (not in source), from `master_prompt.txt` and the kinematics above):
- R1 circumference 474.2 m; R2 peak dipole field below 1.4 T, so $\rho \ge 29.650/1.4 = 21.18$ m and total dipole length $\ge 2\pi \times 21.18 = 133.1$ m (28.1 % of 474.2 m); R3 stable MAD-X TWISS; R4 spacing for flanges; R5 0.8 to 8 GeV; R6 no transition crossing, so $\gamma_t > 9.53$, $\alpha_c < 1/9.526^2 = 0.0110$ (or $\alpha_c < 0$); R7 RF real estate for at least 20 Hz; R8 at least one injection straight of at least 8 m; R9 fit in the 10 ft (3.048 m) Booster tunnel with an aisle; R10 minimize peak beta.
- Further design objectives (R11 to R16, added to `master_prompt.txt` after the first version of this page): R11 realistic magnet designs validated by a 2D cross-section and FEA of field quality through the ramp; R12 2D plan view and 3D mockup of the main magnets showing they fit the tunnel and the assumed component spacing; R13 transfer to the Recycler with emittance no worse than the PIP-II-era Booster, 8e12 protons injected at 0.8 GeV with a reasonable space-charge tune spread and machine aperture, plus single-particle tracking showing an operable tune space; R14 $D'_x = 0$ at the centre of the injection straight, a symmetric 4-bump injection chicane with fields below the H- stripping limit (the 8 m of R8 may be relaxed if the injection optics is validated), realistic painting magnets, matching of the PIP-II BTL to the ring beta functions, painting to a reasonable emittance; R15 realistic sextupole designs and placements that set chromaticity to zero without exciting unacceptable third-order resonances; R16 a realistic extraction kicker and septum scenario whose optics avoids high-field losses.
- PIP-II-era Booster reference values used for R13 and R14 on this page: 6.7e12 protons injected and 6.5e12 extracted per pulse, 0.8 to 8 GeV at 20 Hz, painted transverse emittance $16\pi$ mm mrad (95 %, normalized) in both planes, maximum Laslett tune shift -0.17, injection over 0.55 ms (292 turns) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52; johnson_pip2_injection p. 11]; transverse emittance required in the MI 20 mm mrad (95 %, normalized) [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 81]. Full treatment in `space_charge_apertures_and_beam_parameters.md` and `injection_straight_and_h_minus_injection.md`.

## Short answers for the designer

1. Only one reference lattice has exactly 474.2 m and 8 GeV: Proton Driver Study II (PD2), 44 doublet cells of 10.777 m, racetrack with superperiodicity 2, $\gamma_t = 13.8$, $\beta_{x,max}/\beta_{y,max} = 15.14/20.33$ m, $D_{max} = 2.52$ m, tunes 11.747/8.684 [protondriver2_2002/01_ch01-03_layout_optics p. 19, 25, 27]. It uses 1.49 to 1.5 T dipoles (fails R2), its free drift per cell is 7.03 to 7.14 m (fails R8 without a special cell), and it is a racetrack in a new 16 ft enclosure, not the Booster tunnel (fails R9) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 126, 131].
2. Every transition-free reference lattice with positive $\alpha_c$ uses the same mechanism: an achromatic arc module whose dispersion peak sits in a cell with no (or a short) dipole. PD2: 3-cell module, short 1.188 m dipole in the middle cell, 40 % of $\alpha_c$ comes from the short dipoles [protondriver2_2002/01_ch01-03_layout_optics p. 29]. Chou: 3 cells of 90 deg, middle cell without dipole, $\gamma_t = 18.6$ [chou_rcs p. 1-2]. J-PARC RCS: 3-cell module, middle cell without dipole, $\gamma_t = 9.14$ [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119, 122].
3. $\gamma_t$ achieved by the references: J-PARC RCS 9.14 (too low for 8 GeV, $\gamma = 9.53$); PD2 MM 12.35; Eldred-Valishev 600 m about 13.3 to 14.3 (transition energy 12.5 GeV, kinetic or total not stated); PD2 13.76; Nagaitsev-Lebedev 15.17 (transition 13.3 GeV kinetic); Syphers-Eldred 570 m RCS 18.3 ($\alpha_c = 3.0\times10^{-3}$ printed; $\gamma_t$ is Note (not in source) arithmetic); Chou 18.6; Eldred-Padidar $x_b$ about 40 (read from a constraint plot) [jparc_tdr/12_ch10a_parameter_list p. 740; protondriver2_2002/01_ch01-03_layout_optics p. 40; eldred_valishev_rcs p. 19; nagaitsev_lebdev_rcs p. 3; syphers_eldred_rcs_design p. 37; chou_rcs p. 2; padidar_lattice_optimization p. 17].
4. Two imaginary-gamma_t lattices are in the references: the PD2 "IG" triangle ($\alpha_c = -0.006$, but $\beta_{max} = 41.4$ m and $|D|_{max} = 3.8$ m, rejected) [protondriver2_2002/01_ch01-03_layout_optics p. 40, 42], and the J-PARC 50 GeV main ring (see its section).
5. Peak beta achieved in the regular arcs is 12 to 21 m in every modern reference: PD2 15.1/20.3 m, Chou 15.6/16.2 m, Nagaitsev-Lebedev about 15 m (FODO, 102 deg, 8.38 m cells), Eldred-Valishev 13 m arc and 30 m straight, Syphers-Eldred 19 m (about 15 m in the arc, 18.5 to 19 m in the triplets, read from figure) [syphers_eldred_rcs_design p. 36-37], Eldred-Padidar $x_b$ 17.80 m, J-PARC RCS 26.3 m (table) [sources above]. The present Booster has 33.7 m [booster_1973/01_p001-053 p. 14].
6. Nagaitsev-Lebedev raise the beta at the injection foil on purpose ($\sqrt{\beta_x\beta_y}$ from 5.5 to 20.5 m, peaks about 40 m) with a 7-half-cell doublet insertion, and warn that such betas in the arcs would bring transition into the energy range for any cell type [nagaitsev_lebdev_rcs p. 3, 4].
7. Spacing rules printed by the references: PD2 0.47 m between doublet quadrupoles and 0.85 m quadrupole to dipole (gaps between magnetic lengths) [protondriver2_2002/01_ch01-03_layout_optics p. 24]; Eldred-Padidar 0.2 m minimum between magnetic elements for coils and flanges [padidar_lattice_optimization p. 4, 8]; Nagaitsev-Lebedev cell uses 0.20 m quad to corrector, 0.30 m corrector to dipole and 0.70 m dipole to quad [nagaitsev_lebdev_rcs p. 5]; Chou's smallest free space is 0.50 m [chou_rcs p. 2].
8. Longest single drift in each reference lattice (relevant to R8): PD2 about 7.03 m inside one cell, 7.139 m between trim quads [protondriver2_2002/01_ch01-03_layout_optics p. 25]; Chou 7.55 m [chou_rcs p. 2]; Nagaitsev-Lebedev 10.43 m in the injection insertion [nagaitsev_lebdev_rcs p. 16]; Eldred-Valishev 6.5 m [eldred_valishev_rcs p. 19]; Eldred-Padidar $x_b$ about 7.4 m RF straight (read from figure, approx.) [padidar_lattice_optimization p. 16]; J-PARC RCS about 6.9 m free between QFL and QDL in the injection straight (read from figure, approx.) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 142]; Syphers-Eldred injection insertion 10 m (text), 12 m (Table V), about 10.3 m between triplet ends (read from figure, approx.) [syphers_eldred_rcs_design p. 36-37]; PIP-II Booster injection straight 5.68 m flange to flange in the CDR, 6.82 m after the 2024 lengthening [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54, 56; johnson_pip2_injection p. 10]. Only Nagaitsev-Lebedev and Syphers-Eldred meet 8 m as published (Syphers-Eldred also after scaling to 474.2 m, about 8.6 m).
9. Lattices with a full printed element table: Nagaitsev-Lebedev (Table II, one FODO cell at 8 GeV) [nagaitsev_lebdev_rcs p. 5] and PD2 (magnet table with lengths and strengths; positions inside the cell reconstructed by the extraction agent and checked against the published tunes, gamma_t and $D_{max}$) [protondriver2_2002/01_ch01-03_layout_optics p. 27]. Chou: lengths and counts printed, sequence reconstructed exactly from them [chou_rcs p. 2]. Eldred-Valishev, Eldred-Padidar and J-PARC RCS: positions only from figures; J-PARC RCS has printed gradients and core lengths [jparc_tdr/12_ch10a_parameter_list p. 742-744].
10. Dipole field at 8 GeV: PD2 1.49 to 1.5 T, Chou 1.5 T, Nagaitsev-Lebedev 0.874 T (100 dipoles of 2.132 m in a 553 m ring), Eldred-Valishev 0.85 T at 8 GeV (1.13 T at 11 GeV, $\rho = 35$ m), Syphers-Eldred 1.0 T printed (1.20 T after scaling to 474.2 m), Eldred-Padidar about 1.32 T (constraint $\rho \ge 21.2$ m = 1.4 T) [sources above; Note (not in source) arithmetic in each section].
11. Quadrupole gradient at 8 GeV: PD2 10.02 T/m, Chou 10.26 T/m, Nagaitsev-Lebedev 17.4 to 17.7 T/m with 25 mm pole radius, Syphers-Eldred 14 T/m printed (about 20 T/m after scaling to 474.2 m), Eldred-Padidar bound $|k_1| \le 1.2$ m$^{-2}$ (35.6 T/m) with $x_b$ using up to about 0.82 m$^{-2}$ (24 T/m) [sources above].
12. Geometry: no reference lattice except the present Booster follows the 24-period, 75.47 m average-radius shape of the Booster tunnel. PD2 and Nagaitsev-Lebedev are racetracks, Chou and J-PARC RCS are triangles, Eldred-Valishev and Syphers-Eldred are 8-fold, Eldred-Padidar is 12-fold. Note (not in source): an 8-fold ring of 474.2 m whose superperiods have about 26 to 28 m of straight between arcs has a closed orbit that swings about 2.6 to 2.8 m in radius (formula in the next section), against 0.27 m for the present Booster. Note (not in source): a straight section of length $L$ laid as a chord in a circle of radius $R = 75.47$ m departs from the circle by the sagitta $L^2/(8R)$: 0.06 m for 6 m, 0.11 m for 8 m, 0.24 m for 12 m, 0.66 m for 20 m, 2.9 m for 42 m, 9.4 m for 75.4 m. In a 3.05 m wide tunnel, straights much longer than about 12 to 15 m cannot follow the existing orbit; a lattice for the existing tunnel needs the bending spread around the ring in many short arcs (24 periods of 15 deg, or 12 cells of 30 deg).
13. Eldred-Padidar's half-cell bends $\pi/12$ over $C/24$; Note (not in source): at 474.2 m, $C/24 = 19.758$ m, which equals the present Booster period length (19.758 m) and bend per period (15 deg). Its unchanged element list needs at least about 20.2 m per half-cell (arithmetic in its section), so it would have to be compressed.
14. J-PARC RCS (3-cell FODO module with a missing-bend centre cell, $\gamma_t = 9.14$) would cross transition at $(9.14 - 1) \times 0.938272 = 7.64$ GeV kinetic if taken to 8 GeV (Note (not in source)); scaled to 474.2 m its dipoles reach 1.73 T. It is a model for the injection straight (four bump dipoles in a 6.9 m quadrupole-free drift, 9.4 m after scaling), not for the arc [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 122, 142; jparc_tdr/12_ch10a_parameter_list p. 742].
15. The J-PARC MR arc module (1/2D)BFBDOFODBFB(1/2D), 50.8 m, 4 dipoles of 5.85 m, 270 deg per module in both planes, gives $\alpha_c = -0.001$ with $\beta_{max}$ 35 to 36 m and $D$ from about -0.56 to +2.5 m in the module [jparc_tdr/13_ch10b_parameter_list p. 769, 771, 778; jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 236-237]. Note (not in source): it bends 15 deg per module, the Booster's bend per period; 24 modules scaled to 19.758 m would give $\alpha_c \approx -0.0013$, $\nu_x = 18$, $\beta_{max} \approx 14$ m, 0.85 T dipoles, but no straight longer than about 1.5 m.
16. The Fermilab Main Injector (3319.4 m = 7 x Booster, 8.9 to 150 GeV/c) is the only reference with a full printed MAD ring solution (MAD 8.17, Sept. 1994): 90 deg FODO, half cell 17.2886 m with two 6.096 m dipoles; dispersion suppressors of 4 half cells of 12.9664 m (3/4 length) with two 4.064 m dipoles (2/3 bend); straights of 3, 4 and 8 half cells made by omitting dipoles at the same quad spacing (about 135, 180, 360 deg); every quadrupole on one of two buses, gradient steps made by length (2.1336 / 2.5433 / 2.9530 m); $Q$ = 26.425/25.415, $\gamma_t$ = 21.60 (21.8 in Table 1-1), $\beta_{max}$ 60.0/63.1 m, $D_{max}$ 1.97 m, $|D| \le 0.1$ m in straights [main_injector_1994/12_appendix_lattice_files p. 507-534; main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, 14, 18; main_injector_1994/05_ch3.1b_magnets p. 187-188]. It crosses transition (about 20.4 GeV/c) and is not a candidate. Note (not in source): for a ring of $N$ identical 90 deg FODO cells, $\gamma_t \approx N/(\pi\sqrt2) = 0.90\,Q_x$, so a Booster-size ring of this type needs more than about 43 to 46 cells (half cell at most about 5 m) to stay below transition, and its MI-type straights then give only about 4 m of free drift.
17. Rings in the references that cross transition or are not candidates: present Booster ($\gamma_t = 5.45$) [booster_1973/01_p001-053 p. 11], PIP-II Booster (transition 4.2 GeV) [eldred_valishev_rcs p. 7], Main Injector ($\gamma_t$ 21.6 to 21.8) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9]. J-PARC RCS stays below transition only because it stops at 3 GeV.
18. The Syphers-Eldred et al. example RCS (TM-2754, 2022) is the successor of the Eldred-Lebedev-Valishev 600 m RCS, not the same lattice: same author, same concept (8 superperiods, achromatic FODO arcs bookended by focusing triplets, long dispersion-free inserts, many short cells), but 570 m, 2 to 8 GeV at 20 Hz, 8 dipoles and 17 quadrupoles per superperiod (64 and 136 in the ring) with one dipole missing at each end of each arc, $\beta_{max}$ 19 m, $D_{max}$ 0.7 m, $\alpha_c = 3.0\times10^{-3}$, 1.0 T, 14 T/m, a 10 to 12 m injection insertion and two 5.3 m straights per superperiod [syphers_eldred_rcs_design p. 35-37]. It is the only reference ring designed for 8 GeV at 20 Hz with an RF table (1.2 MV, 20 cavities of 60 kV, 2.5 m) [syphers_eldred_rcs_design p. 37-38]. Note (not in source): scaled by 474.2/570 = 0.832 it gives 1.20 T, $\beta_{max} \approx 15.8$ m, an injection insertion of about 8.6 m (10.0 m from the 12 m table value), and keeps $\gamma_t = 18.3$.
19. The same report gives a 2 GeV accumulator ring (AR): 570 m, 4 superperiods, $\beta_{max}$ 32 m, $D_{max}$ 3.3 m, $\alpha_c = 8.2\times10^{-3}$, 0.31 T, 4.2 T/m (permanent-magnet level), 17 m dispersion-free injection straight with $\beta_x\beta_y = 440$ m$^2$ [syphers_eldred_rcs_design p. 37-39]. It is a fixed-energy storage ring, not a candidate; it shows the straight length and beta product the authors find necessary for slow (about 3 ms) foil injection at 2 GeV.
20. The PIP-II Booster injection lattice (present Booster, Long 11 rebuilt for 800 MeV) is the only worked 0.8 GeV H- injection design for a 474.2 m ring: vertical 4-dipole ORBUMP chicane, 97 mm bump plus 16 mm vertical painting, foil at $\beta_x = 6.17$ m, $\beta_y = 20.3$ m (20.03 m in the CDR), $D_x = 2.18$ to 2.2 m, $D'_x = 0$, separate painting magnets outside the straight, absorber inside the ring, all in 6.82 m flange to flange (5.68 m in the 2017 CDR, judged too short because of absorber dose) [johnson_pip2_injection p. 8-11, 18; pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56, 60; pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178-179]. Its foil sits at non-zero dispersion, which R14 asks to avoid only in $D'_x$.
21. R11 (magnet FEA) and R12 (3D mockup): no reference gives an FEA of the main magnets of a candidate lattice. The only field computations are OPERA 3D models of the existing Booster combined-function magnets and of a 70 mm gap painting C-magnet [johnson_pip2_injection p. 19-20, 23]. Magnet cross-section dimensions are printed for PD2, Nagaitsev-Lebedev (from figure), J-PARC RCS and the Main Injector (see their sections and `magnets_rapid_cycling.md`).
22. R15 (sextupoles) and R16 (extraction): sextupole strengths are printed only for PD2, Nagaitsev-Lebedev, the J-PARC RCS and (integrated) the Main Injector; extraction kicker and septum parameters (lengths, angles, fields) only for PD2, Nagaitsev-Lebedev and the J-PARC RCS on this page; the Main Injector and J-PARC MR entries give only the straights and septum positions (full treatment in `extraction_and_downstream_requirements.md`). Syphers-Eldred, Eldred-Valishev, Chou and Eldred-Padidar give only positions or principles (Chou: odd-$\pi$ sextupole pairs cancel third-order geometric aberrations [chou_rcs p. 1]; Syphers-Eldred: kicker and septum both in the dispersion-free straights between arcs, so dipole apertures need not be enlarged [syphers_eldred_rcs_design p. 36]).

## Geometric test: does a lattice fit the existing tunnel?

The present Booster has 24 identical periods of 19.758 m (474.203 m), average radius 75.47 m, each period with a 6 m long straight and a 1.2 m short straight, in a tunnel 8 ft high by 10 ft wide [booster_1973/01_p001-053 p. 5, 7, 10, 14]. The full treatment of the tunnel is in `booster_tunnel_and_footprint.md` (including the 10 ft vs 12 ft disagreement).

Note (not in source): a replacement in the same tunnel must have a closed orbit that stays within the tunnel width. Two practical consequences:
- The bending must be distributed around the ring nearly as in the Booster: 24 equal bends of 15 deg (or 12 of 30 deg, 48 of 7.5 deg) with straight sections at the same places as the existing ones. A lattice with $N_s$ identical superperiods and one long straight per superperiod of length $L$ moves the orbit off the existing one by roughly the chord sagitta $L^2/(8R)$, $R = 75.47$ m (numbers in Short answer 12).
- Long straights of the PD2 (75.44 m), Nagaitsev-Lebedev (7 cells, about 58.7 m), Chou (42.1 m) or J-PARC RCS (about 44.7 m between QDX centres) type cannot be placed in the existing tunnel. The lattices whose superperiod count is a divisor of 24 and whose straights are short (Eldred-Padidar 12-fold, a 24-period FODO or doublet ring) are the ones whose geometry can follow the tunnel.

Note (not in source): a sharper test than the sagitta of the straight alone. Model the ring as $N_s$ identical superperiods, each a straight of length $L_s$ followed by an arc that bends $2\pi/N_s$ (bending spread evenly over the arc). This is a regular polygon with rounded corners. The distance from the ring centre is $r_a + (L_s/2)/\tan(\pi/N_s)$ at the middle of a straight and $r_a + (L_s/2)/\sin(\pi/N_s)$ at the middle of an arc ($r_a$ = arc radius), so the closed orbit swings in radius by
$$\Delta R = \frac{L_s}{2}\left(\frac{1}{\sin(\pi/N_s)} - \frac{1}{\tan(\pi/N_s)}\right) = \frac{L_s}{2}\tan\frac{\pi}{2N_s},$$
independent of the arc length. A ring of the same circumference that follows the tunnel must have $\Delta R$ small compared with the free width of the tunnel. Values:
- Present Booster ($N_s = 24$; per period 4 magnets of 2.89 m [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 69], so $L_s = 19.758 - 11.56 = 8.20$ m of non-bending length): $\Delta R = 4.10 \times \tan 3.75^\circ = 4.10 \times 0.06553 = 0.27$ m.
- Syphers-Eldred scaled to 474.2 m ($N_s = 8$, non-bending length $30.95 \times 0.832 = 25.75$ m, from the figure reading in its section): $\Delta R = 12.88 \times \tan 11.25^\circ = 12.88 \times 0.19891 = 2.56$ m.
- Eldred-Valishev scaled to 474.2 m ($N_s = 8$, non-bending length $(75 - 39.48) \times 0.7903 = 28.07$ m, arc from the first dipole start at 17.38 m to the last dipole end at 56.86 m): $\Delta R = 14.04 \times 0.19891 = 2.79$ m.
- A 12-fold ring with one 8 m straight per cell and the bending spread over the rest: $4 \times \tan 7.5^\circ = 4 \times 0.13165 = 0.53$ m; a 24-fold ring with 8.2 m straights, 0.27 m (the Booster value).
So 8-fold rings with about 26 to 28 m of straight per superperiod cannot follow the existing tunnel; 24-fold (or 12-fold with short straights) can.

## Proton Driver Study II (PD2), 8 GeV, 474.2 m (FERMILAB-TM-2169, 2002)

### Machine parameters

Printed values [protondriver2_2002/01_ch01-03_layout_optics p. 19 (Table 2.2), p. 27 (Table 3.2.1), p. 40 (Table 3.4.2)]:

| parameter | value |
|---|---|
| circumference | 474.2 m (44 cells x 10.777 m) |
| shape, superperiodicity | racetrack, 2 |
| arcs | 2 x 161.66 m, 180 deg each, 15 cells (5 modules of 3 cells) |
| straights | 2 x 75.44 m, 7 cells each, $D = 0$ |
| energy | 600 MeV injection, 8 GeV extraction (kinetic) |
| repetition rate | 15 Hz, dual harmonic (15 Hz + 12.5 % of 30 Hz) [p. 8, 18] |
| dipoles | 20 B1 x 5.646 m (16.2 deg) + 10 B2 x 1.188 m (3.4 deg), 1.49 T (Table 3.2.1), 1.5 T (Table 2.2) |
| injection dipole field | 0.2 T (at 600 MeV) |
| bending radius | 19.77 m (Table 2.2) |
| quadrupoles | 44 QF x 1.262 m (Table 2.2 prints 1.261 m), 44 QD x 1.126 m, $\pm$10.02 T/m at 8 GeV; 60 in arcs, 28 in straights |
| trim quadrupoles | 24 QDT + 24 QFT, 0.200 m, 0 T/m in the base configuration, independently powered |
| sextupoles | 20 SF + 20 SD, 0.300 m, $B''$ = +49.10 and -71.05 T/m$^2$ (tuned configuration 50 and -73) |
| tunes $\nu_x/\nu_y$ | 11.747 / 8.684 (base); 11.880 / 8.850 (tuned with straight-section trims) |
| phase advance per arc module | $(8\pi/5, 6\pi/5)$ = (288 deg, 216 deg); per arc $(8\pi, 6\pi)$, arc transfer matrix = identity |
| phase advance per straight cell | $(8\pi/15, 0.96 \cdot 2\pi/5)$ = (96 deg, 69.1 deg) |
| $\beta_{x}$ max / min | 15.14 (15.141) / 4.105 m |
| $\beta_{y}$ max / min | 20.33 (20.332) / 4.57 m |
| $D_x$ max (arcs) / straights | 2.52 (2.523) m / 0 |
| $\alpha_c$, $\gamma_t$ | 0.00528 (0.0053), 13.8 (13.758); Ch. 5 Table 5.1.1 prints 13.82 [protondriver2_2002/03_ch05_technical_systems p. 55] |
| natural chromaticity $\xi_x/\xi_y$ | -13.61 / -11.88 ($\Delta\nu = \xi\,\Delta p/p$) |
| slip factor $\eta = \alpha_c - 1/\gamma^2$ | -0.3668 at 600 MeV, -0.0058 at 8 GeV [protondriver2_2002/02_ch04_beam_dynamics p. 48] |
| free space | 222.728 m total (magnetic lengths); about 7.1 m per cell |
| dynamic aperture (tracking, injection, no errors) | about 10 x 40$\pi$ mm mrad on the diagonal, 25 x horizontal, 20 x mostly vertical [p. 31-32] |
| momentum acceptance | $\pm$1 % |
| normalized emittance (100 %, circulating) | 40$\pi$ mm mrad |

Space fractions printed: dipoles 26.32 %, main quads 22.16 %, sextupoles 2.53 %, trim quads 2.02 % of the circumference [p. 26].

Design criteria printed by the source [p. 22-24]: $\gamma_t > 9.5$ ($\alpha < 0.011$); $\beta \le 20$ m and $D \le 2.5$ m (gives about $\pm 5$ cm horizontal excursion for 40$\pi$ mm mrad at 600 MeV with $\pm$1 %); dipole at most 1.5 T, quadrupole at most 10 T/m, correctors at most 5 mrad; at least 0.47 m between the quadrupoles of a doublet, at least 0.85 m between a quadrupole and a dipole; dipoles curved but with parallel end faces, so vertical edge focusing must be included; horizontal arc phase advance a multiple of $2\pi$ so that the straights are dispersion-free; reuse Booster RF cavities (2.35 m), at least 21 needed, three per straight cell if at least 7.05 m is free between quadrupoles; foil with $\beta_x \approx \beta_y \approx 10$ m between the F and D quadrupoles of a doublet; collimation in an arc with at least 180 deg phase advance in both planes.

### Ring layout

Racetrack, beam clockwise. Sectors in beam order [p. 14, 16, 27]: P10 arc (modules 1-5), P20 straight (injection and RF), P30 arc (collimation), P40 straight (RF and extraction). From Fig. 2.2 (read from figure, approx.): in P20 the first about 5 of 7 cells are RF and the last about 2 cells (next to P30) are injection; in P40 the first about 5 cells are RF and the last about 2 (next to P10) extraction; collimation spans from the end of P20 over P30 modules 1 and 2 [p. 16]. Ch. 6 puts the collimators in the first 58 m of the arc after the injection straight, in the drifts upstream and downstream of the short dipoles [protondriver2_2002/04_ch06-12_loss_injection_civil p. 84, 87, 96]. Injection painting occupies roughly the last 20 m of P20 (Fig. 7.1, about s = 216 to 236 m) [protondriver2_2002/04_ch06-12_loss_injection_civil p. 94-99]; extraction uses two adjacent cell drifts in a straight: five 1 m kickers (insertions of 1.2 m) in the first, a 4.4 m septum plus two 1 m DC bump pairs in the next [protondriver2_2002/04_ch06-12_loss_injection_civil p. 104-108].

Naming: arc quads QDijk/QFijk (sector i, module j, cell k), straight quads QDi0k/QFi0k [p. 27].

### Cell and module, element by element

The source prints the magnet table and the gaps (QF-QD 0.47 m; trim quad 0.19 m outside each main quad; QD starts about 0.5 m into the cell in Fig. 3.2.1) but no positions. The positions below were reconstructed by the extraction agent from those numbers and from Fig. 3.2.1, and checked with transfer matrices: straight cell $\mu_x = 96.4$ deg, $\mu_y = 69.1$ deg; arc module 288.1 deg / 216.1 deg; module $R_{16} = 0.009$ m; $D_{max} = 2.52$ m; $\alpha_c = 0.00527$, $\gamma_t = 13.77$; ring tunes 11.75 / 8.69 [protondriver2_2002/01_ch01-03_layout_optics p. 25-27, reconstruction on the source page]. The dipole placement in the free drift and the 0.11 m start offset are the extraction agent's choices, consistent with the figure.

Standard cell, 10.777 m (positions from cell start, m; reconstructed by the extraction agent):

| from | to | element | length (m) | strength at 8 GeV (printed) |
|---|---|---|---|---|
| 0.000 | 0.110 | drift | 0.110 | |
| 0.110 | 0.310 | QDT trim (SD in arc cells 2 and 3) | 0.200 (SD 0.300) | 0 T/m (SD $B''$ = -71.05 T/m$^2$) |
| 0.310 | 0.500 | drift | 0.190 | |
| 0.500 | 1.626 | QD | 1.126 | -10.02 T/m |
| 1.626 | 2.096 | drift | 0.470 | |
| 2.096 | 3.358 | QF | 1.262 | +10.02 T/m |
| 3.358 | 3.548 | drift | 0.190 | |
| 3.548 | 3.748 | QFT trim (SF in arc cells 2 and 3) | 0.200 (SF 0.300) | 0 T/m (SF $B''$ = +49.10 T/m$^2$) |
| 3.748 | 10.777 | free drift, 7.029 m; holds the dipole in arc cells | | |

Dipole placement (reconstructed by the extraction agent): B1 from s = 4.4945 to 10.1405 m (arc cells 1 and 3), B2 from 6.7235 to 7.9115 m (arc cell 2); both centred at 7.3175 m. Gap from QF end to B1 start is 1.1365 m (above the 0.85 m rule); gap from QFT end to B1 start 0.7465 m.

Arc module (3 cells, 32.331 m) = [cell 1: QDT, QD, QF, QFT, B1] [cell 2: SD, QD, QF, SF, B2] [cell 3: SD, QD, QF, SF, B1]. Each module is a first-order achromat; four sextupoles per module occupy the four trim slots nearest B2; each arc keeps 5 QDT and 5 QFT [p. 25, 27].
Straight cell = standard cell with QDT and QFT and no dipole.
Ring = P10 (5 modules) + P20 (7 straight cells) + P30 (5 modules) + P40 (7 straight cells).

MAD-X numbers (Note (not in source), with $B\rho = 29.650$ T m at 8 GeV): $k_1$(QF) = +10.02/29.650 = +0.33794 m$^{-2}$, $k_1$(QD) = -0.33794 m$^{-2}$; total dipole length 20 x 5.646 + 10 x 1.188 = 124.80 m, so $\rho = 124.80/2\pi = 19.863$ m and $B = 1.493$ T; angle(B1) = 5.646/19.863 = 0.28425 rad (16.29 deg), angle(B2) = 1.188/19.863 = 0.059811 rad (3.43 deg); check $20 \times 0.28425 + 10 \times 0.059811 = 6.2831$ rad. Edge angles $\theta/2$ per face (parallel-face magnets): 0.14212 rad (B1), 0.029906 rad (B2). $k_2$(SF) = 49.10/29.650 = 1.656 m$^{-3}$, $k_2$(SD) = -71.05/29.650 = -2.396 m$^{-3}$. MAD-X uses $k_2$ for $B''/B\rho$; the source's $B''$ is the full second derivative (check by the extraction agent: $B''l/B\rho \approx 0.50$ m$^{-2}$ for SF) [protondriver2_2002/01_ch01-03_layout_optics p. 21, 39].

### Optics (figures)

Fig. 3.2.1(a), one arc module (read from figure, approx.) [p. 26]: $\beta_x$ maxima 14.8, 14.6, 15.1 m at the three QFs, minima about 4.0 to 4.2 m; $\beta_y$ maxima 17.3, 16.3, 16.3 m at the QDs, minima 5.2 to 6.0 m; $D$ zero to s = 4.5 m, 0.8 m at the end of the first B1, peak about 2.5 m just after the second QF (s = 14.3 m), 1.7 to 1.8 m at B2, about 1.0 to 1.15 m near the third doublet, zero again at the end of the last B1.
Fig. 3.2.1(b), straight cell: $\beta_x$ 4.2 m at cell start, 15.4 m peak in QF; $\beta_y$ 16 m at cell start, 17.7 m peak in QD, about 5.8 m minimum after QF.
Fig. 3.3.2, half ring (read from figure, approx.) [p. 28]: five dispersion arches per arc, each peaking at 2.5 to 2.6 m; $\beta_y$ peaks in the arcs vary between about 17 and 20 m (vertical beta wave from dipole edge focusing, confined to the arcs because the arc is transparent); $\beta_y$ peaks about 17.5 m in the straights.
Off momentum [p. 30]: $\gamma_t$ 13.64 at $\delta = -2$ %, 13.98 at +1 %, 14.42 at +2 %; max $\beta_x$ 18.4 m and max $D$ 3.23 m at +2 % (read from figure, approx.).
Alternative phase advances [p. 40-41]: $(96, 60)$ deg per cell ($\Delta\psi_y = \pi$ per module) puts the module on the half-integer stop band once vertical edge focusing is included; rejected. $(8\pi/5, 7\pi/5)$ per module was not studied (would bring $2\nu_x + 2\nu_y = 44$ near, with 44 cells).
Resonances near the base point: $\nu_x + 2\nu_y = 29$ (driven when superperiodicity 2 is broken; arc-to-arc phase error should stay below about 21 to 24 deg), $3\nu_y = 26$, $4\nu_y = 35$ (limits the dynamic aperture), $\nu_x - \nu_y = 3$ (coupling, about 9 % for 0.5 mrad quad rolls) [p. 36-39].

### Hardware that sets the transverse size

Dipole H-type, good field 101.6 mm (V) x 152.4 mm (H), physical aperture 101.6 x 273.1 mm, lamination 1270 mm wide x 830 mm high, coil overall length 6325 mm (for the 5.646 m magnet); quadrupole inscribed radius 8.8 cm, 9.56 T/m and 0.84 T pole tip at 8 GeV in Ch. 5, outer size 698 x 698 mm [protondriver2_2002/03_ch05_technical_systems p. 64, 65, 71]. RF: 20 modified Booster cavities, 5 in bore, about 50 kV each, about 1 MV per turn peak at 15 Hz [protondriver2_2002/03_ch05_technical_systems p. 55, 57]. Enclosure: new cast-in-place tunnel 16 ft wide x 9 ft high, beam 4 ft 9 in from the near wall and 2 ft 9 in above the floor [protondriver2_2002/04_ch06-12_loss_injection_civil p. 126, 131].

### Rejected PD2 alternatives (Table 3.4.2, 3.4.3)

Printed [protondriver2_2002/01_ch01-03_layout_optics p. 40-42]:

| property | PD2 | MM (missing magnet, racetrack) | IG (imaginary gamma_t, triangle) |
|---|---|---|---|
| cell phase advance | $(8\pi/15, 2\pi/5)$ | $(\pi/2, \pi/2)$ | $(\pi/2, \pi/2)$ |
| cells per arc / straight | 15 / 7 | 12 / 6 | N/A / 4 |
| tunes | 11.747, 8.684 | 9.048, 8.784 | 8.366, 7.805 |
| max $\beta_x, \beta_y$ (m) | 15.141, 20.332 | 19.225, 20.695 | 41.363, 36.120 |
| min $\beta_x, \beta_y$ (m) | 4.105, 4.570 | 5.578, 4.642 | 1.014, 1.252 |
| max / min $D_x$ (m) | 2.523 / 0.0 | 4.334 / -0.061 | 2.809 / -3.819 |
| $\alpha_c$ | 0.0053 | 0.0066 | -0.006 |
| $\gamma_t$ | 13.758 | 12.349 | N/A |

MM hardware: 16 dipoles B1 of 7.780 m at 1.49 T; 36 QF and 36 QD of 1.059 m at +10.29 / -10.07 T/m; free space 273.401 m. The MM removes the short central dipole from each module. Not pursued: the text says max $D$ about 3 m, $\beta_x$ about 26 m, $\beta_y$ about 30 m, which disagrees with the table (4.334 m, 19.2/20.7 m); the source does not say which version each refers to [p. 41-42].
IG hardware: superperiodicity 3; dipoles 18 B2 x 7.88 m + 12 B2145 x 2.95 m at 1.26 T; quadrupoles QFS/QDS/QDAF (0.50 m, $\pm$8.13 T/m), QDLBX/QFLBX (1.00 m, $\pm$8.13), QDLBY/QFLBY (0.72 m, $\pm$8.13), trims QDT/QFT (0.24 m, $\pm$2.03 T/m); sextupoles HS1, VS1, HS2, VS2 (0.25 m, $\pm$16.86 and $\pm$24.70 T/m$^2$); free space 254.38 m. Each arc has three low-$\beta_x$ and two low-$\beta_y$ regions; the low-$\beta_y$ regions coincide with negative dispersion, which makes $\alpha_c$ negative; rejected for $\beta_{max} \approx 41$ m and $|D| \approx 3.8$ m [p. 41-42]. No sequence is given for either alternative. The MAD files were posted at a Fermilab URL [p. 40] that is not part of the references.

Note (not in source): MM cell length is not printed; $2 \times (6 + 12) = 36$ cells would give 13.17 m per cell if all were equal. IG dipole length 18 x 7.88 + 12 x 2.95 = 177.2 m, so its 1.26 T at 8 GeV fits R2.

### Where PD2 fails the requirements, and what would have to change

- R1: met (474.2 m).
- R2: fails, 1.49 to 1.5 T. Note (not in source): to reach 1.4 T at 8 GeV the dipole length must grow from 124.80 m to 133.07 m (factor 1.0663): B1 = 6.020 m, B2 = 1.267 m. In the reconstructed cell the space from QF end (3.358 m) to the next QD start (10.777 + 0.500 = 11.277 m) is 7.919 m; a centred 6.020 m B1 leaves 0.950 m to each main quadrupole (meets the 0.85 m rule) but only 0.560 m to each trim quadrupole (the trim slots, 0.19 + 0.20 m, sit inside the 0.950 m). Moving the B1 changes the module achromat and $\gamma_t$; rematch.
- R3: expected to be met; the reconstruction reproduces the printed optics.
- R4: met by the source's own rules (0.47 m, 0.85 m, 0.19 m).
- R5: injection energy 600 MeV in the source. Note (not in source): at 0.8 GeV, $B = 4.881/19.863 = 0.246$ T at injection; optics unchanged (separated-function, all magnets on one bus).
- R6: met ($\gamma_t = 13.8 > 9.53$).
- R7: 15 Hz in the source; about 1 MV per turn from 20 cavities of 50 kV [protondriver2_2002/03_ch05_technical_systems p. 57]. Note (not in source): a sinusoidal 0.8 to 8 GeV ramp at 20 Hz in 474.2 m needs a peak energy gain per turn $C\,\dot p_{max} = 474.2 \times (3.7128\ \text{GeV}/c \times 2\pi \times 20\ \text{s}^{-1})/c = 0.738$ MeV, before margin for bucket area; the details are in `rf_acceleration_and_ramp.md`. PD2 has 10 cells (5 per straight) marked RF, 3 cavities per cell possible; 30 cavities at 50 kV would give 1.5 MV.
- R8: fails as is. Free drift 7.029 m inside one cell, 7.139 m between trims, 7.919 m between main quadrupoles if the trims of that cell are removed. Note (not in source): 8 m between trims needs one straight cell longer by 8.0 - 7.139 = 0.861 m, compensated by shortening the other 13 straight cells by 0.066 m each (arcs unchanged), then rematching the straight with the trims.
- R9: fails. Racetrack geometry (arcs of about 161.66/$\pi$ = 51.5 m geometric radius, 75.44 m straights) cannot follow the 75.47 m-radius 24-period tunnel (Note (not in source): chord sagitta of a 75.44 m straight in a 75.47 m circle is 9.4 m). The source builds a new 16 ft enclosure; the dipole is 1.27 m wide [protondriver2_2002/03_ch05_technical_systems p. 65].
- R10: $\beta_{max}$ 20.33 m (vertical), raised from about 17 m by the edge-focusing beta wave. A design without vertical edge focusing (sector-face dipoles) or with the trims used to cancel the wave would lower it.

## Chou: transition-free doublet lattice, 8 GeV, 505.294 m triangle

Source: W. Chou, "A Simple Transition-Free Lattice of an 8 GeV Proton Synchrotron", 3-page conference paper (year not printed), for a 2 to 8 GeV RCS in the Fermilab Debuncher enclosure [chou_rcs p. 1].

### Parameters (Table 1, printed) [chou_rcs p. 2]

| item | value |
|---|---|
| circumference | 505.294 m, harmonic 90 |
| shape | triangle, 3 periods |
| energy | 2 to 8 GeV (kinetic: consistent with 1.5 T, see note) |
| cell | doublet, 10.527 m, 90 deg / 90 deg |
| arc module | 3 cells, dipole missing in the middle cell, 31.581 m, 270 deg / 270 deg, achromatic |
| arc | 4 modules = 12 cells, 126.324 m, $6\pi$ |
| straight | 4 doublet cells, 42.108 m, zero dispersion |
| ring | 48 cells |
| dipoles (1 type) | 24 x 5.2 m = 124.8 m, 1.5 T peak, full gap 7.5 cm |
| quadrupoles (1 type, QF = QD) | 96 x 1.238 m = 118.848 m, 10.26 T/m peak |
| sextupoles | 24 HS, 24 VS |
| free space | 0.50 m x 48; 1.17548 m x 48; 7.55096 m x 24 |
| $\beta_x/\beta_y$ max | 15.6 / 16.2 m |
| dispersion max | 2.4 m (zero in straights) |
| $\gamma_t$ | 18.6 |
| $\xi_x/\xi_y$ | -15.1 / -15.5 (natural or corrected not stated) |
| tunes $\nu_x/\nu_y$ | 11.98 / 12.21 |
| dynamic aperture | 350$\pi$ (units not printed) |
| $\Delta\nu$, $\Delta\beta$, $\Delta D$, $\Delta\gamma_t$ at $\Delta p/p = \pm 1$ % | < 0.005, < 0.4 m, < 0.14 m, < 0.4 |
| space-charge tune shift at injection | 0.15 (intensity and emittance not given) |
| 3rd-order resonance | cancelled by sextupole phasing |

Design rules printed [chou_rcs p. 1]: two equal bends 180 deg apart in betatron phase form an achromat, so the module (bend cell, no-bend cell, bend cell) of 90 deg cells is achromatic and puts the dispersion peak in the no-bend cell; any number of modules can be chained and non-bend cells inserted without dispersion suppressors; for cancellation of sextupole geometric aberrations, sextupole pairs need odd-$\pi$ horizontal separation, met by pairs two modules (540 deg) apart; only 90/90 deg (chosen) or 90/60 deg cells satisfy both planes.

### Cell, element by element (reconstructed by the extraction agent)

The source gives counts and lengths only. The extraction agent found that they fit exactly if each cell is one doublet with the 0.50 m space between its quadrupoles, and the rest of the cell is either empty or a 5.2 m dipole with 1.17548 m on each side ($5.2 + 2 \times 1.17548 = 7.55096$ m) [chou_rcs p. 2, reconstruction on the source page]:

| cell type | sequence (m) | length |
|---|---|---|
| bend cell (B) | Q 1.238, drift 0.50, Q 1.238, drift 1.17548, dipole 5.2, drift 1.17548 | 10.52696 m |
| non-bend cell (O) | Q 1.238, drift 0.50, Q 1.238, drift 7.55096 | 10.52696 m |

Module B O B; arc (B O B)x4; straight O O O O; period = arc + straight = 16 cells, 168.432 m; ring = 3 periods, 48 x 10.52696 = 505.294 m. Which quadrupole (F or D) comes first is not stated. Fig. 2 (read from figure, approx.): $\beta$ oscillates between about 4 and 16 m once per cell, the same in arcs and straights; dispersion zero at module boundaries and straights, peak about 2.4 m at the centre of each no-bend cell [chou_rcs p. 3].

MAD-X numbers (Note (not in source)): bend angle $2\pi/24 = 0.261799$ rad (15 deg), $\rho = 5.2/0.261799 = 19.863$ m, $B = 1.493$ T at 8 GeV; $k_1 = \pm 10.26/29.650 = \pm 0.34604$ m$^{-2}$ (to be rematched for exactly 90 deg); sextupole strengths and positions are not given. $\alpha_c = 1/18.6^2 = 2.89 \times 10^{-3}$, i.e. the dispersion averaged over the dipoles is $\alpha_c C/2\pi = 0.232$ m, against 2.4 m peak in the empty cells (the mechanism of the high $\gamma_t$) [chou_rcs, notes on source page].

### Where Chou fails the requirements, and what would have to change

- R1: 505.294 m. Note (not in source): scaling every length by 474.2/505.294 = 0.93846 at fixed bend angles and phase advances keeps $\alpha_c$ (hence $\gamma_t = 18.6$) unchanged, scales $\beta$ and $D$ by 0.938 (about 14.6/15.2 m and 2.25 m), and raises $k_1$ by $1/0.93846^2 = 1.1355$ (to 0.393 m$^{-2}$, 11.65 T/m at 8 GeV).
- R2: fails (1.5 T). After the uniform scaling the dipoles would be 117.1 m long, 1.59 T. Note (not in source): keeping 48 cells of 474.2/48 = 9.879 m, the scaled cell has Q 1.162 m, 0.469 m, Q 1.162 m and 7.086 m free; 133.07 m / 24 = 5.545 m dipoles at 1.4 T leave (7.086 - 5.545)/2 = 0.771 m on each side (above the 0.2 m Eldred-Padidar rule, below the 0.85 m PD2 rule).
- R6: met with margin.
- R7: no RF data in the source. Half of the 7.55 m long spaces are in dispersion-free straights.
- R8: fails; longest drift 7.55 m (7.09 m after scaling).
- R9: fails as a triangle (42.1 m straights; sagitta 2.9 m in the Booster circle, Note above). Note (not in source): the module itself (B O B, 90 deg) is not tied to the triangle; Chou states the modular design can be used for racetrack, rectangular and other shapes [chou_rcs p. 2]. 474.2 m with 24 dipoles (15 deg each) has the bend per dipole of the Booster period; a 24-fold arrangement would need modules in which the no-bend cells are distributed evenly, which the source does not show.
- R10: $\beta_{max}$ about 16 m, among the lowest of the references.

## Nagaitsev-Lebedev: cost-effective RCS, 2 to 8 GeV, 553.2 m (FERMILAB-PUB-18-546-AD-DI)

### Parameters (Table I and text, printed) [nagaitsev_lebdev_rcs p. 3-5]

| parameter | value |
|---|---|
| energy, repetition rate | 2 to 8 GeV kinetic, 10 Hz |
| circumference | 553.2 m = MI/6 |
| shape | racetrack: two 7-cell straights, two 180 deg arcs; constant quadrupole spacing except in the injection insertion |
| cell | separated-function FODO, 102 deg per cell, 8.38232 m (Table II) |
| cells | 66 equivalent periodic cells (132 half cells) |
| dipoles | 100, effective length 2.13216 m, 0.87375 T at 8 GeV, $\rho = 33.9$ m, sagitta 1.7 cm, gap 44 mm |
| quadrupoles | 130 (p. 4) or 132 (p. 26), 65.9 cm (Table II) or 0.612 m effective (Table V), 17.675 / -17.634 T/m (Table II) or 17.43 T/m peak (Table V), pole radius 25 mm (45 mm for 8 injection/extraction quads Q3-Q6, Q11-Q14) |
| tunes | 18.42 / 18.44 |
| transition energy | 13.3 GeV kinetic |
| natural chromaticity | about -25 in both planes |
| dispersion | zero in straights; arc maxima about 0.60 m, minima about 0.27 m (Fig. 2, read from figure, approx.) |
| regular-cell beta | $\beta_{max}$ about 14.5 to 15 m, $\beta_{min}$ about 1.8 to 2 m in both planes (Fig. 2, read from figure, approx.) |
| injection insertion | 7 half cells modified, two doublets (Q3-Q4 and Q5-Q6) replace six FODO quads; 10.43 m drift between Q4 and Q5 holds a 3-dipole chicane, foil, septum; $\sqrt{\beta_x\beta_y}$ at foil 20.5 m (5.5 m in plain FODO); peaks about 40 m (read from figure, approx.) |
| use of straights | one straight: RF (16 + 10 cavities); the other: injection, extraction (vertical kicker + Lambertson), collimation |
| vacuum chamber | round 316LN stainless, 22 mm outer radius, 0.7 mm wall, TiN coated |

Note (not in source): $\gamma_t = 1 + 13.3/0.93827 = 15.17$, $\alpha_c = 4.34 \times 10^{-3}$; 66 x 8.38232 m = 553.23 m; 52 arc cells give 104 dipole slots, 100 dipoles, so one dipole is missing at each end of each arc (the dispersion suppressor); bend per dipole $2\pi/100 = 62.83$ mrad, check $0.87375 \times 2.13216/29.65 = 62.83$ mrad [nagaitsev_lebdev_rcs notes on source page]. Thin-lens FODO with 8.382 m and 102 deg gives $\beta_{max} = 15.2$ m, $\beta_{min} = 1.91$ m, $D_{max} = 0.61$ m, $D_{min} = 0.27$ m, matching the figure readings.

### Cell, element by element (Table II, printed, 8 GeV) [nagaitsev_lebdev_rcs p. 5]

S is the exit position, L the length.

| name | S (cm) | L (cm) | B (kG) | G (kG/cm) | S (kG/cm$^2$) |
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

sF and sD are corrector packages (dipole trim coil plus sextupole coil where $D \ne 0$); both dipoles are named bD in the table.

MAD-X numbers (Note (not in source), $B\rho = 29.650$ T m): qF $k_1 = 17.675/29.650 = 0.59612$ m$^{-2}$, qD $k_1 = -17.634/29.650 = -0.59474$ m$^{-2}$, length 0.659 m; dipole angle 0.0628319 rad, length 2.13216 m; drifts 0.20, 0.20 (corrector), 0.30, 0.70 m. Sextupole: 0.185 kG/cm$^2$ = 185 T/m$^2$; if this is $B''$ then $k_2 = 6.24$ m$^{-3}$, if $B''/2$ then $k_2 = 12.48$ m$^{-3}$ (not stated). Integrated values quoted for zero chromaticity at 8 GeV: $\int S_F dL = 3.7$ kG/cm, $\int S_D dL = -6.8$ kG/cm; operation planned at chromaticity -10 to -20 [p. 5-6]. The two tables disagree on quadrupole length and gradient (65.9 cm at 17.675 T/m = 11.65 T integrated vs 0.612 m at 17.43 T/m = 10.67 T); Table II is the one that closes the optics.

### Injection and extraction straight (Fig. 10, read from figure, approx.) [nagaitsev_lebdev_rcs p. 15-16, 22-24]

Quadrupole centres along the injection-extraction straight: Q132 3.5 m, Q3 11.1, Q4 12.6, foil 17.4, Q5 23.9, Q6 25.4, Q7 33.0, Q8 37.2, Q9 41.4, Q10 45.7, Q11 49.9, Q12 54.1, Q13 58.4, Q14 62.5 m. Q3-Q4 and Q5-Q6 are doublets (about 1.5 m between centres); Q7 to Q14 regular half cells of about 4.2 m. Chicane B1 (8.333 kG), B2 (2.0 kG, merging), B3 (8.333 kG, strips missed H-) inside the 10.43 m drift; injection absorber before Q5; primary betatron collimators after Q7, four main collimators between Q8 and Q10, primary momentum collimator after Q130; kickers between Q10-Q11 and Q11-Q12, Lambertson (96 mrad, about 1 T, 2.85 m) between Q13 and Q14 [p. 16, 22-24].

### Where Nagaitsev-Lebedev fails the requirements, and what would have to change

- R1: 553.2 m. Note (not in source): 474.2/8.38232 = 56.57 cells. With 56 cells of 474.2/56 = 8.4679 m (half cell 4.2339 m, 0.043 m longer than the printed 4.19116 m) and the same two 7-cell straights, the arcs have 21 cells each, 84 dipole slots; with one missing dipole at each arc end, 80 dipoles of $2\pi/80 = 78.54$ mrad. Whether the missing-dipole suppressor still closes for 21-cell arcs at 102 deg must be checked; rematch.
- R2: met with margin. Note (not in source): 80 dipoles of 2.13216 m at 78.54 mrad give $B = 29.650 \times 0.07854/2.13216 = 1.092$ T at 8 GeV.
- R5: injection at 2 GeV in the source. Note (not in source): at 0.8 GeV, $\beta\gamma = 1.5596$ instead of 2.97, so the geometric emittance for the same normalized emittance is 1.9 times larger. A 40 mm mrad normalized boundary at $\beta = 15.4$ m gives a half size $\sqrt{40 \times 10^{-6} \times 15.4/1.5596} = 19.9$ mm, against a 21.3 mm inner chamber radius; the 44 mm chamber and 25 mm-radius quadrupoles are too small at 0.8 GeV unless the emittance is much smaller. The paper limits the concept to below about 500 kW by space charge and injection [p. 31].
- R6: met. Note (not in source): scaling estimate for the 56-cell version, $\bar D \propto L_{cell}\,\theta$: $\bar D = 0.382 \times (8.468/8.382) \times (78.54/62.83) = 0.483$ m, $\alpha_c \approx 2\pi \bar D/C = 6.4 \times 10^{-3}$, $\gamma_t \approx 12.5$, still above 9.53 (rough, to be checked in MAD-X).
- R7: 10 Hz in the source, 16 fundamental cavities (1.6 MV max) and 10 second-harmonic cavities (0.7 MV) in one 7-cell straight; cavity lengths not given [p. 12-13]. The paper warns that a higher ramp rate raises chamber eddy heating (scales as $\omega^2$) and would need forced-air cooling [p. 7].
- R8: met: 10.43 m drift in the injection insertion.
- R9: fails as a racetrack (7-cell straights about 58.7 m; Note (not in source): sagitta 5.7 m in the Booster circle). Small magnets (dipole yoke about 0.44 m wide x 0.34 m high, read from figure, approx. [p. 27]) would fit a 10 ft tunnel easily.
- R10: about 15 m in regular cells, about 40 m in the injection insertion by choice (foil heating).

## Eldred-Lebedev-Valishev RCS, 1 to 11 GeV, 600 m, 8 superperiods (arXiv:1903.12408v2)

### Parameters (Tables 3 and 5, printed) [eldred_valishev_rcs p. 15, 19]

| parameter | value |
|---|---|
| circumference, periodicity | 600 m, 8 |
| energy, ramp | 1.0 to 11 GeV, 15 Hz |
| bend radius | 35 m |
| max beta, arc / straight | 13 m / 30 m |
| max dispersion | 1.2 m (Fig. 10 shows about 1.0 m) |
| insertion lengths per superperiod | 6.5 m, 2 x 4.4 m, 2 x 2.4 m, 2 x 1.3 m |
| tunes | 16.8, 17.9 |
| linear chromaticity | -24.5 (plane not stated) |
| transition energy | 12.5 GeV (Table 1 lists 13 GeV; kinetic or total not stated) |
| beampipe | Inconel 718, 0.45 mm wall, 5 cm diameter in arcs, 7.6 cm in straights |
| eddy figure of merit $\chi = \max\beta/\rho^2$ | 0.010 m$^{-1}$ (limit 0.012) |

Lattice form (text) [p. 18]: achromatic FODO arcs, each bookended by focusing triplets that carry the beam through long dispersion-free inserts; many short cells to minimize peak beta and $\alpha_c$; bending radius maximized; insertions at least 6 m for H- injection or four perpendicular-biased RF cavities; at least $2\pi/3$ phase advance from the foil to the first arc for collimation of foil-scattered particles; sextupoles (not shown) in the arcs.

Note (not in source): 8 x 14 = 112 dipoles; $2\pi \times 35$ m = 219.9 m of dipole, 1.96 m per dipole; at 8 GeV $B = 29.650/35 = 0.847$ T, at 11 GeV 1.13 T. If 12.5 GeV is kinetic, $\gamma_t = 14.3$ ($\alpha_c = 0.0049$); if total, 13.3 ($\alpha_c = 0.0056$).

### Superperiod, element by element (Fig. 10, read from figure, approx.) [eldred_valishev_rcs p. 19]

Positions from pixel measurement (about $\pm$0.1 m). Quadrupole gradients and dipole lengths are not printed; + is horizontally focusing by the extraction agent's identification ($\beta_x$ peaks there). The plotted period is about 74.3 m, not 75 m.

| # | type | s start (m) | s end (m) | length (m) | note |
|---|---|---|---|---|---|
| 1 | Q (-) | 3.03 | 3.18 | ~0.2 | straight triplet |
| 2 | Q (+) | 3.61 | 3.90 | ~0.3 | straight triplet |
| 3 | Q (-) | 5.25 | 5.68 | ~0.45 | straight triplet |
| 4 | Q (+) | 9.53 | 10.88 | ~1.4 | long large-aperture quad |
| 5 | Q (-) | 13.58 | 14.11 | ~0.55 | matching |
| 6 | Q (+) | 16.71 | 16.99 | ~0.3 | arc start |
| 7 | B | 17.38 | 19.11 | ~1.8 | dipole 1 |
| 8 | Q (-) | 19.50 | 19.83 | ~0.35 | |
| 9 | B | 20.22 | 21.95 | ~1.8 | |
| 10 | Q (+) | 22.39 | 22.77 | ~0.4 | |
| 11 | B | 23.20 | 24.94 | ~1.8 | |
| 12 | Q (-) | 25.28 | 25.80 | ~0.5 | |
| 13 | B | 26.14 | 27.87 | ~1.8 | |
| 14 | Q (+) | 28.36 | 28.74 | ~0.4 | |
| 15 | B | 29.13 | 30.91 | ~1.8 | |
| 16 | Q (-) | 31.24 | 31.63 | ~0.4 | |
| 17 | B | 32.06 | 33.80 | ~1.8 | |
| 18 | Q (+) | 34.18 | 34.42 | ~0.25 | |
| 19 | B | 34.81 | 36.54 | ~1.8 | |
| 20 | Q (-) | 36.93 | 37.31 | ~0.4 | symmetry point, s about 37.1 |
| 21 | B | 37.74 | 39.43 | ~1.8 | |
| 22 | Q (+) | 39.81 | 40.06 | ~0.25 | |
| 23 | B | 40.44 | 42.17 | ~1.8 | |
| 24 | Q (-) | 42.56 | 42.99 | ~0.45 | |
| 25 | B | 43.38 | 45.11 | ~1.8 | |
| 26 | Q (+) | 45.54 | 45.93 | ~0.4 | |
| 27 | B | 46.36 | 48.09 | ~1.8 | |
| 28 | Q (-) | 48.48 | 48.96 | ~0.5 | |
| 29 | B | 49.35 | 51.08 | ~1.8 | |
| 30 | Q (+) | 51.51 | 51.95 | ~0.45 | |
| 31 | B | 52.28 | 54.02 | ~1.8 | |
| 32 | Q (-) | 54.45 | 54.74 | ~0.3 | |
| 33 | B | 55.17 | 56.86 | ~1.7 | dipole 14 |
| 34 | Q (+) | 57.29 | 57.58 | ~0.3 | arc end |
| 35 | Q (-) | 60.18 | 60.66 | ~0.5 | matching |
| 36 | Q (+) | 63.36 | 64.80 | ~1.45 | long large-aperture quad |
| 37 | Q (-) | 68.60 | 68.99 | ~0.4 | straight triplet |
| 38 | Q (+) | 70.34 | 70.67 | ~0.35 | straight triplet |
| 39 | Q (-) | 71.01 | 71.20 | ~0.2 | straight triplet |

Structure: mirror symmetric about s about 37.1 m; arc of 14 dipoles and 15 quadrupoles (FODO with one dipole per half cell, half cell about 2.9 m, 7 cells, about 41 m); on each side a triplet at the superperiod end, a long large-aperture Q+, a Q- before the arc. Optics (read from figure, approx.): long-straight centre $\beta_x \approx 26.5$ m, $\beta_y \approx 12.4$ m; maxima about 26.9 m ($\beta_x$) and 26.8 m ($\beta_y$) in the triplet; arc maxima 10.6 to 11.6 m, minima down to about 1.1 to 1.2 m, beta beating inside the arc (not cell-periodic); dispersion zero outside the arc, inside it peaks about 1.0 m at s about 28.5 and 45.8 m and is 0.38 m at the arc centre; the whole arc is one achromat [p. 19].

### Integrable test lattice (Fig. 12, read from figure, approx.) [eldred_valishev_rcs p. 20-21]

One of 12 superperiods, about 53.1 m: nonlinear insertions at both ends with $\beta_x = \beta_y \approx 4.7$ m, four 2.6 m dipoles in two pairs, each pair separated by a Q+/Q-/Q+ triplet; $\beta$ peaks 20 to 28.3 m; dispersion maximum about 0.21 m. This is the predecessor of the Eldred-Padidar lattice below.

### Where Eldred-Valishev fails the requirements, and what would have to change

- R1: 600 m. Note (not in source): scaling every length by 474.2/600 = 0.7903 at fixed bends and phase advances keeps $\alpha_c$ (and $\gamma_t$) unchanged, scales beta and dispersion by 0.79 (arc about 10 m, straight about 24 m), raises $k_1$ by 1.60. Dipoles become 173.8 m total, $\rho = 27.7$ m, 1.07 T at 8 GeV.
- R2: met (0.85 T at 8 GeV as built; 1.07 T scaled).
- R3: gradients not printed; the lattice must be rematched from the figure geometry.
- R6: met ($\gamma_t$ 13.3 to 14.3).
- R7: at 15 Hz the RCS needs up to 2 MV with beam loading; the Booster at 20 Hz needs at least 1.2 MV; Booster cavity 60 kV in 2.25 m, perpendicular-biased about the same in half the length; four perpendicular-biased cavities fit a 6 m insertion [p. 17-18].
- R8: fails; longest insertion 6.5 m (5.1 m after scaling).
- R9: the site is a new ring, not the Booster tunnel [p. 6]. Note (not in source): 8 is a divisor of 24, so the straights could sit at every third Booster long straight, but the dispersion-free region between arcs is about 33 m (from s = 57.6 m to 74.3 + 16.7 m), about 26 m after scaling, which departs from the 75.47 m circle by about $26^2/(8 \times 75.47) = 1.1$ m. Marginal in a 3.05 m tunnel. Note (not in source): the sagitta of the straight alone understates the problem, because the 45 deg of each superperiod is concentrated in a 31 m arc (scaled); the rounded-octagon estimate in "Geometric test" gives a radial swing of the closed orbit of about 2.8 m, so it fails R9.
- R10: arc 13 m, straight 30 m.
- R11, R12: no magnet design; only the eddy figure of merit $\chi = \max\beta/\rho^2 = 0.010$ m$^{-1}$ (limit 0.012) for the Inconel pipe [p. 15-17, 19].
- R13: Laslett tune shift 0.35 for 26e12 at 1 GeV with 24 mm mrad (95 %, normalized), 0.44 at 0.8 GeV, 0.044 per superperiod [eldred_valishev_rcs p. 15]. Note (not in source): scaled linearly in intensity (same emittance and bunching factor), 8e12 at 0.8 GeV gives about $0.44 \times 8/26 = 0.14$.
- R14: foil at a beta product of 320 m$^2$, peak foil temperature 1640 K, at least $2\pi/3$ phase advance from the foil to the first arc for collimation of foil-scattered particles [eldred_valishev_rcs p. 18, 22]; no chicane or painting layout for this lattice.
- R15: sextupoles "in the arcs at high dispersion with suitable phase advances", not shown [p. 18].
- R16: not given.

### Successor

The 570 m, 2 to 8 GeV, 20 Hz example RCS of Syphers, Eldred et al. (next section) uses the same construction with fewer, longer dipoles and missing dipoles at the arc ends. It is a different lattice instance, not a revision of the numbers above; the differences are tabulated there.

## Syphers-Eldred et al. example RCS: 2 to 8 GeV, 570 m, 20 Hz, 8 superperiods with missing-dipole FODO arcs (TM-2754, arXiv:2106.02133v3, 2022)

Source: R. Ainsworth, J. Dey, J. Eldred, R. Harnik, J. Jarvis, D.E. Johnson, I. Kourbanis, D. Neuffer, E. Pozdeyev, M.J. Syphers, A. Valishev, V.P. Yakovlev, R. Zwaska, "An Upgrade Path for the Fermilab Accelerator Complex", Fermilab TM-2754-AD-APC-PIP2-TD, dated March 14, 2022 (file name Syphers_Eldred_RCS_Design). The scenario: PIP-II linac extended to 2 GeV, the Booster replaced by a new 8 GeV, 20 Hz RCS of at most 570 m with 35e12 protons per pulse, five RCS batches boxcar-stacked directly into the Main Injector (no Recycler, no slip-stacking), 2.4 MW at 120 GeV [p. 1, 10-15, 32]. Section IV.C gives "an example in lieu of a full optimization"; "many lattice solutions are compatible" [p. 35]. The RCS is drawn as a new ring east of the linac, not in the Booster tunnel (reading of the site plan by the extraction agent) [p. 14]. The report states that the Booster magnet layout and tunnel cannot host an appropriate H- injection straight for an injection energy of at least 1.4 GeV [p. 9].

### Relation to the Eldred-Valishev RCS (same design family, different lattice)

The text describes the lattice in the same words as Eldred-Valishev: 8 superperiods, "each is an achromatic FODO arc bookended by focusing triplets that convey the beam through long dispersion-free inserts"; many alternating quadrupoles to keep peak beta small; "the tight-focusing combined with the 'missing dipole' feature minimizes the momentum compaction factor to avoid transition crossing" [p. 35-36; compare eldred_valishev_rcs p. 18]. The report cites Eldred, Lebedev and Valishev (JINST 14, P07021) as its reference [1] and uses its foil-heating method [p. 33]. The two lattices are not the same: every number below differs.

| item | Eldred-Valishev (2019) | Syphers-Eldred (2022) |
|---|---|---|
| circumference | 600 m | 570 m ("$\le$ 570 m" in Table IV) |
| superperiods, length | 8, 75 m (74.3 m plotted) | 8, 71.25 m (Note (not in source): 570/8) |
| energy, ramp | 1.0 to 11 GeV, 15 Hz | 2 to 8 GeV, 20 Hz |
| intensity, emittance (95 %, normalized) | 26e12, 24 mm mrad | 35e12, 24 mm mrad |
| dipoles per superperiod (ring) | 14 (112) | 8 (64) |
| dipole arrangement in the arc | one per half cell, 14 consecutive half cells | 10 half cells, dipole missing in the second and the ninth: B O B B B B B B O B |
| quadrupoles per superperiod (ring) | 39 in the figure (312) | 17 (136) |
| arc half cell (quadrupole centre to centre) | about 2.9 m (figure) | about 4.2 m (figure) |
| dipole length | about 1.8 m (figure) | about 2.5 m (figure); 2.91 m implied by 1.0 T (Note (not in source)) |
| dipole field at 8 GeV | 0.85 T (Note (not in source), $\rho = 35$ m) | 1.0 T (printed) |
| quadrupole gradient | not printed | 14 T/m |
| $\beta_{max}$ | 13 m arc, 30 m straight | 19 m (both planes) |
| $D_{max}$ | 1.2 m (about 1.0 m in figure) | 0.7 m |
| $\alpha_c$ ($\gamma_t$) | 0.0049 to 0.0056 (13.3 to 14.3), from transition energy 12.5 GeV | $3.0\times10^{-3}$ (18.3, Note (not in source)) |
| tunes, chromaticity | 16.8 / 17.9, -24.5 | not printed |
| straights per superperiod | 6.5 m, 2 x 4.4, 2 x 2.4, 2 x 1.3 m | 12 m injection insertion (10 m in text), 2 x 5.3 m; about 20 m dispersion-free in total |
| vacuum chamber | Inconel 718, 0.45 mm, 5 cm (arcs) / 7.6 cm (straights) | metallized ceramic, 7.0 cm diameter ("or 2.25 in") |
| RF | at least 1.2 MV for a 20 Hz Booster; 4 perpendicular-biased cavities in a 6 m insertion | 1.2 MV, 20 Booster-type 60 kV cavities of 2.5 m, h = 101 |

[eldred_valishev_rcs p. 15, 17-19; syphers_eldred_rcs_design p. 15, 32, 35-38]

Note (not in source): the change from 14 dipoles in a continuous FODO arc to 8 longer dipoles with two missing ones lowers $D_{max}$ (1.2 to 0.7 m) and $\alpha_c$ (about 0.005 to 0.003) while the quadrupole count drops by more than half. Both papers give the lattice only as a figure; neither prints element strengths.

### Parameters (Tables IV, V, VI, printed) [p. 32, 37, 38]

| parameter | value |
|---|---|
| circumference | 570 m (Tables II, V); "$\le$ 570 m" (Table IV) |
| superperiodicity | 8 |
| energy | 2 GeV injection, 8 GeV extraction (kinetic) |
| repetition rate | 20 Hz |
| intensity | 35e12 protons per pulse; 5 batches to the MI |
| normalized emittance (95 %) | 24 mm mrad ("24 $\pi$ mm mrad" on p. 37) |
| space-charge tune shift | 0.20 (Table IV), "-0.2" (text), at 2 GeV; -0.62 for the same ring and intensity at 0.8 GeV [p. 33] |
| vertical aperture | 4.4 to 6.2 cm |
| $\beta_{max}$ (x, y) | 19, 19 m |
| $D_{max}$ | 0.7 m |
| momentum compaction | $3.0\times10^{-3}$ |
| injection insertion | 12 m (Table V); "10 meters" (text, p. 36) |
| additional straights per superperiod | 2 x 5.3 m |
| dispersion-free straight per superperiod | 20 m (text, p. 38) |
| dipoles | 8 per superperiod, 64 in total, 1.0 T at 8 GeV, 0.31 T at 2 GeV |
| quadrupoles | 17 per superperiod, 136 in total, 14 T/m at 8 GeV |
| maximum dipole $dB/dt$ | 43 T/s (PIP-II Booster 35 T/s) |
| beam pipe | 7.0 cm diameter ("or 2.25 in"); collimator-to-pipe acceptance ratio 1.78 (J-PARC 1.5) |
| RF | 50.326 to 52.812 MHz, h = 101, 1.2 MV, 20 cavities at 60 kV (20 to 22 in the text), 248 MHz/s maximum slew, 380 GeV/s maximum acceleration rate, 3.0 A average beam current |
| options with the same lattice | 8 GeV at 30 Hz: 1.9 MV, 32 cavities, 65 T/s; 12 GeV at 20 Hz: 2.1 MV, 35 cavities, 1.4 T, 20 T/m (Table VII) [p. 39-40] |

Note (not in source) [arithmetic partly on the source page]: bend per dipole $2\pi/64 = 0.0981748$ rad (5.625 deg). At 1.0 T and $B\rho = 29.650$ T m, $\rho = 29.65$ m, total dipole length $2\pi \times 29.65 = 186.3$ m, 2.911 m per dipole; at 2 GeV ($B\rho = 9.29$ T m) the same radius gives 0.313 T, matching the printed 0.31 T. $\gamma_t = 1/\sqrt{0.003} = 18.26$, transition at $(18.26 - 1) \times 0.938272 = 16.2$ GeV kinetic. $\eta = \alpha_c - 1/\gamma^2 = 0.0030 - 0.0110 = -0.0080$ at 8 GeV. Sinusoidal 20 Hz ramp from 0.31 to 1.0 T: $\pi \times 20 \times 0.69 = 43.4$ T/s, as printed.

### Design rationale printed [p. 33, 35-38]

- Superperiodic lattice to enhance dynamic aperture; optionally compatible with integrable optics or electron lenses [p. 33].
- In a FODO cell the peak beta is proportional to the cell length, so many alternating quadrupoles minimize beta; tight focusing plus missing dipoles minimizes $\alpha_c$ [p. 36].
- Significant phase advance across the straights between arcs makes self-contained collimation units possible; extraction kickers and septum both go between arcs, giving clean separation without enlarged dipole apertures [p. 36].
- The insertion is 10 m to hold a 2 GeV injection region; its optics assumes transfer from an accumulator ring or laser stripping. For direct foil injection the beta functions and the insertion length would be increased [p. 36].
- Space is left for dipole, tune and chromaticity correctors (not shown); an operating point and dynamic-aperture study is still required [p. 36].
- The 20 m of dispersion-free straight per superperiod holds up to eight parallel-biased (2.5 m) or sixteen perpendicular-biased RF cavities, so three superperiods suffice for 20 cavities [p. 37-38].
- Loss control: painted injection, modest space charge, aggressive collimation, transition-free acceleration; metallized ceramic beam pipe (10 µm Fe or Ni inside) against eddy heating, below 15 deg C up to 30 Hz [p. 33, 38].

### Superperiod, element by element (Fig. 16, read from figure, approx.) [p. 36]

Positions from the extraction agent's reading of Fig. 16 (about $\pm$0.1 to 0.2 m). Q+ is horizontally focusing by the extraction agent's identification ($\beta_x$ and the arc dispersion peak there). Polarity, strengths and the vertical scale of the magnet profile are not printed.

| # | element | s start - end (m) | length (m) | gap to next element (m) |
|---|---|---|---|---|
| | drift (second half of the injection insertion) | 0 - 5.4 | 5.4 | |
| 1 | Q- (triplet, narrow) | 5.4 - 5.9 | 0.5 | 0.3 |
| 2 | Q+ (triplet, wide) | 6.2 - 7.3 | 1.1 | 0.8 |
| 3 | Q- (triplet, wide) | 8.1 - 9.1 | 1.0 | 5.2 (dispersion-free straight) |
| 4 | Q+ (arc start) | 14.3 - 15.1 | 0.8 | 0.5 |
| 5 | B1 | 15.6 - 18.1 | 2.5 | 0.3 |
| 6 | Q- | 18.4 - 19.3 | 0.9 | 3.3 (missing dipole) |
| 7 | Q+ | 22.6 - 23.5 | 0.9 | 0.4 |
| 8 | B2 | 23.9 - 26.4 | 2.5 | 0.5 |
| 9 | Q- | 26.9 - 27.7 | 0.8 | 0.5 |
| 10 | B3 | 28.2 - 30.7 | 2.5 | 0.3 |
| 11 | Q+ | 31.0 - 31.9 | 0.9 | 0.5 |
| 12 | B4 | 32.4 - 34.8 | 2.4 | 0.5 |
| 13 | Q- (arc centre, symmetry point about 35.6 m) | 35.3 - 36.1 | 0.8 | 0.5 |
| 14 | B5 | 36.6 - 39.1 | 2.5 | 0.4 |
| 15 | Q+ | 39.5 - 40.3 | 0.8 | 0.5 |
| 16 | B6 | 40.8 - 43.2 | 2.4 | 0.5 |
| 17 | Q- | 43.7 - 44.6 | 0.9 | 0.4 |
| 18 | B7 | 45.0 - 47.5 | 2.5 | 0.5 |
| 19 | Q+ | 48.0 - 48.8 | 0.8 | 3.4 (missing dipole) |
| 20 | Q- | 52.2 - 53.1 | 0.9 | 0.4 |
| 21 | B8 | 53.5 - 55.9 | 2.4 | 0.5 |
| 22 | Q+ (arc end) | 56.4 - 57.2 | 0.8 | 5.1 (dispersion-free straight) |
| 23 | Q- (triplet, wide) | 62.3 - 63.3 | 1.0 | 0.8 |
| 24 | Q+ (triplet, wide) | 64.1 - 65.4 | 1.3 | 0.4 |
| 25 | Q- (triplet, narrow) | 65.8 - 66.3 | 0.5 | |
| | drift (first half of the injection insertion of the next superperiod) | 66.3 - 71.25 | 4.95 | |

17 quadrupoles and 8 dipoles, as in Table V. Structure: insertion (about 10.3 m between triplet ends), triplet, 5.2 m straight, arc of 10 FODO half cells (11 quadrupoles, 8 dipoles, dipole missing in the second and ninth half cell), 5.1 m straight, triplet. Quadrupole centres in the arc (Note (not in source), from the table): 14.7, 18.85, 23.05, 27.3, 31.45, 35.7, 39.9, 44.15, 48.4, 52.65, 56.8 m, i.e. a half cell of 4.21 m (42.1 m / 10).

Optics (Fig. 16, read from figure, approx.) [p. 36; reading on the source page]:
- Insertion centre (s = 0): $\beta_x \approx 6.5$ m, $\beta_y \approx 13$ m; $\beta_y \approx 15$ m at s about 5 m.
- Triplet: $\beta_x$ peak about 18.5 m at s about 6.7 m (centre quadrupole), $\beta_y$ peak about 19 m at s about 8.7 m; $\beta_x \approx 8$ m at s about 9 m.
- 5.2 m straight: $\beta_x$ rises to about 13.5 m at s about 14.5 m while $\beta_y$ falls to about 3 m.
- Arc: $\beta_x$ peaks about 14.5 to 15 m at the Q+ (s about 23, 31.5, 40, 48.5 m), minima about 2 m at Q-; $\beta_y$ peaks about 14.5 to 15 m at Q-, minima about 2.7 m.
- Dispersion: zero for s below about 16 m and above about 55.5 m; peaks 0.70 m at s about 23 and 48.5 m (Q+ after each missing dipole), 0.65 m at s about 31.5 and 40 m; local minima about 0.32 m (s about 27, 44 m) and 0.30 m (s about 36 m).
- Mirror symmetric about s = 35.6 m. Dispersion-free length per superperiod about 10.3 + 5.2 + 5.1 = 20.6 m, consistent with the 20 m of p. 38.

Note (not in source), thin-lens checks:
- Arc cell (8.42 m): $\beta_{max}/\beta_{min} \approx 15/2 = 7.5 = (1+s)/(1-s)$ with $s = \sin(\mu/2)$ gives $s = 0.765$, $\mu \approx 100$ deg per cell; then $\beta_{max} = 2L(1+s)/\sin\mu = 2 \times 4.21 \times 1.765/0.985 = 15.1$ m, consistent with the figure. Focal length $f = L/(2s) = 4.21/1.53 = 2.75$ m; for a 0.85 m quadrupole $k_1 = 1/(f\,l) = 0.43$ m$^{-2}$, i.e. 12.7 T/m at 8 GeV, below the printed 14 T/m maximum (0.472 m$^{-2}$). Rough: the source prints no phase advances or tunes.
- Momentum compaction from the figure: the six inner dipoles sit where $D$ is about 0.3 to 0.7 m (mean about 0.48 m), the two end dipoles where $D$ rises from 0 to at most about 0.2 m (mean about 0.1 m). Mean over all dipoles about $(6 \times 0.48 + 2 \times 0.1)/8 = 0.385$ m, so $\alpha_c \approx 64 \times 0.09817 \times 0.385/570 = 4.2\times10^{-3}$ ($\gamma_t \approx 15$), against the printed $3.0\times10^{-3}$, which needs a mean of 0.27 m. The figure reading is too coarse to settle this; both values are far above the 8 GeV limit ($\gamma_t > 9.53$). Check in MAD-X.
- Dipole length: the figure shows about 2.4 to 2.5 m; 1.0 T with 64 dipoles needs 2.911 m. With 2.5 m dipoles the field at 8 GeV would be $29.650 \times 0.09817/2.5 = 1.16$ T. Either the figure or the printed field is approximate; the source does not resolve it.

### MAD-X-ready numbers (Note (not in source))

My assembly from the figure reading above, symmetrized about the insertion centre and the arc centre (Q13); to be rematched. Half superperiod, from the insertion centre (s = 0) to the arc centre, 35.625 m:

| element | length (m) | type / starting strength |
|---|---|---|
| D_INS (half insertion) | 5.175 | drift |
| QT1 | 0.50 | quadrupole, defocusing |
| D | 0.35 | drift |
| QT2 | 1.20 | quadrupole, focusing |
| D | 0.60 | drift |
| QT3 | 1.00 | quadrupole, defocusing |
| D_SS (dispersion-free straight) | 5.225 | drift |
| QF_A | 0.85 | quadrupole, focusing, $k_1 \approx +0.43$ m$^{-2}$ |
| D | 0.45 | drift |
| B | 2.50 | SBEND, ANGLE = 0.0981748 rad |
| D | 0.35 | drift |
| QD_A | 0.85 | quadrupole, $k_1 \approx -0.43$ m$^{-2}$ |
| D_MISS (missing dipole) | 3.40 | drift |
| QF_A | 0.85 | |
| D, B, D | 0.45, 2.50, 0.45 | |
| QD_A | 0.85 | |
| D, B, D | 0.45, 2.50, 0.45 | |
| QF_A | 0.85 | |
| D, B, D | 0.45, 2.50, 0.45 | |
| QD_A / 2 (arc centre) | 0.425 | |

Sum 35.625 m; full superperiod = this half plus its mirror image (71.25 m); ring = 8 superperiods (570.0 m). Regular arc half cell = 0.425 + 0.45 + 2.50 + 0.45 + 0.425 = 4.25 m. With the 2.911 m dipoles implied by 1.0 T, the dipole-to-quadrupole gaps shrink to $(4.25 - 0.85 - 2.911)/2 = 0.245$ m (above the 0.2 m Eldred-Padidar minimum, below the 0.47 and 0.85 m PD2 rules); shorter or stronger quadrupoles give more room. Whether the magnets are sector or parallel-face is not stated. Matching: (1) start the arc with $D = D' = 0$ before B1 and vary the two arc families so that $D'_x = 0$ at the arc centre (mirror symmetry then closes the dispersion, giving $D = D' = 0$ after B8); keep $\beta_{max}$ near 15 m in the arc; (2) vary QT1 to QT3 so that $\alpha_x = \alpha_y = 0$ at the insertion centre with $\beta_x \approx 6.5$ m, $\beta_y \approx 13$ m and $\beta_{max} \le 19$ m in the triplet; (3) check $\alpha_c$ against $3.0\times10^{-3}$ (see the thin-lens note above), $D_{max}$ against 0.7 m. Quadrupole $k_1$ at 8 GeV must stay below $14/29.650 = 0.472$ m$^{-2}$ to respect the printed gradient.

### Where the Syphers-Eldred RCS fails the requirements, and what would have to change

- R1: 570 m. Note (not in source): uniform scaling by $474.2/570 = 0.83193$ (same angles and phase advances) keeps $\alpha_c$ and $\gamma_t = 18.3$, scales $\beta_{max}$ to $19 \times 0.832 = 15.8$ m and $D_{max}$ to 0.58 m, raises $k_1$ by $1/0.83193^2 = 1.445$ (14 T/m becomes 20.2 T/m at 8 GeV); superperiod 59.275 m = three Booster periods. The source says the RCS circumference may be less than 570 m (Table IV) [p. 32].
- R2: met. 1.0 T as published; Note (not in source): after scaling, total dipole length $186.3 \times 0.832 = 155.0$ m, $\rho = 24.67$ m, $B = 1.20$ T at 8 GeV (at least 133.07 m needed for 1.4 T). The report calls 1.4 T and 20 T/m reasonable for its 12 GeV option, in line with the MI dipole [p. 40].
- R3: no strengths printed; rebuild from the figure and fit (block above).
- R4: no spacing rules printed; gaps in the figure 0.3 to 0.5 m between arc magnets (0.25 m with 2.911 m dipoles in my model).
- R5: injection at 2 GeV in the source. At 0.8 GeV the same ring with 35e12 has a tune shift of -0.62 [p. 33]. Note (not in source): scaling linearly with intensity, 8e12 gives about $-0.62 \times 8/35 = -0.14$ (same emittance and bunching), below the PIP-II Booster -0.17; the extrapolation is also on the source page. The bend field at 0.8 GeV is $4.881/29.65 = 0.165$ T (570 m) or $4.881/24.67 = 0.198$ T (scaled), so the 20 Hz sinusoidal $dB/dt$ rises to $\pi \times 20 \times (1.0 - 0.165) = 52.5$ T/s (570 m) or $\pi \times 20 \times (1.202 - 0.198) = 63.1$ T/s (scaled), against 43 T/s printed for 2 GeV injection. The report scales intensity with injection energy only down to 1.0 GeV (12.8e12 at 1.0 GeV, read from figure, approx.) [p. 18].
- R6: met ($\gamma_t$ about 18.3 printed-based, about 15 from my figure check).
- R7: designed for 20 Hz: 1.2 MV from 20 cavities of 60 kV, 2.5 m each, fitting in three of the eight superperiods [p. 37-38]. Note (not in source): the energy gain per turn is $380\ \text{GeV/s} / 523\ \text{kHz} = 0.73$ MeV (source page arithmetic), almost the same as the 0.738 MeV needed for a 0.8 to 8 GeV, 20 Hz ramp in 474.2 m, so 1.2 MV is the right order. After scaling, the dispersion-free length per superperiod is about $20.6 \times 0.832 = 17.1$ m, room for about six 2.5 m cavities, so about four superperiods would carry RF. h = 101 belongs to 570 m; a 474.2 m ring at 53 MHz needs h = 84 (the present Booster value [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 71]).
- R8: met as published (10.3 m figure, 10 m text, 12 m table). Note (not in source): scaled, 8.57 m (figure), 8.32 m (text) or 9.98 m (table). The insertion optics assumes transfer from an accumulator ring or laser stripping; for 2 GeV foil injection the authors want a 17 m chicane and higher beta [p. 34-36]. At 0.8 GeV the PIP-II Booster puts chicane, foil and absorber in 6.82 m (PIP-II section below).
- R9: fails. Note (not in source): 8-fold geometry; the rounded-octagon estimate in "Geometric test" gives a radial swing of the closed orbit of 2.56 m after scaling, in a 3.05 m wide tunnel. The superperiod (59.275 m after scaling) spans exactly three Booster periods, but the 45 deg of bend is concentrated in about 33.5 m.
- R10: 19 m (15.8 m scaled); the arc is at about 15 m, the triplets set the peak.
- R11: only fields (1.0 T, 14 T/m, 43 T/s) and the statement that aperture and fields are comparable to the Main Injector [p. 37]. No cross-sections, no FEA.
- R12: no layout drawing beyond the magnet profile of Fig. 16.
- R13: 24 mm mrad (95 %, normalized) at 35e12 and 2 GeV [p. 32], worse than the PIP-II Booster's 16 mm mrad but for 5 times the intensity. Aperture rule printed: $8\sigma$ beam size at injection at $\beta = 30$ m is 6.4 cm, plus $\pm$3 mm orbit gives a 7.0 cm pipe; collimators at $3\sigma$ (with $\pm$3 mm), collimator-to-pipe acceptance ratio 1.78 [p. 37]. Note (not in source): for 16 mm mrad at 0.8 GeV ($\beta\gamma = 1.5596$, 10.26 mm mrad geometric, against 24/2.967 = 8.09 mm mrad at 2 GeV) and the scaled $\beta_{max} = 15.8$ m, the same rule gives $6.4 \times \sqrt{10.26/8.09} \times \sqrt{15.8/30} = 6.4 \times 1.126 \times 0.726 = 5.2$ cm, plus 0.6 cm orbit, 5.8 cm, inside the 7.0 cm pipe. No tracking or tune-space study is given ("an operating point and dynamic aperture study is still required") [p. 36].
- R14: the insertion is dispersion-free, so $D_x = D'_x = 0$ at its centre by construction. Injection chicane printed for 2 GeV (Fig. 15): four magnets over a 17 m uninterrupted straight, inner chicane magnets and inflector at most 0.17 T (H- Lorentz stripping well below $10^{-6}$/m at 2 GeV), outer 0.34 T, H- clears the circulating orbit by 58.2 cm, 6 m between inner and outer magnets for painting magnets, 1 m gap between the inner magnets, second foil and dump line for unstripped beam [p. 34-35]. No BTL matching for the RCS; the PIP-II BTL is about 300 m with two achromatic arcs, designed for 1 GeV [p. 21]. At 0.8 GeV the PIP-II Booster chicane runs at 0.3496 T [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56]; stripping limits in `injection_straight_and_h_minus_injection.md`.
- R15: only "space for chromaticity correctors" [p. 36]; no sextupole positions or strengths, no chromaticity values.
- R16: kickers and septum both in the dispersion-free straights between arcs, with "significant phase advance" across them [p. 36]. No kicker or septum parameters. MI injection uses a Lambertson and kicker 90 deg apart [p. 41].

## Syphers-Eldred 2 GeV accumulator ring (AR): 570 m, 4 superperiods, 0.31 T [p. 37-39]

Purpose: receive the 2 mA, 2 GeV linac beam by foil injection over several 120 Hz painting cycles, accumulate during the RCS cycle, bunch, and transfer to the RCS; it could share the RCS tunnel and use permanent or DC magnets [p. 33, 38-39]. It is a fixed-energy storage ring and not a candidate for the Booster replacement; it is listed for its injection straight.

| parameter | value (Table V, printed) |
|---|---|
| circumference | 570 m |
| superperiodicity | 4 |
| $\beta_{max}$ (x, y) | 32, 32 m |
| $D_{max}$ | 3.3 m |
| momentum compaction | $8.2\times10^{-3}$ (Note (not in source): $\gamma_t = 11.0$) |
| injection straight | 17 m, dispersion-free, $\beta_x\beta_y = 440$ m$^2$ |
| additional straights per superperiod | 8 x 5.5 m |
| dipoles, quadrupoles per superperiod | 12, 25 |
| dipole field, quadrupole gradient | 0.31 T, 4.2 T/m (CBETA-like permanent magnets; SmCo recommended, about 5e9 rad before 1 % degradation; DC magnets likely in the injection straight) |

Fig. 17 (one superperiod, about 142.5 m; read from figure, approx.) [p. 39]: injection-straight centre $\beta_x \approx 33$ m, $\beta_y \approx 14$ m; triplet peaks $\beta_x \approx 35.5$ m at s about 9 m and $\beta_y \approx 36$ m at s about 10.5 m (the table says 32 m); regular cells peak at about 23 to 26 m, minima about 2 m, quadrupole spacing about 6 m; 12 dipoles in pairs from s about 36 to 107 m; dispersion zero outside that range, peaks about 3.1 m at s about 53 and 89 m, near zero at the centre (s about 70 m), shoulders about 0.35 m at s about 41 and 101 m. Note (not in source): 33 x 14 = 462 m$^2$ from the figure against 440 m$^2$ printed. Foil temperature with 120 Hz painting into the AR: peaks of about 1795 K (read from figure, approx.) [p. 34].

Requirements: R1 570 m; R2 0.31 T; R5 fixed 2 GeV (fails); R6 not relevant (no acceleration); R8 17 m straight (meets); R9 4-fold with 17 m and 5.5 m straights (Note (not in source): fails the tunnel geometry for the same reason as the 8-fold rings); R10 32 to 36 m. R11 to R16: only the fields and the injection straight are given.

## Eldred-Padidar (Eldred, Larson, Padidar, Stern, Wild): optimized 12-cell DBA RCS, 8 GeV, 637.047 m (arXiv:2108.04774v1)

The optimization method is in `lattice_optimization_and_madx_validation.md`; here only the lattice.

### Layout and constraints (printed) [padidar_lattice_optimization p. 3-9]

- $C = 637.0468718545753$ m, 12 identical cells of $C/12 = 53.087$ m (Note (not in source): arithmetic); each cell is a half cell reflected about the cell centre.
- Half-cell element order (eq. 2): NL insert, Q1, Q2, Q3, Q4, D1, Q5, Q6, Q7, D2, Q8, Q9, RF insert. Each cell: two DBA arcs (a quadrupole triplet Q5-Q7 between two dipoles) separating a dispersion-free "RF straight" at the cell centre (RF cavities, injection chicane, extraction septa, collimators; a doublet Q8-Q9 on each side) and a dispersion-free "nonlinear insert" straight at the cell edge (matched by Q1-Q4).
- Constraints: $\rho \ge 21.2$ m (1.4 T at 8 GeV); $|k_1| \le 1.2$ m$^{-2}$; quadrupole lengths 0 to 5 m, dipoles at most 5 m; at least 0.2 m between magnetic elements (coil windings and vacuum flanges); bend per half cell $\pi/12$, each dipole at most 0.2 rad; RF insert 3 to 3.75 m per half cell; NL insert at least 1 m per half cell; $\alpha_c \le 5.5 \times 10^{-3}$ ("to avoid a loss of longitudinal focusing when accelerating from about 1 to about 8 GeV"); $|D_x| \le 10^{-3}$ m in the RF straight, $\le 10^{-5}$ in the NL insert; $\beta_x = \beta_y$ within 1 % at both NL-insert ends; T-insert phase advance a multiple of $\pi$ in both planes; $\nu_x = \nu_y$ within $10^{-4}$; NL phase advance at least $0.2 \times 2\pi$; $|C_x - C_y| \le 0.1$.
- Results: peak $\beta$ 29.91 m before optimization, 17.80 m at the optimum $x_b$; tracking 20,000 turns, $10^6$ particles, no loss (linear optics only) [p. 16].

### Optimized half cell $x_b$ (Fig. 7, read from figure, approx.) [padidar_lattice_optimization p. 16]

Pixel digitization, about $\pm$0.08 m in position and $\pm$0.02 in strength; strength is $k_1$ in m$^{-2}$ (positive = horizontally focusing, by the extraction agent's inference) and bend angle in rad for dipoles.

| element | start (m) | end (m) | length (m) | strength |
|---|---|---|---|---|
| NL insert (half) | 0.00 | 2.15 | 2.15 | drift (not simulated) |
| Q1 | 2.15 | 2.90 | 0.75 | +0.57 |
| Q2 | 3.05 | 4.03 | 0.98 | -0.68 |
| Q3 | 5.01 | 5.91 | 0.90 | +0.82 |
| Q4 | 6.14 | 6.89 | 0.75 | -0.72 |
| D1 | 7.79 | 10.73 | 2.94 | about 0.13 to 0.14 rad |
| Q5 | 11.78 | 12.84 | 1.05 | +0.70 |
| Q6 | 13.29 | 14.50 | 1.20 | -0.74 |
| Q7 | 15.40 | 16.45 | 1.05 | +0.66 |
| D2 | 17.28 | 20.22 | 2.94 | about 0.13 to 0.14 rad |
| Q8 | 20.97 | 21.95 | 0.98 | -0.72 |
| Q9 | 22.10 | 22.85 | 0.75 | +0.66 |
| RF insert (half) | 22.85 | 26.54 | 3.69 | drift (not simulated) |

The second half cell is the mirror image about 26.54 m. Optics of $x_b$ (read from figure, approx.): $\beta_x = \beta_y = 2.15$ m at the NL-insert centre (cell boundary); $\beta_x$ peaks 17.8 m at Q3 and at Q9, 13.7 m at Q7; $\beta_y$ peaks 17.8 m at Q6 and Q8, 12.8 m at Q4; RF-straight centre $\beta_x \approx 17.1$ m, $\beta_y \approx 4.6$ m; dispersion zero outside the arcs, peaks 0.37 m and 0.34 m inside each DBA, positive everywhere. Derived from the constraint plot: $\alpha_c \approx 0.6 \times 10^{-3}$, $\gamma_t \approx 40$ (approximate, symmetric-log axis) [p. 17, notes on source page]. The source prints no tunes, chromaticities or $\gamma_t$.

Note (not in source): equal dipoles bend $\pi/24 = 0.1309$ rad each, $\rho = 2.94/0.1309 = 22.5$ m, 1.32 T at 8 GeV; 48 dipoles, 141 m total. Peak $|k_1| \approx 0.82$ m$^{-2}$ is 24 T/m at 8 GeV. RF straight 2 x 3.69 = 7.4 m, NL straight 2 x 2.15 = 4.3 m.

### Where Eldred-Padidar fails the requirements, and what would have to change

- R1: 637.05 m. Note (not in source): for 474.2 m with 12 cells the half cell is 19.758 m (the Booster period length; the bend per half cell, 15 deg, is also the Booster's). The $x_b$ half cell needs at least: quadrupoles 8.41 m (sum of the nine lengths) + dipoles 2 x 2.772 m (133.07 m/48 at 1.4 T) + 11 gaps x 0.2 m + NL 1 m + RF 3 m = 20.15 m, 0.39 m more than 19.758 m. Shorter, stronger quadrupoles are allowed ($|k_1|$ up to 1.2 m$^{-2}$ vs 0.82 used), so a compressed version is possible in principle; the optics must be re-optimized.
- R2: met by construction ($\rho \ge 21.2$ m).
- R4: 0.2 m minimum gap; Note (not in source): 0.2 m is less than the PD2 rule (0.47 m, 0.85 m); see `vacuum_chambers_and_component_spacing.md`.
- R6: met by a wide margin ($\gamma_t \approx 40$, constraint $\gamma_t > 13.5$).
- R7: no RF numbers; RF straight 7.4 m per cell (12 of them), shared with injection, extraction, collimation.
- R8: fails: RF straight about 7.4 m, NL straight about 4.3 m; the RF-insert bound 3.75 m per half cell must be raised to at least 4 m (8 m straight) in at least one cell.
- R9: 12-fold geometry with 15 deg per half cell, as the Booster; straights of 7.4 m and 4.3 m. Note (not in source): this is the closest of the references to the tunnel geometry, but the straights fall at 12 cell centres and 12 cell edges, whereas the Booster has 24 long (6 m) and 24 short (1.2 m) straights; the positions would not coincide without re-arrangement.
- R10: 17.80 m, the result of explicit minimization. The integrability constraints ($\beta_x = \beta_y$ in the NL insert, $\nu_x = \nu_y$, T-insert phase multiple of $\pi$) are not Booster requirements; the source shows the optimum is limited by them and by NL-insert dispersion [p. 18-19], so dropping them should allow lower peak beta.

## J-PARC 3 GeV RCS, 0.4 to 3 GeV, 348.333 m, 25 Hz (J-PARC TDR, 2003)

### Machine parameters (printed)

| parameter | value |
|---|---|
| circumference, average radius | 348.333 m, 55.44 m [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119]; Table 14 of Ch. 10 rounds to 348.3 m, 55.4 m [jparc_tdr/13_ch10b_parameter_list p. 778] |
| energy, ramp | 0.4 to 3.0 GeV kinetic, sinusoidal, 25 Hz (20 ms up, 20 ms down), 8.3e13 protons per pulse, 1 MW [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 119] |
| shape, symmetry | rounded triangle, superperiodicity 3 [p. 118-119] |
| superperiod | arc of two 3-cell FODO modules with a missing-bend centre cell, plus one 3-cell dispersion-free insertion; 27 cells in the ring [p. 119, 122; jparc_tdr/12_ch10a_parameter_list p. 740] |
| use of the three insertions | I: H- injection (first one and a half cells) and collimation (rest); E: extraction; R: RF [p. 119] |
| tunes $\nu_x/\nu_y$ | 6.68 / 6.27 (nominal) [p. 122; jparc_tdr/12_ch10a_parameter_list p. 740; jparc_tdr/01_ch1_overview_and_contents p. 49]; 6.72 / 6.35 in the dynamic-aperture study [p. 134] and in Wei's Table I [wei_ring_design/01_p001-028 p. 10] |
| $\beta_{max}$ x/y, arc and insertion | 26.3 / 26.3 m at (6.68, 6.27) (table) [p. 122]; the figures show about 21 m in the arc and 28.6 to 30 m at QFM in the insertion (read from figure, approx.) [p. 121, 149] |
| $D_{max}$ | 5.555 m in the arc (missing-bend cell), 0 in the insertions [p. 122] |
| natural chromaticity $\xi_x/\xi_y$ | -8.5 / -8.8 [p. 122] |
| $\gamma_t$, $\alpha_c$ | 9.14, 0.012 [p. 122; jparc_tdr/12_ch10a_parameter_list p. 740]; 9.17, 0.012 in the overview [jparc_tdr/01_ch1_overview_and_contents p. 49]; 8.95, 0.0125 in Table 14 [jparc_tdr/13_ch10b_parameter_list p. 778] |
| dipoles | 24, bending radius 12.578 m (Table 10.2.3.1.1) or 11.65 m (Table 14), 1.1 T at 3 GeV, 0.27 T at 400 MeV, gap 210 mm, useful aperture 240 mm, core length 3.000 m [jparc_tdr/12_ch10a_parameter_list p. 742; jparc_tdr/13_ch10b_parameter_list p. 778] |
| quadrupoles | 60 in 7 families (table below), max 4.21 T/m at 3 GeV in the table, 4.6 T/m in the overview [jparc_tdr/12_ch10a_parameter_list p. 743; jparc_tdr/01_ch1_overview_and_contents p. 49] |
| sextupoles | 18 in 3 families (SDA, SFX, SDB, 6 each), core 0.4 m [jparc_tdr/12_ch10a_parameter_list p. 744] |
| correctors | 21 CH + 21 CV (gap 330 mm) and 6 CH + 6 CV (gap 410 mm), 0.045 T at 3 GeV, core 0.1 m [jparc_tdr/12_ch10a_parameter_list p. 744] |
| acceptance | painting 216, collimator 324, physical aperture above 486 $\pi$ mm mrad, momentum acceptance $\pm$1 % [p. 119, 122] |
| RF | h = 2, 1.23 to 1.67 MHz, 450 kV from 11 magnetic-alloy cavities of 43 kV [jparc_tdr/13_ch10b_parameter_list p. 756-757, 778]; the overview gives 1.36 to 1.86 MHz and 467 kV [jparc_tdr/01_ch1_overview_and_contents p. 50] |

Note (not in source): $1/9.14^2 = 0.01197$, $1/8.95^2 = 0.01248$; the two $\alpha_c$ values belong to two lattice versions or two rounding choices, the source does not say which. Bend angle $2\pi/24 = 0.261799$ rad (15 deg). With $\rho = 12.578$ m the arc length is 3.293 m and $B = 12.7584/12.578 = 1.014$ T at 3 GeV; with $\rho = 11.65$ m the arc length is 3.050 m and $B = 1.095$ T. The printed 1.1 T and the 3.0 m core length agree with 11.65 m, not with 12.578 m.

### Quadrupole and sextupole table (printed) [jparc_tdr/12_ch10a_parameter_list p. 743-744]

| family | number | type, bore (mm) | core length (m) | G at 3 GeV (T/m) | G at 400 MeV (T/m) | $k_1$ (m$^{-2}$), Note (not in source) |
|---|---|---|---|---|---|---|
| QFN | 12 | A, 290 | 0.7 | +4.08 | +1.02 | +0.320 |
| QDN | 12 | A, 290 | 0.7 | -4.21 | -1.05 | -0.330 |
| QFX | 12 | C, 330 | 0.5 | +4.06 | +1.01 | +0.318 |
| QDX | 9 | A, 290 | 0.7 | -3.79 | -0.95 | -0.297 |
| QFL | 6 | D, 410 | 0.9 | +2.89 | +0.72 | +0.227 |
| QDL | 6 | D, 410 | 0.9 | -2.92 | -0.73 | -0.229 |
| QFM | 3 | B, 330 | 0.9 | +2.93 | +0.73 | +0.230 |
| SDA | 6 | 290 | 0.4 | -0.9 T/m$^2$ (printed; see note) | -2.73 T/m$^2$ | |
| SFX | 6 | 330 | 0.4 | -13.3 T/m$^2$ | -3.31 T/m$^2$ | |
| SDB | 6 | 290 | 0.4 | -10.2 T/m$^2$ | -2.54 T/m$^2$ | |

Note (not in source): $k_1 = G/B\rho$ with $B\rho = 12.7584$ T m at 3 GeV. The 3 GeV / 400 MeV ratio is 4.0 for every quadrupole and for SFX and SDB, equal to the rigidity ratio 4.008; for SDA the printed -0.9 is probably a misprint of about -10.9. All three sextupole families are printed with negative sign, including SFX; the sign convention for the sextupole gradient is not stated. Effective lengths are not printed; only core lengths.

### Superperiod, element by element (positions read from figure, approx.; types and order from the magnet-arrangement drawing) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 120-121]

Order from the drawing (Fig. 2.2.2.1.1): insertion QDX, QFL, QDL, QFM, QDL, QFL, QDX; arc QDX, BM, QFN, BM, QDN, QFX, QDN, BM, QFN, BM, QDX, BM, QFN, BM, QDN, QFX, QDN, BM, QFN, BM, QDX. Centres from Fig. 2.2.2.1.2 ($\pm$0.3 m), with optics read from the same figure ($\beta = (\sqrt\beta)^2$):

| element | centre s (m) | $\beta_x$ (m) | $\beta_y$ (m) | $D_x$ (m) |
|---|---|---|---|---|
| QDX (arc/insertion boundary) | about -0.4 | 5.4 to 5.8 | 19 to 21 | 0 |
| BM | 3.1 | | | rising from 0 |
| QFN | 6.6 | 21.2 | 4.5 | 0.9 |
| BM | 9.5 | | | |
| QDN | 13.0 | 2.4 | 20.7 | 2.3 |
| QFX pair (two bars at 16.8 and 18.5) with sextupoles and correctors from about 14.5 to 21; missing-bend cell centre 17.6 | 17.6 | 13.7 | 6.2 | 5.46 (table 5.555) |
| QDN | 22.5 | 5.4 | 18.7 | 2.2 |
| BM | 25.4 | | | |
| QFN | 28.9 | 21.0 | 4.1 | 0.8 |
| BM | 31.8 | | | |
| QDX (arc centre, module boundary) | 35.3 | 2.9 | 19.9 | 0 (from about 32.5 to 37.5) |
| BM, QFN, BM, QDN | 38.7, 41.7, 45.2, 48.1 | (mirror of first module) | | |
| QFX pair (51.9, 53.8) | 52.9 | 13.5 | 6.2 | 5.45 |
| QDN, BM, QFN, BM | 57.8, 61.2, 64.0, 67.6 | | | |
| QDX (end of arc) | 71.0 | | | 0 |
| QFL | 77.5 | 23.7 | 3.6 to 3.8 | 0 |
| QDL | 85.5 | 4.5 | 25.5 | 0 |
| QFM (insertion centre) | 93.4 | 28.6 | 4.3 | 0 |
| QDL | 101.3 | 4.5 | 25.5 | 0 |
| QFL | 109.0 | 23.6 | 3.6 | 0 |
| QDX | 115.7 | (= first row) | | |

Cell lengths from the figure (approx.): arc module QDX to QDX 35.3 to 35.7 m, made of a bend cell (about 13.2 m), the missing-bend cell QDN-QFX-QDN (about 9.5 m) and a bend cell (about 12.8 m); arc 71.4 m; insertion QDX to QDX about 44.7 m; insertion quadrupole spacing centre to centre QDX-QFL 6.4 m, QFL-QDL 8.0 m, QDL-QFM 8.0 m [p. 121, reconstruction on the source page]. Each 3-cell module returns $D = D' = 0$ at its ends (read from the figure) [p. 121]. The missing-bend cells hold the sextupoles and the longitudinal primary collimator; the horizontal beta is kept low there for momentum collimation [p. 119].

Note (not in source): the printed counts close the sequence. Per superperiod: QFN 4, QDN 4, QFX 4 (two per missing-bend cell, which settles the extraction agent's doubt whether QFX is one or two magnets), QDX 3, QFL 2, QDL 2, QFM 1 = 20; times 3 = 60, the printed total. Sextupoles: 18 / 6 missing-bend cells = 3 per missing-bend cell. Correctors: 21 + 21 + 6 + 6 = 54, i.e. 27 per plane. The figure positions add up to a 116.1 m superperiod ($348.333/3 = 116.11$ m).

MAD-X numbers (Note (not in source)): 24 SBEND of angle 0.261799 rad, E1 = E2 = 0.1309 rad, length 3.05 m ($\rho = 11.65$ m) or 3.293 m ($\rho = 12.578$ m); the figure positions put about 6.4 m between QDX and QFN centres, so either fits. Quadrupole $k_1$ from the table above, lengths = core lengths as a first guess; rematch to (6.68, 6.27) and $D = 0$ in the insertions with QFX and QFN, because effective lengths and exact positions are not printed.

### Injection and extraction straights (read from figure, approx.)

Injection insertion I (Fig. 2.2.3.1.1, positions along the orbit, m) [jparc_tdr/02_sec2.2.1-2.2.3_rcs_optics_injection_extraction p. 142-143]: BMP1 72.5-73.0, BMP2 73.7-74.2 (horizontal painting bumps, 0.5 m), SEPT1 74.7-75.2, QFK (= QFL) 77.8-78.7, BMC1 79.2-80.1, BMC2 81.0-81.8, BMC3 82.5-83.3, BMC4 84.2-85.1 (four identical fixed closed-orbit bump dipoles, about 0.85 m, in series), QDK (= QDL) 85.6-86.5, SEPT2 88.0-88.5 (takes unstripped beam out), BMP3 89.05-89.55, BMP4 90.2-90.7. The free drift between QFL and QDL is about 6.9 m; it holds the four BMC and the foil; bump height at the foil about 0.13 m [p. 141-143]. The incoming H- passes through the edge of the useful aperture of QFL [p. 141].

Extraction insertion E (Fig. 2.2.3.3.1): BM, QDX, KA1-3 (three kicker units in one tank), QFL, KB1-5 (five units), QDL, SEP1-3, QFM [p. 153]. Eight kickers of 0.6 m give 6.29 + 10.48 = 16.77 mrad at 12.76 T m; septa 49, 100, 125 mrad [jparc_tdr/13_ch10b_parameter_list p. 751-754].

### Where the J-PARC RCS fails the requirements, and what would have to change

- R1: 348.333 m. Note (not in source): scaling all lengths by $474.2/348.333 = 1.36134$ at fixed angles and phase advances keeps tunes and $\alpha_c$, scales $\beta_{max}$ to $26.3 \times 1.3613 = 35.8$ m and $D_{max}$ to $5.555 \times 1.3613 = 7.56$ m, and scales $k_1$ by $1/1.3613^2 = 0.540$ (QDN $-0.178$ m$^{-2}$, i.e. $-5.28$ T/m at 8 GeV).
- R2: fails after scaling. Note (not in source): scaled $\rho = 12.578 \times 1.3613 = 17.12$ m gives $29.650/17.12 = 1.73$ T at 8 GeV ($\rho = 11.65$ m gives 1.87 T). 1.4 T needs 24 dipoles of $133.07/24 = 5.545$ m each, against $3.05 \times 1.3613 = 4.15$ m after scaling; the bend cells must be lengthened by about 1.4 m per dipole, and the ring shortened elsewhere.
- R6: fails at 8 GeV. Note (not in source): $\gamma_t = 9.14$ is reached at kinetic energy $(9.14 - 1) \times 0.938272 = 7.64$ GeV (7.46 GeV for $\gamma_t = 8.95$), below 8 GeV. At 8 GeV, $\eta = 0.01197 - 1/9.5263^2 = +0.00095$ (above transition). $\alpha_c$ must fall below 0.0110, in practice well below for longitudinal acceptance (Tang asks for $\gamma_t$ "significantly larger" than the extraction $\gamma$ and recommends imaginary $\gamma_t$ above about 5 GeV [tang_ring_design p. 6-7]). In this module the only knobs are the dispersion in the bends and the bend fraction; the source gives no version with higher $\gamma_t$.
- R7: 25 Hz, 450 kV for 0.4 to 3 GeV in one 44.7 m insertion. Note (not in source): a 20 Hz 0.8 to 8 GeV ramp in 474.2 m needs at least 0.738 MeV per turn (arithmetic in the PD2 section).
- R8: Note (not in source): the 6.9 m QFL-QDL drift becomes $6.9 \times 1.3613 = 9.4$ m after scaling, so the injection layout of BMP, SEPT and four BMC would fit.
- R9: fails. Note (not in source): the 44.7 m straight becomes 60.9 m, sagitta $60.9^2/(8 \times 75.47) = 6.1$ m in the Booster circle.
- R10: 26.3 m (table) to 30 m (figures) at 3 GeV size; 35.8 m scaled.

## J-PARC 50 GeV Main Ring: imaginary-gamma_t missing-bend module, 3 to 50 GeV, 1567.5 m, 0.3 Hz

### Machine parameters (printed)

| parameter | value |
|---|---|
| circumference, average radius | 1567.5 m, 249.475 m [jparc_tdr/13_ch10b_parameter_list p. 766] |
| energy, cycle | 3 to 50 GeV kinetic (40 GeV in phase I), 0.3 Hz, 3.3e14 protons per pulse [jparc_tdr/13_ch10b_parameter_list p. 766; jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 234] |
| layout | superperiodicity 3; three arcs of 406.4 m and 120 deg; three dispersion-free insertions of 116.1 m: A injection, scraper, abort; B slow extraction; C RF and fast extraction [jparc_tdr/13_ch10b_parameter_list p. 765, 767, 769] |
| arc module | (1/2D)BFBDOFODBFB(1/2D), 8 per arc [jparc_tdr/13_ch10b_parameter_list p. 769]; three FODO cells starting with a D quadrupole, the centre cell has no bends, the centre F quadrupole is split with a focusing sextupole between the halves [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 236]. One page of the optics section says "six" modules per arc [p. 233]; the parameter list and the rest of the section say eight [p. 237, 244; jparc_tdr/13_ch10b_parameter_list p. 769] |
| phase advance per module | 270 deg horizontal (8 x 270 = 6 x 360 deg, the arc is transparent and the dispersion closes); about 270 deg vertical, can go down to 200 deg [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 237] |
| tunes | (22.25, 22.23) in the parameter list [jparc_tdr/13_ch10b_parameter_list p. 769]; design (22.33, 22.28) [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 244]; best dynamic aperture at (22.40, 22.28) [p. 254]; Wei lists (22.4, 22.25) [wei_ring_design/01_p001-028 p. 10] |
| $\beta_{max}$ | arc 35.0 / 35.7 m, insertion 34.4 / 33.4 m [jparc_tdr/13_ch10b_parameter_list p. 769] |
| $D_x$ | arc maximum 3.0 m, insertion 0 [jparc_tdr/13_ch10b_parameter_list p. 769]; periodic module +2.5 / -0.56 m, arc in the superperiod +3.0 / -1.25 m (read from figure, approx.) [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 236, 238] |
| $\alpha_c$, $\gamma_t$ | -0.001, printed "transition gamma -31.6" meaning imaginary $\gamma_t = 31.6\,i$ [jparc_tdr/13_ch10b_parameter_list p. 778]; adjustable from -0.0022 to +0.0022 ($\gamma_t$ from 21$i$ to 21) [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 239-240] |
| natural chromaticity | about -30 in both planes [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 244] |
| dipoles | 96, length 5.85 m, $\rho = 89.381$ m, 0.143 T at 3 GeV, 1.9 T at 50 GeV, gap 106 mm [jparc_tdr/13_ch10b_parameter_list p. 771] |
| quadrupoles | 216 in 11 families (4 arc, 7 insertion), 1.35 to 18 T/m, bore 130 mm (lengths below) [jparc_tdr/13_ch10b_parameter_list p. 771-772; jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 237] |
| sextupoles | 72: SFN1 24, SFN2 24, SDN 24, 0.7 m, up to 230 T/m$^2$ [jparc_tdr/13_ch10b_parameter_list p. 771]; the optics section uses 2 families at the module centre as baseline and compares 2, 3 and 6 families [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 233, 243-244] |
| steering | 96 H + 96 V, 0.2 m, up to 0.2 T [jparc_tdr/13_ch10b_parameter_list p. 771-772] |
| physical aperture | 81 $\pi$ mm mrad [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 238] |

Printed quadrupole lengths and counts [jparc_tdr/13_ch10b_parameter_list p. 771]: QDN, QFR, QDR 1.86 m (48, 9, 6); QDS 1.76 m (6); QDX, QDT 1.66 m (27, 6); QFN 1.56 m (48); QFT 1.46 m (6); QFX, QFS 1.26 m (48, 6); QFP 0.86 m (6). Gradients per family are not printed (only the 1.35 to 18 T/m range).

Note (not in source): assignment of families to the module from counts and Wei's labelled drawing (BMN, QFN, BMN, QDN, QFX QFX, QDN, BMN, QFN, BMN, QDX) [wei_ring_design/01_p001-028 p. 10]: 24 modules each hold 4 BMN, 2 QFN, 2 QDN and 2 QFX (the split centre quadrupole), giving 96, 48, 48, 48; QDX sits at module boundaries, 9 per arc (8 modules + 1), 27 in total. The other 45 quadrupoles (QFR, QDR, QDS, QDT, QFT, QFS, QFP) are 15 per insertion. Bend angle $2\pi/96 = 0.0654498$ rad (3.75 deg); $5.85/0.0654498 = 89.38$ m, consistent with the printed $\rho$. Module length $406.4/8 = 50.8$ m.

### Module, element by element (read from figure, approx.) [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 236]

| element | s start-end (m) | length (m) | optics at this point |
|---|---|---|---|
| QD (module start; part of QD or corrector) | 0 - 0.7 | about 0.7 | $\beta_x$ 9.9, $\beta_y$ 32, $D$ -0.46 |
| B1 | 0.7 - 6.5 | about 5.9 | $D$ minimum -0.56 at about 4.3 |
| small elements (steering, BPM or sextupole) | 6.6 - 7.4 | | |
| QF (cell 1) | 7.4 - 9.2 | about 1.8 | $\beta_x$ 35 (max), $\beta_y$ 4.7, $D$ about -0.45 |
| B2 | 9.8 - 15.7 | about 5.9 | $D = 0$ at 12.2 |
| QD | 16.6 - 18.6 | about 2.0 | $\beta_x$ 3.9, $\beta_y$ 27, $D$ about +0.9 |
| narrow element (sextupole or corrector, type unclear) | 18.9 - 19.7 | about 0.8 | |
| drift (missing bend) | 19.7 - 22.2 | about 2.5 | |
| QF half | 22.2 - 23.5 | about 1.3 | |
| SF | 23.8 - 24.8 | about 1.0 | $\beta_x$ 17.4, $\beta_y$ 6.9, $D$ +2.5 (flat top) |
| QF half | 24.9 - 26.4 | about 1.5 | |
| drift (missing bend) | 26.4 - 28.6 | about 2.2 | |
| element (type unclear) | 28.6 - 29.8 | about 1.2 | |
| QD | 30.1 - 32.1 | about 2.0 | $\beta_x$ 3.9, $\beta_y$ 27, $D$ about +0.8 |
| B3 | 32.8 - 38.7 | about 5.9 | $D = 0$ at 36.2 |
| QF (cell 3) | 39.5 - 41.2 | about 1.8 | $\beta_x$ 35, $\beta_y$ 4.7 |
| B4 | 41.9 - 47.8 | about 5.9 | $D$ -0.56 at about 45.4 |
| QD (module end) | 48.5 - 50.4 | about 2.0 | $\beta_x$ 8.4, $\beta_y$ 36, $D$ -0.45 |

The optics is mirror symmetric about s about 24.6 m; the figure's start and end points are not exactly symmetric (the extraction agent could not resolve whether the drawing starts inside a QD) [p. 236]. Wei's version of the same module (Fig. 14, about 51 m) gives $D$ about -0.45 m at the dipoles and about +2.6 m in the bendless cell, $\beta$ peaks about 35 to 36 m (read from figure, approx.) [wei_ring_design/01_p001-028 p. 10]. The four dipoles sit where $D$ is negative or small, which is how $\alpha_c$ becomes negative.

Note (not in source): a symmetric half module for MAD-X with the printed lengths. From the QDX centre to the SF centre is $50.8/2 = 25.4$ m. Printed magnets in that half: QDX/2 0.83 + BMN 5.85 + QFN 1.56 + BMN 5.85 + QDN 1.86 + QFX 1.26 + SF/2 0.35 = 17.56 m, so 7.84 m is left for drifts, the other sextupoles and the steering magnets. One filling consistent with the figure (my choice, to be rematched): QDX/2 0.83, drift 0.60, BMN 5.85, drift 0.90, QFN 1.56, drift 0.80, BMN 5.85, drift 0.90, QDN 1.86, drift 3.79 (missing bend; holds a 0.7 m sextupole about 0.3 m after QDN, as the figure shows), QFX 1.26, drift 0.85, SF/2 0.35; sum 25.40 m. This puts QFN at 8.96 m and QDN at 18.22 m from the QDX centre (figure, scaled to 50.8 m: 8.6 m and 18.2 m). Quadrupole strengths must be fitted to 270 deg per module in both planes; the average dispersion in the dipoles must come out at $\alpha_c C/2\pi = -0.001 \times 1567.5/2\pi = -0.249$ m.

### Insertion (read from figure, approx.) [jparc_tdr/05_sec2.3.1-2.3.2_mr_optics p. 237-238]

Quadrupole centres (m, from the arc end): F 2.5; long drift about 11 m (septa); D 14.3; F 17.3; short half cell about 4 m with $\beta_x$ about 37 m flat and $\alpha_x \approx 0$ (electrostatic septum of slow extraction, printed $\beta_x = 34.5$ m, $\alpha_x = 0.02$ [p. 233]); F 21.5; long drift about 10.5 m; then 3 regular FODO cells D 32.0, F 40.2, D 48.3, F 56.9 (centre), D 65.2, F 73.6, D 81.7 (half cell about 8.3 m, $\beta$ between about 6 and 27 m in both planes); then the mirror image: long drift, F 92.6, F 96.8, D 99.8, long drift about 11 m, F 111, D 114.9. Dispersion is zero throughout. The regular cells hold collimators and are used to trim the tunes; the matching sections give the long half cells for injection, abort and extraction septa [p. 237].

### Where the J-PARC MR fails the requirements, and what would have to change

- R1, R5, R7: a 50 GeV, 1567.5 m, 0.3 Hz ring; only the arc module is a candidate for transfer. Note (not in source): 474.2 m is exactly 24 modules of 15 deg if the module is scaled to the Booster period, $19.758/50.8 = 0.3889$. A ring of 24 scaled modules (no insertions) has $\alpha_c = -0.001 \times 1567.5/(24 \times 50.8) = -0.00129$ (the integral $\oint D/\rho\,ds$ of one module and its length both scale with the factor, and the MR insertions contribute nothing), $\nu_x = 24 \times 0.75 = 18$, $\beta_{max}$ about $35 \times 0.389 = 13.6$ m, $D$ from about $-0.22$ to $+0.97$ m, dipoles $5.85 \times 0.389 = 2.28$ m with $\rho = 34.8$ m and $B = 0.85$ T at 8 GeV, and quadrupole $k_1$ up to $1/0.389^2 = 6.6$ times the MR value (the MR maximum, $18/169.9 = 0.106$ m$^{-2}$, becomes 0.70 m$^{-2}$, 21 T/m at 8 GeV). Rough estimate; to be checked in MAD-X.
- R2: met in the scaled version above (0.85 T).
- R4: Note (not in source): the scaled gaps (0.60 m becomes 0.23 m) are near the 0.2 m minimum of Eldred-Padidar and below the PD2 rules; magnets would not be scaled in practice, so a real 19.758 m module needs its own element list.
- R6: met by construction ($\alpha_c < 0$). Note (not in source): $\eta = \alpha_c - 1/\gamma^2$ is $-0.0013 - 0.2914 = -0.293$ at 0.8 GeV and $-0.0013 - 0.0110 = -0.0123$ at 8 GeV, always negative.
- R8: fails in the scaled version (longest drift $3.79 \times 0.389 = 1.5$ m, no dispersion-free straight). Insertions would have to replace some modules, and the arcs between insertions must keep a horizontal phase advance that is a multiple of 360 deg (as the 8 x 270 deg arc does) to close the dispersion.
- R9: a 24-module ring follows the Booster geometry (15 deg per 19.758 m).
- R10: 35 to 36 m at MR size, about 14 m scaled.

## Fermilab Main Injector (MI): 90 deg FODO with dispersion suppressors and missing-dipole straights, 8.9 to 150 GeV/c, 3319.4 m (Technical Design Handbook, 1994-1995)

Sources: the handbook's lattice overview [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, 13-18], the MAD 8.17 Twiss and survey printout of the ring (beam line MI_19, run 9 September 1994) [main_injector_1994/12_appendix_lattice_files p. 507-534], the magnet chapter [main_injector_1994/04_ch3.1a_magnets p. 138-142; main_injector_1994/05_ch3.1b_magnets p. 185-211] and the slow-extraction section [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 105-108]. Inside this section a bare `[p. N]` refers to `main_injector_1994/12_appendix_lattice_files`.

What the MI is and is not for this design. The MI is a 150 GeV ring of exactly 7 times the Booster circumference that receives the Booster beam at 8.9 GeV/c [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 8, 9]. Its $\gamma_t$ is 21.8 (Table 1-1) or 21.60 (MAD printout), so it crosses transition on every cycle at about 20.4 GeV/c [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9; p. 529]. It is not a candidate for the replacement ring. It is in this page as the one fully printed MAD solution in the references of (a) a 90 deg separated-function FODO arc with two dipoles per half cell, (b) a dispersion suppressor made of shorter half cells with shorter dipoles, and (c) dispersion-free straights made by leaving dipoles out while keeping the quadrupole spacing, with all quadrupoles on two buses. These construction rules transfer; the cell dimensions do not (see "Where the MI fails" below). General rules for FODO cells, suppressors and straights are in `lattice_design_principles.md`; the MI as the downstream machine (7:1 ratio, h = 588, 8 GeV line, Booster-end optics) is in `extraction_and_downstream_requirements.md`; its dipoles in `magnets_rapid_cycling.md`; its enclosure in `booster_tunnel_and_footprint.md`.

### Machine parameters

| parameter | value | origin |
|---|---|---|
| circumference | 3319.419 m (Table 1-1); 3319.390644 m (MAD Twiss total length); 3319.418686 m (MAD survey arc length) | [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9; p. 529, 534] |
| ratio to Booster | 7 x 474.203 m | [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 8, 9] |
| momentum, cycle | 8.9 GeV/c injection, 120 or 150 GeV/c top; cycle 1.467 s (120 GeV antiproton production) to 4 s; ramp rate 240 to 270 GeV/c/s | [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, 13, 21] |
| layout | superperiodicity 2 (two-fold rotational symmetry), 8 straight sections | [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, 18; p. 507-528] |
| cells | 72 standard FODO cells of 34.5772 m (54 in arcs, 18 in straights) and 32 dispersion-suppressor (DS) cells of 25.9330 m; 208 quadrupoles | [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, 14] |
| half cell (quadrupole centre to centre) | standard 17.2886 m; DS 12.9665 m (p. 14) or 12.9664 m (survey) | [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 14; p. 507, 530] |
| phase advance per cell | 90 deg nominal; MAD arc average 0.2546 / 0.2439 x 2$\pi$ (91.7 / 87.8 deg) | [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9; p. 511, 514] |
| tunes $Q_x/Q_y$ | 26.425 / 25.415 | [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9; p. 529] |
| natural chromaticity | -33.6 / -33.9 (Table 1-1); -33.680 / -32.869 (MAD); -33.65 / -32.87 (magnet chapter) | [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9; p. 529; main_injector_1994/05_ch3.1b_magnets p. 200] |
| $\alpha_c$, $\gamma_t$ | 0.214335e-2, 21.599969 (MAD); $\gamma_t$ = 21.8 (Table 1-1) | [p. 529; main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9] |
| $\beta_{max}$ | 57 m (Table 1-1), 58 m (text); MAD 60.005 m (x, at M_216) and 63.078 m (y, at M_113) | [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, 14; p. 512, 517, 529] |
| $\beta_{min}$ (printed rows) | about 10 m at arc quadrupoles; 5.62 m (x) and 5.75 m (y) in suppressors | [p. 508, 509, 517] |
| $D_x$ | max 1.9 m (handbook), 1.972 m (MAD); arc about 0.88 m at D quads to 1.85 to 1.97 m at F quads; straights $\lvert D_x\rvert \le 0.098$ m; r.m.s. 1.204 m; $D_y = 0$ (flat ring, no overpasses) | [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, 14; p. 509, 529] |
| dipoles | 216 x 6.096 m (IDA/IDB) + 128 x 4.064 m (IDC/IDD), magnetic lengths at 120 GeV; curved (sagitta 16 mm and 7 mm); 1.72 T at 150 GeV, 0.10 T at 8.9 GeV/c; gap 50.8 mm | [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, 14, 26; main_injector_1994/04_ch3.1a_magnets p. 138, 142] |
| quadrupoles | 128 BQB (recycled Main Ring, 84 in, 2.134 m), 32 IQC (2.539 m), 48 IQD (2.945 m); 19.6 T/m peak (20 T/m at 150 GeV in Table 1-1); pole radius 41.74 mm; two buses (F and D) | [main_injector_1994/05_ch3.1b_magnets p. 187; main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, 18] |
| sextupoles | 108 chromaticity sextupoles, 0.457 m steel (21 in physical), 120 T/m$^2$ at 300 A, integrated 55 T m/m$^2$, set for chromaticity +10 through the ramp | [main_injector_1994/05_ch3.1b_magnets p. 200, 205] |
| other multipoles | 16 trim quadrupoles, 16 skew quadrupoles, 62 octupoles (54 at the focusing sextupoles plus 8 correctors) | [main_injector_1994/05_ch3.1b_magnets p. 207-208; main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 30; main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 106] |
| orbit correctors | one trim dipole at every quadrupole, 12 in steel, 17 in long, 0.060 T m (H) / 0.030 T m (V) | [main_injector_1994/05_ch3.1b_magnets p. 209] |
| RF | 18 cavities (53 MHz, h = 588), 4 MV, in one dispersion-free straight at 2.8225 m pitch | [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 9, 13; p. 507, 528-529] |

Note (not in source): checks. $72 \times 34.5772 + 32 \times 25.9330 = 3319.42$ m, so the 72 and 32 are full cells; the handbook text calls the 17.2886 m unit a "cell" (it is the half cell) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 14, note on source page]. Bend per dipole from the survey: arc half cell 0.041703 rad for two dipoles, DS half cell 0.027802 rad for two, so 0.0208515 rad per 6.096 m dipole and 0.013901 rad per 4.064 m dipole; $216 \times 0.0208515 + 128 \times 0.013901 = 6.2832$ rad [p. 530-531, arithmetic on source page]. $\rho = 6.096/0.0208515 = 292.35$ m for both lengths (equal field; the magnet chapter requires the 6 m to 4 m integrated-strength ratio to be 3:2 to $5\times10^{-4}$ [main_injector_1994/04_ch3.1a_magnets p. 159, 165]). $B\rho$ at 150 GeV/c is 500.3 T m, so $B = 1.711$ T; at 8.9 GeV/c $B\rho = 29.69$ T m, $B = 0.1015$ T. The difference 0.028 m between survey arc length and Twiss total length equals the sum of (arc length minus chord) over the 344 dipoles, $216 \times 6.096 \times 0.0208515^2/24 + 128 \times 4.064 \times 0.013901^2/24 = 0.0239 + 0.0042 = 0.028$ m; this suggests the MAD 8 input described the dipoles as rectangular bends with chord lengths, but the input is not printed and the handbook says only that the magnets are built curved.

Note (not in source): transition. $\gamma_t = 21.6$ to 21.8 is $p = 0.938272\sqrt{\gamma_t^2 - 1} = 20.2$ to 20.4 GeV/c (kinetic 19.3 to 19.5 GeV); injection at $\gamma = 9.53$ is below it, top energy ($\gamma = 160$) above. The handbook adds a $\gamma_t$ jump (pulsed quadrupoles, about 1 unit in about 1 ms, groups of three focusing quadrupoles 180 deg apart) and focus-free second-harmonic RF as options [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 94-95]. Ratio $\gamma_t/Q_x = 21.6/26.425 = 0.817$.

### Design rules printed by the handbook

[main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 13-18]
1. The site sets the maximum ring size, which sets the minimum dipole field; the roles of the ring set the number and position of straights.
2. Small $\beta$ comes from a short quadrupole spacing: the standard cell is a Main Ring FODO cell with two dipoles per half cell instead of four, with the Main Ring inter-element spacings, so the half cell is about half the Main Ring's.
3. Small dispersion comes from matching dispersion to zero around every straight, so that nowhere is $D$ larger than in the standard cell; no vertical bends, so $D_y = 0$.
4. 90 deg per cell gives $\beta_{max} = 58$ m and $D_{max} = 1.9$ m (Main Ring: 110 m and 6.6 m); the beam size from emittance is 70 % of the Main Ring's, from momentum spread a factor 3 smaller.
5. Two cell types: standard (half cell 17.2886 m) and DS (half cell 12.9665 m) with shorter dipoles that bring $D_x$ to zero in the straights.
6. All straights are made by omitting dipoles at the regular 17.29 m quadrupole spacing; all are dispersion matched; each has at least 135 deg of phase advance, so a kicker and its septum fit in one straight.
7. $\beta$ in the straights and in the dipoles next to them is equal to or below the standard-cell value.
8. Three quadrupole lengths (2.13 m standard, 2.95 m DS, 2.54 m at the boundary between the two) so that all quadrupoles run on the two main buses; gradient differences are made by length, not by separate supplies. New quadrupoles carry a 16-turn trim coil for $\pm$1 % of full gradient to fine-tune the arc-to-straight matching [main_injector_1994/05_ch3.1b_magnets p. 185, 187].
9. Dipoles built curved because the 16 mm sagitta of a 6 m dipole is a significant part of the aperture [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 14; main_injector_1994/04_ch3.1a_magnets p. 138].

Thin-lens check printed on the source page (Note (not in source)): half cell $L = 17.2886$ m, $\mu = 90$ deg: $\beta_{max} = 2L(1+\sin(\mu/2))/\sin\mu = 59.0$ m, $\beta_{min} = 10.1$ m; with bend per half cell $\theta = 0.0417$ rad, $D_{max} = L\theta(1+\tfrac12\sin(\mu/2))/\sin^2(\mu/2) = 1.95$ m [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 14, note on source page]. Both match the MAD values within 2 to 7 %.

### Ring layout (one half; the other half is identical)

Derived by the extraction agent from the survey of the 208 quadrupole-centre markers M_nnn and the Twiss table [p. 507-534, layout on source page]. The ring starts at M_605, a vertically focusing quadrupole in the middle of the RF straight; M_305 is at $C/2 = 1659.695$ m and every marker of the first half has a counterpart 1659.695 m downstream with identical Twiss values. Marker numbering: first digit = sector 1 to 6, last two digits count half cells.

| # | from (s, m) | to (s, m) | type | half cells | length (m) |
|---|---|---|---|---|---|
| 1 | M_605 (0.000) | M_609 (69.155) | straight (RF, second half of the 8-half-cell MI-60 straight) | 4 | 69.155 |
| 2 | M_609 | M_613 (121.020) | DS | 4 | 51.866 |
| 3 | M_613 | M_615 (155.597) | arc | 2 | 34.577 |
| 4 | M_615 | M_619 (207.463) | DS | 4 | 51.866 |
| 5 | M_619 | M_622 (259.329) | straight | 3 | 51.866 |
| 6 | M_622 | M_626 (311.194) | DS | 4 | 51.866 |
| 7 | M_626 | M_638 (518.655) | arc | 12 | 207.461 |
| 8 | M_638 | M_100 (570.521) | DS | 4 | 51.866 |
| 9 | M_100 | M_104 (639.676) | straight | 4 | 69.155 |
| 10 | M_104 | M_108 (691.541) | DS | 4 | 51.866 |
| 11 | M_108 | M_216 (1348.501) | arc | 38 | 656.960 |
| 12 | M_216 | M_220 (1400.367) | DS | 4 | 51.866 |
| 13 | M_220 | M_223 (1452.233) | straight | 3 | 51.866 |
| 14 | M_223 | M_227 (1504.098) | DS | 4 | 51.866 |
| 15 | M_227 | M_229 (1538.675) | arc | 2 | 34.577 |
| 16 | M_229 | M_301 (1590.541) | DS | 4 | 51.866 |
| 17 | M_301 | M_305 (1659.695) | straight (first half of the 8-half-cell MI-30 straight) | 4 | 69.155 |

Per half ring: 54 arc half cells (933.58 m), 32 DS half cells (414.92 m), 18 straight half cells (311.19 m); bend $54 \times 0.041703 + 32 \times 0.027802 = 3.1416$ rad [p. 530-534, sums on source page]. Every straight has 4 DS half cells on each side; the sequence is not mirror symmetric about the middle of the half ring (arcs of 2, 12, 38, 2 half cells).

Straights of the full ring [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 18; p. 530-534]:

| straight | length (quad centre to quad centre) | half cells | use |
|---|---|---|---|
| MI-60 | 138 m (138.309 m) | 8 | RF (18 cavities) |
| MI-30 | 138 m | 8 | unused |
| MI-10 | 69 m (69.155 m) | 4 | 8 GeV proton injection from the Booster |
| MI-40 | 69 m | 4 | proton abort |
| MI-52 | 52 m (51.866 m) | 3 | 150/120 GeV proton extraction, 8 GeV antiproton injection |
| MI-62 | 52 m | 3 | 150 GeV antiproton extraction |
| MI-22, MI-32 | 52 m | 3 | unused (added for symmetry) |

The handbook gives MI-60 as 136 m on p. 14 and 138 m on p. 18. Note (not in source): the source page does not tie the marker numbers to the MI-xx names; by length and order, M_601 to M_609 is the RF straight MI-60 and M_301 to M_309 is MI-30; M_100 to M_104 and M_400 to M_404 are the 69 m straights; M_619 to M_622, M_220 to M_223, M_319 to M_322, M_520 to M_523 are the 52 m straights (the electrostatic septa of MI-52 sit between Q520 and Q521 [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 336], and the injection end of the 8 GeV line is quadrupole Q101 [main_injector_1994/02_sec2.4_beamlines_transfers p. 51]).

Phase advance per straight (Note (not in source), from printed $\mu$): 4 half cells M_605 to M_609: 0.509 / 0.489 x 2$\pi$ (183 / 176 deg); 3 half cells M_619 to M_622: 0.384 / 0.361 (138 / 130 deg) [p. 507-508]. So about 45 deg per half cell in the straights, and 135, 180 and 360 deg for the 3, 4 and 8 half-cell straights.

### Standard arc cell, element by element

Printed Twiss values at element exits, cell M_628 (F quad centre) to M_630 [p. 509]. $D_x$ is printed negative in all arcs (sign of the bend angles in the unprinted input); magnitudes below.

| element | s (m) | $\beta_x$ (m) | $\alpha_x$ | $\mu_x$ (2$\pi$) | $\lvert D_x\rvert$ (m) | $\beta_y$ (m) | $\alpha_y$ | $\mu_y$ (2$\pi$) |
|---|---|---|---|---|---|---|---|---|
| M_628 (F quad centre) | 345.771 | 58.329 | 0.014 | 2.922 | 1.850 | 10.403 | -0.022 | 2.811 |
| S628 (sextupole) exit | 347.439 | 52.804 | 2.356 | 2.927 | 1.758 | 11.802 | -0.665 | 2.835 |
| O628 (octupole) exit | 347.681 | 51.671 | 2.326 | 2.927 | 1.738 | 12.131 | -0.694 | 2.838 |
| DIPOLE_A exit | 354.236 | 26.509 | 1.513 | 2.956 | 1.275 | 26.475 | -1.493 | 2.898 |
| DIPOLE_B exit | 360.691 | 12.147 | 0.712 | 3.014 | 0.954 | 50.824 | -2.278 | 2.926 |
| VC629 (vertical corrector) exit | 361.828 | 10.689 | 0.571 | 3.030 | 0.910 | 56.158 | -2.416 | 2.929 |
| M_629 (D quad centre) | 363.060 | 9.916 | 0.008 | 3.050 | 0.883 | 59.616 | -0.017 | 2.933 |
| S629 exit | 364.727 | 11.151 | -0.606 | 3.075 | 0.923 | 54.184 | 2.333 | 2.937 |
| DIPOLE_A exit | 371.524 | 25.048 | -1.439 | 3.142 | 1.233 | 27.945 | 1.527 | 2.965 |
| DIPOLE_B exit | 377.979 | 48.734 | -2.230 | 3.171 | 1.665 | 13.193 | 0.758 | 3.020 |
| QC630 (trim quad) exit | 378.700 | 52.013 | -2.319 | 3.174 | 1.721 | 12.162 | 0.672 | 3.029 |
| HC630 (horizontal corrector) exit | 379.116 | 53.963 | -2.370 | 3.175 | 1.754 | 11.624 | 0.622 | 3.034 |
| M_630 (F quad centre) | 380.348 | 57.353 | -0.014 | 3.178 | 1.809 | 10.767 | 0.021 | 3.052 |

Cell phase advance 0.256 / 0.241 x 2$\pi$. The arc optics is not exactly periodic: $\beta_y$ at D quads falls from 63.078 m (M_113) to 60.674 m (M_215) along the 38-half-cell arc, and $\beta_x$ at F quads lies between 55.86 and 60.00 m [p. 511-517]. The element names are the extraction agent's reading (not defined in the appendix): S sextupole, O octupole, QC trim quadrupole, HC/VC horizontal/vertical trim dipole [p. 507, note on source page].

Element positions in one arc cell, from the F quad centre (Note (not in source)): positions of element exits are the printed values above; element lengths are from the magnet chapter (dipoles 6.096 m [main_injector_1994/04_ch3.1a_magnets p. 142]; quadrupole 2.1336 m lattice length [main_injector_1994/05_ch3.1b_magnets p. 188]; sextupole 0.457 m steel [main_injector_1994/05_ch3.1b_magnets p. 205]; trim dipole 0.305 m steel [main_injector_1994/05_ch3.1b_magnets p. 209]); octupole and trim-quad lengths are not printed and are taken as thin here. The dipole pair is centred in each half cell (2.369 m from each quad centre to the nearest dipole end).

| from (m) | to (m) | element | length (m) |
|---|---|---|---|
| 0.000 | 1.067 | QF (second half) | 1.0668 |
| 1.067 | 1.211 | drift | 0.144 |
| 1.211 | 1.668 | sextupole SF | 0.457 |
| 1.668 | 1.910 | drift (octupole at 1.910, thin) | 0.242 |
| 1.910 | 2.369 | drift | 0.459 |
| 2.369 | 8.465 | dipole A | 6.096 |
| 8.465 | 8.824 | drift | 0.359 |
| 8.824 | 14.920 | dipole B | 6.096 |
| 14.920 | 15.752 | drift | 0.832 |
| 15.752 | 16.057 | vertical trim dipole | 0.305 |
| 16.057 | 16.222 | drift | 0.165 |
| 16.222 | 18.356 | QD | 2.1336 |
| 18.356 | 18.499 | drift | 0.143 |
| 18.499 | 18.956 | sextupole SD | 0.457 |
| 18.956 | 19.657 | drift | 0.701 |
| 19.657 | 25.753 | dipole A | 6.096 |
| 25.753 | 26.112 | drift | 0.359 |
| 26.112 | 32.208 | dipole B | 6.096 |
| 32.208 | 32.929 | drift (trim quad QC exit at 32.929, thin; present in some half cells only) | 0.721 |
| 32.929 | 33.040 | drift | 0.111 |
| 33.040 | 33.345 | horizontal trim dipole | 0.305 |
| 33.345 | 33.510 | drift | 0.165 |
| 33.510 | 34.577 | QF (first half) | 1.0668 |

Spacing figures this gives (Note (not in source)): dipole to dipole 0.359 m (the magnet drawing shows 14.000 in = 0.356 m "at center" between the two dipoles of a half cell and 1.195 in between magnet ends, and the magnet chapter gives 0.355 m between dipole centre lines at the non-lead ends [main_injector_1994/04_ch3.1a_magnets p. 139, 160]); quadrupole to sextupole about 0.14 m; trim dipole to quadrupole 0.165 m; dipole to quadrupole at least 1.30 m on the side without sextupole and corrector packages. These are Main Ring inter-element spacings [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 14]. 108 sextupoles = one per arc half cell (54 per half ring); there are none in the suppressors and straights (none in the printed DS and straight rows).

### Dispersion suppressor, element by element

Four DS half cells between a straight and an arc; DS half cell 12.9664 m, 0.75 of the arc half cell, bending 0.027802 rad, 2/3 of the arc half cell, with two 4.064 m dipoles (C and D) [p. 507, 530]. Printed values, DS M_609 (end of the RF straight) to M_613 (start of a 2-half-cell arc) [p. 507]:

| element | s (m) | $\beta_x$ (m) | $\alpha_x$ | $\mu_x$ | $\lvert D_x\rvert$ (m) | $D'_x$ | $\beta_y$ (m) | $\alpha_y$ | $\mu_y$ |
|---|---|---|---|---|---|---|---|---|---|
| M_609 | 69.155 | 9.756 | 0.023 | 0.509 | 0.054 | 0.000 | 62.618 | 0.034 | 0.489 |
| DIPOLE_C 1 exit | 75.458 | 21.197 | -1.424 | 0.584 | 0.097 | -0.017 | 29.253 | 2.364 | 0.512 |
| DIPOLE_D 1 exit | 79.881 | 36.588 | -2.056 | 0.609 | 0.199 | -0.031 | 12.744 | 1.368 | 0.549 |
| HC610 exit | 80.528 | 39.304 | -2.148 | 0.612 | 0.219 | -0.031 | 11.069 | 1.223 | 0.557 |
| M_610 | 82.121 | 42.741 | 0.243 | 0.618 | 0.257 | -0.016 | 8.524 | 0.379 | 0.584 |
| DIPOLE_C 2 exit | 88.424 | 18.269 | 1.615 | 0.653 | 0.299 | -0.014 | 14.332 | -0.925 | 0.685 |
| DIPOLE_D 2 exit | 92.848 | 7.848 | 0.741 | 0.713 | 0.391 | -0.028 | 25.050 | -1.497 | 0.722 |
| VC611 exit | 93.494 | 6.972 | 0.614 | 0.727 | 0.409 | -0.028 | 27.040 | -1.581 | 0.726 |
| M_611 | 95.087 | 6.033 | -0.035 | 0.767 | 0.472 | -0.054 | 29.844 | 0.000 | 0.735 |
| DIPOLE_C 3 exit | 101.391 | 18.348 | -1.668 | 0.874 | 1.007 | -0.098 | 15.021 | 0.972 | 0.781 |
| DIPOLE_D 3 exit | 105.814 | 37.132 | -2.579 | 0.901 | 1.468 | -0.112 | 8.955 | 0.400 | 0.844 |
| HC612 exit | 106.461 | 40.552 | -2.712 | 0.904 | 1.540 | -0.112 | 8.493 | 0.316 | 0.855 |
| M_612 | 108.054 | 45.728 | -0.241 | 0.909 | 1.648 | -0.016 | 8.531 | -0.379 | 0.886 |
| DIPOLE_C 4 exit | 114.357 | 23.518 | 1.603 | 0.939 | 1.232 | 0.068 | 27.592 | -2.283 | 0.956 |
| DIPOLE_D 4 exit | 118.781 | 12.305 | 0.932 | 0.981 | 0.960 | 0.054 | 52.184 | -3.276 | 0.975 |
| VC613 exit | 119.427 | 11.165 | 0.834 | 0.990 | 0.925 | 0.054 | 56.513 | -3.421 | 0.976 |
| M_613 | 121.020 | 9.732 | 0.047 | 1.014 | 0.877 | 0.002 | 62.621 | -0.033 | 0.981 |

$D'_x$ is printed with the same sign flip as $D_x$ (signs as printed, multiplied by -1). Phase advance over the four DS half cells: 0.505 / 0.492 x 2$\pi$ (182 / 177 deg). $D_x$ goes from 0.054 m to 0.877 m, the arc value at a D quad (0.883 m at M_629). Other suppressors have different optics: $\beta_x$ reaches 5.623 m at M_617 and $\beta_y$ 5.754 m at M_218 [p. 508, 517].

DS half-cell layout (Note (not in source), from the exit positions and the 4.064 m dipole length): quad centre, 2.239 m, dipole C 4.064 m, 0.359 m, dipole D 4.064 m, 0.647 m to the trim-dipole exit (0.342 m gap before a 0.305 m trim dipole), 1.593 m to the next quad centre; sum 12.966 m. The pair is centred in the half cell (2.239 m and 2.240 m from the quad centres). The gap from a DS dipole to the nearest quad face is $2.239 - 2.9530/2 = 0.763$ m next to an interior (IQD) quad and $2.239 - 2.5433/2 = 0.967$ m next to an end (IQC) quad.

Quadrupole assignment (Note (not in source), from the counts; the handbook says only "2.95 m in DS cells, 2.54 m at the boundary between the two" [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 18]): the full ring has 16 suppressors of 4 half cells, never adjacent to each other. Each has 3 interior quadrupoles ($16 \times 3 = 48$ IQD, 2.945 m) and 2 end quadrupoles ($16 \times 2 = 32$ IQC, 2.539 m; one end faces the arc, the other the straight). The remaining $208 - 80 = 128$ positions (arcs and straight interiors) are BQB, 2.134 m. All three counts match Table 3.1-8 [main_injector_1994/05_ch3.1b_magnets p. 187].

Why those lengths (Note (not in source)): with the same gradient on a bus, integrated strength scales with length; the lattice ratio is 2.1336 : 2.5433 : 2.9530 m [main_injector_1994/05_ch3.1b_magnets p. 188], i.e. DS interior quads 1.384 and boundary quads 1.192 times the arc quad. A thin-lens FODO with the same phase advance per half cell and a half cell 0.75 as long needs a focal length 0.75 as long, i.e. 1.333 times the integrated strength; the boundary quads sit between the two cell types. The extraction agent read the non-zero $\alpha$ at DS quads as "individually matched quads" [p. 507, note on source page]; the handbook instead puts every quadrupole on the F or D bus and does the matching by length, with $\pm$1 % trim coils [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 18; main_injector_1994/05_ch3.1b_magnets p. 185, 187]. Non-zero $\alpha$ at a quad centre is expected in a non-periodic section.

Figure 2.1-2 (read from figure, approx.) over normal cell, 2 DS cells, 3 straight half cells, 2 DS cells, normal cell: $D_x$ peak 1.65 m in the first DS cell, 0.1 m by about 75 m, zero in the straight (bump of order 0.05 m); on the far side of the straight 0.9 m and 0.75 m peaks before 1.9 m in the normal cell (not mirror symmetric; unexplained in the source). $\sqrt\beta$ in the DS peaks at about 6.6 and 5.6 (44 m, 31 m), minimum about 2.5 (6 m) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 16].

### Straight sections

RF straight, second half (M_605 at s = 0 to M_609) [p. 507]: $\beta_x/\beta_y$ = 9.78 / 62.33 m at M_605 (D quad), 56.34 / 10.25 m at M_606 (F quad), 10.36 / 54.74 m at M_607, 59.29 / 10.99 m at M_608, 9.76 / 62.62 m at M_609; $|D_x| \le 0.098$ m. Cavities CAV 1 to 5 at s = 3.728 to 15.018 m and CAV 6 to 9 at 23.486 to 31.954 m, pitch 2.8225 m; CAV 10 to 18 in the first half (M_603 to M_605). 18 cavities fill the four half cells M_603 to M_607 (69.2 m) in groups of 4 or 5 per 17.29 m half cell [p. 507, 528-529]. The cavity is about 71.25 in (1.81 m, unit not printed) long; the 2.8226 m pitch is $\lambda/2$ at 53.1 MHz and adjacent groups are phased by $3\lambda/2$ across a quadrupole [main_injector_1994/08_ch3.4-3.5_rf_extraction p. 305, 307].

Short straight M_619 to M_622 [p. 508]: $\beta_x/\beta_y$ = 10.46 / 54.65 m, 58.70 / 10.65 m, 9.66 / 62.51 m, 57.16 / 10.68 m at the four quad centres; $|D_x| \le 0.082$ m.

Note (not in source): the straights keep the arc quadrupoles and their spacing, so $\beta$ follows the arc FODO pattern (about 10 and 60 m) and the free drift per straight half cell is $17.2886 - 2.1336 = 15.16$ m less corrector and instrumentation space. At the injection quad Q101 next to the Lambertson, the quadrupole is rolled 90 deg to give vertical aperture for the injected beam [main_injector_1994/05_ch3.1b_magnets p. 187].

### Correction elements and harmonic correction

- Chromaticity: two sextupole circuits (F and D loops) at the arc quadrupoles; natural chromaticity -33.65 / -32.87, raised by dipole saturation and eddy currents to effective -77 (H, 150 GeV) and -55 (V, near 20 GeV); target +10 throughout the ramp; 55 T m/m$^2$ integrated per sextupole [main_injector_1994/05_ch3.1b_magnets p. 200, 205].
- Half-integer stop band and slow extraction (section 2.7): two orthogonal families (cosine and sine) of 8 Main Ring trim quadrupoles each excite the 53rd harmonic ($2Q_x \approx 53$). Rules printed: equal numbers of F and D quads in each family cancel the 0th harmonic; opposite-polarity quads separated by odd multiples of 90 deg in betatron phase keep the 53rd harmonic. About 15 kG m/m in total at $\beta_x \approx 50$ m moves the fractional tune from 0.485 to 0.500 at 120 GeV/c. The intrinsic stop band is measured by ramping the two families through resonance (the four resonant currents lie on a circle whose centre gives the correction). In simulation the correction reduces the maximum $\Delta\beta/\beta$ from 76 % to 6 % and the r.m.s. from 41 % to 3 % [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 105-108].
- Octupoles: 54, one at each focusing sextupole, same polarity, on the 0th harmonic; at injection they cancel the octupole detuning from the main quadrupoles [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 106].
- Quadrupole sorting: recycled quads split into stronger-than-mean (F bus) and weaker-than-mean (D bus), random strength error 24 to 7 units, pairs of strong or weak quads one FODO cell apart [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 30-31].
- Tracking: dynamic aperture 30.6 mm at $\beta = 70$ m at 8.9 GeV (127 $\pi$ mm mrad normalized, about three times the 40 $\pi$ admittance) with 0.25 mm r.m.s. misalignments and 0.5 mrad dipole roll; error-driven beta beat about 7 % [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 27-29].

### MAD-X model of the MI (Note (not in source))

Everything below is my assembly of the printed numbers. It reproduces the published geometry exactly; quadrupole strengths are not printed anywhere in the references and must be fitted.

- Half ring = S4h, DS, A2, DS, S3, DS, A12, DS, S4, DS, A38, DS, S3, DS, A2, DS, S4h (layout table above), where A$n$ = $n$ arc half cells, S$n$ = $n$ straight half cells, DS = 4 DS half cells, S4h = 4 half cells of an 8-half-cell straight. Ring = 2 half rings.
- Arc half cell: element list above, starting and ending at quad centres; dipoles SBEND L = 6.096 m, ANGLE = 0.0208515 rad (E1 = E2 = 0 if modelled as curved sector magnets; E1 = E2 = 0.0104258 rad if modelled as parallel-face magnets, which the 0.028 m length check suggests MAD 8 used). DS half cell: quad centre, drift 2.239 m (including the quad half), SBEND L = 4.064 m, ANGLE = 0.0139010 rad, drift 0.359 m, second SBEND, drift 2.240 m (including the next quad half and a 0.305 m trim dipole). Straight half cell: quad half, drift, quad half (17.2886 m).
- Quadrupoles: L = 2.1336 m (arc and straight), 2.5433 m (DS ends), 2.9530 m (DS interior), with one $k_1$ for all F quads and one for all D quads (two-bus constraint). Starting value from thin-lens 90 deg: $f = 34.5772/(4 \sin 45^\circ) = 12.226$ m, $|k_1| = 1/(f \times 2.1336) = 0.0383$ m$^{-2}$; at 150 GeV/c this is $0.0383 \times 500.3 = 19.2$ T/m, consistent with the printed 19.6 to 20 T/m. Fit the two $k_1$ to $Q_x/Q_y$ = 26.425 / 25.415; then check $\gamma_t = 21.60$, $\beta_{max}$ 60.0 / 63.1 m and $D_{max} = 1.97$ m against the printout. Agreement is expected only to the level allowed by the unknown lengths of the trim quads, octupoles and the exact DS quad polarity sequence.
- Sextupoles: 0.457 m at 0.144 m from each arc quad face, two families; strengths fitted to the desired chromaticity.
- Total length with sector-bend arc lengths: $72 \times 17.2886 + 32 \times 12.9664 = 1659.70$ m per half, 3319.41 m per ring (survey value 3319.419 m).

### Scaled to the Booster circumference (Note (not in source))

Two ways of carrying the MI cell over to 474.2 m, with numbers, to show what transfers.

1. Uniform scaling by 1/7 (all lengths, same angles and phase advances): half cell 2.4698 m, DS half cell 1.8523 m, dipoles 0.871 m and 0.581 m, quads 0.305 m, dipole-to-dipole gap 0.051 m, straights 7.41 / 9.88 / 19.76 m quad centre to quad centre. Tunes and $\gamma_t = 21.6$ unchanged (transition-free), $\beta_{max} = 63.08/7 = 9.0$ m, $D_{max} = 0.28$ m, $\rho = 292.35/7 = 41.76$ m, $B = 29.650/41.76 = 0.71$ T at 8 GeV. But $k_1$ rises by 49 to about 1.88 m$^{-2}$, i.e. 56 T/m at 8 GeV (above the 35.6 T/m Eldred-Padidar bound), the inter-element gaps fall below 0.2 m, and the longest free drift is about 2.1 m. Not buildable; it shows only that the MI's high $\gamma_t$ comes from its large number of cells (104 cells, $Q_x = 26$).
2. Keep the 90 deg FODO type and choose the number of cells for $\gamma_t$. Smooth thin-lens estimate for a ring of $N$ identical 90 deg FODO cells with bending in every half cell: $\langle D \rangle = 2L\theta$ (mean of $D_{max}$ and $D_{min}$), $L\theta = \pi C/(2N^2)$, so $\alpha_c = 2\pi\langle D\rangle/C = 2\pi^2/N^2$ and $\gamma_t = N/(\pi\sqrt2) = 0.900\,Q_x$ with $Q_x = N/4$. Check on the MI: $N = 104$ gives 23.4; the MI has 21.6 because its suppressor dipoles sit at low dispersion (ratio 0.92). For $\gamma_t > 9.53$: $N > 42.3$ uniform cells, or about 46 cells with an MI-like fraction of straights and suppressors. The tunnel-compatible choice $N = 48$ (two cells per 19.758 m Booster period, half cell $L = 4.940$ m, $\theta = 2\pi/96 = 0.06545$ rad) gives $\gamma_t = 10.8$ uniform (about 9.9 with MI-like insertions, marginal), $\beta_{max} = 3.414L = 16.9$ m, $\beta_{min} = 0.586L = 2.9$ m, $D_{max} = 0.875$ m, $D_{min} = 0.42$ m, quadrupole $|k_1| = 1/(f\,l)$ with $f = 9.879/(4\sin45^\circ) = 3.49$ m, i.e. 0.57 m$^{-2}$ (17.0 T/m at 8 GeV) for 0.5 m quads. $\eta = \alpha_c - 1/\gamma^2$ at 8 GeV is then $0.00857 - 0.01102 = -0.0025$, a small margin (compare PD2 -0.0058). With MI-type straights the free drift per half cell is at most about $4.94 - 0.5 - 0.4 \approx 4.0$ m (quad and a corrector), so R8 (8 m) needs a different insertion (for example the doublet insertion of Nagaitsev-Lebedev above). Raising the phase advance per cell above 90 deg (Nagaitsev-Lebedev use 102 deg) raises $\gamma_t$ for the same $N$; the general relations are in `transition_energy_and_momentum_compaction.md` and `lattice_design_principles.md`.

With the MI cell dimensions unchanged, a 474.2 m ring holds only 27.4 half cells (about 13.7 cells, $Q_x \approx 3.4$ at 90 deg), so $\gamma_t \approx 0.9 \times 3.4 \approx 3$. The extraction note on the appendix source page makes a related estimate ($Q_x$ around 7 gives $\gamma_t$ near 6) [p. 529, note on source page]. Either way, the MI cell at its own size crosses transition far below 8 GeV in a Booster-size ring.

### Where the MI fails the requirements, and what transfers

- R1: 3319.4 m, 7 x 474.2 m. Only the construction rules transfer (two-bus FODO, 3/4-length 2/3-bend suppressor, missing-dipole straights, quadrupole length steps).
- R2: 1.72 T at 150 GeV with a 50.8 mm gap [main_injector_1994/04_ch3.1a_magnets p. 142]; 0.10 T at 8.9 GeV/c. Not applicable as built; at Booster scale the field follows from the dipole length chosen (option 2 above: 133.07 m of dipole in 96 half cells is 1.39 m per half cell at 1.4 T).
- R3: a closed, stable MAD solution is printed (tunes, $\gamma_t$, maxima) [p. 529]; geometry rebuildable exactly, quadrupole strengths need a two-parameter fit.
- R4: Main Ring inter-element spacings: 0.36 m between dipoles, about 0.14 m quad to sextupole, 0.165 m trim dipole to quad, 0.76 to 0.97 m DS dipole to quad face (derived above). Magnet outline 32 in high x 22 in wide (0.81 x 0.56 m) for the dipole [main_injector_1994/04_ch3.1a_magnets p. 139].
- R5: 8.9 to 150 GeV/c; at 8.9 GeV/c the ring receives the Booster beam. Booster-end optics of the 8 GeV line and the 7:1 harmonic relation (h = 588 = 7 x 84) are in `extraction_and_downstream_requirements.md`.
- R6: fails. $\gamma_t$ = 21.6 to 21.8, crossed at about 20.4 GeV/c. The MI was designed for transition crossing (jump and focus-free RF options) [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities p. 89-95].
- R7: dispersion-free RF straight with 18 cavities on 2.82 m pitch, 4 to 5 per 17.29 m half cell; 53 MHz, 4 MV, slow ramp (240 to 270 GeV/c/s, about 3 T/s). Does not inform a 20 Hz ramp; see `rf_acceleration_and_ramp.md`.
- R8: met at MI scale (51.9 to 138.3 m straights with about 15 m free between quads, at least 135 deg per straight so kicker and septum share one straight). Not met if the cell is scaled to Booster size (2.1 m or about 4 m free drift, options 1 and 2 above).
- R9: the MI enclosure is 10 ft wide by 8 ft high, the same width as the Booster tunnel; magnet centre line 2 ft 3 in from the outer wall, beam 26.8 in above the floor, utilities on the outer wall, aisle on the inside [main_injector_1994/10_ch3.9_utilities_abort p. 404; main_injector_1994/11_ch4_civil_enclosure_drawings p. 451, 560]; full treatment in `booster_tunnel_and_footprint.md`. The two-fold oval with arcs of 2 to 38 half cells is not a 24-fold geometry.
- R10: 60.0 / 63.1 m at MI scale; $\beta_{max}/L_{half}$ = 3.47 (x) and 3.65 (y), against 3.41 for a thin-lens 90 deg FODO. Straights and suppressors stay at or below the arc peak (rule 7). At Booster scale this ratio gives about 17 m for a 4.94 m half cell.

## Other rings in the references (no full element list)

These appear only through figures, layout drawings or parameter rows. They show cell types, not ready lattices.

| ring | energy (GeV), rep rate | circumference | symmetry, cell type | tunes | $\beta_{max}$, $D_{max}$ (read from figure, approx. unless stated) | source |
|---|---|---|---|---|---|---|
| SNS accumulator ring | 1.0 (no acceleration), 60 Hz | 248 m | 4; arcs of 4 FODO cells with 8 dipoles, each dipole between two quadrupoles; dispersion-free doublet straights with a 12.5 m drift | 6.23 / 6.20; a lecture slide shows 6.40 / 6.30 | $\beta_x$ about 28 m at the straight doublets, about 13 m in the arc; $D$ about 3.8 to 3.9 m | [wei_ring_design/01_p001-028 p. 5-6, 9-10, 15, 20; tang_ring_design p. 3, 6; alpha_c_tutorial p. 15] |
| CSNS RCS | 0.08 (CSNS-I) or 0.25 (CSNS-II) to 1.6, 25 Hz | not printed; Note (not in source): 4 x 57 m superperiod from the figure, about 228 m | 4; triplet lattice, long drifts with small beta; four long straights (injection, transverse collimation, extraction, RF) | not printed | $\beta_y$ about 26.5 m, $\beta_x$ about 11 m, $D$ about 3.85 m | [tang_ring_design p. 3, 5-6] |
| ESS accumulator ring (2002 design) | not given in these sources | mean radius 35 m (Note (not in source): about 220 m) | 3; triplets, arc of 5 dipoles (two 3 m, one 5 m, two 3 m) between dispersion-free straights | 4.19 / 4.31 | $\beta$ about 24.5 m, $D$ about 6.2 m | [wei_ring_design/01_p001-028 p. 8, 10, 19] |
| KAON Factory 30 GeV example (Gupta) | 30, not given | Note (not in source): $2\pi \times 131.6 = 826.9$ m | 12 superperiods of 4 combined-function cells (CERN ISR magnets, two 2.5 m blocks); drift pattern LSLS with $a, b, c, d$ = 5.63, 2.34, 4.64, 1.55 m printed | regular lattice $\nu_x$ about 11.25 | regular lattice $\beta$ about 26/27.5 m, $\gamma_t$ about 10.4; with drift modulation $\gamma_t$ rises (about 22 at 3.9 m long-short difference), optimized $\beta$ about 30/37.5 m, $D$ from about -4.3 to +7.3 m | [gupta_transition_design p. 2-3] |
| NAL main ring with 6 pi-insertions (Teng) | 400, not given | 6207.83 m (Note in the source page) | FODO, 15 normal cells between insertions; dipole 6.0706 m at 1.9225 T, quadrupoles $\pm$21.3 T/m, 2.1336 m | 17.772 / 17.818 | $\gamma_t^2 = -1811$ (insertion at mid-D) or $-4778$ (mid-F), i.e. negative $\alpha_c$; $D$ about 45 m at the insertions against 5.3 m in normal cells | [teng_transition_design p. 11-13] |

Notes on use:
- SNS: the arc phase advance is a multiple of $2\pi$ so the straights are dispersion-free; the arc peak dispersion is then higher than the matched FODO value; reversing quadrupole polarity is an alternative that raises the peak dispersion by about 10 % [wei_ring_design/01_p001-028 p. 7, 9]. Each dipole is centred between two quadrupoles to maximize vertical acceptance [p. 6]. The SNS injection straight is 12.5 m between Q1 doublet faces, with a 4-dipole chicane and the foil inside [wei_ring_design/01_p001-028 p. 15].
- Tang's design rules for these rings: uninterrupted dispersion-free long straights, superperiodicity 3 or 4 (4 preferred), phase advance per period below 90 deg, no transition crossing (imaginary $\gamma_t$ above about 5 GeV) [tang_ring_design p. 5-7]. The general recipes are in `lattice_design_principles.md` and `transition_free_lattices.md`.
- Gupta and Teng are 30 GeV and 400 GeV rings; their value here is the mechanism (harmonic modulation, pi-straight sections), treated in `transition_free_lattices.md`.

## The present Fermilab Booster (short entry)

Full treatment in `existing_booster_lattice_and_magnets.md`. Key numbers [booster_1973/01_p001-053 p. 3, 10-14]: 474.2 m, 24 identical periods of 19.758 m (FOFDOOD), 96 combined-function magnets (48 F, 48 D, 10 ft long), one 6 m long straight (between D magnets) and one 1.2 m short straight (between F magnets) per period; tunes 6.7 / 6.8; $\gamma_t = 5.446$; $\beta_x$ max 33.66 m (mid-F), $\beta_y$ max 20.46 m (D ends at the long straight); $D$ from 1.841 m (long straight) to 3.189 m (mid-F); extraction field 6.7 kG. Operating at 0.4 to 8 GeV and 7.5 Hz, 15 Hz upgrade planned (as of 2013) [tang_ring_design p. 3].

Note (not in source): the Booster crosses transition at $(5.446 - 1) \times 0.938272 = 4.17$ GeV kinetic, so it fails R6; its $\beta_x$ of 33.7 m is the highest of the 8 GeV lattices here except the rejected PD2 IG and the J-PARC RCS scaled to 474.2 m. Its geometry (15 deg per 19.758 m, a 6 m and a 1.2 m straight per period) is the reference for R9.

## PIP-II Booster injection lattice: the present Booster with the 800 MeV injection insert in Long 11 (Johnson 2024; PIP-II CDR 2017)

Sources: D. Johnson, "AccU: Booster- Lattice Design and Painting", PIP-II Machine Advisory Committee review, October 29-31, 2024 (28 slides; bare `[p. N]` = slide N in this section) [johnson_pip2_injection]; the PIP-II Conceptual Design Report, Sections 2.3.2 and 3.2.1 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications; pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems].

What it is. The existing Booster lattice with injection moved from 400 MeV in Long 1 to 800 MeV H- in Long 11. Its MAD-X description is the one used in PyORBIT (J.-F. Ostiguy) and Synergia (E. Stern) for multiturn simulations of painting, large-angle scattering, acceleration, transition and $\gamma_t$ studies; "the injection lattice has not functionally changed"; the file is being cleaned up (obsolete components removed, placement verified, elements defined by flange-to-flange lengths) and post-processed into a 3D CAD model in site coordinates [p. 6, 8, 27]. The MAD-X file itself is not among the references. It is not a candidate (it crosses transition), but it is the only 0.8 GeV H- injection design for a 474.2 m, 20 Hz ring in the references, and it shows how much hardware an 0.8 GeV injection straight must hold. The base lattice is described in full in `existing_booster_lattice_and_magnets.md`; injection physics and painting in `injection_straight_and_h_minus_injection.md`.

### Ring (printed)

| item | value |
|---|---|
| structure | D-F-O-F-D-OO-D-F-O combined-function lattice, 24 periods of 19.8 m (Note (not in source): 474.2/24 = 19.758 m), 474.2 m ("474 m") [p. 5, 8]; FDooDFo in the CDR [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 53] |
| straights | short "O" 0.88 m, long "OO" 5.68 m [p. 8]; 1.2 m and 6.0 m on an older cell drawing [p. 5]; long straight 5.6804 m flange to flange [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54] |
| gradient magnets | 96 (48 F, 48 D), 2.89 m [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 69] |
| tunes | 6.78 / 6.81 [p. 8]; 6.8 / 6.81 in the CDR painting simulation, which requires them to differ by more than 0.01 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 61] |
| optics | $\beta_x$ about 6 m (long straights) to 33 to 34.5 m (short straights), $\beta_y$ about 20 to 20.5 m (long) to 5.2 m (short) (read from figure, approx.) [p. 8, 18]; $D_x$ about 1.2 m in the long and 2.2 m in the short straights [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 53], but 2.18 m at the foil in Long 11 (Table 2.17) and "$D_x \sim 2.2$ m" at the foil [p. 8] |
| $\gamma_t$ | 5.47 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 78] (5.446 in the 1973 design report) |
| energy, rate, power | 400 to 800 MeV injection, 15 to 20 Hz, injected beam power 4.5 to 17 kW [p. 8] |
| RF | stations RF1 to RF22 in periods 14 to 24 (RF20 new, RF21 and RF22 future) [p. 5]; h = 84, 1.2 MV required [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52, 71] |
| extraction | at MP02 in period 3; notch kickers and one extraction kicker in Long 12 [p. 5, 8] |

### Injection insert, three versions

(a) CDR 2017, Long 11 unchanged (5.6804 m flange to flange), vertical chicane of four identical ORBUMP dipoles (the old three-bump design with the centre dipole split into 2a and 2b), Table 2.15, accumulated length from the upstream gradient-magnet flange [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56-57]:

| # | element | end position (m) | flange-to-flange or drift (m) | magnetic length (m) | field (kG) |
|---|---|---|---|---|---|
| 1 | drift | 0.07067 | 0.07067 | | |
| 2 | ORBUMP 1 | 0.7624 | 0.69171 | 0.5585 | 3.496 |
| 3 | drift | 1.7724 | 1.01 | | |
| 4 | ORBUMP 2a | 2.4641 | 0.69171 | 0.5585 | 3.496 |
| 5 | ORBUMP 2b | 3.1558 | 0.69171 | 0.5585 | 3.496 |
| 6 | drift | 3.2570 | 0.1012 | | |
| 7 | foil changer | 3.5617 | 0.3047 | | |
| 8 | drift | 4.1667 | 0.6050 | | |
| 9 | ORBUMP 3 | 4.8584 | 0.69171 | 0.5585 | 3.496 |
| 10 | drift | 5.1584 | 0.3 | | |
| 11 | absorber | 5.6584 | 0.5 (printed ".05") | | |
| 12 | drift | 5.6804 | 0.02202 | | |

Closed-orbit bump 45 mm at the foil, collapsed by about 17 mm to about 28 mm during painting; 68 mm in ORBUMP 2a/2b; H- arrives at 45 mm with -40 mrad; a 1.8 m, 3.26 kG, -120 mrad C-dipole over the upstream gradient magnet brings the H- in (must stay below 4 kG for Lorentz stripping) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 55, 57]. Note (not in source, arithmetic on the source page): $0.3496 \times 0.5585 = 0.1953$ T m, 40.0 mrad at 800 MeV per ORBUMP. Other equipment that must also fit (not in Table 2.15): corrector package 0.6 m, vacuum bypass and valve 0.45 m, ion pumps 0.2 m, horizontal painting dipole about 0.2 m, diagnostics about 0.25 m [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56].

(b) CDR Section 3.2.1 alternative: a MARS model of (a) gives about 4 MGy/yr in the downstream gradient magnet (replacement every 5 to 7 years) and about 100 mSv/hr residual activation; shortening the gradient magnets by about 30 % lengthens the straight by about 0.86 m (Note (not in source): to about 6.54 m), allows a vertical four-bump chicane with the foil at the bump peak (lower chicane fields), separate painting magnets in both planes, and a shielded absorber, cutting the coil dose to 0.12 MGy/yr [pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178-179]. The source does not say how the bending and focusing of the shortened magnets are restored.

(c) Johnson 2024 (current design) [p. 8-10, 13, 25-26]:
- Long 11 lengthened by 1 m; adjacent combined-function magnets shortened by about 0.75 m (new short D magnet "GMDS"/"BGDS", about 2.1 m against about 2.9 m for GMF, on new girders) [p. 9, 10, 24]; new straight 6.82 m flange to flange [p. 10]. Note (not in source): 1.14 m longer than 5.68 m.
- Element order (schematic, not to scale) [p. 10]: GMF, corrector, GMDS, about 1 m gap where the BTL enters above the ring orbit, OB 1, spool (600 l ion pump), OB 2, foil (foil changer above), OB 3, spool, OB 4, absorber (ABS) inside the ring, BMA corrector package with sector valve and pump-out port, GMDS, GMF. Approximate positions from the envelope plot (cartoon overlay, indicative only) [p. 9]: OB 1 6.6 to 7.2 m, OB 2 8.5 to 9.1 m, foil 9.25 m, OB 3 9.6 to 10.2 m, OB 4 11.5 to 12.1 m, absorber 12.25 to 12.8 m, corrector 13.0 to 13.25 m, gradient magnets end at about 6.4 m and start at about 13.35 m.
- Vertical injection: H- in the BTL at 221.641 m elevation, 97 mm above the injection elevation 221.544 m at the foil; ORBUMP bump 97 mm plus up to 16 mm vertical painting (113 mm from the unbumped orbit at 221.431 m) [p. 8, 10]. Unstripped H- and H0 go to the absorber; foil miss is typically 1 to 2 % of 17 kW, 170 to 350 W [p. 9]. Lattice distortion from the ORBUMP negligible; small x-y coupling during injection from the off-axis orbit through the combined-function magnet; Lorentz stripping in ORBUMP and excited H0 states not an issue; foil heating not an issue [p. 9]. ORBUMP field values are not printed in the deck.
- ORBUMP power supply: 10-cell switched capacitor, 20 kA, 600 µs pulse, 20 Hz, five cabinets 18 ft 4 in wide [p. 26].

### Foil optics and BTL matching

| at the foil | $\beta_x$ (m) | $\alpha_x$ | $\beta_y$ (m) | $\alpha_y$ | $D_x$ (m) | $D'_x$ | origin |
|---|---|---|---|---|---|---|---|
| ring | 6.17 | -0.095 | 20.03 | -0.028 | 2.18 | 0 | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60] |
| ring | 6.17 | -0.09 | 20.3 | -0.022 | about 2.2 | not given | [p. 8, 11] |
| linac (specified) | 3.24 | -0.0474 | 10.7 | -0.0116 | 0 | 0 | [p. 11; D from pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60] |
| linac (plot) | 3.0003 | -0.046196 | 9.7401 | -0.013616 | | | [p. 11] |
| linac (CDR) | 2.98 | -0.046 | 9.67 | -0.014 | 0 | 0 | [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60] |

Rule: $\beta_L/\beta_B \ge (\epsilon_L/\epsilon_B)^{1/3}$ with unnormalized 95 % emittances, and the linac $\beta$ and $\alpha$ are the ring values times $(\epsilon_L/\epsilon_B)^{1/3}$ (0.525 for the specified set, 0.486 for the plot, 0.483 in the CDR) [p. 11; pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60]. Painted emittance $16\pi$ mm mrad (95 %, normalized), 10.259 $\pi$ mm mrad unnormalized at 800 MeV; linac 0.3 $\pi$ mm mrad normalized rms [p. 11]. The end of the BTL (last 28 m, MAD8 plot) has 8 quadrupoles and 6 dipole correctors that set the Twiss and position at the foil independently in both planes; $\beta_x$ reaches about 55 m in the line, $D \approx 0$ at the foil (read from figure, approx.) [p. 12, 14]. The mismatch between the linac $D = 0$ and the ring $D_x = 2.18$ m at the foil gives negligible emittance growth according to the CDR [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 60].

### Painting

Anti-correlated painting (V. Lebedev): linac beam fixed on the foil, ring closed orbit moved; horizontal from outside in, $\cos[\frac{\pi}{2}(1-2\varepsilon)\tau]$, vertical inside out, $1-\sin[\frac{\pi}{2}(1-2\varepsilon)\tau]$ ($\varepsilon$, $\tau$ not defined), about 0.55 ms [p. 11, 16]. Amplitudes 6 mm H and 16 mm V at the foil [p. 8, 18] (the p. 16 trajectory spans only 11 mm vertically; the CDR gives ellipse semi-axes 6.1 mm H and 11 mm V [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 59]). Painting magnets sit outside the injection straight, one per location, at large beta in the painting plane [p. 18]:

| magnet | location | $\beta_x$ / $\beta_y$ (m) | kick (mrad) | $\int B\,dl$ (T m) |
|---|---|---|---|---|
| HPMS09, HPMS10, HPMS11, HPMS12 | short straights 9 to 12 | 32.4 to 35 / 5.15 to 5.25 | 0.268, 0.389, 0.385, 0.275 | 0.00131 to 0.00189 |
| VPML10, VPML12 | centres of Long 10 and Long 12 | 6.0 to 6.1 / 20 | 0.781, 0.778 | 0.0038 |
| VPMG11U, VPMG11D | the two ends of Long 11 | 16.8, 17.5 / 13.1, 12.6 | 0.191, 0.226 | 0.0009, 0.0011 |

One universal design for all eight: 0.0046 T m with about 20 % overhead, C-magnet with 70 mm gap, laminated core, solid copper coil, copper septum plate, rectangular ceramic beam pipe (a 1 mm Inconel pipe distorts the field by $\pm$10 %), 3D OPERA model; moving the vertical painting from short to long straights cut the integrated field from 0.0179 to 0.0038 T m and the supply from 450 A/1.1 kV to 66 A/120 V with half the gap [p. 18-21]. Free space for a painting magnet in a short straight: about $\pm$6 in transverse, 9.8 in long [p. 17].

### MAD-X notes (Note (not in source))

The base Booster period is in `existing_booster_lattice_and_magnets.md`. To model version (a), replace the Long 11 drift by Table 2.15 with the ORBUMPs as vertical kickers (or as SBEND with TILT = $\pi/2$, angle 0.0400 rad at 800 MeV, signs alternating so that the bump closes: +, -, -, + for 1, 2a, 2b, 3 in a bump that rises and falls). Version (c) needs the shortened magnet strengths, which are not printed in the references. For a replacement ring the useful content is the inventory: four chicane dipoles of about 0.69 m flange to flange, foil changer 0.30 m, absorber 0.5 m (with shielding), corrector package 0.6 m, vacuum valve and bypass 0.45 m, pumps, diagnostics; 5.68 m was too short for the dose, about 6.5 to 6.8 m was judged sufficient.

### Requirements

- R1 met; R2 met (combined-function magnets, 0.67 T at extraction); R3 stable (operating machine and MAD-X model); R4 the inventory above; R5 met (0.8 to 8 GeV); R6 fails ($\gamma_t$ 5.47, crossing at 4.2 GeV kinetic, with Q-jump and phase-jump required [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 72-76]); R7 met at 20 Hz with 1.2 MV in 22 stations; R8 fails as written (6.82 m) but is the worked example of the relaxation R14 allows; R9 met; R10 34.5 m.
- R11: OPERA 3D models of the standard and two new D magnets (short and wide-gap), field errors of 50 and 100 units compensable with correctors [p. 23]; painting-magnet OPERA 3D with eddy currents [p. 19]. These are the only magnet FEA results in the references.
- R12: 3D CAD model of the injection girder and of the ring in site coordinates in progress [p. 6, 13, 27]; tunnel photo shows components along one wall and the aisle along the other [p. 5].
- R13: 6.5e12 at 16 mm mrad (95 %, normalized), Laslett tune shift at most -0.17 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52]; tracking in PyORBIT and Synergia [p. 6].
- R14: $D'_x = 0$ at the foil but $D_x = 2.18$ m; symmetric four-dipole vertical chicane; painting magnets and BTL matching specified (tables above).
- R15: not covered in these two sources (see `existing_booster_lattice_and_magnets.md`).
- R16: extraction at MP02 and kickers in Long 12; no parameters in these sources.

## Comparison table

Values printed unless marked "fig" (read from figure, approx.) or "N" (Note (not in source), arithmetic in the lattice's section). Energies kinetic. "Longest drift" is the longest free space between magnets in the regular lattice or in the special straight.

| lattice | E (GeV) | C (m) | f (Hz) | shape, $N_s$ | cell | $\nu_x/\nu_y$ | $\beta_{max}$ (m) | $D_{max}$ (m) | $\gamma_t$ | B at top (T) | G max (T/m) | longest drift (m) |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Booster (present) | 0.4 to 8 | 474.2 | 7.5 (15 planned) | circle, 24 | combined-function FOFDOOD | 6.7/6.8 | 33.66/20.46 | 3.19 | 5.45 | 0.67 | not on this page | 6.0 |
| PIP-II Booster (Long 11 insert) | 0.8 to 8 | 474.2 | 20 | circle, 24 (insert breaks it) | combined-function D-F-O-F-D-OO-D-F-O | 6.78/6.81 | about 34.5/20.5 fig | about 3.2 (present Booster value); 2.2 in short straights, 2.18 at the foil | 5.47 | 0.67 | not on this page | 6.82 (f-f, Long 11); 5.68 others |
| PD2 | 0.6 to 8 | 474.2 | 15 | racetrack, 2 | doublet, 3-cell module with short dipole | 11.747/8.684 | 15.14/20.33 | 2.52 | 13.76 | 1.49 to 1.5 | 10.02 | 7.14 |
| PD2 MM | 0.6 to 8 | 474.2 | 15 | racetrack, 2 | 90 deg, missing magnet | 9.048/8.784 | 19.2/20.7 | 4.33 | 12.35 | 1.49 | 10.29 | not printed |
| PD2 IG | 0.6 to 8 | 474.2 | 15 | triangle, 3 | 90 deg, negative-D bends | 8.366/7.805 | 41.4/36.1 | +2.81/-3.82 | imaginary ($\alpha_c$ -0.006) | 1.26 | 8.13 | not printed |
| Chou | 2 to 8 | 505.294 | not given | triangle, 3 | doublet 90/90, missing dipole | 11.98/12.21 | 15.6/16.2 | 2.4 | 18.6 | 1.5 | 10.26 | 7.55 |
| Nagaitsev-Lebedev | 2 to 8 | 553.2 | 10 | racetrack, 2 | FODO 102 deg | 18.42/18.44 | about 15 fig (40 at foil) | about 0.6 fig | 15.17 N | 0.874 | 17.7 | 10.43 |
| Eldred-Valishev | 1 to 11 | 600 | 15 | 8 | FODO arcs, triplet straights | 16.8/17.9 | 13 arc, 30 straight | 1.2 | 13.3 to 14.3 N | 0.85 N (1.13 at 11 GeV) | not printed | 6.5 |
| Syphers-Eldred RCS | 2 to 8 | 570 | 20 | 8 | FODO arcs with 2 missing dipoles, triplet straights | not printed | 19/19 | 0.7 | 18.3 N ($\alpha_c$ 3.0e-3) | 1.0 | 14 | 10 (text), 12 (table), about 10.3 fig |
| Syphers-Eldred AR | 2 (storage) | 570 | accumulates at 120 Hz painting | 4 | triplets, regular cells of about 6 m | not printed | 32/32 (about 36 fig) | 3.3 | 11.0 N ($\alpha_c$ 8.2e-3) | 0.31 | 4.2 | 17 |
| Eldred-Padidar $x_b$ | to 8 | 637.05 | not given | 12 | DBA, triplet in arc | not printed | 17.80 | 0.37 fig | about 40 fig | 1.32 N | about 24 N | about 7.4 fig |
| J-PARC RCS | 0.4 to 3 | 348.333 | 25 | triangle, 3 | FODO, missing-bend module | 6.68/6.27 | 26.3 (28.6 to 30 fig) | 5.555 | 9.14 (9.17, 8.95) | 1.1 | 4.21 (4.6) | about 6.9 fig |
| J-PARC MR | 3 to 50 | 1567.5 | 0.3 | triangle, 3 | FODO, missing-bend module, 270 deg | 22.25/22.23 | 35.0/35.7 | 3.0 | 31.6 $i$ ($\alpha_c$ -0.001) | 1.9 | 18 | about 11 fig |
| Main Injector | 8 to 150 (8.9 to 150 GeV/c) | 3319.4 | cycle 1.47 to 4 s | oval, 2 | FODO 90 deg, DS of 3/4-length half cells, missing-dipole straights | 26.425/25.415 | 60.0/63.1 (57 to 58 in text) | 1.97 | 21.60 (21.8) | 1.72 | 19.6 to 20 | about 15 N (in a 17.29 m straight half cell) |
| SNS ring | 1.0 | 248 | 60 | 4 | FODO arcs, doublet straights | 6.23/6.20 | about 28 fig | about 3.9 fig | not given | not given | not given | 12.5 |

### Requirement summary

"yes" = met as published; "no" = fails; "scaled" = can be met by uniform scaling or a small change shown in the lattice's section; "n/a" = the source does not give the number. R3 (stable TWISS) is "yes" for every lattice whose optics the source prints, but only PD2, Chou and Nagaitsev-Lebedev can be rebuilt in MAD-X without fitting strengths.

| lattice | R1 474.2 m | R2 < 1.4 T | R4 spacing | R5 0.8-8 GeV | R6 no transition | R7 RF space | R8 8 m straight | R9 tunnel | R10 low $\beta$ |
|---|---|---|---|---|---|---|---|---|---|
| Booster | yes | yes | yes | yes | no ($\gamma_t$ 5.45) | yes (operating) | no (6 m) | yes | 33.7 m |
| PD2 | yes | no (1.49) | yes (0.47, 0.85 m rules) | inj. 0.6 GeV | yes | 30 cavity slots | no (7.14 m); +0.86 m in one cell | no (racetrack) | 20.3 m |
| Chou | scaled (x0.938) | no (1.5; 5.545 m dipoles fix it) | 0.5 m minimum | inj. 2 GeV | yes (18.6) | n/a | no (7.55 m) | no (triangle) | 16.2 m |
| Nagaitsev-Lebedev | scaled (56 cells) | yes (1.09 T at 56 cells) | 0.2 to 0.7 m gaps | inj. 2 GeV; aperture too small at 0.8 GeV | yes (about 12.5 at 56 cells, N) | 10 Hz design, 26 cavities | yes (10.43 m) | no (racetrack) | 15 m (40 at foil) |
| PIP-II Booster (Long 11 insert) | yes | yes | injection inventory in 6.82 m | yes | no ($\gamma_t$ 5.47) | yes (1.2 MV, 22 stations, 20 Hz) | no (6.82 m), but injection optics validated | yes | 34.5 m |
| Eldred-Valishev | scaled (x0.790) | yes | n/a | yes (1 to 11) | yes | 15 Hz, about 2 MV | no (6.5 m) | no (radial orbit swing about 2.8 m after scaling, N; 1.1 m sagitta of the straight alone) | 13 / 30 m |
| Syphers-Eldred RCS | scaled (x0.832) | yes (1.0 T; 1.20 T scaled) | 0.3 to 0.5 m gaps fig (0.25 m with 2.91 m dipoles) | inj. 2 GeV; tune shift -0.62 at 0.8 GeV for 35e12, about -0.14 for 8e12 (N) | yes (18.3) | yes, designed for 20 Hz: 1.2 MV, 20 cavities | yes (10 to 12 m; 8.3 to 10.0 m scaled) | no (radial orbit swing 2.56 m after scaling, N) | 19 m (15.8 scaled) |
| Syphers-Eldred AR | no (570 m) | yes (0.31 T) | n/a | no (fixed 2 GeV) | n/a (no acceleration) | n/a | yes (17 m) | no (4-fold) | 32 to 36 m |
| Eldred-Padidar | needs compression (20.15 m > 19.758 m per half cell) | yes | 0.2 m | design to 8 GeV | yes | 7.4 m RF straights | no (7.4 m) | close (12-fold, 15 deg per half cell) | 17.8 m |
| J-PARC RCS | scaled (x1.361) | no (1.73 T scaled) | n/a | inj. 0.4, top 3 GeV | no at 8 GeV (crosses at 7.64 GeV) | 25 Hz design | yes after scaling (9.4 m) | no (triangle) | 35.8 m scaled |
| Main Injector | no (7 x 474.2 m); x1/7 not buildable | 0.10 T at 8.9 GeV/c, 1.72 T top | Main Ring spacings, 0.14 to 0.36 m minimum gaps | 8.9 to 150 GeV/c | no ($\gamma_t$ 21.6) | 4 MV, 53 MHz, slow ramp | yes at MI scale (about 15 m); no at Booster scale | 10 ft enclosure, but 2-fold oval | 63.1 m (about 17 m at a 4.94 m half cell, N) |
| J-PARC MR module | 24 modules at x0.389 | yes (0.85 T) | marginal when scaled | 3 to 50 GeV design | yes (imaginary) | no straight | no | yes (24 x 15 deg) | about 14 m scaled |

Further design objectives R11 to R16. "n/a" = the source gives nothing on this point. No reference lattice meets any of R11 to R16 in the form `master_prompt.txt` asks for (a validated design for a 474.2 m, 0.8 to 8 GeV ring); the table says what each source supplies toward it.

| lattice | R11 magnet cross-section, FEA | R12 layout, 3D mockup | R13 emittance, 8e12 at 0.8 GeV, space charge, aperture, tracking | R14 $D'_x = 0$ at injection, 4-bump chicane, painting, BTL match | R15 sextupoles, zero chromaticity, third-order resonances | R16 extraction kicker and septum |
|---|---|---|---|---|---|---|
| Booster (present) | combined-function magnets, see `existing_booster_lattice_and_magnets.md` | existing tunnel | see `space_charge_apertures_and_beam_parameters.md` | 400 MeV horizontal 3-bump chicane, about 44 mm bump, no painting [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 54] | see `existing_booster_lattice_and_magnets.md` | MP02 in period 3 [johnson_pip2_injection p. 5] |
| PIP-II Booster (Long 11 insert) | OPERA 3D models of standard and new short D magnets, and of the painting C-magnet with eddy currents (the only magnet FEA in the references) | 3D CAD of the injection girder; ring model in site coordinates in progress | 6.5e12 at 0.8 GeV, 16 mm mrad (95 %, n.), Laslett -0.17; PyORBIT and Synergia tracking (no results on this page) | $D'_x = 0$ but $D_x = 2.18$ m at the foil; symmetric 4-dipole vertical chicane (0.3496 T, 0.5585 m each in the CDR version); 8 painting magnets with kicks and fields; BTL Twiss at the foil and 8 matching quads | n/a in these sources | kickers in Long 12, no parameters |
| PD2 | dipole H-type, good field 101.6 x 152.4 mm, lamination 1270 x 830 mm; quadrupole 8.8 cm radius; no FEA on this page | new 16 ft enclosure (civil drawings) | 40 $\pi$ mm mrad (100 %, n.) circulating; dynamic aperture about 10 x 40 $\pi$ (no errors), $\pm$1 % momentum | foil in a dispersion-free straight cell ($D = D' = 0$) between doublet quads with $\beta_x \approx \beta_y \approx 10$ m; painting over the last about 20 m of P20 | 20 SF + 20 SD, 0.3 m, $B''$ +49.10 / -71.05 T/m$^2$, four per arc module next to B2; resonances $\nu_x + 2\nu_y = 29$, $3\nu_y = 26$ discussed | five 1 m kickers in one cell drift, 4.4 m septum plus DC bumps in the next |
| Chou | n/a | n/a | space-charge tune shift 0.15 (intensity not given), dynamic aperture 350 $\pi$ (units not printed) | dispersion-free straights ($D = D' = 0$); no injection design | 24 HS + 24 VS in the no-bend cells; odd-$\pi$ pairs two modules (540 deg) apart cancel third-order geometric aberrations; no strengths | n/a |
| Nagaitsev-Lebedev | 44 mm dipole gap, 25 mm quad pole radius, yoke about 0.44 x 0.34 m (fig); eddy-current sextupole computed | n/a | 0.07 at 2 GeV; 25 mm mrad design emittance in the Recycler; 44 mm chamber too small at 0.8 GeV (N) | foil in a dispersion-free doublet insertion ($\sqrt{\beta_x\beta_y}$ 20.5 m); horizontal 3-dipole DC chicane (2.0 kG merging, 8.333 kG outer), painting by 4 fast correctors per plane | 98 sextupoles in 2 families, $\int S\,dL$ 3.7 / -6.8 kG/cm for zero chromaticity at 8 GeV; dynamic aperture about 4 x machine aperture | vertical kickers between Q10 and Q12, Lambertson 96 mrad, about 1 T, 2.85 m |
| Eldred-Valishev | n/a (eddy figure of merit only) | n/a | Laslett 0.35 for 26e12 at 1 GeV, 0.44 at 0.8 GeV (about 0.14 for 8e12, N) | foil beta product 320 m$^2$, at least $2\pi/3$ to the first arc; no chicane | in the arcs, not shown | n/a |
| Syphers-Eldred RCS | fields only (1.0 T, 14 T/m, 43 T/s) | n/a | 24 mm mrad (95 %, n.) at 35e12; -0.62 at 0.8 GeV for 35e12 (about -0.14 for 8e12, N); 7.0 cm pipe, collimator ratio 1.78; no tracking | dispersion-free insertion ($D = D' = 0$); 2 GeV 4-magnet chicane over 17 m, 0.17 / 0.34 T, 6 m for painting magnets | "space for chromaticity correctors" only | kicker and septum in the straights between arcs; no parameters |
| Syphers-Eldred AR | permanent magnets (SmCo), fields only | n/a | foil temperature about 1795 K with 120 Hz painting | 17 m dispersion-free straight, $\beta_x\beta_y = 440$ m$^2$ | n/a | n/a |
| Eldred-Padidar | n/a | n/a | 20,000-turn tracking of $10^6$ particles, linear optics only, no loss | RF straight dispersion-free ($\lvert D_x\rvert \le 10^{-3}$ m), meant to hold the chicane | none described | RF straight meant to hold septa; no parameters |
| J-PARC RCS | dipole gap 210 mm, core lengths, quad bores 290 to 410 mm | n/a | painting 216, collimator 324, physical above 486 $\pi$ mm mrad | four fixed bump dipoles (BMC) and four painting bumps (BMP) around the 6.9 m QFL-QDL drift, $D = 0$ | 18 sextupoles, 3 families, gradients printed | 8 kickers, 16.77 mrad total; septa 49, 100, 125 mrad |
| J-PARC MR | dipole gap 106 mm, quad bore 130 mm | n/a | physical aperture 81 $\pi$ mm mrad | injection in insertion A ($D = 0$) | 72 sextupoles up to 230 T/m$^2$; 2, 3 and 6 family schemes compared | fast extraction in insertion C, slow in B; septa in matching-section drifts |
| Main Injector | full magnet chapter; dipole gap 50.8 mm, outline 0.81 x 0.56 m | 10 ft enclosure drawings | dynamic aperture 30.6 mm at $\beta = 70$ m (127 $\pi$, about 3 x the 40 $\pi$ admittance) with errors | proton (not H-) injection at MI-10 with Lambertson and kicker; Q101 rolled 90 deg | 108 sextupoles, 2 circuits, 55 T m/m$^2$ integrated, chromaticity +10 through the ramp | straights of at least 135 deg so kicker and septum share one straight; septa between Q520 and Q521 |

## Consequences for the Booster replacement

- R1 (474.2 m): only PD2 (and its MM and IG variants) has the exact circumference. Note (not in source): uniform scaling (all lengths times $s$, same bend angles and phase advances) keeps tunes, $\alpha_c$ and $\gamma_t$, scales $\beta$ and $D$ by $s$, and $k_1$ by $1/s^2$. Factors to 474.2 m: Chou 0.938, Nagaitsev-Lebedev 0.857, Syphers-Eldred 0.832, Eldred-Valishev 0.790, Eldred-Padidar 0.744, J-PARC RCS 1.361. The PIP-II Booster (present lattice) has the exact circumference. The 474.2 m ring divides into 24 periods of 19.758 m with 15 deg each; Eldred-Padidar's half cell and the scaled J-PARC MR module have exactly this bend per length.
- R2 (below 1.4 T): Note (not in source): needs at least 133.07 m of dipole (28.1 % of the ring). PD2 (124.80 m) and Chou (124.8 m) fall 8.3 m short; the scaled J-PARC RCS ($2\pi \times 11.65 \times 1.3613 = 99.6$ m) falls 33.4 m short. Nagaitsev-Lebedev (170.6 m in the 56-cell version), Eldred-Valishev (173.8 m scaled), Syphers-Eldred (155.0 m scaled, 1.20 T), Eldred-Padidar (141 m at 637 m; the constraint $\rho \ge 21.2$ m holds at any size) and the 24-module scaled MR ring ($96 \times 2.28 = 218.4$ m, 0.85 T) meet it.
- R3 (stable TWISS): printed, rebuildable element tables exist for Nagaitsev-Lebedev (Table II), PD2 (magnet table plus a reconstruction checked against tunes and $\gamma_t$) and Chou (exact reconstruction from lengths). All others need quadrupole strengths fitted to the figure optics.
- R4 (spacing): printed minimum gaps: PD2 0.47 m quad-quad and 0.85 m quad-dipole; Chou 0.50 m; Nagaitsev-Lebedev 0.20 m quad-corrector, 0.30 m corrector-dipole, 0.70 m dipole-quad; Eldred-Padidar 0.2 m between any magnetic elements. Wei gives the rule that the iron of adjacent magnets should be at least one pole-opening diameter apart [wei_ring_design/01_p001-028 p. 22].
- R5 (0.8 to 8 GeV): none of the new-ring 8 GeV references injects at 0.8 GeV (PD2 0.6, Chou, Nagaitsev-Lebedev and Syphers-Eldred 2, Eldred-Valishev 1 GeV); only the PIP-II Booster does. Syphers-Eldred give the space-charge price: -0.62 for 35e12 at 0.8 GeV against -0.2 at 2 GeV [syphers_eldred_rcs_design p. 33]. Note (not in source): for 0.8 GeV injection the field swing is 6.07 to 1, so a 20 Hz sinusoidal ramp of a 1.2 T ring has $dB/dt = \pi \times 20 \times (1.2 - 0.198) = 63$ T/s, against 43 T/s in Syphers-Eldred (2 GeV injection) and 35 T/s in the PIP-II Booster [syphers_eldred_rcs_design p. 37]. Note (not in source): at 0.8 GeV, $B\rho = 4.881$ T m, so a 1.4 T top field means about 0.23 T at injection (ratio 6.07). Apertures sized for 2 GeV injection (Nagaitsev-Lebedev) are too small at 0.8 GeV (arithmetic in that section).
- R6 (no transition): two routes are shown. (a) Real $\gamma_t$ above 9.53 with an achromatic 3-cell module whose middle cell has no or a short dipole: PD2 13.76, Chou 18.6, Nagaitsev-Lebedev 15.2 (plain FODO with 102 deg and short cells, small $D$), Eldred-Valishev 13.3 to 14.3, Syphers-Eldred 18.3 (FODO arc of 10 half cells with the dipole missing from the second and ninth, $D_{max}$ 0.7 m), Eldred-Padidar about 40. J-PARC RCS (9.14) is not enough at 8 GeV. (b) Negative $\alpha_c$: J-PARC MR module ($\alpha_c = -0.001$, $D$ negative at the dipoles), PD2 IG ($\alpha_c = -0.006$, rejected for $\beta_{max} = 41$ m). Tang recommends route (b) above about 5 GeV [tang_ring_design p. 6]; PD2 required $\gamma_t > 9.5$ and got 13.8 with route (a) [protondriver2_2002/01_ch01-03_layout_optics p. 22, 27]. Note (not in source): with route (a), $|\eta|$ at 8 GeV is $1/9.5263^2 - \alpha_c$, i.e. 0.0058 for PD2 and 0.0081 for Chou; small $|\eta|$ near extraction means a small synchrotron tune and a long bunch; see `transition_energy_and_momentum_compaction.md`.
- R7 (RF at 20 Hz): Note (not in source): a sinusoidal 0.8 to 8 GeV ramp at 20 Hz in 474.2 m needs a peak energy gain of 0.738 MeV per turn before bucket-area margin. PD2 put about 1 MV in 20 cavities in 10 straight cells at 15 Hz [protondriver2_2002/03_ch05_technical_systems p. 55-57]; Eldred-Valishev state that a 20 Hz Booster needs at least 1.2 MV and that four perpendicular-biased cavities fit a 6 m insertion [eldred_valishev_rcs p. 17-18]. Syphers-Eldred, the only new-ring design for 20 Hz, use 1.2 MV from 20 Booster-type cavities (60 kV, 2.5 m flange to flange), up to eight per 20 m of dispersion-free straight, in three of eight superperiods; their peak energy gain per turn, 0.73 MeV, equals the 0.8 to 8 GeV, 474.2 m requirement [syphers_eldred_rcs_design p. 37-38]. The PIP-II Booster runs 20 Hz with 1.2 MV from 22 stations [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52, 64]. The lattice must give dispersion-free space for this; see `rf_acceleration_and_ramp.md`.
- R8 (8 m injection straight): among the references Nagaitsev-Lebedev (10.43 m, by replacing six FODO quadrupoles with two doublets) and Syphers-Eldred (10 to 12 m between triplets; 8.3 to 10.0 m after scaling) meet it as published; the PIP-II Booster fits an 0.8 GeV chicane, foil and absorber in 6.82 m (after 5.68 m proved too short for the absorber dose) [johnson_pip2_injection p. 10; pip2_cdr/03_sec2.4_3.2_3.3_recycler_mi_booster_systems p. 178-179], which is the evidence for the relaxation that R14 allows; the J-PARC RCS insertion meets it after scaling (9.4 m). PD2 needs one straight cell 0.86 m longer; Eldred-Padidar needs its RF insert bound raised from 3.75 to 4 m per half cell. The SNS (12.5 m) and J-PARC MR (about 11 m) straights show doublet and matching-section solutions.
- R9 (10 ft tunnel): no reference lattice except the present Booster was designed for the tunnel. Note (not in source): long straights do not fit: sagitta $L^2/(8 \times 75.47)$ is 0.11 m for 8 m, 0.66 m for 20 m, 2.9 m for 42 m. A tunnel-compatible ring has 24 (or 12, 48) equal bending sections with straights at the existing Booster straight positions. The rounded-polygon estimate ("Geometric test") gives a radial swing of the closed orbit of $\frac{L_s}{2}\tan\frac{\pi}{2N_s}$: 0.27 m for the present Booster, 2.56 m for Syphers-Eldred and 2.79 m for Eldred-Valishev after scaling to 474.2 m. The Eldred-Padidar half cell (15 deg per 19.758 m at 474.2 m) and a J-PARC-MR-type module of 19.758 m are the reference structures with this geometry; neither has an 8 m straight as published.
- Construction of suppressors and straights (from the Main Injector, the only fully printed MAD ring): keep one quadrupole spacing around the ring, make straights by leaving dipoles out, and match dispersion with 4 half cells of reduced length (3/4) and reduced bend (2/3) on each side; keep all quadrupoles on two buses by stepping their lengths (ratio 1 : 1.192 : 1.384) [main_injector_1994/01_ch1-2.3_intro_lattice_cycles_tracking p. 14, 18; main_injector_1994/05_ch3.1b_magnets p. 188]. Note (not in source): at Booster scale this works for R6 only with about 46 or more 90 deg cells, and it leaves straights of about 4 m free length, so the 8 m injection straight (R8) needs a separate insertion.
- R10 (low peak $\beta$): regular cells of 8 to 11 m with 90 to 102 deg phase advance give 13 to 16 m (Chou, Nagaitsev-Lebedev, Eldred-Valishev arc); the straights or insertions set the peak (PD2 20.3 m from edge-focusing beta wave; Eldred-Valishev 30 m in triplets; J-PARC RCS 26 to 30 m in the insertion; Nagaitsev-Lebedev 40 m at the foil by choice). Eldred-Padidar is the only reference that minimized peak $\beta$ explicitly (29.91 to 17.80 m). Syphers-Eldred: arc about 15 m with 4.2 m half cells, triplets 19 m (15.8 m scaled); the PIP-II Booster 34.5 m.
- R11 (magnet design and FEA): no reference designs the main magnets of a candidate lattice with FEA. Available: field and gradient levels (Syphers-Eldred 1.0 T and 14 T/m at 43 T/s for 20 Hz, called comparable to the MI; 1.4 T and 20 T/m called reasonable [syphers_eldred_rcs_design p. 37, 40]); cross-section dimensions for PD2, Nagaitsev-Lebedev, J-PARC RCS and MI; OPERA 3D models of the existing Booster combined-function magnets and a 70 mm gap painting C-magnet, which show that a 1 mm Inconel pipe distorts a fast-pulsed field by $\pm$10 % and that a ceramic pipe is needed [johnson_pip2_injection p. 19-23]. Details in `magnets_rapid_cycling.md`.
- R12 (layout and 3D mockup): no reference gives one for a new ring in the Booster tunnel. The PIP-II injection girder CAD and the tunnel photo with components on one wall and the aisle on the other [johnson_pip2_injection p. 5, 13] are the only Booster-tunnel layout material on this page; see `booster_tunnel_and_footprint.md`.
- R13 (emittance, 8e12 at 0.8 GeV, tracking): the PIP-II Booster target is 16 mm mrad (95 %, normalized) with a Laslett tune shift of at most -0.17 at 6.5e12 [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 52]. Note (not in source): Syphers-Eldred's -0.62 for 35e12 at 0.8 GeV scales to about -0.14 for 8e12, Eldred-Valishev's 0.44 for 26e12 at 0.8 GeV to about 0.14; both at 24 mm mrad. Aperture sizing rule (Syphers-Eldred): $8\sigma$ at injection at $\beta_{max}$ plus $\pm$3 mm orbit, collimators at $3\sigma$, collimator-to-pipe acceptance ratio at least 1.5 (J-PARC) [syphers_eldred_rcs_design p. 37]. Single-particle tracking results exist only for PD2 (dynamic aperture about 10 x 40 $\pi$), Nagaitsev-Lebedev (about 4 x machine aperture), Chou (350 $\pi$), Eldred-Padidar (linear) and the MI (with errors). Full treatment in `space_charge_apertures_and_beam_parameters.md`.
- R14 (injection): every new-ring reference puts the foil in a dispersion-free straight, so $D_x = D'_x = 0$ there (PD2, Nagaitsev-Lebedev, Syphers-Eldred, J-PARC RCS); the PIP-II Booster has $D'_x = 0$ but $D_x = 2.18$ m. Symmetric four-dipole chicanes: PIP-II Booster (vertical, 0.5585 m, 0.3496 T, 40 mrad each at 0.8 GeV) [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 56], Syphers-Eldred (2 GeV, 17 m, 0.17/0.34 T) [syphers_eldred_rcs_design p. 34], J-PARC RCS (four BMC in 6.9 m). Painting magnets and BTL matching with numbers only for the PIP-II Booster (8 painting magnets of 0.0009 to 0.0038 T m at high-beta locations outside the straight, foil Twiss specified, 8 matching quads) [johnson_pip2_injection p. 11-18]. Details in `injection_straight_and_h_minus_injection.md`.
- R15 (sextupoles): printed strengths only for PD2 (20 + 20, $B''$ +49.10/-71.05 T/m$^2$ at 8 GeV), Nagaitsev-Lebedev (98 in 2 families) and J-PARC RCS (18 in 3 families); the MI uses 108 in 2 circuits. Placement rules: in high-dispersion cells (Chou's no-bend cells, PD2's cells next to the short dipole, J-PARC missing-bend cells), and pairs at odd multiples of $\pi$ in horizontal phase to cancel third-order geometric aberrations (Chou: two modules, 540 deg, apart) [chou_rcs p. 1]. Syphers-Eldred and Eldred-Valishev leave sextupoles for later. General rules in `lattice_design_principles.md`.
- R16 (extraction): kicker and septum in dispersion-free straights so that dipole apertures need not grow (Syphers-Eldred [syphers_eldred_rcs_design p. 36]); kicker and septum in one straight of at least 135 deg (MI rule 6 above), or in adjacent cell drifts (PD2: five 1 m kickers, then a 4.4 m septum); Nagaitsev-Lebedev use vertical kickers and a 96 mrad Lambertson; J-PARC RCS 8 kickers for 16.77 mrad and three septa. Details in `extraction_and_downstream_requirements.md`.

## Open points and gaps in the references

- No reference lattice meets R1, R2, R6, R8 and R9 at once. Syphers-Eldred, scaled to 474.2 m, meets R1, R2, R6, R7 and (marginally) R8 but not R9 (8-fold geometry); the PIP-II Booster meets R1, R2, R5, R7 and R9 but not R6.
- R11 to R16: no reference supplies a magnet FEA, 3D mockup, tracking-based tune-space study, sextupole scheme with resonance analysis or extraction design for a ring that meets R1 to R10. The PIP-II Booster injection design (painting magnets, BTL matching, four-dipole chicane) is the only complete 0.8 GeV injection design, and it sits at $D_x = 2.18$ m.
- The Syphers-Eldred RCS and the Eldred-Valishev RCS are the same design family (same author, same description) but different lattices; the newer report does not say why it changed from 14 to 8 dipoles per superperiod or from 600 to 570 m. PD2 is closest on R1/R6 but fails R2, R8 and R9; the Eldred-Padidar half cell is closest in geometry but fails R8 and needs compression.
- None of the references gives a lattice in the Booster tunnel geometry other than the present Booster. The 48-cell 90 deg FODO estimate in the Main Injector section is my arithmetic, not a source design. The 24-module scaled J-PARC MR ring on this page is my estimate, not a source design.
- Element-by-element positions are printed only for Nagaitsev-Lebedev (Table II) and, as Twiss exit positions without element lengths, for the Main Injector. PD2 and Chou cells are reconstructions; the PIP-II injection insert (CDR version) has a printed element table; Eldred-Valishev, Syphers-Eldred (RCS and AR), Eldred-Padidar, J-PARC RCS and J-PARC MR positions are read from figures (about $\pm$0.1 to 0.3 m). Quadrupole gradients are not printed for Eldred-Valishev, Syphers-Eldred (only the 14 T/m maximum) and the J-PARC MR (only the MR range 1.35 to 18 T/m); Eldred-Padidar strengths are read from a bar chart.
- Conflicts between sources or within a source:
  - PD2: bending radius 19.77 m (Table 2.2) vs 19.863 m from the dipole lengths; 1.5 T vs 1.49 T; QF 1.261 vs 1.262 m; $\gamma_t$ 13.758 vs 13.82 (Ch. 5); the MM text ($D$ 3 m, $\beta$ 26/30 m) vs the MM table (4.334 m, 19.2/20.7 m).
  - Chou: whether 2 to 8 GeV is kinetic is not stated; F/D order not stated; sextupole strengths not given.
  - Nagaitsev-Lebedev: 130 (p. 4) vs 132 (p. 26) quadrupoles; quadrupole length and gradient differ between Table II (65.9 cm, 17.675 T/m) and Table V (0.612 m, 17.43 T/m); sextupole number may be $B''$ or $B''/2$.
  - Eldred-Valishev: transition 12.5 GeV (Table 5) vs 13 GeV (Table 1), kinetic or total not stated; $\beta$ 13/30 m (table) vs about 12/27 m (figure); $D$ 1.2 m (table) vs about 1.0 m (figure); plotted period 74.3 m vs 75 m.
  - Syphers-Eldred: injection insertion 10 m (text) vs 12 m (Table V) vs about 10.3 m (figure); circumference "$\le$ 570 m" (Table IV) vs 570 m (Tables II, V); dipole length about 2.5 m in the figure vs 2.911 m implied by 1.0 T and 64 dipoles; $\alpha_c = 3.0\times10^{-3}$ printed vs about $4.2\times10^{-3}$ from the figure dispersion (my rough check); beam pipe "7.0 cm or 2.25 in" (2.25 in = 5.7 cm); aperture rule evaluated at $\beta = 30$ m although the lattice has 19 m; tune shift "0.20" (Table IV) vs "-0.2" (text); 380 (Table VI) vs 381 GeV/s (Table VII); 49 T/s for the 12 GeV option does not follow from a sinusoidal ramp (about 72 T/s); "the other three superperiods" for RF although there are 8 [syphers_eldred_rcs_design p. 32, 36-40, caveats on source page]. AR: $\beta_{max}$ 32 m (table) vs about 36 m (figure). No tunes, phase advances, chromaticities or element strengths printed.
  - PIP-II Booster: long straight 5.68 m and short 0.88 m [johnson_pip2_injection p. 8] vs 6.0 m and 1.2 m on the cell drawing [p. 5]; $D_x$ in the long straight about 1.2 m [pip2_cdr/02_sec2.2-2.3_transport_booster_modifications p. 53] vs 2.18 m at the foil (Table 2.17) and about 2.2 m [johnson_pip2_injection p. 8]; ring $\beta_y$ at the foil 20.3 m with $\alpha_y = -0.022$ (equations) vs 20.03 m with -0.028 (plot and CDR); linac Twiss at the foil 3.24/10.7 m (specified) vs 3.0003/9.7401 m (plot) vs 2.98/9.67 m (CDR); vertical painting 16 mm [p. 8, 10, 18] vs 11 mm on the painting trajectory [p. 16] and 11 mm semi-axis in the CDR; straight lengthening 1 m (Johnson) vs about 0.86 m (CDR alternative) while the new straight is 6.82 m, 1.14 m longer than 5.68 m; absorber length printed ".05" for 0.5 m in CDR Table 2.15; ORBUMP fields of the 2024 design not printed.
  - Eldred-Padidar: no tunes, chromaticity or $\gamma_t$ printed; $\gamma_t$ about 40 is read from a log-scale constraint plot.
  - J-PARC RCS: $\gamma_t$ 9.14 (p. 122, 740) vs 9.17 (p. 49) vs 8.95 with $\alpha_c$ 0.0125 (p. 778); bending radius 12.578 m (p. 742) vs 11.65 m (p. 778), the printed 1.1 T fits 11.65 m; $\beta_{max}$ 26.3 m (table) vs 28.6 to 30 m (figures); working point (6.68, 6.27) vs (6.72, 6.35); RF 450 kV, 1.23 to 1.67 MHz vs 467 kV, 1.36 to 1.86 MHz; max quadrupole gradient 4.21 T/m (table) vs 4.6 T/m (overview); SDA 3 GeV sextupole gradient -0.9 T/m$^2$, probably -10.9.
  - J-PARC MR: six (p. 233) vs eight (p. 237, 244, 769) modules per arc; tunes (22.25, 22.23) vs (22.33, 22.28) vs (22.40, 22.28); sextupoles 3 families of 24 in the parameter list vs 2 families at the module centre in the optics section; the arc $D_{max}$ 3.0 m (table) vs +2.5 m in the periodic module figure.
  - Main Injector: circumference 3319.419 m (Table 1-1) vs 3319.390644 m (MAD Twiss, apparently chord lengths) vs 3319.418686 m (survey); $\gamma_t$ 21.8 (Table 1-1) vs 21.599969 (MAD) vs about 20.4 implied by the slip factor in a coalescing simulation header [main_injector_1994/03_sec2.5-2.9_transition_extraction_instabilities, note on source page]; $\beta_{max}$ 57 m (Table 1-1) vs 58 m (text) vs 60.0/63.1 m (MAD); $D_{max}$ 1.9 vs 1.972 m; natural chromaticity -33.6/-33.9 (Table 1-1) vs -33.68/-32.87 (MAD); DS half cell 12.9665 vs 12.9664 m; RF straight 136 m (p. 14) vs 138 m (p. 18); IQC/IQD effective lengths 2.5313/2.9390 m do not follow from the printed ratio (2.5195/2.9253 m) [main_injector_1994/05_ch3.1b_magnets p. 188, 191]. No quadrupole strengths, element lengths or bend angles are printed in the MAD output; angles come from the survey and lengths from the magnet chapter. The handbook does not say whether the dipoles are modelled as sector or parallel-face bends.
  - SNS: working point (6.23, 6.20) [wei_ring_design/01_p001-028 p. 10; tang_ring_design p. 6] vs (6.40, 6.30) on a lecture slide [alpha_c_tutorial p. 15].
- Not covered by any reference: a new-ring lattice designed for 20 Hz with printed element strengths (Syphers-Eldred is designed for 20 Hz but gives the lattice only as a figure); FEA of main magnets for any candidate; a 3D layout of any new ring in the Booster tunnel; an extraction design for 20 Hz at 474.2 m; chromaticity correction schemes with sextupole strengths for most lattices (only PD2 and Nagaitsev-Lebedev print them); dynamic aperture at 0.8 GeV injection for any 8 GeV design; magnet-to-magnet spacing rules tied to the Booster tunnel cross section.
